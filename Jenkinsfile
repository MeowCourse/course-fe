/* groovylint-disable CompileStatic, GStringExpressionWithinString */
// Use the credential that exists on the Jenkins controller
final List<String> swarmSshCredentials = ['ssh-key-01']

pipeline {
    agent any

    environment {
        SWARM_HOST = '192.168.1.131'

        STACK   = 'itmc'
        SERVICE = 'itmc_itmc-course-frontend'

        // Docker Hub configuration
        // Use 'Username with password' credential in Jenkins.
        // Username: Docker Hub username
        // Password: Docker Hub Access Token
        DOCKER_CREDENTIALS_ID = 'docker-hub-credentials'
        REGISTRY = 'itmchcm' 
        IMAGE    = "${REGISTRY}/itmc-course-frontend"

        APP_PORT = '3000'
        VERIFY_PORT = '3002'

        // Verify should hit a real service endpoint (e.g., VIP/ingress published port).
        // If the service publishes port 3002 via node/ingress, the URL below is valid.
        VERIFY_URL = "http://${SWARM_HOST}:${VERIFY_PORT}/"
    }

    options {
        timestamps()
        disableConcurrentBuilds()
    }

    stages {
        stage('Checkout') {
      steps { checkout scm }
        }

        stage('Build on Swarm host') {
      steps {
        sshagent(credentials: swarmSshCredentials) {
          withCredentials([usernamePassword(credentialsId: env.DOCKER_CREDENTIALS_ID, usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_TOKEN')]) {
            sh '''
              set -euxo pipefail
              echo "[Build] Prepare tag"
              # Generate tag from branch/build/commit for traceability
              GIT_SHA=$(git rev-parse --short=12 HEAD)
              TAG="${BRANCH_NAME:-detached}-${BUILD_NUMBER}-${GIT_SHA}"
              echo "$TAG" > .tag

              echo "[Build] Package source"
              # Ship source to the Swarm manager for remote build
              tar -czf src.tgz \
                --exclude-vcs --exclude=node_modules --exclude=vendor --exclude=.venv --exclude=.env \
                --warning=no-file-changed --ignore-failed-read \
                .
              scp -o StrictHostKeyChecking=no src.tgz ubuntu@"${SWARM_HOST}":/tmp/itmc-social-src.tgz

              echo "[Build] Remote build on Swarm manager"
              ssh -o StrictHostKeyChecking=no ubuntu@"${SWARM_HOST}" \
                "IMAGE='${IMAGE}' TAG='${TAG}' DOCKER_USER='${DOCKER_USER}' DOCKER_TOKEN='${DOCKER_TOKEN}' bash -s" <<'EOF'
                set -euxo pipefail

                # Login to Docker Hub using Access Token
                echo "$DOCKER_TOKEN" | sudo docker login -u "$DOCKER_USER" --password-stdin

                # Prepare a clean build workspace
                rm -rf /tmp/itmc-social && mkdir -p /tmp/itmc-social
                tar -xzf /tmp/itmc-social-src.tgz -C /tmp/itmc-social
                cd /tmp/itmc-social

                # Build with a unique, traceable tag per pipeline run
                # Use BuildKit secret to provide .env during build without copying into image
                sudo DOCKER_BUILDKIT=1 docker build \
                  --secret id=env,src=/opt/stacks/itmc-social/.env \
                  -t "${IMAGE}:${TAG}" .
EOF
            '''
          }
        }
      }
        }

        stage('Push to Docker Hub') {
      steps {
        // Reuse the computed tag for subsequent stages
        script { env.TAG = readFile('.tag').trim() }

        sshagent(credentials: swarmSshCredentials) {
          sh '''
            set -euxo pipefail
            echo "[Push] Push image to Docker Hub"
            ssh -o StrictHostKeyChecking=no ubuntu@"${SWARM_HOST}" \
              "IMAGE='${IMAGE}' TAG='${TAG}' bash -s" <<'EOF'
              set -euxo pipefail

              # Push image so all swarm nodes can pull it
              sudo docker push "${IMAGE}:${TAG}"
EOF
          '''
        }
      }
        }

        stage('Smoke on Swarm host (Docker Hub image)') {
      steps {
        // Reuse the computed tag for subsequent stages
        script { env.TAG = readFile('.tag').trim() }

        sshagent(credentials: swarmSshCredentials) {
          sh '''
            set -euxo pipefail
            echo "[Smoke] Pull and run Docker Hub image"
            ssh -o StrictHostKeyChecking=no ubuntu@"${SWARM_HOST}" \
              "IMAGE='${IMAGE}' TAG='${TAG}' APP_PORT='${APP_PORT}' bash -s" <<'EOF'
              set -euxo pipefail

              # Pull from Docker Hub to validate distributed pull path
              sudo docker pull "${IMAGE}:${TAG}"
              # Smoke-test the image pulled from the registry (not local build cache)
              CID=$(sudo docker run -d --rm \
                --env-file /opt/stacks/itmc-social/.env \
                -p 18080:"${APP_PORT}" \
                "${IMAGE}:${TAG}")
              for i in $(seq 1 30); do
                curl -fsS http://127.0.0.1:18080/ >/dev/null && break || true
                sleep 2
              done
              curl -fsS http://127.0.0.1:18080/ >/dev/null
              sudo docker stop "$CID"
EOF
          '''
        }
      }
        }

        stage('Deploy to Swarm via SSH') {
      steps {
        // Reuse the computed tag for subsequent stages
        script { env.TAG = readFile('.tag').trim() }

        sshagent(credentials: swarmSshCredentials) {
          sh '''
            set -euxo pipefail
            echo "[Deploy] Upload stack file"

            # Upload to a writable location, then move with sudo on the host
            scp -o StrictHostKeyChecking=no deploy/stack.yml \
              ubuntu@"${SWARM_HOST}":/tmp/itmc-social-stack.yml.new

            echo "[Deploy] Remote deploy"
            ssh -o StrictHostKeyChecking=no ubuntu@"${SWARM_HOST}" \
              "REGISTRY='${REGISTRY}' TAG='${TAG}' STACK='${STACK}' SERVICE='${SERVICE}' bash -s" <<'EOF'
              set -euxo pipefail

              # Atomically swap stack file and deploy with the new tag
              sudo mv /tmp/itmc-social-stack.yml.new /opt/stacks/itmc-social/stack.yml

              # Deploy with the resolved tag; always resolve/pull from registry
              REGISTRY="${REGISTRY}" TAG="${TAG}" \
                sudo -E docker stack deploy \
                  --with-registry-auth \
                  --resolve-image=always \
                  -c /opt/stacks/itmc-social/stack.yml "${STACK}"
              # Confirm service spec has been updated to the new image tag
              ACTIVE_IMAGE=$(sudo docker service inspect "${SERVICE}" --format '{{.Spec.TaskTemplate.ContainerSpec.Image}}')
              echo "Active image: $ACTIVE_IMAGE"
              echo "$ACTIVE_IMAGE" | grep -F ":${TAG}"

              # Wait until all running tasks use the new tag
              for i in $(seq 1 30); do
                BAD=$(sudo docker service ps "${SERVICE}" --filter "desired-state=running" --format '{{.Image}} {{.CurrentState}}' | grep -v ":${TAG}" || true)
                if [ -z "$BAD" ]; then break; fi
                sleep 2
              done

              # Fail fast with diagnostics if still not on the new tag
              BAD=$(sudo docker service ps "${SERVICE}" --filter "desired-state=running" --format '{{.Image}} {{.CurrentState}}' | grep -v ":${TAG}" || true)
              if [ -n "$BAD" ]; then
                echo "[Deploy] Update did not converge to tag ${TAG}"
                echo "[Deploy] Current tasks:"
                sudo docker service ps "${SERVICE}" --no-trunc || true
                echo "[Deploy] Service inspect:"
                sudo docker service inspect "${SERVICE}" --pretty || true
                exit 1
              fi

              sudo docker service ls | grep "${SERVICE}"
EOF
          '''
        }
      }
        }

        stage('Verify -> rollback if fail') {
      steps {
        // Reuse the computed tag for subsequent stages
        script { env.TAG = readFile('.tag').trim() }
        sshagent(credentials: swarmSshCredentials) {
          sh '''
            set -euxo pipefail
            echo "[Verify] Wait for rollout and verify endpoint"
            ssh -o StrictHostKeyChecking=no ubuntu@"${SWARM_HOST}" \
              "SERVICE='${SERVICE}' TAG='${TAG}' VERIFY_URL='${VERIFY_URL}' bash -s" <<'EOF'
              set -euxo pipefail

              # Real verify: check from manager node to published endpoint
              for i in $(seq 1 30); do
                curl -fsS "${VERIFY_URL}" >/dev/null && exit 0 || true
                sleep 2
              done

              echo 'Verify failed -> rollback'
              # Log state before rollback for diagnosis
              sudo docker service ps "${SERVICE}" --no-trunc || true
              sudo docker service inspect "${SERVICE}" --pretty || true
              sudo docker service rollback "${SERVICE}"
              exit 1
EOF
          '''
        }
      }
        }
    }

    post {
        success {
            withCredentials([string(credentialsId: 'discord-webhook-key', variable: 'WEBHOOK_KEY')]) {
                sh '''
                    curl -X POST -H "Content-Type: application/json" -H "x-webhook-key: $WEBHOOK_KEY" \
                    -d '{"message":"[SUCCESS] Job '"$JOB_NAME"' (Build #'"$BUILD_NUMBER"') has completed successfully."}' \
                    https://discord-webhook.itmc.io.vn/webhook/cicd-logs-to-development || true
                '''
            }
        }
        failure {
            withCredentials([string(credentialsId: 'discord-webhook-key', variable: 'WEBHOOK_KEY')]) {
                sh '''
                    curl -X POST -H "Content-Type: application/json" -H "x-webhook-key: $WEBHOOK_KEY" \
                    -d '{"message":"[FAILURE] Job '"$JOB_NAME"' (Build #'"$BUILD_NUMBER"') has failed. Please check the logs in Jenkins console at https://itmc.jenkins.io.vn/job/'"$JOB_NAME"'/'"$BUILD_NUMBER"'."}' \
                    https://discord-webhook.itmc.io.vn/webhook/error-logs-to-development || true
                '''
            }
        }
        always {
      // Prune must run on the remote host because Jenkins agent has no sudo docker
      sshagent(credentials: swarmSshCredentials) {
        sh '''
          set -euxo pipefail
          echo "[Post] Remote image prune"
          ssh -o StrictHostKeyChecking=no ubuntu@"${SWARM_HOST}" "bash -s" <<'EOF'
            sudo docker image prune -af || true
EOF
        '''
      }
        }
    }
}

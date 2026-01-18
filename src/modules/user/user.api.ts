import { axiosInstance } from '@/lib/axios';

// Status Timeline Interface
export interface StatusTimeline {
  status: string;
  note: string;
  changedBy: string;
  changedByRole: string;
  changedAt: string;
}

// Request To Test Interface
export interface RequestToTest {
  id: string;
  type: string;
  status: string;
  courseId: string;
  studentId: string;
  targetLevel: string;
  note: string;
  attachmentUrls: string[];
  statusTimeline: StatusTimeline[];
  createdAt: string;
  updatedAt: string;
}

// Request To Test Request
export interface RequestToTestRequest {
  courseId: string;
  targetLevel: string;
  note?: string;
  attachmentUrls?: string[];
}

// Request to take a test
export const requestToTest = async (data: RequestToTestRequest): Promise<RequestToTest> => {
  try {
    const response = await axiosInstance.post('/ticket/request-test', data);
    return response.data.data;
  } catch (error: unknown) {
    const axiosError = error as { response?: { status: number } };
    if (axiosError.response?.status === 409) {
      throw new Error('Bạn đã gửi yêu cầu làm bài kiểm tra cho khóa học này trước đó');
    }
    throw error;
  }
};

// Sign Up Interface
export interface SignUpRequest {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
}

/**
 * Sign up for a new user account
 * POST /auth/sign-up
 * No bearer token required
 */
export const signUp = async (data: SignUpRequest): Promise<{ message: string }> => {
  const response = await axiosInstance.post('/auth/sign-up', data);
  return response.data.data;
};

import { Course } from "./types";

const mockCourses: Course[] = [
  {
    id: "1",
    title: "Next.js 15 & React 19 từ A-Z",
    description: "Khóa học toàn diện về Next.js và React mới nhất. Học cách xây dựng ứng dụng web hiện đại với các tính năng mới nhất của Next.js 15 và React 19.",
    headline: "Học Next.js và React từ cơ bản đến nâng cao",
    thumbnailId: "thumb1",
    createdBy: "user1",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-20T15:30:00Z",
    isPublic: true,
    tags: ["Next.js", "React", "TypeScript"],
    membersId: ["user1", "user2"],
    enrolledCount: 1234,
    viewCount: 5678,
    likeCount: 456,
    commentCount: 89,
    rating: 4.8,
    chapters: [
      {
        title: "Giới thiệu Next.js",
        description: "Tìm hiểu về Next.js và cách setup project",
        mediaIds: [
          {
            title: "Video giới thiệu",
            mediaId: "media1",
            duration: 600,
            order: 1,
            mediaType: "video"
          }
        ],
        totalDuration: 600,
        order: 1
      }
    ]
  },
  {
    id: "2",
    title: "TypeScript nâng cao trong dự án thực tế",
    description: "Học TypeScript từ cơ bản đến nâng cao với các dự án thực tế. Nắm vững type system, generics, decorators và các pattern phổ biến.",
    headline: "Master TypeScript với các project thực tế",
    thumbnailId: "thumb2",
    createdBy: "user2",
    createdAt: "2024-01-10T08:00:00Z",
    updatedAt: "2024-01-25T11:15:00Z",
    isPublic: true,
    tags: ["TypeScript", "JavaScript", "Programming"],
    membersId: ["user2", "user3"],
    enrolledCount: 856,
    viewCount: 4321,
    likeCount: 234,
    commentCount: 67,
    rating: 4.9,
    chapters: [
      {
        title: "TypeScript Fundamentals",
        description: "Cơ bản về TypeScript",
        mediaIds: [
          {
            title: "Bài giảng cơ bản",
            mediaId: "media2",
            duration: 900,
            order: 1,
            mediaType: "video"
          }
        ],
        totalDuration: 900,
        order: 1
      }
    ]
  },
  {
    id: "3",
    title: "Thiết kế UI hiện đại với Tailwind CSS v4",
    description: "Tạo giao diện đẹp và responsive với Tailwind CSS. Học cách sử dụng utility classes, components và các tính năng mới của v4.",
    headline: "Thiết kế UI đẹp với Tailwind CSS",
    thumbnailId: "thumb3",
    createdBy: "user3",
    createdAt: "2024-01-20T14:00:00Z",
    updatedAt: "2024-01-28T16:45:00Z",
    isPublic: true,
    tags: ["Tailwind CSS", "CSS", "UI Design"],
    membersId: ["user3"],
    enrolledCount: 567,
    viewCount: 2345,
    likeCount: 123,
    commentCount: 45,
    rating: 4.7,
    chapters: [
      {
        title: "Giới thiệu Tailwind",
        description: "Bắt đầu với Tailwind CSS",
        mediaIds: [
          {
            title: "Tutorial cơ bản",
            mediaId: "media3",
            duration: 450,
            order: 1,
            mediaType: "video"
          }
        ],
        totalDuration: 450,
        order: 1
      }
    ]
  },
  {
    id: "4",
    title: "Node.js & Express API Development",
    description: "Xây dựng RESTful API mạnh mẽ với Node.js và Express. Học về authentication, database integration và best practices.",
    headline: "Xây dựng API với Node.js và Express",
    thumbnailId: "thumb4",
    createdBy: "user4",
    createdAt: "2024-01-05T09:00:00Z",
    updatedAt: "2024-01-30T14:20:00Z",
    isPublic: true,
    tags: ["Node.js", "Express", "API", "MongoDB"],
    membersId: ["user4", "user5"],
    enrolledCount: 923,
    viewCount: 3456,
    likeCount: 345,
    commentCount: 78,
    rating: 4.6,
    chapters: [
      {
        title: "Setup Node.js Project",
        description: "Chuẩn bị môi trường phát triển",
        mediaIds: [
          {
            title: "Hướng dẫn setup",
            mediaId: "media4",
            duration: 300,
            order: 1,
            mediaType: "video"
          }
        ],
        totalDuration: 300,
        order: 1
      }
    ]
  },
  {
    id: "5",
    title: "React Native - Phát triển ứng dụng di động",
    description: "Tạo ứng dụng mobile đa nền tảng với React Native. Từ cơ bản đến nâng cao với navigation, state management và deployment.",
    headline: "Phát triển app mobile với React Native",
    thumbnailId: "thumb5",
    createdBy: "user5",
    createdAt: "2024-01-12T13:00:00Z",
    updatedAt: "2024-01-26T09:30:00Z",
    isPublic: true,
    tags: ["React Native", "Mobile", "iOS", "Android"],
    membersId: ["user5"],
    enrolledCount: 445,
    viewCount: 1234,
    likeCount: 89,
    commentCount: 34,
    rating: 4.5,
    chapters: [
      {
        title: "React Native Basics",
        description: "Cơ bản về React Native",
        mediaIds: [
          {
            title: "Bài giảng đầu tiên",
            mediaId: "media5",
            duration: 720,
            order: 1,
            mediaType: "video"
          }
        ],
        totalDuration: 720,
        order: 1
      }
    ]
  },
  {
    id: "6",
    title: "DevOps với Docker & Kubernetes",
    description: "Triển khai và quản lý ứng dụng với Docker containers và Kubernetes orchestration. CI/CD pipelines và monitoring.",
    headline: "DevOps với Docker và Kubernetes",
    thumbnailId: "thumb6",
    createdBy: "user6",
    createdAt: "2024-01-01T10:00:00Z",
    updatedAt: "2024-01-29T12:15:00Z",
    isPublic: true,
    tags: ["Docker", "Kubernetes", "DevOps", "CI/CD"],
    membersId: ["user6", "user7"],
    enrolledCount: 312,
    viewCount: 987,
    likeCount: 156,
    commentCount: 23,
    rating: 4.9,
    chapters: [
      {
        title: "Docker Fundamentals",
        description: "Học Docker từ đầu",
        mediaIds: [
          {
            title: "Giới thiệu Docker",
            mediaId: "media6",
            duration: 540,
            order: 1,
            mediaType: "video"
          }
        ],
        totalDuration: 540,
        order: 1
      }
    ]
  }
];

export default mockCourses;
import { Course } from "@/lib/types";

const mockCourses: Course[] = [
  {
    id: "1",
    title: "Next.js 15 & React 19 từ A-Z",
    description: "Khóa học toàn diện về Next.js và React mới nhất. Học cách xây dựng ứng dụng web hiện đại với các tính năng mới nhất của Next.js 15 và React 19.",
    category: "Frontend",
    level: "intermediate",
    price: 1299000,
    originalPrice: 1999000,
    thumbnail: "/courses/nextjs.jpg",
    instructor: {
      id: "inst1",
      name: "Nguyễn Văn A",
      avatar: "/avatars/instructor1.jpg"
    },
    duration: 2400,
    lessonsCount: 68,
    studentsCount: 1234,
    rating: 4.8,
    reviewsCount: 156,
    tags: ["Next.js", "React", "TypeScript"],
    status: "published",
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-20T15:30:00Z",
    publishedAt: "2024-01-18T09:00:00Z"
  },
  {
    id: "2",
    title: "TypeScript nâng cao trong dự án thực tế",
    description: "Học TypeScript từ cơ bản đến nâng cao với các dự án thực tế. Nắm vững type system, generics, decorators và các pattern phổ biến.",
    category: "Programming",
    level: "advanced",
    price: 999000,
    thumbnail: "/courses/typescript.jpg",
    instructor: {
      id: "inst2",
      name: "Trần Thị B",
      avatar: "/avatars/instructor2.jpg"
    },
    duration: 1800,
    lessonsCount: 45,
    studentsCount: 856,
    rating: 4.9,
    reviewsCount: 89,
    tags: ["TypeScript", "JavaScript", "Programming"],
    status: "published",
    createdAt: "2024-01-10T08:00:00Z",
    updatedAt: "2024-01-25T11:15:00Z",
    publishedAt: "2024-01-12T10:00:00Z"
  },
  {
    id: "3",
    title: "Thiết kế UI hiện đại với Tailwind CSS v4",
    description: "Tạo giao diện đẹp và responsive với Tailwind CSS. Học cách sử dụng utility classes, components và các tính năng mới của v4.",
    category: "UI/UX",
    level: "beginner",
    price: 799000,
    thumbnail: "/courses/tailwind.jpg",
    instructor: {
      id: "inst3",
      name: "Lê Văn C",
      avatar: "/avatars/instructor3.jpg"
    },
    duration: 1200,
    lessonsCount: 32,
    studentsCount: 567,
    rating: 4.7,
    reviewsCount: 67,
    tags: ["Tailwind CSS", "CSS", "UI Design"],
    status: "published",
    createdAt: "2024-01-20T14:00:00Z",
    updatedAt: "2024-01-28T16:45:00Z",
    publishedAt: "2024-01-22T10:00:00Z"
  },
  {
    id: "4",
    title: "Node.js & Express API Development",
    description: "Xây dựng RESTful API mạnh mẽ với Node.js và Express. Học về authentication, database integration và best practices.",
    category: "Backend",
    level: "intermediate",
    price: 1199000,
    originalPrice: 1599000,
    thumbnail: "/courses/nodejs.jpg",
    instructor: {
      id: "inst4",
      name: "Phạm Văn D",
      avatar: "/avatars/instructor4.jpg"
    },
    duration: 2100,
    lessonsCount: 55,
    studentsCount: 923,
    rating: 4.6,
    reviewsCount: 134,
    tags: ["Node.js", "Express", "API", "MongoDB"],
    status: "published",
    createdAt: "2024-01-05T09:00:00Z",
    updatedAt: "2024-01-30T14:20:00Z",
    publishedAt: "2024-01-08T11:00:00Z"
  },
  {
    id: "5",
    title: "React Native - Phát triển ứng dụng di động",
    description: "Tạo ứng dụng mobile đa nền tảng với React Native. Từ cơ bản đến nâng cao với navigation, state management và deployment.",
    category: "Mobile",
    level: "intermediate",
    price: 1399000,
    thumbnail: "/courses/react-native.jpg",
    instructor: {
      id: "inst5",
      name: "Hoàng Thị E",
      avatar: "/avatars/instructor5.jpg"
    },
    duration: 2700,
    lessonsCount: 72,
    studentsCount: 445,
    rating: 4.5,
    reviewsCount: 78,
    tags: ["React Native", "Mobile", "iOS", "Android"],
    status: "published",
    createdAt: "2024-01-12T13:00:00Z",
    updatedAt: "2024-01-26T09:30:00Z",
    publishedAt: "2024-01-15T16:00:00Z"
  },
  {
    id: "6",
    title: "DevOps với Docker & Kubernetes",
    description: "Triển khai và quản lý ứng dụng với Docker containers và Kubernetes orchestration. CI/CD pipelines và monitoring.",
    category: "DevOps",
    level: "advanced",
    price: 1599000,
    originalPrice: 2199000,
    thumbnail: "/courses/devops.jpg",
    instructor: {
      id: "inst6",
      name: "Vũ Văn F",
      avatar: "/avatars/instructor6.jpg"
    },
    duration: 3000,
    lessonsCount: 85,
    studentsCount: 312,
    rating: 4.9,
    reviewsCount: 45,
    tags: ["Docker", "Kubernetes", "DevOps", "CI/CD"],
    status: "published",
    createdAt: "2024-01-01T10:00:00Z",
    updatedAt: "2024-01-29T12:15:00Z",
    publishedAt: "2024-01-03T14:00:00Z"
  }
];

export default mockCourses;
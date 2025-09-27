import type { ApiLibraryDocument } from './types'

export const mockLibraryDocuments: ApiLibraryDocument[] = [
    {
        id: 'doc-1',
        title: 'Giới thiệu khóa học React',
        thumbnailId: 'thumb-1',
        description: 'Tài liệu giới thiệu về React cơ bản.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
        visible: true,
    },
    {
        id: 'doc-2',
        title: 'Hướng dẫn TypeScript',
        thumbnailId: null,
        description: 'Hướng dẫn sử dụng TypeScript trong dự án.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        visible: true,
    },
    {
        id: 'doc-3',
        title: 'Quản lý trạng thái với Redux',
        thumbnailId: 'thumb-3',
        description: 'Best practices sử dụng Redux Toolkit.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        visible: true,
    },
    {
        id: 'doc-4',
        title: 'Kỹ thuật tối ưu hiệu năng',
        thumbnailId: null,
        description: 'Mẹo và thủ thuật tối ưu ứng dụng web.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10).toISOString(),
        visible: false,
    },
    {
        id: 'doc-5',
        title: 'Triển khai ứng dụng Next.js',
        thumbnailId: 'thumb-5',
        description: 'Hướng dẫn deploy lên Vercel và Docker.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(),
        visible: true,
    },
    {
        id: 'doc-6',
        title: 'Bảo mật ứng dụng web',
        thumbnailId: 'thumb-6',
        description: 'Các kỹ thuật bảo mật cơ bản.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 365).toISOString(),
        visible: true,
    },
    {
        id: 'doc-7',
        title: 'Kiểm thử với Jest',
        thumbnailId: 'thumb-7',
        description: 'Hướng dẫn viết unit test với Jest.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
        visible: true,
    },
    {
        id: 'doc-8',
        title: 'Quản lý dự án với Git',
        thumbnailId: null,
        description: 'Các lệnh Git cơ bản và workflow hiệu quả.',
        updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
        visible: true,
    },
]

export default mockLibraryDocuments

import { axiosInstance } from "@/lib/axios";

export type AdminUser = {
  id: string;
  email: string;
  username: string;
  role: string;
  firstName?: string;
  lastName?: string;
  createdAt?: string;
};

export type GetUsersQuery = {
  page?: number;
  limit?: number;
  search?: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
};

export async function getUsers(params: GetUsersQuery = {}) {
  const res = await axiosInstance.get<PaginatedResponse<AdminUser>>("/admin/users", { params });
  return res;
}

export async function updateUserRole(userId: string, role: string) {
  const res = await axiosInstance.patch<AdminUser>(`/admin/users/${userId}/role`, { role });
  return res;
}

export async function deleteUser(userId: string) {
  const res = await axiosInstance.delete<{ message: string }>(`/admin/users/${userId}`);
  return res;
}
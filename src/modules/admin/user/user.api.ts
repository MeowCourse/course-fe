import { axiosInstance } from "@/lib/axios";

export type AdminUser = {
  id: string;
  email: string;
  username: string;
  role: string;
  firstName?: string;
  createdAt: string;
  updatedAt: string;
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

export type CreateUserPayload = {
  email: string;
  username: string;
  password: string;
  firstName?: string;
  role?: string;
};

export async function getUsers(params: GetUsersQuery = {}) {
  const res = await axiosInstance.get<AdminUser[]>("/admin/get-users-paginator", { params });
  return res;
}

export async function createUser(payload: CreateUserPayload) {
  const res = await axiosInstance.post<AdminUser>("/admin/users", payload);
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
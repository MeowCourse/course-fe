"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getUsers, type AdminUser, deleteUser, createUser } from "@/modules/admin/user/user.api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserTable, UserFilters, UserPagination, type UserFormData } from "@/modules/admin/user/components";
import { useForm } from "react-hook-form";

export default function AdminUserPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const limit = 10;

  const form = useForm<UserFormData>({
    defaultValues: {
      email: "",
      username: "",
      firstName: "",
      lastName: "",
      password: "",
      role: "user"
    }
  });

  const fetchUsers = useCallback(async (page: number, q: string) => {
    try {
      setLoading(true);
      const res = await getUsers({ page, limit, search: q });
      setUsers(res.data);
      // setTotalPages(Math.max(1, Math.ceil(res.data.total / limit)));
      setCurrentPage(page);
    } catch (error) {
      console.error(error);
      setUsers([]);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  }, [limit]);

  useEffect(() => {
    fetchUsers(1, "");
  }, [fetchUsers]);

  const filtered = useMemo(() => users, [users]);

  useEffect(() => {
    const t = setTimeout(() => fetchUsers(1, search), 250);
    return () => clearTimeout(t);
  }, [search, fetchUsers]);

  const handleDelete = async (userId: string) => {
    try {
      await deleteUser(userId);
      fetchUsers(currentPage, search);
    } catch (error) {
      console.error(error);
    }
  };

  // removed unused handleChangeRole

  const handleCreateUser = async (data: UserFormData) => {
    try {
      setLoading(true);
      await createUser(data);
      setDialogOpen(false);
      form.reset();
      fetchUsers(currentPage, search);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Quản lý người dùng</CardTitle>
        </CardHeader>
        <CardContent>
          <UserFilters
            search={search}
            onSearchChange={setSearch}
            onRefresh={() => fetchUsers(1, search)}
            loading={loading}
            dialogOpen={dialogOpen}
            onDialogOpenChange={setDialogOpen}
            form={form}
            onCreateUser={handleCreateUser}
          />

          <UserTable
            users={filtered}
            loading={loading}
            onDelete={handleDelete}
          />

          <UserPagination
            currentPage={currentPage}
            totalPages={totalPages}
            loading={loading}
            onPageChange={(page) => fetchUsers(page, search)}
          />
        </CardContent>
      </Card>
    </div>
  );
}

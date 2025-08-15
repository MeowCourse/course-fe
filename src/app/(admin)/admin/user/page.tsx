"use client";

import { useEffect, useMemo, useState } from "react";
import { getUsers, type AdminUser, updateUserRole, deleteUser } from "@/modules/admin/user/user.api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminUserPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await getUsers({ page: 1, limit: 20, search });
      setUsers(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    if (!search) return users;
    return users.filter((u) =>
      [u.email, u.username, u.firstName, u.lastName].filter(Boolean).some((v) => v!.toLowerCase().includes(search.toLowerCase()))
    );
  }, [users, search]);

  const handleChangeRole = async (userId: string, role: string) => {
    try {
      await updateUserRole(userId, role);
      await fetchUsers();
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (userId: string) => {
    try {
      await deleteUser(userId);
      setUsers((prev) => prev.filter((u) => u.id !== userId));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Quản lý người dùng</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-2 mb-4">
            <Input
              placeholder="Tìm kiếm theo email, username, tên..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Button onClick={fetchUsers} disabled={loading} variant="outline">
              Làm mới
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Email</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Họ tên</th>
                  <th className="py-2">Role</th>
                  <th className="py-2">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} className="border-b">
                    <td className="py-2">{u.email}</td>
                    <td className="py-2">{u.username}</td>
                    <td className="py-2">{[u.firstName, u.lastName].filter(Boolean).join(" ")}</td>
                    <td className="py-2 capitalize">{u.role}</td>
                    <td className="py-2">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => handleChangeRole(u.id, u.role === "admin" ? "user" : "admin")}>
                          Chuyển thành {u.role === "admin" ? "user" : "admin"}
                        </Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(u.id)}>
                          Xóa
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
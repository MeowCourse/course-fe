"use client";

import { useEffect, useMemo, useState } from "react";
import { getUsers, type AdminUser, updateUserRole, deleteUser } from "@/modules/admin/user/user.api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { MoreHorizontal } from "lucide-react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

export default function AdminUserPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 10;

  const fetchUsers = async (page = currentPage, q = search) => {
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
  };

  useEffect(() => {
    fetchUsers(1);
  }, []);

  const filtered = useMemo(() => users, [users]);

  useEffect(() => {
    const t = setTimeout(() => fetchUsers(1, search), 250);
    return () => clearTimeout(t);
  }, [search]);

  const handleDelete = async (userId: string) => {
    try {
      await deleteUser(userId);
      fetchUsers(currentPage);
    } catch (error) {
      console.error(error);
    }
  };

  const handleChangeRole = async (userId: string, role: string) => {
    try {
      await updateUserRole(userId, role);
      fetchUsers(currentPage);
    } catch (error) {
      console.error(error);
    }
  };

  const getPageItems = (page: number, total: number) => {
    const nums: (number | "...")[] = [];
    const add = (n: number | "...") => nums.push(n);
    const windowSize = 1;

    if (total <= 7) {
      for (let i = 1; i <= total; i++) add(i);
      return nums;
    }

    add(1);
    if (page > 2 + windowSize) add("...");

    const start = Math.max(2, page - windowSize);
    const end = Math.min(total - 1, page + windowSize);
    for (let i = start; i <= end; i++) add(i);

    if (page < total - (1 + windowSize)) add("...");
    add(total);

    return nums;
  };

  const pageItems = getPageItems(currentPage, totalPages);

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
            <Button onClick={() => fetchUsers(1)} disabled={loading} variant="outline">
              Làm mới
            </Button>
            <div className="ml-auto text-sm text-muted-foreground">
              Trang {currentPage}/{totalPages}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left border-b">
                  <th className="py-2">Email</th>
                  <th className="py-2">Username</th>
                  <th className="py-2">Tên</th>
                  <th className="py-2">Role</th>
                  <th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u) => (
                  <tr key={u.id} className="border-b">
                    <td className="py-2">{u.email}</td>
                    <td className="py-2">{u.username}</td>
                    <td className="py-2">{u.firstName}</td>
                    <td className="py-2 capitalize">{u.role}</td>
                    <td className="py-2 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            className="cursor-pointer data-[state=open]:bg-muted text-muted-foreground flex size-8"
                            size="icon"
                          >
                            <MoreHorizontal className="size-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => {}}>
                            Sửa thông tin
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() => handleDelete(u.id)}
                          >
                            Xóa
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
                {filtered.length === 0 && !loading && (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-muted-foreground">
                      Không có dữ liệu
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-center">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage > 1 && !loading) fetchUsers(currentPage - 1);
                    }}
                  />
                </PaginationItem>

                {pageItems.map((it, idx) =>
                  it === "..." ? (
                    <PaginationItem key={`e-${idx}`}>
                      <PaginationEllipsis />
                    </PaginationItem>
                  ) : (
                    <PaginationItem key={it}>
                      <PaginationLink
                        href="#"
                        isActive={it === currentPage}
                        onClick={(e) => {
                          e.preventDefault();
                          if (it !== currentPage && !loading) fetchUsers(it as number);
                        }}
                      >
                        {it}
                      </PaginationLink>
                    </PaginationItem>
                  )
                )}

                <PaginationItem>
                  <PaginationNext
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      if (currentPage < totalPages && !loading) fetchUsers(currentPage + 1);
                    }}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

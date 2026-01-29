"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { getUsers, type AdminUser, deleteUser, createUser, getTickets, type Ticket } from "@/modules/admin/user/user.api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UserTable, UserFilters, UserPagination, type UserFormData } from "@/modules/admin/user/components";
import { useForm } from "react-hook-form";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { RefreshCw, Calendar, User, BookOpen, Target, Users } from "lucide-react";

export default function AdminUserPage() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("users");
  const [ticketsLoading, setTicketsLoading] = useState(false);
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

  const fetchTickets = useCallback(async () => {
    try {
      setTicketsLoading(true);
      // For now, show all request to test tickets
      // In production, might want to add filtering options
      const allTickets = await getTickets({
        type: "REQUEST_TEST"
      });
      console.log("Fetched tickets:", allTickets);
      setTickets(Array.isArray(allTickets) ? allTickets : []);
    } catch (error) {
      console.error("Failed to fetch tickets:", error);
      setTickets([]);
    } finally {
      setTicketsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "requests") {
      fetchTickets();
    }
  }, [activeTab, fetchTickets]);

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Quản lý</CardTitle>
            <div className="flex gap-2">
              <Button
                variant={activeTab === "users" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab("users")}
              >
                <Users className="h-4 w-4 mr-2" />
                Người dùng
              </Button>
              <Button
                variant={activeTab === "requests" ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveTab("requests")}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Request To Test
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {activeTab === "users" ? (
            <div className="space-y-4">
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
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Danh sách Request To Test</h3>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={fetchTickets}
                  disabled={ticketsLoading}
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Làm mới
                </Button>
              </div>

              {ticketsLoading ? (
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : tickets.length === 0 ? (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">Không có request to test nào</p>
                </div>
              ) : (
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Học viên</TableHead>
                        <TableHead>Khóa học</TableHead>
                        <TableHead>Mục tiêu</TableHead>
                        <TableHead>Trạng thái</TableHead>
                        <TableHead>Ngày tạo</TableHead>
                        <TableHead>Ghi chú</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {tickets.map((ticket) => (
                        <TableRow key={ticket.id}>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <User className="h-4 w-4 text-muted-foreground" />
                              <span className="font-medium truncate">{ticket.studentId}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <BookOpen className="h-4 w-4 text-muted-foreground" />
                              <span className="truncate">{ticket.courseId}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Target className="h-4 w-4 text-muted-foreground" />
                              <Badge variant="outline">{ticket.targetLevel}</Badge>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={ticket.status === "requested" ? "secondary" : "default"}
                              className="capitalize"
                            >
                              {ticket.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Calendar className="h-4 w-4" />
                              {new Date(ticket.createdAt).toLocaleDateString("vi-VN")}
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className="text-sm truncate max-w-xs">{ticket.note || "-"}</span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

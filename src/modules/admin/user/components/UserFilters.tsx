"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { UserForm, UserFormData } from "./UserForm";
import { UseFormReturn } from "react-hook-form";

interface UserFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  onRefresh: () => void;
  loading: boolean;
  dialogOpen: boolean;
  onDialogOpenChange: (open: boolean) => void;
  form: UseFormReturn<UserFormData>;
  onCreateUser: (data: UserFormData) => void;
}

export function UserFilters({
  search,
  onSearchChange,
  onRefresh,
  loading,
  dialogOpen,
  onDialogOpenChange,
  form,
  onCreateUser
}: UserFiltersProps) {
  return (
    <div className="flex items-center gap-2 mb-4">
      <Input
        placeholder="Tìm kiếm theo email, username, tên..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <Button onClick={onRefresh} disabled={loading} variant="outline">
        Làm mới
      </Button>
      <Dialog open={dialogOpen} onOpenChange={onDialogOpenChange}>
        <DialogTrigger asChild>
          <Button className="whitespace-nowrap">
            Thêm người dùng
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Thêm người dùng mới</DialogTitle>
            <DialogDescription>
              Điền thông tin người dùng mới vào form dưới đây
            </DialogDescription>
          </DialogHeader>
          <UserForm 
            form={form} 
            onSubmit={onCreateUser} 
            loading={loading} 
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
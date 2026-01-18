"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DialogFooter } from "@/components/ui/dialog";
import { UseFormReturn } from "react-hook-form";

interface UserFormData {
  email: string;
  username: string;
  firstName: string;
  lastName: string;
  password: string;
  role: string;
}

interface UserFormProps {
  form: UseFormReturn<UserFormData>;
  onSubmit: (data: UserFormData) => void;
  loading: boolean;
}

export function UserForm({ form, onSubmit, loading }: UserFormProps) {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            {...form.register("email", { required: true })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="username">Username</Label>
          <Input
            id="username"
            {...form.register("username", { required: true })}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="firstName">Tên</Label>
            <Input
              id="firstName"
              {...form.register("firstName", { required: true })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="lastName">Họ</Label>
            <Input
              id="lastName"
              {...form.register("lastName", { required: true })}
            />
          </div>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="password">Mật khẩu</Label>
          <Input
            id="password"
            type="password"
            {...form.register("password", { required: true })}
          />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="role">Vai trò</Label>
          <Select
            onValueChange={(value) => form.setValue("role", value)}
            defaultValue={form.getValues("role")}
          >
            <SelectTrigger>
              <SelectValue placeholder="Chọn vai trò" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="user">User</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <DialogFooter>
        <Button type="submit" disabled={loading}>
          Tạo người dùng
        </Button>
      </DialogFooter>
    </form>
  );
}

export type { UserFormData };
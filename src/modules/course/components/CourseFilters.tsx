"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface CourseFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  filterPublic: string;
  onPublicChange: (value: string) => void;
  filterCreatedBy: string;
  onCreatedByChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
}

const sortOptions = [
  { value: "newest", label: "Mới nhất" },
  { value: "popular", label: "Phổ biến" },
  { value: "rating", label: "Đánh giá cao" },
  { value: "enrolled", label: "Số học viên" },
  { value: "views", label: "Lượt xem" }
];

export function CourseFilters({
  searchTerm,
  onSearchChange,
  filterPublic,
  onPublicChange,
  filterCreatedBy,
  onCreatedByChange,
  sortBy,
  onSortChange,
}: CourseFiltersProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Tìm kiếm khóa học, người tạo..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-10"
        />
      </div>
      <Select value={filterPublic} onValueChange={onPublicChange}>
        <SelectTrigger>
          <SelectValue placeholder="Quyền riêng tư" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tất cả</SelectItem>
          <SelectItem value="public">Công khai</SelectItem>
          <SelectItem value="private">Riêng tư</SelectItem>
        </SelectContent>
      </Select>
      <Select value={filterCreatedBy} onValueChange={onCreatedByChange}>
        <SelectTrigger>
          <SelectValue placeholder="Người tạo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Tất cả</SelectItem>
          <SelectItem value="user1">Nguyễn Văn A</SelectItem>
          <SelectItem value="user2">Trần Thị B</SelectItem>
          <SelectItem value="user3">Lê Văn C</SelectItem>
          <SelectItem value="user4">Phạm Văn D</SelectItem>
          <SelectItem value="user5">Hoàng Thị E</SelectItem>
          <SelectItem value="user6">Vũ Văn F</SelectItem>
        </SelectContent>
      </Select>
      <Select value={sortBy} onValueChange={onSortChange}>
        <SelectTrigger>
          <SelectValue placeholder="Sắp xếp" />
        </SelectTrigger>
        <SelectContent>
          {sortOptions.map(option => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
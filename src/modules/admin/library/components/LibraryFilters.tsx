'use client';

import { useState } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

export interface LibraryFilters {
  search: string;
  status: 'all' | 'complete' | 'incomplete';
  sortBy: 'newest' | 'oldest' | 'title';
}

interface LibraryFiltersProps {
  filters: LibraryFilters;
  onFiltersChange: (filters: LibraryFilters) => void;
  totalCount?: number;
}

export default function LibraryFilters({ 
  filters, 
  onFiltersChange, 
  totalCount = 0 
}: LibraryFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  const updateFilter = (key: keyof LibraryFilters, value: string) => {
    onFiltersChange({
      ...filters,
      [key]: value,
    });
  };

  const resetFilters = () => {
    onFiltersChange({
      search: '',
      status: 'all',
      sortBy: 'newest',
    });
    setShowAdvanced(false);
  };

  const hasActiveFilters = filters.search || filters.status !== 'all' || filters.sortBy !== 'newest';

  return (
    <div className="space-y-4">
      {/* Search and basic controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Tìm kiếm theo tiêu đề hoặc mô tả..."
            value={filters.search}
            onChange={(e) => updateFilter('search', e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
          >
            <Filter className="h-4 w-4 mr-2" />
            Bộ lọc
          </Button>
          
          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={resetFilters}
            >
              <X className="h-4 w-4 mr-2" />
              Xóa bộ lọc
            </Button>
          )}
        </div>
      </div>

      {/* Advanced filters */}
      {showAdvanced && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
          <div className="space-y-2">
            <label className="text-sm font-medium">Trạng thái</label>
            <Select
              value={filters.status}
              onValueChange={(value) => updateFilter('status', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tất cả</SelectItem>
                <SelectItem value="complete">Hoàn thiện (có cả thumbnail và PDF)</SelectItem>
                <SelectItem value="incomplete">Chưa hoàn thiện</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Sắp xếp theo</label>
            <Select
              value={filters.sortBy}
              onValueChange={(value) => updateFilter('sortBy', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Mới nhất</SelectItem>
                <SelectItem value="oldest">Cũ nhất</SelectItem>
                <SelectItem value="title">Tên A-Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      )}

      {/* Active filters and results count */}
      <div className="flex flex-wrap items-center gap-2">
        {filters.search && (
          <Badge variant="secondary" className="gap-1">
            Tìm kiếm: &quot;{filters.search}&quot;
            <X 
              className="h-3 w-3 cursor-pointer" 
              onClick={() => updateFilter('search', '')}
            />
          </Badge>
        )}
        
        {filters.status !== 'all' && (
          <Badge variant="secondary" className="gap-1">
            Trạng thái: {filters.status === 'complete' ? 'Hoàn thiện' : 'Chưa hoàn thiện'}
            <X 
              className="h-3 w-3 cursor-pointer" 
              onClick={() => updateFilter('status', 'all')}
            />
          </Badge>
        )}
        
        {filters.sortBy !== 'newest' && (
          <Badge variant="secondary" className="gap-1">
            Sắp xếp: {filters.sortBy === 'oldest' ? 'Cũ nhất' : 'Tên A-Z'}
            <X 
              className="h-3 w-3 cursor-pointer" 
              onClick={() => updateFilter('sortBy', 'newest')}
            />
          </Badge>
        )}
        
        <div className="ml-auto text-sm text-gray-500">
          Tìm thấy {totalCount} kết quả
        </div>
      </div>
    </div>
  );
}
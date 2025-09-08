'use client';

import { LibraryEntry } from '../library.api';
import { LibraryActionButtons } from './LibraryActionButtons';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';
import Image from 'next/image';

interface LibraryTableProps {
  entries: LibraryEntry[];
  onUpdate?: () => void;
}

export function LibraryTable({ entries, onUpdate }: LibraryTableProps) {
  const formatDate = (dateString: string) => {
    try {
      return formatDistanceToNow(new Date(dateString), {
        addSuffix: true,
        locale: vi,
      });
    } catch {
      return 'Không xác định';
    }
  };

  if (entries.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">Chưa có thư viện nào được tạo</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Thumbnail</TableHead>
            <TableHead>Tiêu đề</TableHead>
            <TableHead>Trạng thái</TableHead>
            <TableHead>Ngày tạo</TableHead>
            <TableHead className="text-right">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => (
            <TableRow key={entry.id}>
              <TableCell>
                {entry.thumbnailId ? (
                  <Image
                    src={`https://c.taskracer.id.vn/storage/get/${entry.thumbnailId}`}
                    alt={entry.title}
                    className="w-12 h-12 object-cover rounded-md"
                    width={48}
                    height={48}
                  />
                ) : (
                  <div className="w-12 h-12 bg-gray-200 rounded-md flex items-center justify-center">
                    <span className="text-xs text-gray-500">No img</span>
                  </div>
                )}
              </TableCell>
              <TableCell className="font-medium">
                <div className="max-w-[200px] truncate" title={entry.title}>
                  {entry.title}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1">
                  <Badge variant={entry.thumbnailId ? 'default' : 'secondary'}>
                    {entry.thumbnailId ? 'Có thumbnail' : 'Chưa có thumbnail'}
                  </Badge>
                  <Badge variant={'secondary'}>
                    Chưa có PDF
                  </Badge>
                </div>
              </TableCell>
              <TableCell className="text-sm text-gray-500">
                {formatDate(entry.createdAt)}
              </TableCell>
              <TableCell>
                <LibraryActionButtons
                  entry={entry}
                  onUpdate={onUpdate}
                  onDelete={onUpdate}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
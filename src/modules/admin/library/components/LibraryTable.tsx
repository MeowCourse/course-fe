
"use client";

import type { AdminLibraryEntry } from "../schema";
import { LibraryActionButtons } from "./LibraryActionButtons";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useImageLoader } from "@/hooks/useImageLoader";

interface LibraryTableProps {
  entries: AdminLibraryEntry[];
  onUpdate?: () => void;
}

export function LibraryTable({ entries, onUpdate }: LibraryTableProps) {
  const router = useRouter();
  const thumbnailIds = entries.map(entry => entry.thumbnailId).filter(Boolean) as string[];
  const imageUrls = useImageLoader(thumbnailIds);

  const handleRowClick = (libraryId: string) => {
    router.push(`/admin/library/${libraryId}/documents`);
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
            <TableHead className="text-right">Thao tác</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {entries.map((entry) => (
            <TableRow
              key={entry.id}
              className="cursor-pointer hover:bg-gray-50"
              onClick={() => handleRowClick(entry.id)}
            >
              <TableCell>
                {entry.thumbnailId && imageUrls[entry.thumbnailId] ? (
                  <Image
                    src={imageUrls[entry.thumbnailId]}
                    alt={entry.title}
                    className="w-12 h-12 object-cover rounded-md"
                    width={48}
                    height={48}
                  />
                ) : entry.thumbnailId ? (
                  <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center">
                    <span className="text-xs text-gray-500">Loading...</span>
                  </div>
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
              <TableCell onClick={(e) => e.stopPropagation()}>
                <LibraryActionButtons entry={entry} onDelete={onUpdate} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

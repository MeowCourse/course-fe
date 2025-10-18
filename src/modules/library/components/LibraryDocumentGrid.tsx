import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { FileMetadata } from '../types';

interface LibraryDocumentGridProps {
  libraryId: string;
  filesMetadata: FileMetadata[];
  imageUrls: Record<string, string>;
}

export function LibraryDocumentGrid({ libraryId, filesMetadata, imageUrls }: LibraryDocumentGridProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filesMetadata.map((file: FileMetadata, index: number) => {
        const imageUrl = file.thumbnailId ? imageUrls[file.thumbnailId] : imageUrls[file.id];

        return (
          <motion.a
            href={`/library/${libraryId}/${file.id}`}
            key={file.id || index}
            className="block"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <Card className="flex flex-col h-full hover:shadow-lg transition-shadow group cursor-pointer">
              <CardHeader>
                <CardTitle className="text-sm line-clamp-2 group-hover:text-primary transition-colors">
                  Tài liệu #{index + 1}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col justify-between">
                <div className="aspect-video bg-muted rounded-md overflow-hidden flex items-center justify-center mb-4">
                  {imageUrl && imageUrl !== 'error' ? (
                    <Image
                      src={imageUrl}
                      alt={`Tài liệu ${index + 1}`}
                      width={300}
                      height={200}
                      className="w-full h-full object-cover"
                    />
                  ) : (file.thumbnailId || file.mimeType === 'application/pdf') ? (
                    <p className="text-xs text-muted-foreground">
                      {imageUrl === 'error' ? 'Lỗi ảnh' : 'Đang tải...'}
                    </p>
                  ) : (
                    <FileText className="h-8 w-8 text-muted-foreground" />
                  )}
                </div>
              </CardContent>
            </Card>
          </motion.a>
        );
      })}
    </div>
  );
}
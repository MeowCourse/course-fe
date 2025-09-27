"use client"

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { FileText } from 'lucide-react'
import type { ApiLibraryDocument } from '../types'

type Props = {
  library: ApiLibraryDocument
  imageUrls: Record<string, string>
}

export default function LibraryCard({ library, imageUrls }: Props) {
  const imageUrl = library.thumbnailId ? imageUrls[library.thumbnailId] : null

    return (
        <motion.a
            href={`/library/${library.id}`}
            className="block m-0 p-0"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
        >
                <Card className="hover:shadow-lg transition-shadow group cursor-pointer h-full p-0 pb-4">
            <CardContent className="p-0">
                <div className="aspect-video bg-muted rounded-t-md overflow-hidden flex items-center justify-center">
                    {imageUrl && imageUrl !== 'error' ? (
                        <div className="w-full h-[480px] relative">
                            <Image
                                src={imageUrl}
                                alt={library.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 800px"
                            />
                        </div>
                    ) : (
                        <div className="w-full h-[480px] flex items-center justify-center">
                            <FileText className="h-10 w-10 text-muted-foreground" />
                        </div>
                    )}
                </div>
            </CardContent>

            <CardHeader className="p-0">
                <CardTitle className="text-base text-center line-clamp-2 group-hover:text-primary transition-colors">
                    {library.title}
                </CardTitle>
            </CardHeader>
        </Card>
        </motion.a>
  )
}

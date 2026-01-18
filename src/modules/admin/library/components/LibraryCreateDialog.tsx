'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Plus, Upload, X } from 'lucide-react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { createLibraryEntry, CreateLibraryRequest } from '../library.api';
import { uploadFile } from '@/lib/storage.api';
import { toast } from 'sonner';

const createLibrarySchema = z.object({
  title: z.string().min(1, 'Tiêu đề là bắt buộc'),
  thumbnailId: z.string().optional(),
  visible: z.boolean(),
});

type CreateLibraryFormData = {
  title: string;
  thumbnailId?: string;
  visible: boolean;
};

interface LibraryCreateDialogProps {
  onSuccess?: () => void;
}

export function LibraryCreateDialog({ onSuccess }: LibraryCreateDialogProps) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>('');
  const [isUploadingThumbnail, setIsUploadingThumbnail] = useState(false);

  const form = useForm<CreateLibraryFormData>({
    resolver: zodResolver(createLibrarySchema),
    defaultValues: {
      title: "",
      visible: true,
      thumbnailId: undefined
    },
  });
  
  const handleThumbnailChange = async (file: File | undefined) => {
    if (file) {
      try {
        setIsUploadingThumbnail(true);
        
        // Show preview immediately
        const reader = new FileReader();
        reader.onload = (e) => {
          setThumbnailPreview(e.target?.result as string);
        };
        reader.readAsDataURL(file);
        
        // Upload file to storage
        const uploadResponse = await uploadFile(file);
        console.log('Upload response:', uploadResponse);
        form.setValue('thumbnailId', uploadResponse.objectKey);
        console.log('Form values:', form.getValues());
        toast.success('Upload thumbnail thành công!');
      } catch (error) {
        toast.error('Có lỗi xảy ra khi upload thumbnail');
        console.error('Error uploading thumbnail:', error);
        setThumbnailPreview(null);
        form.setValue('thumbnailId', '');
      } finally {
        setIsUploadingThumbnail(false);
      }
    } else {
      setThumbnailPreview(null);
      form.setValue('thumbnailId', undefined);
    }
  };

  const onSubmit = async (data: CreateLibraryFormData) => {
    try {
      setIsLoading(true);
      
      // Validate thumbnailId is present
      if (!data.thumbnailId) {
        toast.error('Vui lòng upload thumbnail trước khi tạo thư viện');
        return;
      }
      
      const requestData: CreateLibraryRequest = {
        title: data.title,
        thumbnailId: data.thumbnailId,
        visible: data.visible,
      };
      
      console.log('Creating library with data:', requestData);
      await createLibraryEntry(requestData);
      toast.success('Tạo thư viện thành công!');
      form.reset();
      setThumbnailPreview(null);
      setOpen(false);
      onSuccess?.();
    } catch (error) {
      toast.error('Có lỗi xảy ra khi tạo thư viện');
      console.error('Error creating library:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    form.reset();
    setThumbnailPreview(null);
  };

  return (
    <Dialog open={open} onOpenChange={(newOpen) => {
      setOpen(newOpen);
      if (!newOpen) {
        resetForm();
      }
    }}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Tạo thư viện mới
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Tạo thư viện mới</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Tiêu đề *</FormLabel>
                  <FormControl>
                    <Input placeholder="Nhập tiêu đề thư viện" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="thumbnailId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Thumbnail</FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      {/* Hiển thị input upload chỉ khi KHÔNG có preview */}
                      {!field.value && (
                        <div className="flex items-center justify-center w-full">
                          <label
                            htmlFor="thumbnail-input"
                            className={`flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 ${
                              isUploadingThumbnail ? 'opacity-50 cursor-not-allowed' : ''
                            }`}
                          >
                            <div className="flex flex-col items-center justify-center pt-5 pb-6">
                              <Upload className="w-8 h-8 mb-4 text-gray-500" />
                              <p className="mb-2 text-sm text-gray-500">
                                <span className="font-semibold">
                                  {isUploadingThumbnail ? 'Đang upload...' : 'Click để upload'}
                                </span>{' '}
                                thumbnail
                              </p>
                              <p className="text-xs text-gray-500">PNG, JPG (MAX. 5MB)</p>
                            </div>
                          </label>

                          <Input
                            id="thumbnail-input"
                            type="file"
                            className="hidden"
                            accept="image/*"
                            disabled={isUploadingThumbnail}
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              handleThumbnailChange(file);
                              e.currentTarget.value = '';
                            }}
                          />
                        </div>
                      )}

                      {/* Hiển thị preview khi có ảnh */}
                      {field.value && (
                        <div className="relative">
                          <Image
                            src={thumbnailPreview || ''}
                            alt="Thumbnail preview"
                            className="w-full h-32 object-cover rounded-lg"
                            width={320}
                            height={128}
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute top-2 right-2"
                            onClick={() => handleThumbnailChange(undefined)}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      )}   
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="visible"
              render={({ field }) => (
                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                  <div className="space-y-0.5">
                    <FormLabel className="text-base">Công khai</FormLabel>
                    <FormMessage />
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />

            <div className="flex justify-end space-x-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
                disabled={isLoading}
              >
                Hủy
              </Button>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? 'Đang tạo...' : 'Tạo thư viện'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
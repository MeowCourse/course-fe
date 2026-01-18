"use client";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface CoursePaginationProps {
  currentPage: number;
  totalPages: number;
  loading: boolean;
  onPageChange: (page: number) => void;
}

export function CoursePagination({ currentPage, totalPages, loading, onPageChange }: CoursePaginationProps) {
  const getPageItems = (page: number, total: number) => {
    const nums: (number | "...")[] = [];
    const add = (n: number | "...") => nums.push(n);
    const windowSize = 1;

    if (total <= 7) {
      for (let i = 1; i <= total; i++) add(i);
      return nums;
    }

    add(1);
    if (page > 2 + windowSize) add("...");

    const start = Math.max(2, page - windowSize);
    const end = Math.min(total - 1, page + windowSize);
    for (let i = start; i <= end; i++) add(i);

    if (page < total - (1 + windowSize)) add("...");
    add(total);

    return nums;
  };

  const pageItems = getPageItems(currentPage, totalPages);

  return (
    <div className="mt-4 flex justify-center">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage > 1 && !loading) onPageChange(currentPage - 1);
              }}
            />
          </PaginationItem>

          {pageItems.map((it, idx) =>
            it === "..." ? (
              <PaginationItem key={`e-${idx}`}>
                <PaginationEllipsis />
              </PaginationItem>
            ) : (
              <PaginationItem key={it}>
                <PaginationLink
                  href="#"
                  isActive={it === currentPage}
                  onClick={(e) => {
                    e.preventDefault();
                    if (it !== currentPage && !loading) onPageChange(it as number);
                  }}
                >
                  {it}
                </PaginationLink>
              </PaginationItem>
            )
          )}

          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => {
                e.preventDefault();
                if (currentPage < totalPages && !loading) onPageChange(currentPage + 1);
              }}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
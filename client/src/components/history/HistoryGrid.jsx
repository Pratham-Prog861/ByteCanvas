import { useMemo } from "react";

import { useImageStore } from "@/store/imageStore";
import ImageGrid from "@/components/home/ImageGrid";
import EmptyState from "@/components/shared/EmptyState";
import ErrorState from "@/components/shared/ErrorState";
import Loader from "@/components/shared/Loader";
import { Button } from "@/components/ui/button";

function HistoryGrid({ onRetry }) {
  const images = useImageStore((state) => state.images);
  const total = useImageStore((state) => state.total);
  const page = useImageStore((state) => state.page);
  const pageSize = useImageStore((state) => state.pageSize);
  const isLoading = useImageStore((state) => state.isLoading);
  const error = useImageStore((state) => state.error);
  const setPage = useImageStore((state) => state.setPage);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(total / pageSize)),
    [pageSize, total],
  );

  return (
    <section className="space-y-4">
      {isLoading ? <Loader rows={6} /> : null}

      {!isLoading && error ? (
        <ErrorState message={error} onRetry={onRetry} />
      ) : null}

      {!isLoading && !error && !images.length ? (
        <EmptyState
          title="No matching images"
          description="Try another prompt keyword or clear your date filters."
        />
      ) : null}

      {!isLoading && !error && images.length ? (
        <ImageGrid images={images} />
      ) : null}

      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </p>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}

export default HistoryGrid;

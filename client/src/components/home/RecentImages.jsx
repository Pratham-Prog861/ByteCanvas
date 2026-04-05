import { Link } from "react-router-dom";
import { ArrowRightIcon } from "lucide-react";

import ImageGrid from "@/components/home/ImageGrid";
import EmptyState from "@/components/shared/EmptyState";
import { Button } from "@/components/ui/button";

function RecentImages({ images }) {
  return (
    <section className="space-y-8">
      {images.length ? (
        <>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight font-heading">
                Recent Creations
              </h2>
              <p className="text-sm text-muted-foreground">
                Your latest generated visuals
              </p>
            </div>
            <Button asChild variant="outline" className="border-white/10 bg-white/5 hover:bg-white/10">
              <Link to="/history">
                View All
                <ArrowRightIcon className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <ImageGrid images={images} />
        </>
      ) : (
        <EmptyState
          title="No images yet"
          description="Start creating by entering a prompt below."
        />
      )}
    </section>
  );
}

export default RecentImages;

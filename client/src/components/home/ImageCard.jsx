import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DownloadIcon, Trash2Icon, ExternalLinkIcon, Maximize2Icon } from "lucide-react";

import { deleteImage } from "@/lib/api";
import { downloadFromUrl, formatDateTime, truncateText } from "@/lib/utils";
import { useImageStore } from "@/store/imageStore";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

function ImageCard({ image }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();
  const removeImage = useImageStore((state) => state.removeImage);
  const setError = useImageStore((state) => state.setError);

  async function handleDelete() {
    try {
      setIsDeleting(true);
      await deleteImage(image.id);
      removeImage(image.id);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Delete failed");
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-500 hover:bg-white/10 hover:border-primary/30">
      <div 
        className="aspect-square cursor-pointer overflow-hidden"
        onClick={() => navigate(`/image/${image.id}`)}
      >
        <img
          src={image.image_url}
          alt={image.prompt}
          className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:brightness-110"
          loading="lazy"
        />
      </div>
      
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 transition-all duration-300 group-hover:opacity-100">
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-3">
          <p className="text-sm text-white/90 line-clamp-2 font-medium">
            {truncateText(image.prompt, 80)}
          </p>
          <p className="text-xs text-white/50">
            {formatDateTime(image.created_at)}
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon-sm"
              className="h-9 w-9 border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur transition-all duration-300 hover:scale-110"
              onClick={(e) => {
                e.stopPropagation();
                downloadFromUrl(image.image_url, `${image.id}.png`);
              }}
            >
              <DownloadIcon className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              className="h-9 w-9 border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur transition-all duration-300 hover:scale-110"
              onClick={(e) => {
                e.stopPropagation();
                window.open(image.image_url, '_blank');
              }}
            >
              <Maximize2Icon className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon-sm"
              className="h-9 w-9 border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur transition-all duration-300 hover:scale-110"
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/image/${image.id}`);
              }}
            >
              <ExternalLinkIcon className="h-4 w-4" />
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  variant="outline"
                  size="icon-sm"
                  className="h-9 w-9 border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur transition-all duration-300 hover:scale-110"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Trash2Icon className="h-4 w-4" />
                </Button>
              </DialogTrigger>
              <DialogContent className="border-white/10 bg-card">
                <DialogHeader>
                  <DialogTitle>Delete image?</DialogTitle>
                  <DialogDescription>
                    This removes the image from your history and storage. This action cannot be undone.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <Button
                    variant="destructive"
                    disabled={isDeleting}
                    onClick={handleDelete}
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </div>

      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <Button
          variant="ghost"
          size="icon-sm"
          className="h-8 w-8 bg-black/50 text-white hover:bg-black/70 backdrop-blur transition-all duration-300 hover:scale-110"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/image/${image.id}`);
          }}
        >
          <Maximize2Icon className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default ImageCard;

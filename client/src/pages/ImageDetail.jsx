import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeftIcon, DownloadIcon, Trash2Icon } from "lucide-react";

import { getImage, deleteImage } from "@/lib/api";
import { downloadFromUrl, formatDateTime } from "@/lib/utils";
import { useImageStore } from "@/store/imageStore";
import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";

function ImageDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const removeImage = useImageStore((state) => state.removeImage);

  useEffect(() => {
    async function fetchImage() {
      try {
        setIsLoading(true);
        const data = await getImage(id);
        setImage(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load image");
      } finally {
        setIsLoading(false);
      }
    }
    fetchImage();
  }, [id]);

  async function handleDelete() {
    try {
      setIsDeleting(true);
      await deleteImage(id);
      removeImage(id);
      navigate("/history");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setIsDeleting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="noise-overlay min-h-screen">
        <Container>
          <div className="py-10 space-y-6">
            <Skeleton className="h-10 w-24" />
            <div className="grid gap-6 lg:grid-cols-2">
              <Skeleton className="h-[500px] rounded-2xl" />
              <Skeleton className="h-[500px] rounded-2xl" />
            </div>
          </div>
        </Container>
      </div>
    );
  }

  if (error || !image) {
    return (
      <div className="noise-overlay min-h-screen">
        <Container>
          <div className="py-10 space-y-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate(-1)}
              className="hover:bg-white/10"
            >
              <ArrowLeftIcon className="mr-2 h-4 w-4" />
              Back
            </Button>
            <Card className="border-white/10 bg-white/5">
              <CardContent className="py-16 text-center">
                <p className="text-muted-foreground">
                  {error || "Image not found"}
                </p>
              </CardContent>
            </Card>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="noise-overlay min-h-screen">
      <Container>
        <div className="py-8 space-y-6">
          <Button 
            variant="ghost" 
            onClick={() => navigate(-1)}
            className="hover:bg-white/10"
          >
            <ArrowLeftIcon className="mr-2 h-4 w-4" />
            Back to Gallery
          </Button>

          <div className="grid gap-8 lg:grid-cols-5">
            <Card className="overflow-hidden lg:col-span-3 border-white/10 bg-white/5">
              <CardContent className="p-0">
                <img
                  src={image.image_url}
                  alt={image.prompt}
                  className="h-full w-full rounded-xl object-contain max-h-[70vh]"
                />
              </CardContent>
            </Card>

            <Card className="lg:col-span-2 border-white/10 bg-white/5">
              <CardHeader className="space-y-6">
                <div>
                  <h2 className="text-sm uppercase tracking-wider text-muted-foreground mb-3">Prompt</h2>
                  <p className="text-lg leading-relaxed">{image.prompt}</p>
                </div>

                <div className="space-y-4 rounded-xl bg-white/5 p-4 border border-white/10">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Created</span>
                    <span className="text-sm font-medium">{formatDateTime(image.created_at)}</span>
                  </div>
                  {image.metadata?.model && (
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Model</span>
                      <span className="text-sm font-medium text-right">{image.metadata.model}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">ID</span>
                    <span className="text-xs font-mono text-muted-foreground">{image.id}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1 border-white/10 bg-white/5 hover:bg-white/10"
                    onClick={() =>
                      downloadFromUrl(image.image_url, `${image.id}.png`)
                    }
                  >
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download
                  </Button>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="destructive" className="flex-1">
                        <Trash2Icon className="mr-2 h-4 w-4" />
                        Delete
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="border-white/10 bg-card">
                      <DialogHeader>
                        <DialogTitle>Delete image?</DialogTitle>
                        <DialogDescription>
                          This removes the image from your history and storage.
                          This action cannot be undone.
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
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}

export default ImageDetail;

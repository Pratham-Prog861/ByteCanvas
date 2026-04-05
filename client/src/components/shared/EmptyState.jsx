import { ImageIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

function EmptyState({
  title = "No images yet",
  description = "Generate your first image to get started.",
}) {
  return (
    <Card className="border-dashed border-white/10 bg-white/5">
      <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl"></div>
          <div className="relative rounded-full bg-white/5 p-4 border border-white/10">
            <ImageIcon className="size-8 text-primary" />
          </div>
        </div>
        <h3 className="text-xl font-semibold font-heading">{title}</h3>
        <p className="max-w-md text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export default EmptyState;

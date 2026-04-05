import { useState } from "react";

import { useGenerateImage } from "@/hooks/useGenerateImage";
import { useImageStore } from "@/store/imageStore";
import GenerateButton from "@/components/home/GenerateButton";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

function PromptInput() {
  const [prompt, setPrompt] = useState("");
  const { runGeneration } = useGenerateImage();
  const isGenerating = useImageStore((state) => state.isGenerating);

  const canSubmit = prompt.trim().length >= 3;

  async function handleGenerate() {
    if (!canSubmit || isGenerating) {
      return;
    }
    await runGeneration(prompt.trim());
    setPrompt("");
  }

  return (
    <Card className="border-border/60 bg-card/80 shadow-sm backdrop-blur-sm">
      <CardContent className="space-y-4 p-4 sm:p-6">
        <Textarea
          value={prompt}
          onChange={(event) => setPrompt(event.target.value)}
          rows={4}
          placeholder="Describe the image you want to generate..."
          maxLength={500}
        />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            {prompt.length}/500 characters
          </p>
          <GenerateButton
            disabled={!canSubmit}
            isGenerating={isGenerating}
            onClick={handleGenerate}
          />
        </div>
      </CardContent>
    </Card>
  );
}

export default PromptInput;

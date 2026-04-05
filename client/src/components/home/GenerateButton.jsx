import { SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

function GenerateButton({ disabled, isGenerating, onClick }) {
  return (
    <Button
      type="button"
      size="lg"
      disabled={disabled || isGenerating}
      onClick={onClick}
      className="w-full sm:w-auto"
    >
      <SparklesIcon className={isGenerating ? "animate-spin" : ""} />
      {isGenerating ? "Generating..." : "Generate Image"}
    </Button>
  );
}

export default GenerateButton;

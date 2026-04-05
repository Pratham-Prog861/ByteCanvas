import { AlertTriangleIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function ErrorState({ message = "Something went wrong.", onRetry }) {
  return (
    <Card className="border-destructive/40 bg-destructive/5">
      <CardContent className="flex flex-col items-center justify-center gap-3 py-10 text-center">
        <AlertTriangleIcon className="size-6 text-destructive" />
        <p className="text-sm text-destructive">{message}</p>
        {onRetry ? (
          <Button variant="destructive" onClick={onRetry}>
            Retry
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default ErrorState;

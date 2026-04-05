import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

function ShowAllButton() {
  return (
    <Button asChild variant="outline">
      <Link to="/history">Show full history</Link>
    </Button>
  );
}

export default ShowAllButton;

import { Link } from "react-router-dom";

import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";

function NotFound() {
  return (
    <div className="noise-overlay min-h-screen">
      <Navbar />
      <main className="flex min-h-screen items-center justify-center pt-18">
        <Container>
          <div className="relative text-center">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
            <div className="relative">
              <h1 className="font-heading text-[10rem] font-bold leading-none text-gradient">404</h1>
              <p className="text-2xl font-semibold mb-2">Page Not Found</p>
              <p className="text-muted-foreground mb-8">
                The page you're looking for doesn't exist or has been moved.
              </p>
              <Button 
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25"
              >
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          </div>
        </Container>
      </main>
    </div>
  );
}

export default NotFound;

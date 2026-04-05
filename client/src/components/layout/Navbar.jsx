import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

import Container from "@/components/layout/Container";

function Navbar() {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (path) => location.pathname === path;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? "bg-background/80 backdrop-blur-2xl border-b border-white/5 py-2" 
          : "bg-transparent py-4"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          <NavLink 
            to="/" 
            className="group flex items-center gap-3 transition-transform duration-300 hover:scale-105"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/60 shadow-lg shadow-primary/30 transition-all duration-300 group-hover:shadow-primary/50 group-hover:shadow-xl">
              <svg 
                className="h-5 w-5 text-primary-foreground" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div className="absolute inset-0 rounded-xl bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"></div>
            </div>
            <span className="text-xl font-bold tracking-tight font-heading">
              ByteCanvas
            </span>
          </NavLink>

          <nav className="relative flex items-center p-1 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
            <div 
              className="absolute h-[calc(100%-8px)] bg-white/15 rounded-xl transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
              style={{
                width: 'calc(50% - 4px)',
                transform: isActive('/') ? 'translateX(4px)' : 'translateX(calc(100% + 4px))',
              }}
            />
            
            <NavLink 
              to="/" 
              className={`relative z-10 px-8 py-2 text-sm font-medium transition-all duration-500 rounded-xl ${
                isActive("/") 
                  ? "text-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Create
            </NavLink>
            
            <NavLink 
              to="/history" 
              className={`relative z-10 px-8 py-2 text-sm font-medium transition-all duration-500 rounded-xl ${
                isActive("/history") 
                  ? "text-foreground" 
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Gallery
            </NavLink>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-muted-foreground backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
              </span>
              <span>SD v1.5</span>
            </div>
          </div>
        </div>
      </Container>
    </header>
  );
}

export default Navbar;

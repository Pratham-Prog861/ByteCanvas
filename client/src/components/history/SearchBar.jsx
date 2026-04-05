import { SearchIcon } from "lucide-react";

import { useImageStore } from "@/store/imageStore";
import { Input } from "@/components/ui/input";

function SearchBar() {
  const query = useImageStore((state) => state.query);
  const setQuery = useImageStore((state) => state.setQuery);

  return (
    <div className="relative flex-1">
      <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search by prompt..."
        className="h-11 pl-11 border-white/10 bg-white/5 placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-primary/20 rounded-xl"
      />
    </div>
  );
}

export default SearchBar;

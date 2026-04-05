import { useMemo } from "react";

import { DATE_FILTER_OPTIONS } from "@/lib/constants";
import { useImageStore } from "@/store/imageStore";
import { Button } from "@/components/ui/button";

function getDatesFromPreset(value) {
  if (value === "all") {
    return { startDate: "", endDate: "" };
  }

  const end = new Date();
  const start = new Date();

  if (value === "today") {
    return {
      startDate: start.toISOString().slice(0, 10),
      endDate: end.toISOString().slice(0, 10),
    };
  }

  if (value === "7d") {
    start.setDate(start.getDate() - 7);
  } else if (value === "30d") {
    start.setDate(start.getDate() - 30);
  }

  return {
    startDate: start.toISOString().slice(0, 10),
    endDate: end.toISOString().slice(0, 10),
  };
}

function FilterBar() {
  const startDate = useImageStore((state) => state.startDate);
  const endDate = useImageStore((state) => state.endDate);
  const setDateRange = useImageStore((state) => state.setDateRange);

  const currentPreset = useMemo(() => {
    if (!startDate && !endDate) {
      return "all";
    }
    return "";
  }, [endDate, startDate]);

  return (
    <div className="flex flex-wrap gap-2">
      {DATE_FILTER_OPTIONS.map((option) => (
        <Button
          key={option.value}
          variant={currentPreset === option.value ? "default" : "outline"}
          size="sm"
          onClick={() => setDateRange(getDatesFromPreset(option.value))}
          className={currentPreset === option.value 
            ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" 
            : "border-white/10 bg-white/5 hover:bg-white/10"
          }
        >
          {option.label}
        </Button>
      ))}
    </div>
  );
}

export default FilterBar;

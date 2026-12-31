import Icon from "@/components/Icon";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

interface SearchProps {
  queryName?: string;
  className?: string;
  iconUrl?: string;
  iconClassName?: string;
}

export default function Search({
  queryName = "query",
  className,
  iconUrl,
  iconClassName,
}: SearchProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query) {
        searchParams.set(queryName, query);
      } else {
        searchParams.delete(queryName);
      }

      setSearchParams(searchParams);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [query, queryName, searchParams, setSearchParams]);

  return (
    <div className="relative max-md:px-4">
      <label className="absolute top-[43px] left-6 -translate-y-1/2 opacity-50 md:top-1/2 md:left-3">
        <Icon src={iconUrl || "/icons/search.svg"} className={iconClassName} />
      </label>

      <Input
        placeholder="Search chats"
        className={cn("dark:bg-input pl-10", className)}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
}

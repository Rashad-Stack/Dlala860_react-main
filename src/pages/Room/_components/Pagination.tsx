import Icon from "@/components/Icon";
import { Button } from "@/components/ui/button";
import { useSearchParams } from "react-router";

interface PaginationProps {
  totalPages: number;
}

export default function Pagination({ totalPages = 12 }: PaginationProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentPage = parseInt(searchParams.get("page") || "1", 10);

  function handlePageChange(newPage: number) {
    if (newPage < 1 || newPage > totalPages) return;

    searchParams.set("page", newPage.toString());
    setSearchParams(searchParams);
  }

  return (
    <div className="flex items-center">
      <Button
        size="icon"
        variant="link"
        onClick={() => handlePageChange(1)}
        disabled={currentPage === 1}
      >
        <Icon src="/icons/first-page.svg" className="size-6" />
      </Button>
      <Button
        size="icon"
        variant="link"
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
      >
        <Icon src="/icons/previous.svg" className="size-6" />
      </Button>
      <span>
        {currentPage}/{totalPages}
      </span>
      <Button
        size="icon"
        variant="link"
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        <Icon src="/icons/next.svg" className="size-6" />
      </Button>
      <Button
        size="icon"
        variant="link"
        onClick={() => handlePageChange(totalPages)}
        disabled={currentPage === totalPages}
      >
        <Icon src="/icons/last-page.svg" className="size-6" />
      </Button>
    </div>
  );
}

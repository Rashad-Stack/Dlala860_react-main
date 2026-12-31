import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import { useGetProgressCardsQuery } from "@/store/api/progress.api";

export default function RoomTypeDistribution() {
  const { data, isLoading } = useGetProgressCardsQuery();

  // Transform room type names to readable format
  const formatRoomType = (type: string) => {
    return type
      .split("_")
      .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
      .join(" ");
  };

  // Extract data from API response
  const roomTypeData = data?.roomTypeDistribution || [];
  const series = roomTypeData.map((item) => item.value);
  const labels = roomTypeData.map((item) => formatRoomType(item.type));

  const chartData = {
    series: series.length > 0 ? series : [0],
    options: {
      chart: {
        type: "donut" as const,
      },
      labels: labels.length > 0 ? labels : ["No Data"],
      colors: [
        "var(--color-chart-1)",
        "var(--color-chart-2)",
        "var(--color-chart-3)",
      ],
      plotOptions: {
        pie: {
          donut: {
            size: "60%",
            labels: {
              show: false,
            },
          },
        },
      },
      dataLabels: {
        enabled: false,
      },
      legend: {
        show: true,
        position: "bottom",
        horizontalAlign: "center",
        fontSize: "14px",
        fontWeight: 400,
        markers: {
          radius: 12,
        },
        formatter: function (seriesName) {
          return `<span class="text-xs font-normal text-foreground">${seriesName}</span>`;
        },
      },
      responsive: [
        {
          breakpoint: 480,
          options: {
            chart: {
              width: "100%",
            },
            legend: {
              position: "bottom",
            },
          },
        },
      ],
      states: {
        hover: {
          filter: { type: "none" },
        },
      },
    } as ApexOptions,
  };

  if (isLoading) {
    return (
      <Card className="rounded-md border-none p-6 py-0">
        <CardHeader className="p-0">
          <CardTitle className="mb-2 text-lg font-bold">
            Room Type Distribution
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center h-[280px] gap-4">
          <Skeleton className="size-48 rounded-full" />
          <div className="flex gap-4">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-16" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-md border-none p-6 py-0">
      <CardHeader className="p-0">
        <CardTitle className="mb-2 text-lg font-bold">
          Room Type Distribution
        </CardTitle>
      </CardHeader>
      <CardContent className="">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="donut"
          width="100%"
          height={280}
        />
      </CardContent>
    </Card>
  );
}

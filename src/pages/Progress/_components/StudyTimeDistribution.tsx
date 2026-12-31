import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetProgressChartQuery } from "@/store/api/progress.api";
import Chart from "react-apexcharts";

// const weeklyData = [
//   { day: "Sun", minutes: 35 },
//   { day: "Mon", minutes: 0 },
//   { day: "Tue", minutes: 80 },
//   { day: "Wed", minutes: 50 },
//   { day: "Thu", minutes: 120 },
//   { day: "Fri", minutes: 95 },
//   { day: "Sat", minutes: 20 },
// ];

export default function StudyTimeDistribution() {
  const { data, isLoading } = useGetProgressChartQuery();
  const weeklyData = data?.weeklyStudyTimeDistribution || [];

  const chartData = weeklyData.map((item) =>
    Number((item.minutes / 60).toFixed(1)),
  );
  const categories = weeklyData.map((item) => item.day);

  const chartOptions = {
    chart: {
      id: "daily-bar-chart",
      toolbar: {
        show: false,
      },
      animations: {
        enabled: true,
        easing: "easeinout",
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150,
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350,
        },
      },
      sparkline: {
        enabled: false,
      },
    },
    states: {
      hover: {
        filter: { type: "none" },
      },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "85%",
        borderRadiusApplication: "end" as const,
        borderRadius: 8,
        distributed: true, // Color each bar individually
      },
    },
    dataLabels: {
      enabled: false,
    },
    legend: {
      show: false, // Hide legend since bars are distributed
    },
    grid: {
      show: true,
      borderColor: "#e7e7e7",
      strokeDashArray: 0,
      position: "back" as const,
      xaxis: {
        lines: {
          show: false,
        },
      },
      yaxis: {
        lines: {
          show: true,
        },
      },
    },
    xaxis: {
      categories:
        categories.length > 0
          ? categories
          : ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      axisBorder: {
        show: false,
      },
      axisTicks: {
        show: false,
      },
      labels: {
        style: {
          colors: "var(--color-foreground)",
          fontFamily: "Inter",
          fontSize: "14px",
          fontWeight: 500,
        },
      },
    },
    yaxis: {
      min: 0,
      // max: 8, // Removed fixed max to allow auto-scaling based on data
      tickAmount: 4,
      labels: {
        formatter: (value: number) => value.toFixed(0),
        style: {
          colors: "var(--color-foreground)",
          fontFamily: "Inter",
          fontSize: "14px",
          fontWeight: 400,
        },
      },
    },
    fill: {
      type: "solid",
      colors: [
        "var(--chart-2)",
        "var(--chart-9)",
        "var(--chart-4)",
        "var(--chart-8)",
        "var(--chart-5)",
        "var(--chart-6)",
        "var(--chart-7)",
      ],
    },
    tooltip: {
      theme: "dark",
      style: {
        fontFamily: "Inter",
      },
      x: {
        show: true,
      },
      y: {
        formatter: (value: number) => `${value} hours`,
      },
    },
    responsive: [
      {
        breakpoint: 768,
        options: {
          plotOptions: {
            bar: {
              columnWidth: "85%",
            },
          },
        },
      },
    ],
  };

  const series = [
    {
      name: "Daily Usage",
      data: chartData.length > 0 ? chartData : [0, 0, 0, 0, 0, 0, 0],
    },
  ];

  if (isLoading) {
    return (
      <Card className="rounded-md py-0 md:p-6">
        <CardHeader className="p-0">
          <Skeleton className="mb-2 h-6 w-48" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-[270px] w-full" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="rounded-md border-none py-0 md:p-6">
      <CardHeader className="p-0">
        <CardTitle className="mb-2 text-lg font-bold">
          Study Time Distribution
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Chart options={chartOptions} series={series} type="bar" height={270} />
      </CardContent>
    </Card>
  );
}

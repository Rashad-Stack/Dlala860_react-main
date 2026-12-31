import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { ApexOptions } from "apexcharts";
import Chart from "react-apexcharts";
import { useGetProgressChartQuery } from "@/store/api/progress.api";
// const lastFourWeeksStudyTime = [
//   {
//     week: "Week 1",
//     startDate: "2025-12-27",
//     timeDistribution: [
//       { day: "Sun", minutes: 45 },
//       { day: "Mon", minutes: 30 },
//       { day: "Tue", minutes: 0 },
//       { day: "Wed", minutes: 60 },
//       { day: "Thu", minutes: 25 },
//       { day: "Fri", minutes: 40 },
//       { day: "Sat", minutes: 20 },
//     ],
//   },
//   {
//     week: "Week 2",
//     startDate: "2026-01-03",
//     timeDistribution: [
//       { day: "Sun", minutes: 0 },
//       { day: "Mon", minutes: 50 },
//       { day: "Tue", minutes: 35 },
//       { day: "Wed", minutes: 70 },
//       { day: "Thu", minutes: 0 },
//       { day: "Fri", minutes: 90 },
//       { day: "Sat", minutes: 40 },
//     ],
//   },
//   {
//     week: "Week 3",
//     startDate: "2026-01-10",
//     timeDistribution: [
//       { day: "Sun", minutes: 20 },
//       { day: "Mon", minutes: 0 },
//       { day: "Tue", minutes: 55 },
//       { day: "Wed", minutes: 45 },
//       { day: "Thu", minutes: 30 },
//       { day: "Fri", minutes: 0 },
//       { day: "Sat", minutes: 80 },
//     ],
//   },
//   {
//     week: "Week 4",
//     startDate: "2026-01-17",
//     timeDistribution: [
//       { day: "Sun", minutes: 0 },
//       { day: "Mon", minutes: 40 },
//       { day: "Tue", minutes: 60 },
//       { day: "Wed", minutes: 75 },
//       { day: "Thu", minutes: 35 },
//       { day: "Fri", minutes: 112 },
//       { day: "Sat", minutes: 50 },
//     ],
//   },
// ];

export default function ProgressWeeksGraphs() {
  const { data } = useGetProgressChartQuery();

  console.log("Progress Chart Data:", data);

  // Transform API data to chart format
  const transformDataToChartSeries = () => {
    if (!data?.lastFourWeeksStudyTime) {
      return [];
    }

    console.log("Last 4 weeks study time:", data.lastFourWeeksStudyTime);

    const daysOfWeek = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    // Create series for each day of the week
    return daysOfWeek.map((day) => {
      // Get hours for this day across all 4 weeks
      const weeklyData = data.lastFourWeeksStudyTime.map((week) => {
        const dayData = week.timeDistribution.find((d) => d.day === day);
        // Convert minutes to hours and round to 1 decimal
        return dayData ? Number((dayData.minutes / 60).toFixed(1)) : 0;
      });

      return {
        name: day,
        data: weeklyData,
      };
    });
  };

  const chartData = {
    series: transformDataToChartSeries(),
    options: {
      chart: {
        type: "bar" as const,
        height: 350,
        toolbar: {
          show: false,
        },
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "80%",
          borderRadius: 4,
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      xaxis: {
        categories: ["Week 1", "Week 2", "Week 3", "Week 4"],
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
      states: {
        hover: {
          filter: { type: "none" },
        },
      },
      yaxis: {
        min: 0,
        max: 8,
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
      legend: {
        show: false,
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
    } as ApexOptions,
  };

  return (
    <Card className="rounded-md border-none py-0 md:p-6">
      <CardHeader className="p-0">
        <CardTitle className="mb-2 px-5 pt-5 text-lg font-bold md:px-0 md:pt-0">
          Last 4 Weeks
        </CardTitle>
      </CardHeader>
      <CardContent className="">
        <Chart
          options={chartData.options}
          series={chartData.series}
          type="bar"
          height={250}
        />
      </CardContent>
    </Card>
  );
}

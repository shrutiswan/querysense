// Mock data generators for InsightFlow demo
export interface DataPoint {
  name: string;
  value: number;
  category?: string;
}

export interface ChartData {
  type: "bar" | "line" | "pie" | "area";
  title: string;
  data: DataPoint[];
  dataKey: string;
  color: string;
}

export interface DashboardResponse {
  charts: ChartData[];
  insight: string;
  prediction: string;
}

const REGIONS = ["North", "South", "East", "West"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PRODUCTS = ["Electronics", "Clothing", "Food", "Software", "Services"];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generateMockDashboard(query: string): DashboardResponse {
  const q = query.toLowerCase();
  
  if (q.includes("region") || q.includes("sales")) {
    return {
      charts: [
        {
          type: "bar",
          title: "Sales Revenue by Region (Q3)",
          data: REGIONS.map(r => ({ name: r, value: rand(120000, 450000) })),
          dataKey: "value",
          color: "hsl(189, 94%, 43%)",
        },
        {
          type: "line",
          title: "Monthly Sales Trend",
          data: ["Jul", "Aug", "Sep"].map(m => ({ name: m, value: rand(200000, 600000) })),
          dataKey: "value",
          color: "hsl(189, 94%, 43%)",
        },
        {
          type: "pie",
          title: "Revenue by Product Category",
          data: PRODUCTS.map(p => ({ name: p, value: rand(50000, 200000) })),
          dataKey: "value",
          color: "hsl(189, 94%, 43%)",
        },
      ],
      insight: "Sales in the North region increased by 18% compared to the previous quarter, making it the top-performing region. Electronics remains the dominant product category, contributing 34% of total revenue.",
      prediction: "If the current trend continues, overall revenue is expected to grow by approximately 12% in Q4, with the North region projected to maintain its lead.",
    };
  }

  if (q.includes("product") || q.includes("category")) {
    return {
      charts: [
        {
          type: "bar",
          title: "Revenue by Product Category",
          data: PRODUCTS.map(p => ({ name: p, value: rand(80000, 350000) })),
          dataKey: "value",
          color: "hsl(189, 94%, 43%)",
        },
        {
          type: "area",
          title: "Product Growth Over Time",
          data: MONTHS.slice(0, 6).map(m => ({ name: m, value: rand(100000, 400000) })),
          dataKey: "value",
          color: "hsl(189, 94%, 43%)",
        },
      ],
      insight: "Software products show the highest growth rate at 24% quarter-over-quarter. Clothing has stabilized with consistent month-to-month performance.",
      prediction: "Software is projected to overtake Electronics as the top revenue category within the next two quarters based on current growth trajectories.",
    };
  }

  if (q.includes("trend") || q.includes("growth") || q.includes("month")) {
    return {
      charts: [
        {
          type: "line",
          title: "Monthly Revenue Trend",
          data: MONTHS.map(m => ({ name: m, value: rand(150000, 500000) })),
          dataKey: "value",
          color: "hsl(189, 94%, 43%)",
        },
        {
          type: "area",
          title: "Cumulative Growth",
          data: MONTHS.map((m, i) => ({ name: m, value: rand(100000, 200000) * (i + 1) })),
          dataKey: "value",
          color: "hsl(189, 94%, 43%)",
        },
      ],
      insight: "Revenue shows a strong upward trajectory with seasonal peaks in March and November. The overall year-to-date growth is 22%.",
      prediction: "Based on historical patterns, December revenue is expected to exceed $500K, driven by seasonal demand.",
    };
  }

  // Default response
  return {
    charts: [
      {
        type: "bar",
        title: "Key Metrics Overview",
        data: ["Revenue", "Profit", "Customers", "Orders"].map(m => ({ name: m, value: rand(50000, 300000) })),
        dataKey: "value",
        color: "hsl(189, 94%, 43%)",
      },
      {
        type: "line",
        title: "Performance Over Time",
        data: MONTHS.slice(0, 6).map(m => ({ name: m, value: rand(100000, 400000) })),
        dataKey: "value",
        color: "hsl(189, 94%, 43%)",
      },
    ],
    insight: "Overall business metrics are trending positively. Customer acquisition has increased by 15% while maintaining a healthy profit margin of 23%.",
    prediction: "Projections indicate continued growth across all key metrics, with an estimated 10-15% increase in the coming quarter.",
  };
}

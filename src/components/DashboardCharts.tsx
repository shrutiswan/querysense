import { motion } from "framer-motion";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell,
} from "recharts";
import { ChartData } from "@/lib/mockData";

const PIE_COLORS = [
  "hsl(189, 94%, 43%)",
  "hsl(243, 76%, 59%)",
  "hsl(189, 70%, 60%)",
  "hsl(243, 50%, 70%)",
  "hsl(189, 50%, 75%)",
];

interface DashboardChartsProps {
  charts: ChartData[];
}

export function DashboardCharts({ charts }: DashboardChartsProps) {
  return (
    <div className="space-y-8">
      {charts.map((chart, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + index * 0.2, duration: 0.5 }}
        >
          <h3 className="font-display font-semibold text-sm text-foreground mb-4">{chart.title}</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              {renderChart(chart)}
            </ResponsiveContainer>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function renderChart(chart: ChartData) {
  const axisStyle = { fontSize: 12, fontFamily: "var(--font-body)", fill: "hsl(var(--muted-foreground))" };
  const gridStyle = { stroke: "hsl(var(--border))", strokeDasharray: "3 3" };

  switch (chart.type) {
    case "bar":
      return (
        <BarChart data={chart.data}>
          <CartesianGrid {...gridStyle} />
          <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "hsl(var(--foreground))",
            }}
          />
          <Bar dataKey={chart.dataKey} fill={chart.color} radius={[4, 4, 0, 0]} animationDuration={1200} />
        </BarChart>
      );

    case "line":
      return (
        <LineChart data={chart.data}>
          <CartesianGrid {...gridStyle} />
          <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "hsl(var(--foreground))",
            }}
          />
          <Line
            type="monotone"
            dataKey={chart.dataKey}
            stroke={chart.color}
            strokeWidth={2.5}
            dot={{ fill: chart.color, r: 4 }}
            activeDot={{ r: 6 }}
            animationDuration={1500}
          />
        </LineChart>
      );

    case "area":
      return (
        <AreaChart data={chart.data}>
          <CartesianGrid {...gridStyle} />
          <XAxis dataKey="name" tick={axisStyle} axisLine={false} tickLine={false} />
          <YAxis tick={axisStyle} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "hsl(var(--foreground))",
            }}
          />
          <Area
            type="monotone"
            dataKey={chart.dataKey}
            stroke={chart.color}
            fill={chart.color}
            fillOpacity={0.15}
            strokeWidth={2}
            animationDuration={1500}
          />
        </AreaChart>
      );

    case "pie":
      return (
        <PieChart>
          <Tooltip
            contentStyle={{
              background: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: 8,
              fontFamily: "var(--font-body)",
              fontSize: 13,
              color: "hsl(var(--foreground))",
            }}
          />
          <Pie
            data={chart.data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            dataKey={chart.dataKey}
            nameKey="name"
            animationDuration={1200}
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            labelLine={false}
          >
            {chart.data.map((_, i) => (
              <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      );
  }
}

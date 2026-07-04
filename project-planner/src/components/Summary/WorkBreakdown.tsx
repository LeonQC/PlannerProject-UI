import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

interface WorkBreakdownChartProps {
  todoCount: number;
  openIssuesCount: number;
  doneIssuesCount: number;
}

export function WorkBreakdownChart({
  todoCount,
  openIssuesCount,
  doneIssuesCount,
}: WorkBreakdownChartProps) {
  const statusData = [
    { name: "To Do", value: todoCount, color: "#454f59" },
    { name: "In Progress", value: openIssuesCount, color: "#0c66e4" },
    { name: "Done", value: doneIssuesCount, color: "#1f845a" },
  ];

  return (
    <div className="bg-[#1d2125] border border-[#2c3136] p-5 rounded-lg lg:col-span-1">
      <h4 className="text-sm font-semibold mb-4 text-[#99a0a8]">
        Work Breakdown
      </h4>
      <div className="h-48 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={statusData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {statusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "#22272b",
                borderColor: "#454f59",
                color: "#fff",
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-around mt-2 text-xs">
        {statusData.map((item) => (
          <div key={item.name} className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: item.color }}
            />
            <span>
              {item.name} ({item.value})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const burnDownData = [
  { day: "Mon", remaining: 35, ideal: 35 },
  { day: "Tue", remaining: 32, ideal: 28 },
  { day: "Wed", remaining: 25, ideal: 21 },
  { day: "Thu", remaining: 20, ideal: 14 },
  { day: "Fri", remaining: 12, ideal: 7 },
];

export function SprintVelocityChart() {
  return (
    <div className="bg-[#1d2125] border border-[#2c3136] p-5 rounded-lg lg:col-span-2">
      <h4 className="text-sm font-semibold mb-4 text-[#99a0a8]">
        Sprint Velocity (Remaining Work)
      </h4>
      <div className="h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={burnDownData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2c3136" />
            <XAxis dataKey="day" stroke="#99a0a8" fontSize={12} />
            <YAxis stroke="#99a0a8" fontSize={12} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#22272b",
                borderColor: "#454f59",
                color: "#fff",
              }}
            />
            <Bar
              dataKey="remaining"
              fill="#579dff"
              radius={[4, 4, 0, 0]}
              name="Actual Remaining"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

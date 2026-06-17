import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp, 
  Layers,
  ArrowUpRight
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

// Mock data for the charts
const statusData = [
  { name: 'To Do', value: 8, color: '#454f59' },
  { name: 'In Progress', value: 5, color: '#0c66e4' },
  { name: 'Done', value: 12, color: '#1f845a' },
];

const burnDownData = [
  { day: 'Mon', remaining: 35, ideal: 35 },
  { day: 'Tue', remaining: 32, ideal: 28 },
  { day: 'Wed', remaining: 25, ideal: 21 },
  { day: 'Thu', remaining: 20, ideal: 14 },
  { day: 'Fri', remaining: 12, ideal: 7 },
];

export function Summary() {
  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen space-y-6">
      
      {/* Welcome Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Project Summary</h2>
        <p className="text-sm text-[#99a0a8] mt-1">
          An overview of status, updates, and current sprint velocity.
        </p>
      </div>

      {/* --- METRICS CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Card 1 */}
        <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#99a0a8] uppercase">Sprint Progress</p>
            <h3 className="text-2xl font-bold mt-1 text-[#579dff]">68%</h3>
            <p className="text-xs text-[#1f845a] mt-1 flex items-center gap-1">
              <TrendingUp size={12} /> +4% from yesterday
            </p>
          </div>
          <div className="p-3 bg-[#0c66e4]/10 rounded-lg text-[#579dff]">
            <Layers size={22} />
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#99a0a8] uppercase">Completed Issues</p>
            <h3 className="text-2xl font-bold mt-1 text-[#1f845a]">12</h3>
            <p className="text-xs text-[#99a0a8] mt-1">Out of 25 total tasks</p>
          </div>
          <div className="p-3 bg-[#1f845a]/10 rounded-lg text-[#1f845a]">
            <CheckCircle2 size={22} />
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#99a0a8] uppercase">In Progress</p>
            <h3 className="text-2xl font-bold mt-1 text-[#ffab00]">5</h3>
            <p className="text-xs text-[#99a0a8] mt-1">3 assignees active</p>
          </div>
          <div className="p-3 bg-[#ffab00]/10 rounded-lg text-[#ffab00]">
            <Clock size={22} />
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-[#99a0a8] uppercase">Blockers</p>
            <h3 className="text-2xl font-bold mt-1 text-[#ca3521]">2</h3>
            <p className="text-xs text-[#ca3521] mt-1 flex items-center gap-1">
              Requires immediate review
            </p>
          </div>
          <div className="p-3 bg-[#ca3521]/10 rounded-lg text-[#ca3521]">
            <AlertCircle size={22} />
          </div>
        </div>

      </div>

      {/* --- CHARTS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Status Distribution Breakdown */}
        <div className="bg-[#1d2125] border border-[#2c3136] p-5 rounded-lg lg:col-span-1">
          <h4 className="text-sm font-semibold mb-4 text-[#99a0a8]">Work Breakdown</h4>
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
                <Tooltip contentStyle={{ backgroundColor: '#22272b', borderColor: '#454f59', color: '#fff' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-around mt-2 text-xs">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span>{item.name} ({item.value})</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Burn Down Target Breakdown */}
        <div className="bg-[#1d2125] border border-[#2c3136] p-5 rounded-lg lg:col-span-2">
          <h4 className="text-sm font-semibold mb-4 text-[#99a0a8]">Sprint Velocity (Remaining Work)</h4>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={burnDownData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#2c3136" />
                <XAxis dataKey="day" stroke="#99a0a8" fontSize={12} />
                <YAxis stroke="#99a0a8" fontSize={12} />
                <Tooltip contentStyle={{ backgroundColor: '#22272b', borderColor: '#454f59', color: '#fff' }} />
                <Bar dataKey="remaining" fill="#579dff" radius={[4, 4, 0, 0]} name="Actual Remaining" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* --- RECENT ACTIVITY & UPDATES --- */}
      <div className="bg-[#1d2125] border border-[#2c3136] rounded-lg p-5">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-semibold text-[#99a0a8]">Recent Project Activity</h4>
          <button className="text-xs text-[#579dff] flex items-center gap-1 hover:underline">
            View full log <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="divide-y divide-[#2c3136] text-sm">
          
          <div className="py-3 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-emerald-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
              AM
            </div>
            <div>
              <p className="text-[#deebff]">
                <span className="font-semibold text-white">Alex Mercer</span> moved <span className="text-[#579dff] font-mono bg-[#22272b] px-1 py-0.5 rounded text-xs">SCRUM-24</span> to <span className="text-emerald-400 font-medium">Done</span>
              </p>
              <span className="text-xs text-[#99a0a8]">2 hours ago</span>
            </div>
          </div>

          <div className="py-3 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-blue-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
              JD
            </div>
            <div>
              <p className="text-[#deebff]">
                <span className="font-semibold text-white">Jane Doe</span> created a new blocker issue: <span className="italic">"API Gateway connection timeout errors"</span>
              </p>
              <span className="text-xs text-[#99a0a8]">4 hours ago</span>
            </div>
          </div>

          <div className="py-3 flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
              TH
            </div>
            <div>
              <p className="text-[#deebff]">
                <span className="font-semibold text-white">Tom Hardy</span> updated description for <span className="text-[#579dff] font-mono bg-[#22272b] px-1 py-0.5 rounded text-xs">SCRUM-11</span>
              </p>
              <span className="text-xs text-[#99a0a8]">Yesterday at 4:32 PM</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
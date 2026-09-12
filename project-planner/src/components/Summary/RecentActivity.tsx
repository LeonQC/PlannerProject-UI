import { ArrowUpRight, Activity } from "lucide-react";

interface ActivityLog {
  id: number;
  message: string;
  performedBy: string;
  timestamp: string;
}

interface RecentActivityListProps {
  activities: ActivityLog[];
}

export function RecentActivityList({ activities }: RecentActivityListProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="bg-[#1d2125] border border-[#2c3136] rounded-lg p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-semibold text-[#99a0a8]">
          Recent Project Activity
        </h4>
        <button className="text-xs text-[#579dff] flex items-center gap-1 hover:underline">
          View full log <ArrowUpRight size={14} />
        </button>
      </div>

      <div className="divide-y divide-[#2c3136] text-sm">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <div key={activity.id} className="py-3 flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#2c3136] border border-[#444c54] text-[#deebff] flex items-center justify-center text-[10px] font-bold shrink-0">
                {getInitials(activity.performedBy)}
              </div>
              <div>
                <p className="text-[#deebff]">
                  <span className="font-semibold text-white mr-1">
                    {activity.performedBy}
                  </span>
                  {activity.message}
                </p>
                <span className="text-xs text-[#99a0a8] mt-0.5 inline-block">
                  {formatTime(activity.timestamp)}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="py-6 text-center text-[#99a0a8] flex flex-col items-center gap-2">
            <Activity size={24} className="opacity-50" />
            <p>No recent activity in this project.</p>
          </div>
        )}
      </div>
    </div>
  );
}

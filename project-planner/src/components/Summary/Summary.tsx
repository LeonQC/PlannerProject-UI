import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CheckCircle2, Clock, TrendingUp, Layers } from "lucide-react";

import apiClient from "../../services/api";
import { LoadingOverlay } from "../LoadingOverlay";
import { MetricCard } from "./Metric";
import { WorkBreakdownChart } from "./WorkBreakdown";
import { SprintVelocityChart } from "./SprintVelocity";
import { RecentActivityList } from "./RecentActivity";

interface ActivityLog {
  id: number;
  message: string;
  performedBy: string;
  timestamp: string;
}

interface ProjectSummary {
  projectId: number;
  name: string;
  ownerName: string;
  activeSprintCount: number;
  totalIssuesCount: number;
  openIssuesCount: number;
  doneIssuesCount: number;
  recentActivities: ActivityLog[];
}

export function Summary() {
  const { projectId } = useParams<{ projectId: string }>();
  const [summary, setSummary] = useState<ProjectSummary | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setIsLoading(true);
        const { data } = await apiClient.get<ProjectSummary>(
          `/projects/${projectId}/summary`,
        );
        setSummary(data);
      } catch (err) {
        console.error("Failed to load project summary", err);
      } finally {
        setIsLoading(false);
      }
    };
    if (projectId) fetchSummary();
  }, [projectId]);

  if (isLoading) return <LoadingOverlay />;
  if (!summary)
    return <div className="p-8 text-white">Error loading summary data.</div>;

  // Layout Metric Math
  const todoCount = Math.max(
    0,
    summary.totalIssuesCount -
      summary.openIssuesCount -
      summary.doneIssuesCount,
  );
  const progressPercentage =
    summary.totalIssuesCount === 0
      ? 0
      : Math.round((summary.doneIssuesCount / summary.totalIssuesCount) * 100);

  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen space-y-6">
      {/* Header Info */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">
          {summary.name} - Summary
        </h2>
        <p className="text-sm text-[#99a0a8] mt-1">
          Project Lead: {summary.ownerName}
        </p>
      </div>

      {/* Grid Layout Metric Items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Sprint Progress"
          value={`${progressPercentage}%`}
          subtext="Based on total issues"
          icon={<TrendingUp size={22} />}
          variant="blue"
        />
        <MetricCard
          title="Completed Issues"
          value={summary.doneIssuesCount}
          subtext={`Out of ${summary.totalIssuesCount} total tasks`}
          icon={<CheckCircle2 size={22} />}
          variant="green"
        />
        <MetricCard
          title="In Progress"
          value={summary.openIssuesCount}
          subtext="Active items right now"
          icon={<Clock size={22} />}
          variant="amber"
        />
        <MetricCard
          title="Active Sprints"
          value={summary.activeSprintCount}
          subtext="Currently running"
          icon={<Layers size={22} />}
          variant="purple"
        />
      </div>

      {/* Chart Layout Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <WorkBreakdownChart
          todoCount={todoCount}
          openIssuesCount={summary.openIssuesCount}
          doneIssuesCount={summary.doneIssuesCount}
        />
        <SprintVelocityChart />
      </div>

      {/* Activity Logs Row */}
      <RecentActivityList activities={summary.recentActivities} />
    </div>
  );
}

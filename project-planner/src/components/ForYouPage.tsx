import { useEffect, useState } from "react";
import { Clock, CheckCircle2, ListTodo } from "lucide-react";
import apiClient from "../services/api";

export function ForYouPage() {
  const [data, setData] = useState({ recentTasks: [], activeProjects: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasks, projects] = await Promise.all([
          apiClient.get("/user/recent-tasks"),
          apiClient.get("/user/active-projects"),
        ]);
        setData({ recentTasks: tasks.data, activeProjects: projects.data });
      } catch (err) {
        console.error("Error loading dashboard", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading)
    return <div className="text-slate-400 p-10">Loading your workspace...</div>;

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-3xl font-bold text-slate-100">Welcome back!</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* <section className="bg-[#1d2125] p-6 rounded-lg border border-[#2c3136]">
          <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
            <ListTodo className="text-indigo-400" /> Active Projects
          </h2>
          {data.activeProjects.map(p => (
            <div key={p.id} className="p-3 hover:bg-[#22272b] rounded cursor-pointer">
              {p.name}
            </div>
          ))}
        </section> */}

        {/* <section className="bg-[#1d2125] p-6 rounded-lg border border-[#2c3136]">
          <h2 className="flex items-center gap-2 text-lg font-semibold mb-4">
            <CheckCircle2 className="text-emerald-400" /> Recent Tasks
          </h2>
          {data.recentTasks.map(t => (
            <div key={t.id} className="text-sm py-2 border-b border-[#2c3136]/50">
              {t.title}
            </div>
          ))}
        </section> */}
      </div>
    </div>
  );
}

import { useState } from "react";
import {
  GitBranch,
  GitPullRequest,
  GitCommit,
  ExternalLink,
  Layers,
  CheckCircle2,
  RefreshCw,
  Plus,
} from "lucide-react";
import type { Repository } from "../types/types";

const MOCK_REPOSITORIES: Repository[] = [
  {
    id: "repo-1",
    name: "my-scrum-project-frontend",
    url: "https://github.com/example/my-scrum-project-frontend",
    branchesCount: 14,
    commitsCount: 342,
    pullRequests: [
      {
        id: "pr-101",
        title: "SCRUM-12: Implement OAuth2 token refreshing lifecycle hooks",
        status: "OPEN",
        branchFrom: "feature/SCRUM-12-oauth-refresh",
        branchTo: "main",
        author: "Alex Mercer",
        issueKey: "SCRUM-12",
      },
      {
        id: "pr-98",
        title:
          "SCRUM-15: Fix timezone offset mismatch rendering on Calendar grid",
        status: "MERGED",
        branchFrom: "bugfix/SCRUM-15-calendar-timezone",
        branchTo: "main",
        author: "Jane Doe",
        issueKey: "SCRUM-15",
      },
    ],
  },
  {
    id: "repo-2",
    name: "scrum-core-api",
    url: "https://github.com/example/scrum-core-api",
    branchesCount: 5,
    commitsCount: 128,
    pullRequests: [
      {
        id: "pr-45",
        title:
          "SCRUM-24: Optimize initial SQL index queries for analytics panel",
        status: "MERGED",
        branchFrom: "perf/SCRUM-24-sql-indices",
        branchTo: "develop",
        author: "Alex Mercer",
        issueKey: "SCRUM-24",
      },
    ],
  },
];

export function Development() {
  const [repos] = useState<Repository[]>(MOCK_REPOSITORIES);

  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen flex flex-col space-y-6">
      {/* --- DEVELOPMENT TOOLBAR --- */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Development</h2>
          <p className="text-sm text-[#99a0a8]">
            Track real-time code activity, branch updates, and active pull
            requests.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c3136] text-xs px-2.5 py-1.5 rounded font-semibold text-[#deebff] flex items-center gap-1.5 transition-colors">
            <RefreshCw size={12} /> Sync Repositories
          </button>
          <button className="bg-[#0c66e4] hover:bg-[#0055cc] text-white px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors">
            <Plus size={14} /> Connect Repository
          </button>
        </div>
      </div>

      {/* --- HIGH LEVEL SUMMARY OVERVIEW --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center gap-4">
          <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
            <GitBranch size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-[#99a0a8] uppercase tracking-wider">
              Active Branches
            </p>
            <h3 className="text-xl font-bold mt-0.5 text-white">19</h3>
          </div>
        </div>

        <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center gap-4">
          <div className="p-3 bg-blue-500/10 rounded-lg text-blue-400">
            <GitPullRequest size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-[#99a0a8] uppercase tracking-wider">
              Open Pull Requests
            </p>
            <h3 className="text-xl font-bold mt-0.5 text-[#579dff]">
              1 Active
            </h3>
          </div>
        </div>

        <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center gap-4">
          <div className="p-3 bg-emerald-500/10 rounded-lg text-emerald-400">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <p className="text-xs font-medium text-[#99a0a8] uppercase tracking-wider">
              Merged PRs (This Sprint)
            </p>
            <h3 className="text-xl font-bold mt-0.5 text-[#1f845a]">
              2 Completed
            </h3>
          </div>
        </div>
      </div>

      {/* --- CONNECTED REPOSITORIES DISPLAY GRID --- */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-[#99a0a8] uppercase tracking-wider">
          Connected Repositories ({repos.length})
        </h4>

        {repos.map((repo) => (
          <div
            key={repo.id}
            className="border border-[#2c3136] rounded-lg bg-[#1d2125] overflow-hidden"
          >
            {/* Repo Title Bar Header */}
            <div className="p-4 bg-[#16181a] border-b border-[#2c3136] flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2.5">
                <Layers className="text-[#99a0a8]" size={16} />
                <span className="font-semibold text-sm text-white">
                  {repo.name}
                </span>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#99a0a8] hover:text-[#579dff] transition-colors"
                >
                  <ExternalLink size={14} />
                </a>
              </div>

              <div className="flex items-center gap-4 text-xs font-medium text-[#99a0a8]">
                <span className="flex items-center gap-1">
                  <GitBranch size={12} /> {repo.branchesCount} branches
                </span>
                <span className="flex items-center gap-1">
                  <GitCommit size={12} /> {repo.commitsCount} commits
                </span>
              </div>
            </div>

            {/* Pull Requests Nested Table View */}
            <div className="p-2">
              {repo.pullRequests.length === 0 ? (
                <div className="p-4 text-xs text-[#99a0a8] italic">
                  No active or historical pull requests tracked for this
                  container.
                </div>
              ) : (
                <div className="divide-y divide-[#2c3136]/40">
                  {repo.pullRequests.map((pr) => (
                    <div
                      key={pr.id}
                      className="p-3 flex items-center justify-between hover:bg-[#22272b]/40 rounded transition-colors flex-wrap gap-4 text-sm"
                    >
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <div
                          className={`mt-0.5 shrink-0 ${
                            pr.status === "OPEN"
                              ? "text-blue-400"
                              : pr.status === "MERGED"
                                ? "text-purple-400"
                                : "text-gray-500"
                          }`}
                        >
                          <GitPullRequest size={16} />
                        </div>
                        <div className="min-w-0">
                          <p
                            className="font-medium text-[#deebff] truncate"
                            title={pr.title}
                          >
                            {pr.title}
                          </p>
                          <p className="text-xs text-[#99a0a8] mt-1 flex items-center gap-1.5 font-mono">
                            <span>#{pr.id}</span>
                            <span>•</span>
                            <span className="text-[#579dff] bg-[#22272b] px-1 rounded">
                              {pr.branchFrom}
                            </span>
                            <span>into</span>
                            <span className="text-gray-400 bg-[#22272b] px-1 rounded">
                              {pr.branchTo}
                            </span>
                          </p>
                        </div>
                      </div>

                      {/* Right metadata badges */}
                      <div className="flex items-center gap-4 shrink-0">
                        <div className="text-right">
                          <p className="text-xs text-[#deebff] font-medium">
                            {pr.author}
                          </p>
                          <span className="text-[10px] font-mono text-gray-500 uppercase font-semibold">
                            {pr.issueKey}
                          </span>
                        </div>

                        <span
                          className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wide ${
                            pr.status === "OPEN"
                              ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                              : pr.status === "MERGED"
                                ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                                : "bg-gray-500/10 text-gray-400"
                          }`}
                        >
                          {/* 👇 Changed 'Merged' to 'MERGED' here */}
                          {pr.status === "OPEN"
                            ? "Open"
                            : pr.status === "MERGED"
                              ? "Merged"
                              : pr.status.toLowerCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

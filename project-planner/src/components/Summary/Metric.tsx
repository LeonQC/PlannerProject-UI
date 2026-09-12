import React from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtext: string;
  icon: React.ReactNode;
  variant: "blue" | "green" | "amber" | "purple";
}

const colorVariants = {
  blue: { text: "text-[#579dff]", bg: "bg-[#0c66e4]/10 text-[#579dff]" },
  green: { text: "text-[#1f845a]", bg: "bg-[#1f845a]/10 text-[#1f845a]" },
  amber: { text: "text-[#ffab00]", bg: "bg-[#ffab00]/10 text-[#ffab00]" },
  purple: { text: "text-[#9F8FEF]", bg: "bg-[#9F8FEF]/10 text-[#9F8FEF]" },
};

export function MetricCard({
  title,
  value,
  subtext,
  icon,
  variant,
}: MetricCardProps) {
  const styles = colorVariants[variant];

  return (
    <div className="bg-[#1d2125] border border-[#2c3136] p-4 rounded-lg flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-[#99a0a8] uppercase tracking-wider">
          {title}
        </p>
        <h3 className={`text-2xl font-bold mt-1 ${styles.text}`}>{value}</h3>
        <p className="text-xs text-[#99a0a8] mt-1 flex items-center gap-1">
          {subtext}
        </p>
      </div>
      <div className={`p-3 rounded-lg ${styles.bg}`}>{icon}</div>
    </div>
  );
}

import { Plus, FileText, Image, X, Download } from "lucide-react";

export function IssueAttachments() {
  // Mock data representing attached files
  const attachments = [
    { id: 1, name: "architecture_v3.png", size: "2.4 MB", isImage: true },
    { id: 2, name: "api_integration_spec.pdf", size: "840 KB", isImage: false },
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-[#deebff]">Attachments</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {attachments.map((file) => (
          <div
            key={file.id}
            className="flex items-center justify-between p-2.5 rounded-lg bg-[#1d2125] border border-[#2c3136] hover:border-[#444c54] group transition-all"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="p-2 rounded bg-[#16181a] text-[#579dff] shrink-0 border border-[#2c3136]">
                {file.isImage ? <Image size={16} /> : <FileText size={16} />}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#deebff] truncate">
                  {file.name}
                </p>
                <p className="text-[11px] text-[#99a0a8]">{file.size}</p>
              </div>
            </div>

            {/* Hidden Action Cluster (Reveals on Hover) */}
            <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 pl-2">
              <button className="p-1 text-[#99a0a8] hover:text-[#deebff] rounded hover:bg-[#2c3136] transition-colors">
                <Download size={14} />
              </button>
              <button className="p-1 text-[#99a0a8] hover:text-[#ff5252] rounded hover:bg-[#2c3136] transition-colors">
                <X size={14} />
              </button>
            </div>
          </div>
        ))}

        <label className="flex items-center justify-center gap-2 p-2.5 rounded-lg border border-dashed border-[#2c3136] hover:border-[#579dff] bg-[#16181a] hover:bg-[#1d2125] cursor-pointer text-xs text-[#99a0a8] hover:text-[#deebff] transition-all min-h-[54px] select-none">
          <Plus size={14} />
          <span>Add attachment</span>
          <input type="file" className="hidden" multiple />
        </label>
      </div>
    </div>
  );
}

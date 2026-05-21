import { evidences } from '@/lib/data';
import type { EvidenceCategoryColor, EvidenceFileType } from '@/lib/types';

const categoryColors: Record<EvidenceCategoryColor, { bg: string; text: string }> = {
  green: { bg: '#E1F5EE', text: '#085041' },
  yellow: { bg: '#FFF9C4', text: '#633806' },
  blue: { bg: '#E3F2FD', text: '#0C447C' },
  purple: { bg: '#EEEDFE', text: '#3C3489' },
};

function FileIcon({ type }: { type: EvidenceFileType }) {
  switch (type) {
    case 'photo':
      return (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <rect x="1" y="2" width="8" height="6" rx="1" stroke="currentColor" strokeWidth="1" />
          <circle cx="3.5" cy="4.5" r="1" stroke="currentColor" strokeWidth="1" />
          <path d="M1 7l2-2 2 2 2-3 2 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'users':
      return (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <circle cx="4" cy="3.5" r="1.5" stroke="currentColor" strokeWidth="1" />
          <path d="M1 9c0-1.657 1.343-3 3-3s3 1.343 3 3" stroke="currentColor" strokeWidth="1" />
          <circle cx="7.5" cy="3.5" r="1" stroke="currentColor" strokeWidth="1" />
          <path d="M7 9c0-1.105.672-2 1.5-2" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    default:
      return (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <path d="M2 1h4.5L8 2.5V9H2V1Z" stroke="currentColor" strokeWidth="1" />
          <path d="M6 1v2h2" stroke="currentColor" strokeWidth="1" />
          <path d="M3.5 5h3M3.5 6.5h2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function EvidenceTab() {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="text-[13px] font-medium text-gray-900">施策エビデンス記録</div>
        <button className="flex items-center gap-1 text-[11px] px-3 py-1.5 rounded-lg bg-[#1D9E75] text-white">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2v8M2 6h8" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          記録を追加
        </button>
      </div>

      {/* Evidence cards grid */}
      <div className="grid grid-cols-2 gap-2">
        {evidences.map((ev) => {
          const color = categoryColors[ev.categoryColor];
          return (
            <div key={ev.id} className="bg-white border border-gray-200 rounded-xl p-3">
              <span
                className="text-[10px] px-1.5 py-0.5 rounded inline-block mb-1.5"
                style={{ background: color.bg, color: color.text }}
              >
                {ev.category}
              </span>
              <div className="text-[12px] font-medium text-gray-900 mb-1">{ev.title}</div>
              <div className="flex items-center gap-1 text-[11px] text-gray-400 mb-1.5">
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <rect x="1" y="2" width="9" height="8" rx="1" stroke="currentColor" strokeWidth="1" />
                  <path d="M1 4.5h9M3.5 1v2M7.5 1v2" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
                {ev.date}
              </div>
              <div className="flex gap-1 flex-wrap">
                {ev.files.map((f, i) => (
                  <span
                    key={i}
                    className="flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500"
                  >
                    <FileIcon type={f.type} />
                    {f.name}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

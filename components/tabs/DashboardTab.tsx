import { deadlines, categoryProgress } from '@/lib/data';
import type { DeadlineStatus } from '@/lib/types';

const kpis = [
  { label: '総合達成率', value: '68%', sub: '前月比 +12%', green: true },
  { label: '必須項目', value: '5/6', sub: 'あと1項目', green: false },
  { label: '申請まで', value: '148日', sub: '2026年10月17日', green: false },
  { label: 'エビデンス', value: '7件', sub: '記録済み', green: false },
];

const deadlineConfig: Record<DeadlineStatus, { dot: string; badge: string; badgeText: string; label: string }> = {
  doing: {
    dot: 'bg-[#EF9F27]',
    badge: 'bg-[#FFF9C4] text-[#633806]',
    badgeText: '進行中',
    label: '',
  },
  'not-started': {
    dot: 'bg-[#1D9E75]',
    badge: 'bg-[#E1F5EE] text-[#085041]',
    badgeText: '未着手',
    label: '',
  },
  alert: {
    dot: 'bg-[#E24B4A]',
    badge: 'bg-[#FCEBEB] text-[#791F1F]',
    badgeText: '要注意',
    label: '',
  },
  planned: {
    dot: 'bg-gray-400',
    badge: 'bg-gray-100 text-gray-500',
    badgeText: '予定',
    label: '',
  },
};

export default function DashboardTab() {
  return (
    <div>
      {/* KPI cards */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white rounded-lg border border-gray-200 p-3">
            <div className="text-[10px] text-gray-400 mb-1">{kpi.label}</div>
            <div className={`text-xl font-medium leading-none ${kpi.green ? 'text-[#1D9E75]' : 'text-gray-900'}`}>
              {kpi.value}
            </div>
            <div className="text-[10px] text-gray-400 mt-1">{kpi.sub}</div>
          </div>
        ))}
      </div>

      {/* Category progress */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-3">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[13px] font-medium text-gray-900">カテゴリ別 達成状況</span>
          <span className="text-[13px] font-medium text-[#1D9E75]">68%</span>
        </div>
        <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-3">
          <div className="h-full bg-[#1D9E75] rounded-full" style={{ width: '68%' }} />
        </div>
        <div className="flex flex-col gap-1.5">
          {categoryProgress.map((cat) => (
            <div key={cat.name} className="flex items-center gap-2">
              <span className="text-[11px] text-gray-400 w-[110px] shrink-0">{cat.name}</span>
              <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${cat.pct}%`, backgroundColor: cat.color }}
                />
              </div>
              <span className="text-[10px] text-gray-400 w-7 text-right">{cat.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Deadlines */}
      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="text-[13px] font-medium text-gray-900 mb-3">直近の締切・マイルストーン</div>
        <div className="flex flex-col">
          {deadlines.map((dl, i) => {
            const cfg = deadlineConfig[dl.status];
            return (
              <div
                key={dl.id}
                className={`flex items-center gap-2.5 py-1.5 ${i < deadlines.length - 1 ? 'border-b border-gray-100' : ''}`}
              >
                <div className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />
                <span className="text-[11px] text-gray-400 w-[90px] shrink-0">{dl.date}</span>
                <span className="text-[12px] text-gray-800 flex-1">{dl.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${cfg.badge}`}>
                  {cfg.badgeText}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

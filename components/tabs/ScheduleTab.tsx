import { tasks } from '@/lib/data';
import type { TaskStatus } from '@/lib/types';

const months = ['5月', '6月', '7月', '8月', '9月', '10月', '11月〜'];

const phases = [
  { label: '準備期', left: '0%', width: '43%', bg: '#E1F5EE', text: '#085041', name: '要件理解・データ整備' },
  { label: '申請期', left: '43%', width: '28%', bg: '#FFF9C4', text: '#633806', name: '書類作成・提出' },
  { label: '認定手続', left: '71%', width: '29%', bg: '#E3F2FD', text: '#0C447C', name: '費用支払・内定' },
];

const taskStatusConfig: Record<TaskStatus, { bg: string; border: string; icon: React.ReactNode; badge: string; badgeText: string }> = {
  done: {
    bg: 'bg-[#1D9E75]',
    border: '',
    icon: (
      <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
        <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    badge: 'bg-[#E1F5EE] text-[#085041]',
    badgeText: '済み',
  },
  doing: {
    bg: 'bg-[#EF9F27]',
    border: '',
    icon: (
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <circle cx="2" cy="5" r="1" fill="white" />
        <circle cx="5" cy="5" r="1" fill="white" />
        <circle cx="8" cy="5" r="1" fill="white" />
      </svg>
    ),
    badge: 'bg-[#FFF9C4] text-[#633806]',
    badgeText: '進行中',
  },
  pending: {
    bg: 'bg-gray-100',
    border: 'border border-gray-300',
    icon: (
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <circle cx="5" cy="5" r="4" stroke="#9ca3af" strokeWidth="1.2" />
      </svg>
    ),
    badge: 'bg-gray-100 text-gray-500',
    badgeText: '未着手',
  },
  alert: {
    bg: 'bg-[#FCEBEB]',
    border: 'border border-[#F09595]',
    icon: (
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M5 1L9 9H1L5 1Z" stroke="#E24B4A" strokeWidth="1.2" />
        <path d="M5 4v2M5 7.5v.01" stroke="#E24B4A" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    badge: 'bg-[#FCEBEB] text-[#791F1F]',
    badgeText: '要注意',
  },
};

export default function ScheduleTab() {
  return (
    <div>
      {/* Gantt chart */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-3">
        <div className="text-[12px] font-medium text-gray-900 mb-3">申請スケジュール（2026〜2027）</div>

        {/* Month headers */}
        <div className="grid mb-2 pb-2 border-b border-gray-100" style={{ gridTemplateColumns: '90px 1fr' }}>
          <div />
          <div className="grid" style={{ gridTemplateColumns: 'repeat(7, 1fr)' }}>
            {months.map((m) => (
              <div key={m} className="text-[10px] text-gray-400 text-center">{m}</div>
            ))}
          </div>
        </div>

        {/* Phase bars */}
        {phases.map((phase) => (
          <div
            key={phase.label}
            className="grid mb-1.5"
            style={{ gridTemplateColumns: '90px 1fr', gap: '8px', alignItems: 'center' }}
          >
            <div className="text-[10px] font-medium text-gray-800">{phase.label}</div>
            <div className="relative h-6">
              <div
                className="absolute h-6 rounded flex items-center px-2 text-[10px] font-medium whitespace-nowrap overflow-hidden"
                style={{
                  left: phase.left,
                  width: phase.width,
                  background: phase.bg,
                  color: phase.text,
                }}
              >
                {phase.name}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Task list */}
      <div>
        <div className="text-[12px] font-medium text-gray-900 mb-2">タスク一覧</div>
        {tasks.map((task) => {
          const cfg = taskStatusConfig[task.status];
          return (
            <div
              key={task.id}
              className="flex items-center gap-2.5 px-2.5 py-1.5 bg-white rounded-lg border border-gray-200 mb-1"
            >
              <div
                className={`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 ${cfg.bg} ${cfg.border}`}
              >
                {cfg.icon}
              </div>
              <span className="text-[12px] text-gray-800 flex-1">{task.label}</span>
              <span className="text-[10px] text-gray-400">{task.date}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${cfg.badge}`}>
                {cfg.badgeText}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

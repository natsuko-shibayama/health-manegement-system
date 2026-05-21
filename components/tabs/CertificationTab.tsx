'use client';

import { useState } from 'react';
import { checkSections } from '@/lib/data';
import type { CheckStatus, CheckTag } from '@/lib/types';

type Filter = 'all' | 'must' | 'incomplete' | 'doing';

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'すべて' },
  { id: 'must', label: '必須のみ' },
  { id: 'incomplete', label: '未達成のみ' },
  { id: 'doing', label: '進行中' },
];

function CheckIcon({ status }: { status: CheckStatus }) {
  if (status === 'done') {
    return (
      <div className="w-[18px] h-[18px] rounded border border-[#1D9E75] bg-[#1D9E75] flex items-center justify-center shrink-0 mt-0.5">
        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
          <path d="M1 4l3 3 5-6" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }
  if (status === 'doing') {
    return (
      <div className="w-[18px] h-[18px] rounded border border-[#EF9F27] bg-[#FFF9C4] shrink-0 mt-0.5" />
    );
  }
  return (
    <div className="w-[18px] h-[18px] rounded border border-gray-300 shrink-0 mt-0.5" />
  );
}

function StatusBadge({ status }: { status: CheckStatus }) {
  if (status === 'done') {
    return <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E1F5EE] text-[#085041]">達成済み</span>;
  }
  if (status === 'doing') {
    return <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E3F2FD] text-[#0C447C]">進行中</span>;
  }
  return <span className="text-[10px] px-1.5 py-0.5 rounded bg-gray-100 text-gray-500">未着手</span>;
}

function TagBadge({ tag }: { tag: CheckTag }) {
  if (tag === 'must') {
    return <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#E1F5EE] text-[#085041]">必須</span>;
  }
  return <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#FFF9C4] text-[#633806]">選択</span>;
}

export default function CertificationTab() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all');

  const filteredSections = checkSections.map((section) => ({
    ...section,
    items: section.items.filter((item) => {
      if (activeFilter === 'must') return item.tag === 'must';
      if (activeFilter === 'incomplete') return item.status !== 'done';
      if (activeFilter === 'doing') return item.status === 'doing';
      return true;
    }),
  })).filter((s) => s.items.length > 0);

  return (
    <div>
      {/* Filter buttons */}
      <div className="flex gap-1.5 mb-3 flex-wrap">
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setActiveFilter(f.id)}
            className={`text-[11px] px-2.5 py-1 rounded-full border transition-colors ${
              activeFilter === f.id
                ? 'bg-[#E1F5EE] text-[#085041] border-[#9FE1CB]'
                : 'border-gray-300 text-gray-500 hover:border-gray-400'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Sections */}
      {filteredSections.map((section) => {
        const doneCount = section.items.filter((i) => i.status === 'done').length;
        return (
          <div key={section.id} className="mb-3">
            <div className="flex items-center justify-between px-2.5 py-2 bg-gray-50 rounded-lg mb-1.5">
              <span className="text-[12px] font-medium text-gray-800">{section.title}</span>
              <span className="text-[11px] text-gray-400">{doneCount}/{section.items.length} 完了</span>
            </div>
            {section.items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-2.5 px-2.5 py-2 bg-white rounded-lg border border-gray-200 mb-1"
              >
                <CheckIcon status={item.status} />
                <div className="flex-1">
                  <div className="text-[12px] text-gray-800 leading-relaxed">{item.title}</div>
                  <div className="flex gap-1.5 mt-1 flex-wrap">
                    <TagBadge tag={item.tag} />
                    <StatusBadge status={item.status} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
}

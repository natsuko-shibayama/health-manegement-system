'use client';

import { useState } from 'react';
import TopBar from '@/components/TopBar';
import DashboardTab from '@/components/tabs/DashboardTab';
import CertificationTab from '@/components/tabs/CertificationTab';
import ScheduleTab from '@/components/tabs/ScheduleTab';
import EvidenceTab from '@/components/tabs/EvidenceTab';

type Tab = 'dashboard' | 'certification' | 'schedule' | 'evidence';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  {
    id: 'dashboard',
    label: 'ダッシュボード',
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect x="1" y="1" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
        <rect x="7" y="1" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
        <rect x="1" y="7" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
        <rect x="7" y="7" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    ),
  },
  {
    id: 'certification',
    label: '認定チェック',
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect x="1" y="1" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3.5 6l2 2 3-3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'schedule',
    label: 'スケジュール',
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect x="1" y="2" width="10" height="9" rx="1" stroke="currentColor" strokeWidth="1.2" />
        <path d="M1 5h10M4 1v2M8 1v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'evidence',
    label: 'エビデンス',
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M3 1h5l3 3v7H1V1h2Z" stroke="currentColor" strokeWidth="1.2" />
        <path d="M7 1v3h3" stroke="currentColor" strokeWidth="1.2" />
        <path d="M3 6.5h6M3 8.5h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-[680px] mx-auto bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
        <TopBar />

        {/* Tab navigation */}
        <div className="bg-white border-b border-gray-200 flex px-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 text-[12px] px-3.5 py-2.5 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'text-[#1D9E75] border-[#1D9E75] font-medium'
                  : 'text-gray-400 border-transparent hover:text-gray-600'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-4">
          {activeTab === 'dashboard' && <DashboardTab />}
          {activeTab === 'certification' && <CertificationTab />}
          {activeTab === 'schedule' && <ScheduleTab />}
          {activeTab === 'evidence' && <EvidenceTab />}
        </div>
      </div>
    </div>
  );
}

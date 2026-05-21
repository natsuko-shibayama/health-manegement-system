import type { CheckSection, Task, Deadline, Evidence, CategoryProgress } from './types';

export const checkSections: CheckSection[] = [
  {
    id: 'cat1',
    title: '1. 経営理念・方針',
    items: [
      {
        id: 'c1-1',
        title: '健康宣言の社内外への発信・経営者の健診受診',
        status: 'done',
        tag: 'must',
      },
    ],
  },
  {
    id: 'cat2',
    title: '2. 組織体制',
    items: [
      { id: 'c2-1', title: '健康づくり担当者の設置（全事業場）', status: 'done', tag: 'must' },
      {
        id: 'c2-2',
        title: '40歳以上の健診データ 保険者へ提供（意思表示）',
        status: 'done',
        tag: 'must',
      },
      {
        id: 'c2-3',
        title: '産業医・保健師等との連携体制の整備',
        status: 'doing',
        tag: 'optional',
      },
    ],
  },
  {
    id: 'cat3',
    title: '3. 制度・施策実行',
    items: [
      { id: 'c3-1', title: '定期健診受診率（実質100%）', status: 'done', tag: 'must' },
      {
        id: 'c3-2',
        title: 'メンタルヘルス対策の実施（相談窓口等）',
        status: 'doing',
        tag: 'optional',
      },
      {
        id: 'c3-3',
        title: '運動機会の提供・食生活改善施策',
        status: 'not-started',
        tag: 'optional',
      },
      {
        id: 'c3-4',
        title: '高年齢従業員（60歳以上）への健康支援 ★新設',
        status: 'not-started',
        tag: 'optional',
      },
    ],
  },
  {
    id: 'cat4',
    title: '4. 評価・改善',
    items: [
      {
        id: 'c4-1',
        title: '健康経営の効果検証・PDCAサイクルの実施',
        status: 'doing',
        tag: 'must',
      },
      {
        id: 'c4-2',
        title: '従業員アンケートによる施策評価',
        status: 'not-started',
        tag: 'optional',
      },
    ],
  },
  {
    id: 'cat5',
    title: '5. 法令遵守',
    items: [
      { id: 'c5-1', title: '労働安全衛生法の遵守', status: 'done', tag: 'must' },
      { id: 'c5-2', title: '過重労働対策の実施', status: 'done', tag: 'must' },
    ],
  },
];

export const deadlines: Deadline[] = [
  { id: 'd1', date: '2026年7月末', label: '健康宣言 保険者へ提出', status: 'doing' },
  { id: 'd2', date: '2026年8月18日', label: '申請受付 開始', status: 'not-started' },
  { id: 'd3', date: '2026年10月17日', label: '申請締切（17時厳守）', status: 'alert' },
  { id: 'd4', date: '2027年3月', label: '認定発表', status: 'planned' },
];

export const tasks: Task[] = [
  { id: 't1', label: '認定要件の理解・ギャップ分析', date: '完了', status: 'done' },
  { id: 't2', label: '健康宣言 保険者への提出', date: '7月末', status: 'doing' },
  { id: 't3', label: '申請ID発行・書類ダウンロード', date: '8月中旬', status: 'pending' },
  { id: 't4', label: '申請書類 最終提出', date: '10/17 17時', status: 'alert' },
];

export const evidences: Evidence[] = [
  {
    id: 'e1',
    category: '健康宣言',
    categoryColor: 'green',
    title: '健康経営宣言書の社内掲示・HP公開',
    date: '2026年4月1日',
    files: [
      { type: 'pdf', name: '宣言書.pdf' },
      { type: 'photo', name: '掲示写真' },
    ],
  },
  {
    id: 'e2',
    category: '定期健診',
    categoryColor: 'yellow',
    title: '全従業員 定期健康診断の実施',
    date: '2026年4月15日',
    files: [
      { type: 'list', name: '受診率一覧' },
      { type: 'pdf', name: '報告書.pdf' },
    ],
  },
  {
    id: 'e3',
    category: '運動支援',
    categoryColor: 'blue',
    title: '社内ウォーキングイベント開催',
    date: '2026年5月10日',
    files: [
      { type: 'users', name: '参加名簿' },
      { type: 'photo', name: '写真3枚' },
    ],
  },
  {
    id: 'e4',
    category: 'メンタル',
    categoryColor: 'purple',
    title: 'ストレスチェック実施（任意）',
    date: '2026年6月1日',
    files: [{ type: 'list', name: '実施報告書' }],
  },
];

export const categoryProgress: CategoryProgress[] = [
  { name: '1. 経営理念・方針', pct: 100, color: '#1D9E75' },
  { name: '2. 組織体制', pct: 67, color: '#1D9E75' },
  { name: '3. 制度・施策実行', pct: 55, color: '#EF9F27' },
  { name: '4. 評価・改善', pct: 50, color: '#EF9F27' },
  { name: '5. 法令遵守', pct: 100, color: '#1D9E75' },
];

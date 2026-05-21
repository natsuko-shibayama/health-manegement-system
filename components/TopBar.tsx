export default function TopBar() {
  return (
    <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
      <div className="text-[15px] font-medium text-gray-900">
        Re<span className="text-[#1D9E75]">Body</span>
        <span className="text-[11px] font-normal text-gray-400 ml-2">健康経営サポートシステム</span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">株式会社サンプル</span>
        <div className="w-7 h-7 rounded-full bg-[#E1F5EE] text-[#085041] text-[11px] font-medium flex items-center justify-center">
          山田
        </div>
      </div>
    </div>
  );
}

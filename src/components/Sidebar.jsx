import {
  AlertTriangleIcon,
  FileCheckIcon,
  LayoutDashboardIcon,
  MessageSquareTextIcon,
  RotateCcwIcon,
  ScaleIcon,
} from './Icons';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboardIcon },
  { id: 'matching', label: 'Cause List Matching', icon: FileCheckIcon },
  { id: 'mismatch', label: 'Mismatch Alert', icon: AlertTriangleIcon },
  { id: 'brief', label: 'WhatsApp Brief', icon: MessageSquareTextIcon },
];

export function Sidebar({
  activeView,
  onNavigate,
  pendingReviewCount,
  meta,
  onResetDemo,
}) {
  return (
    <aside className="w-64 shrink-0 bg-[#162642] text-white flex flex-col justify-between h-full">
      <div className="p-5">
        <div className="flex items-center gap-3 px-1">
          <div className="w-9 h-9 rounded-xl bg-[#0E7490] flex items-center justify-center text-white shrink-0">
            <ScaleIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="font-heading font-bold text-[20px] leading-tight text-white tracking-tight">
              CourtSync
            </div>
            <div className="text-[12px] text-white/65 leading-tight mt-0.5">
              {meta.chamberName}
            </div>
          </div>
        </div>

        <nav className="mt-7 space-y-1.5" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            const isMismatch = item.id === 'mismatch';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-full text-[14px] transition-colors text-left cursor-pointer ${
                  isActive
                    ? 'bg-[#0E7490] text-white font-semibold'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-white' : 'text-white/70'
                    }`}
                  />
                  <span>{item.label}</span>
                </span>

                {isMismatch && (
                  <span
                    className={`tabular-nums inline-flex items-center justify-center min-w-[22px] h-[20px] px-1.5 rounded-full text-[12px] font-bold ${
                      pendingReviewCount > 0
                        ? 'bg-[#FEF3C7] text-[#B45309]'
                        : 'bg-[#DCFCE7] text-[#15803D]'
                    }`}
                  >
                    {pendingReviewCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-5">
        <button
          type="button"
          onClick={onResetDemo}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-white/35 bg-transparent hover:bg-white/10 text-white text-[13px] font-medium transition-colors cursor-pointer"
        >
          <RotateCcwIcon className="w-3.5 h-3.5 text-white/80" />
          Reset Demo
        </button>
      </div>
    </aside>
  );
}

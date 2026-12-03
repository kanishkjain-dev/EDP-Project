import { AlertTriangleIcon, CheckCircleIcon } from './Icons';

const STATUS_STYLES = {
  Listed: 'bg-[#DCFCE7] text-[#15803D]',
  Verified: 'bg-[#DCFCE7] text-[#15803D]',
  Mismatch: 'bg-[#FEF3C7] text-[#B45309]',
  'Awaiting List': 'bg-[#F1F5F9] text-[#475569]',
};

export function StatusBadge({ status }) {
  const styleClass = STATUS_STYLES[status] || STATUS_STYLES['Awaiting List'];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[12px] font-bold whitespace-nowrap ${styleClass}`}
    >
      {status === 'Verified' && (
        <CheckCircleIcon className="w-3.5 h-3.5 text-[#15803D]" />
      )}
      {status === 'Mismatch' && (
        <AlertTriangleIcon className="w-3.5 h-3.5 text-[#B45309]" />
      )}
      {status}
    </span>
  );
}

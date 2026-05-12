export function StatusPill({ value }: { value: string }) {
  const tone: Record<string, string> = {
    paid: 'bg-green-100 text-green-800',
    sent: 'bg-blue-100 text-blue-800',
    overdue: 'bg-red-100 text-red-800',
    pending: 'bg-amber-100 text-amber-800',
    approved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800',
    cancelled: 'bg-gray-100 text-gray-800',
    draft: 'bg-gray-100 text-gray-800'
  };
  return <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-bold ${tone[value] || 'bg-gray-100 text-gray-800'}`}>{value}</span>;
}

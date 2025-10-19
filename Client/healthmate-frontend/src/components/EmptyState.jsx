export default function EmptyState({ title, subtitle }) {
  return (
    <div className="text-center text-brand-700 bg-brand-50 border border-brand-200 rounded-xl p-8">
      <div className="text-lg font-semibold">{title}</div>
      {subtitle && <div className="text-sm mt-1">{subtitle}</div>}
    </div>
  );
}
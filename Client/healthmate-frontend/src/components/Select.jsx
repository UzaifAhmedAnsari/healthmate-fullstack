export default function Select({ label, children, ...props }) {
  return (
    <label className="block">
      {label && <span className="block text-sm text-brand-700 mb-1">{label}</span>}
      <select
        className="w-full border border-brand-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand-400"
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
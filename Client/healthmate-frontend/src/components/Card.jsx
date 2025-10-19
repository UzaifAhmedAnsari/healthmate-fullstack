export default function Card({ title, children, actions }) {
  return (
    <div className="bg-white shadow-sm rounded-xl border border-brand-100 p-4 hover:shadow-md transition-shadow">
      {title && <div className="font-semibold text-brand-800 mb-2">{title}</div>}
      {children}
      {actions && <div className="mt-3">{actions}</div>}
    </div>
  );
}
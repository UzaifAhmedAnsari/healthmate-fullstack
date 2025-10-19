export default function Button({ children, className = "", ...props }) {
  return (
    <button
      className={`px-3 py-2 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-all ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
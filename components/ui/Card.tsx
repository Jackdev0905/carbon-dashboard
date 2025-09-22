export default function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-2 sm:p-4 bg-white rounded-xl shadow ${className}`}>{children}</div>;
}

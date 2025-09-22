export function Spinner({ size = 8 }: { size?: number }) {
  // Tailwind animate-spin + border trick
  const s = size;
  return (
    <div className="flex items-center justify-center p-4">
      <div
        style={{ width: `${s}rem`, height: `${s}rem` }}
        className="rounded-full border-4 border-gray-200 border-t-gray-600 animate-spin"
      />
    </div>
  );
}

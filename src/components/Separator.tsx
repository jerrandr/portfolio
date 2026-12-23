export default function Separator({ className = "" }: { className?: string }) {
  return (
    <div className={`h-px w-full max-w-[1120px] bg-[#E5E5E5] ${className}`} aria-hidden="true" />
  );
}

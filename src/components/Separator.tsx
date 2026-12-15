export default function Separator({ className = "" }: { className?: string }) {
  return (
    <div className={`flex h-[12px] w-[159px] items-center justify-center gap-[5px] lg:w-[170px] ${className}`} aria-hidden="true">
      {Array.from({ length: 9 }, (_, index) => (
        <span key={index} className={`h-[2px] w-[14px] bg-black ${index % 2 ? "-rotate-12" : "rotate-12"}`} />
      ))}
    </div>
  );
}

/** Temporary content for dashboard pages that are built in the next steps. */
export function PagePlaceholder({ title, note }: { title: string; note: string }) {
  return (
    <div className="grid min-h-[60vh] place-items-center px-6 py-20 text-center">
      <div>
        <h1 className="font-display text-[28px] font-bold text-white">{title}</h1>
        <p className="mt-3 max-w-[420px] text-[15px] text-[#8b8e9b]">{note}</p>
      </div>
    </div>
  );
}

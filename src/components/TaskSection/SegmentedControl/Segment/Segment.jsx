export function Segment({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`whitespace-nowrap rounded-[7px] px-3.5 py-[5px] text-center text-base font-medium max-[480px]:flex-1 max-[480px]:px-2 max-[480px]:text-[13px] focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-1 focus-visible:outline-[#0088ff] ${
        active
          ? 'bg-white text-ink shadow-[0_2px_4px_rgb(145_145_145_/_25%)]'
          : 'bg-shell text-[#989898]'
      }`}
    >
      {children}
    </button>
  );
}

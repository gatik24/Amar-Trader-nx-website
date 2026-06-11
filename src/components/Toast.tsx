type Props = {
  show: boolean;
  message: string;
};

export default function Toast({ show, message }: Props) {
  return (
    <div
      className={`fixed bottom-24 sm:bottom-8 left-1/2 -translate-x-1/2 z-[200] transition-all duration-300 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-3 px-5 py-3 rounded-full bg-slate-900 text-white shadow-2xl shadow-slate-900/30 border border-white/10">
        <span className="w-7 h-7 rounded-full bg-green-500 flex items-center justify-center text-xs">
          <i className="fas fa-check" />
        </span>
        <span className="text-sm font-medium">{message}</span>
      </div>
    </div>
  );
}

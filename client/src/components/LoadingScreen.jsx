export default function LoadingScreen({ title = "Loading", subtitle, compact = false }) {
    return (
        <div className={`flex h-full w-full items-center justify-center ${compact ? "p-4" : "p-8"}`}>
            <div className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-slate-950/70 px-6 py-5 text-center shadow-2xl backdrop-blur-md">
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/15 border-t-cyan-300" />
                <div className="space-y-1">
                    <p className="text-sm font-medium uppercase tracking-[0.3em] text-cyan-100/80">
                        {title}
                    </p>
                    {subtitle && <p className="text-sm text-white/65">{subtitle}</p>}
                </div>
            </div>
        </div>
    );
}
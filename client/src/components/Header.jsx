export default function Header({ eyebrow, title, subtitle }) {
    return (
        <header className="space-y-4 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.35em] text-cyan-100/80">
                <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.8)]" />
                {eyebrow}
            </div>
            <div className="space-y-3">
                <h1 className="max-w-3xl text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {title}
                </h1>
                <p className="max-w-2xl text-pretty text-base leading-7 text-white/72 sm:text-lg">
                    {subtitle}
                </p>
            </div>
        </header>
    );
}
import { Link } from "react-router-dom";
import CopyButton from "./CopyButton";

export default function Toolbar({
    onReload,
    onRecord,
    onZoomIn,
    onZoomOut,
    onFocusObject,
    onResetView,
    backgroundColor,
    onBackgroundColorChange,
    shareUrl,
    station,
    onStationChange,
    autoRotate,
    onToggleAutoRotate,
    isRecording,
}) {
    return (
        <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-xl sm:px-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-1">
                <p className="text-sm font-medium text-white">Viewer controls</p>
                <p className="text-xs text-white/55">Left drag rotates, right drag pans, wheel zooms, and the stations jump to fixed camera views.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1">
                    {[1, 2, 3, 4].map((value) => (
                        <button
                            key={value}
                            type="button"
                            onClick={() => onStationChange(value)}
                            className={`min-w-10 rounded-full px-3 py-1 text-xs font-semibold transition ${
                                station === value
                                    ? "bg-cyan-300 text-slate-950"
                                    : "text-white/70 hover:bg-white/10"
                            }`}
                        >
                            {String(value).padStart(2, "0")}
                        </button>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={onZoomOut}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                    Zoom out
                </button>
                <button
                    type="button"
                    onClick={onZoomIn}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                    Zoom in
                </button>
                <button
                    type="button"
                    onClick={onFocusObject}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                    Focus object
                </button>
                <button
                    type="button"
                    onClick={onResetView}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                    Reset view
                </button>
                <button
                    type="button"
                    onClick={onReload}
                    className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-50 transition hover:bg-cyan-300/20"
                >
                    Reload canvas
                </button>
                <button
                    type="button"
                    onClick={onRecord}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        isRecording
                            ? "border-rose-300/30 bg-rose-500/20 text-rose-100 hover:bg-rose-500/30"
                            : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                    }`}
                >
                    {isRecording ? "Stop record" : "Record"}
                </button>
                <button
                    type="button"
                    onClick={onToggleAutoRotate}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                        autoRotate
                            ? "border-cyan-300/30 bg-cyan-300/15 text-cyan-50 hover:bg-cyan-300/25"
                            : "border-white/10 bg-white/5 text-white hover:bg-white/10"
                    }`}
                >
                    {autoRotate ? "Auto rotate on" : "Auto rotate off"}
                </button>
                <label className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-white">
                    <span className="text-white/65">Background</span>
                    <input
                        type="color"
                        value={backgroundColor}
                        onChange={(event) => onBackgroundColorChange(event.target.value)}
                        className="h-8 w-8 cursor-pointer rounded-full border-0 bg-transparent p-0"
                        aria-label="Background color"
                    />
                </label>
                <CopyButton text={shareUrl} label="Copy link" className="border-cyan-300/25 bg-cyan-300/10 text-cyan-50 hover:bg-cyan-300/20" />
                <Link
                    to="/"
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                >
                    Upload new
                </Link>
            </div>
        </div>
    );
}
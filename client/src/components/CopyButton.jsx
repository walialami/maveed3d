import { useState } from "react";

export default function CopyButton({ text, label = "Copy link", copiedLabel = "Copied", className = "" }) {
    const [copied, setCopied] = useState(false);

    async function copyText() {
        if (!text) return;

        try {
            if (navigator.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
            } else {
                const textarea = document.createElement("textarea");
                textarea.value = text;
                textarea.setAttribute("readonly", "true");
                textarea.style.position = "absolute";
                textarea.style.left = "-9999px";
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand("copy");
                document.body.removeChild(textarea);
            }

            setCopied(true);
            window.setTimeout(() => setCopied(false), 1500);
        } catch (error) {
            console.error("Failed to copy link", error);
        }
    }

    return (
        <button
            type="button"
            onClick={copyText}
            disabled={!text}
            className={`rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
        >
            {copied ? copiedLabel : label}
        </button>
    );
}
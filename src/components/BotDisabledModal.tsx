
"use client";

import { useEffect, useState } from "react";

export default function BotDisabledModal() {
    const [isOpen, setIsOpen] = useState(true);

    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 backdrop-blur-sm">
            <div className="relative mx-4 w-full max-w-md rounded-3xl border border-white/10 bg-[#111827] p-6 shadow-2xl">

                <h2 className="mb-4 text-2xl font-bold text-white">
                    Bot Unavailable
                </h2>

                <p className="mb-6 text-white/70">
                    The bot is currently disabled.
                    All Discord bot features are temporarily unavailable.
                </p>

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        className="rounded-xl border border-white/10 px-5 py-2 text-white transition hover:bg-white/10"
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
}

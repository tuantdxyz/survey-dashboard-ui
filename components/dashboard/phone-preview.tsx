"use client";

import { Wifi, Battery, Signal } from "lucide-react";

export type QuestionType = "text" | "rating" | "choice" | "yesno";

export interface Question {
    id: string;
    text: string;
    type: QuestionType;
    options?: string[];
}

type Props = {
    questions: Question[];
    title?: string;
};

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
    text: "Văn bản",
    rating: "Đánh giá",
    choice: "Lựa chọn",
    yesno: "Có / Không",
};

function PreviewQuestion({ q, index }: { q: Question; index: number }) {
    if (q.type === "rating") {
        return (
            <div className="space-y-2">
                <p className="text-[13px] font-medium text-gray-800 leading-snug">
                    <span className="text-violet-500 font-bold mr-1">{index + 1}.</span>
                    {q.text || <span className="text-gray-400 italic">Chưa nhập câu hỏi…</span>}
                </p>
                <div className="flex gap-1.5 justify-center">
                    {[1, 2, 3, 4, 5].map((n) => (
                        <div
                            key={n}
                            className="w-8 h-8 rounded-full border-2 border-violet-300 flex items-center justify-center text-xs font-semibold text-violet-600 bg-violet-50"
                        >
                            {n}
                        </div>
                    ))}
                </div>
                <p className="text-[10px] text-center text-gray-400">Chọn từ 1 (kém) đến 5 (xuất sắc)</p>
            </div>
        );
    }

    if (q.type === "yesno") {
        return (
            <div className="space-y-2">
                <p className="text-[13px] font-medium text-gray-800 leading-snug">
                    <span className="text-violet-500 font-bold mr-1">{index + 1}.</span>
                    {q.text || <span className="text-gray-400 italic">Chưa nhập câu hỏi…</span>}
                </p>
                <div className="flex gap-2">
                    <div className="flex-1 py-1.5 rounded-lg border-2 border-emerald-400 bg-emerald-50 text-center text-xs font-semibold text-emerald-600">
                        ✓ Có
                    </div>
                    <div className="flex-1 py-1.5 rounded-lg border-2 border-red-300 bg-red-50 text-center text-xs font-semibold text-red-500">
                        ✕ Không
                    </div>
                </div>
            </div>
        );
    }

    if (q.type === "choice") {
        const opts = q.options?.length ? q.options : ["Lựa chọn A", "Lựa chọn B", "Lựa chọn C"];
        return (
            <div className="space-y-2">
                <p className="text-[13px] font-medium text-gray-800 leading-snug">
                    <span className="text-violet-500 font-bold mr-1">{index + 1}.</span>
                    {q.text || <span className="text-gray-400 italic">Chưa nhập câu hỏi…</span>}
                </p>
                <div className="space-y-1.5">
                    {opts.map((opt, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-2 py-1.5 px-2.5 rounded-lg border border-gray-200 bg-gray-50"
                        >
                            <div className="w-3.5 h-3.5 rounded-full border-2 border-violet-400 flex-shrink-0" />
                            <span className="text-[11px] text-gray-700">{opt}</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // default: text
    return (
        <div className="space-y-2">
            <p className="text-[13px] font-medium text-gray-800 leading-snug">
                <span className="text-violet-500 font-bold mr-1">{index + 1}.</span>
                {q.text || <span className="text-gray-400 italic">Chưa nhập câu hỏi…</span>}
            </p>
            <div className="h-8 rounded-lg border border-gray-200 bg-gray-50 px-2.5 flex items-center">
                <span className="text-[11px] text-gray-400">Nhập câu trả lời…</span>
            </div>
        </div>
    );
}

export default function PhonePreview({ questions, title = "Khảo sát mới" }: Props) {
    return (
        <div className="flex flex-col items-center gap-3 select-none">
            {/* Label */}
            <span className="text-xs font-medium text-muted-foreground tracking-wide uppercase">
                Live Preview
            </span>

            {/* Phone frame */}
            <div
                className="relative rounded-[2.5rem] border-[3px] border-gray-800 bg-gray-800 shadow-2xl"
                style={{ width: 260, minHeight: 520 }}
            >
                {/* Top notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-gray-800 rounded-b-2xl z-10 flex items-center justify-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-gray-600" />
                    <div className="w-6 h-1.5 rounded-full bg-gray-600" />
                </div>

                {/* Side buttons */}
                <div className="absolute -left-[5px] top-20 w-[4px] h-8 bg-gray-700 rounded-l-sm" />
                <div className="absolute -left-[5px] top-32 w-[4px] h-8 bg-gray-700 rounded-l-sm" />
                <div className="absolute -right-[5px] top-24 w-[4px] h-12 bg-gray-700 rounded-r-sm" />

                {/* Screen */}
                <div className="bg-white rounded-[2.2rem] overflow-hidden" style={{ minHeight: 516 }}>
                    {/* Status bar */}
                    <div className="flex items-center justify-between px-5 pt-7 pb-1 bg-white">
                        <span className="text-[10px] font-semibold text-gray-800">9:41</span>
                        <div className="flex items-center gap-1">
                            <Signal className="w-2.5 h-2.5 text-gray-700" />
                            <Wifi className="w-2.5 h-2.5 text-gray-700" />
                            <Battery className="w-3 h-3 text-gray-700" />
                        </div>
                    </div>

                    {/* Survey header */}
                    <div className="px-4 py-3 bg-gradient-to-br from-violet-600 to-indigo-600">
                        <p className="text-[9px] font-semibold text-violet-200 uppercase tracking-widest mb-0.5">
                            Survly
                        </p>
                        <h3 className="text-sm font-bold text-white leading-tight line-clamp-1">
                            {title}
                        </h3>
                        {questions.length > 0 && (
                            <div className="flex items-center gap-2 mt-1.5">
                                <div className="flex-1 h-1 rounded-full bg-white/30">
                                    <div
                                        className="h-1 rounded-full bg-white transition-all"
                                        style={{ width: "20%" }}
                                    />
                                </div>
                                <span className="text-[9px] text-white/80">
                                    1 / {questions.length}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Questions */}
                    <div className="px-4 py-3 space-y-4 overflow-y-auto" style={{ maxHeight: 340 }}>
                        {questions.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-10 text-center gap-2">
                                <div className="w-12 h-12 rounded-full bg-violet-100 flex items-center justify-center">
                                    <span className="text-2xl">📋</span>
                                </div>
                                <p className="text-[11px] text-gray-400 leading-relaxed">
                                    Nhập mô tả bên trái và nhấn{" "}
                                    <span className="text-violet-500 font-semibold">Tạo bằng AI</span>{" "}
                                    để bắt đầu.
                                </p>
                            </div>
                        ) : (
                            <>
                                {questions.map((q, i) => (
                                    <div
                                        key={q.id}
                                        className="bg-white rounded-xl border border-gray-100 shadow-sm p-3"
                                    >
                                        <PreviewQuestion q={q} index={i} />
                                    </div>
                                ))}
                                {/* Submit button */}
                                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold shadow-md mt-2">
                                    Gửi phản hồi →
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                    <div
                        key={i}
                        className={`rounded-full transition-all ${i === 0 ? "w-4 h-1.5 bg-violet-500" : "w-1.5 h-1.5 bg-gray-300"}`}
                    />
                ))}
            </div>
        </div>
    );
}

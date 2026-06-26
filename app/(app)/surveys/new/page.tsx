"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import {
    Bot,
    Save,
    Loader2,
    Sparkles,
    ChevronDown,
    X,
    ClipboardList,
    Wand2,
    ArrowLeft,
} from "lucide-react";
import Link from "next/link";
import SurveyEditor from "@/components/dashboard/survey-editor";
import PhonePreview from "@/components/dashboard/phone-preview";
import { type Question } from "@/components/dashboard/phone-preview";
import { useSurveyDraft } from "@/hooks/useSurveyDraft";

// ─── AI Prompt Suggestions ───────────────────────────────────────────────────
const SUGGESTIONS = [
    "Khảo sát mức độ hài lòng khách hàng sau mua hàng",
    "Đánh giá trải nghiệm người dùng ứng dụng mobile",
    "Khảo sát ý kiến nhân viên về văn hóa công ty",
    "Phản hồi về sự kiện / hội thảo",
    "Đánh giá chất lượng dịch vụ hỗ trợ khách hàng",
];

// ─── Draft storage key ────────────────────────────────────────────────────────
function generateId() {
    return Math.random().toString(36).slice(2, 9);
}

// ─── Page ────────────────────────────────────────────────────────────────────
export default function NewSurveyPage() {
    const { saveDraft, loadDraft } = useSurveyDraft();

    const [title, setTitle] = useState("Khảo sát mới");
    const [prompt, setPrompt] = useState("");
    const [loading, setLoading] = useState(false);
    const [questions, setQuestions] = useState<Question[]>([]);
    const [savedToast, setSavedToast] = useState(false);
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [aiError, setAiError] = useState<string | null>(null);

    // Load draft on mount
    useEffect(() => {
        const draft = loadDraft() as { questions?: Question[]; prompt?: string; title?: string } | null;
        if (draft?.questions) setQuestions(draft.questions);
        if (draft?.prompt) setPrompt(draft.prompt);
        if (draft?.title) setTitle(draft.title);
    }, [loadDraft]);

    // Auto-save draft on change
    const persistDraft = useCallback(
        (qs: Question[]) => {
            saveDraft({ prompt, title, questions: qs });
        },
        [saveDraft, prompt, title]
    );

    // ── AI generation ─────────────────────────────────────────────────────────
    const generate = async () => {
        if (!prompt.trim()) return;
        setLoading(true);
        setAiError(null);
        try {
            const res = await fetch("/api/generate-questions", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ prompt }),
            });
            if (!res.ok) throw new Error(`Server error: ${res.status}`);
            const data: { questions?: string[]; error?: string } = await res.json();
            if (data.error) throw new Error(data.error);

            const mapped: Question[] = (data.questions ?? []).map((text) => ({
                id: generateId(),
                text,
                type: "text" as const,
            }));
            setQuestions(mapped);
            persistDraft(mapped);
        } catch (err) {
            setAiError(err instanceof Error ? err.message : "Có lỗi xảy ra, vui lòng thử lại.");
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            generate();
        }
    };

    // ── Save ──────────────────────────────────────────────────────────────────
    const saveAsDraft = () => {
        saveDraft({ prompt, title, questions });
        setSavedToast(true);
        setTimeout(() => setSavedToast(false), 2500);
    };

    return (
        <div className="flex flex-col h-full min-h-screen">
            {/* ── Top Bar ─────────────────────────────────────────────────────── */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-20">
                <Link
                    href="/surveys"
                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Quay lại
                </Link>

                <div className="w-px h-4 bg-border" />

                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
                        <ClipboardList className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <input
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="text-base font-semibold bg-transparent border-none outline-none focus:bg-muted/50 px-2 py-0.5 rounded-md transition-colors min-w-0 max-w-[280px]"
                        placeholder="Tên khảo sát…"
                    />
                </div>

                <div className="ml-auto flex items-center gap-2">
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {questions.length} câu hỏi
                    </span>
                    <Button variant="outline" size="sm" onClick={saveAsDraft} id="btn-save-draft">
                        <Save className="mr-1.5 h-3.5 w-3.5" />
                        Lưu nháp
                    </Button>
                    <Button size="sm" id="btn-publish" disabled={questions.length === 0}>
                        <Sparkles className="mr-1.5 h-3.5 w-3.5" />
                        Xuất bản
                    </Button>
                </div>
            </div>

            {/* ── Saved Toast ──────────────────────────────────────────────────── */}
            {savedToast && (
                <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-foreground text-background text-sm px-4 py-2.5 rounded-xl shadow-xl animate-in slide-in-from-bottom-2 duration-200">
                    <Save className="w-4 h-4" />
                    Đã lưu bản nháp!
                </div>
            )}

            {/* ── Main Split Layout ────────────────────────────────────────────── */}
            <div className="flex flex-1 gap-0 overflow-hidden">

                {/* ── LEFT PANEL ──────────────────────────────────────────────── */}
                <div className="flex-1 flex flex-col overflow-y-auto min-w-0">

                    {/* AI Generator Card */}
                    <div className="mx-6 mt-6 rounded-2xl border border-border bg-gradient-to-br from-violet-50 via-indigo-50 to-sky-50 dark:from-violet-950/30 dark:via-indigo-950/30 dark:to-sky-950/30 overflow-hidden shadow-sm">
                        {/* Card header */}
                        <div className="flex items-center gap-2.5 px-5 py-3.5 border-b border-border/60 bg-white/60 dark:bg-black/20 backdrop-blur-sm">
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center flex-shrink-0">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <p className="text-sm font-semibold text-foreground">Tạo bằng AI</p>
                                <p className="text-xs text-muted-foreground">
                                    Mô tả ngắn, AI tự sinh câu hỏi phù hợp
                                </p>
                            </div>
                            <div className="ml-auto flex items-center gap-1 px-2 py-0.5 rounded-full bg-violet-100 dark:bg-violet-900/40 border border-violet-200 dark:border-violet-800">
                                <Sparkles className="w-3 h-3 text-violet-600 dark:text-violet-400" />
                                <span className="text-[10px] font-semibold text-violet-600 dark:text-violet-400">
                                    AI-Powered
                                </span>
                            </div>
                        </div>

                        {/* Card body */}
                        <div className="p-5 space-y-3">
                            {/* Textarea */}
                            <div className="relative">
                                <textarea
                                    id="ai-prompt-input"
                                    placeholder="Ví dụ: Khảo sát sự hài lòng của khách hàng sau khi sử dụng dịch vụ giao hàng…"
                                    className="w-full resize-none rounded-xl border border-input bg-white/80 dark:bg-black/30 px-4 py-3 pr-10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-violet-400/60 transition-all backdrop-blur-sm shadow-sm"
                                    rows={3}
                                    value={prompt}
                                    onChange={(e) => {
                                        setPrompt(e.target.value);
                                        setShowSuggestions(false);
                                    }}
                                    onKeyDown={handleKeyDown}
                                />
                                {prompt && (
                                    <button
                                        onClick={() => setPrompt("")}
                                        className="absolute right-3 top-3 text-muted-foreground hover:text-foreground transition-colors"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                )}
                            </div>

                            {/* Suggestions toggle */}
                            <button
                                onClick={() => setShowSuggestions((v) => !v)}
                                className="flex items-center gap-1 text-xs text-violet-600 dark:text-violet-400 hover:text-violet-700 font-medium transition-colors"
                            >
                                <Wand2 className="w-3.5 h-3.5" />
                                Gợi ý nhanh
                                <ChevronDown
                                    className={`w-3 h-3 transition-transform ${showSuggestions ? "rotate-180" : ""}`}
                                />
                            </button>

                            {/* Suggestion pills */}
                            {showSuggestions && (
                                <div className="flex flex-wrap gap-2">
                                    {SUGGESTIONS.map((s) => (
                                        <button
                                            key={s}
                                            onClick={() => {
                                                setPrompt(s);
                                                setShowSuggestions(false);
                                            }}
                                            className="text-xs px-3 py-1.5 rounded-full border border-violet-200 dark:border-violet-800 bg-white/80 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/60 transition-colors"
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            )}

                            {/* Error */}
                            {aiError && (
                                <div className="flex items-start gap-2 text-xs text-destructive bg-destructive/10 rounded-lg px-3 py-2.5">
                                    <X className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                                    {aiError}
                                </div>
                            )}

                            {/* Action row */}
                            <div className="flex items-center gap-2 pt-1">
                                <Button
                                    id="btn-generate-ai"
                                    onClick={generate}
                                    disabled={loading || !prompt.trim()}
                                    className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white border-0 shadow-md shadow-violet-500/20"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Đang tạo…
                                        </>
                                    ) : (
                                        <>
                                            <Bot className="mr-2 h-4 w-4" />
                                            Tạo bằng AI
                                        </>
                                    )}
                                </Button>
                                <p className="text-xs text-muted-foreground">
                                    Hoặc nhấn <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] font-mono">Enter</kbd>
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className="flex items-center gap-3 mx-6 my-5">
                        <div className="flex-1 h-px bg-border" />
                        <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                            Danh sách câu hỏi
                        </span>
                        <div className="flex-1 h-px bg-border" />
                    </div>

                    {/* Question editor */}
                    <div className="mx-6 mb-10">
                        <SurveyEditor
                            questions={questions}
                            setQuestions={(qs) => {
                                setQuestions(qs);
                                persistDraft(qs);
                            }}
                            onChange={() => persistDraft(questions)}
                        />
                    </div>
                </div>

                {/* ── RIGHT PANEL: Phone Preview ──────────────────────────────── */}
                <div className="hidden lg:flex flex-col items-center justify-start gap-0 border-l border-border bg-muted/20 pt-8 pb-8 px-8 w-[340px] flex-shrink-0">
                    <PhonePreview questions={questions} title={title} />
                </div>
            </div>
        </div>
    );
}

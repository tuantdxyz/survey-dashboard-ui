"use client";

import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
    Plus,
    Trash2,
    GripVertical,
    MessageSquare,
    Star,
    CheckSquare,
    ToggleLeft,
    ChevronDown,
} from "lucide-react";
import { type Question, type QuestionType } from "./phone-preview";

type Props = {
    questions: Question[];
    setQuestions: (qs: Question[]) => void;
    onChange: () => void;
};

const QUESTION_TYPES: { value: QuestionType; label: string; icon: React.ReactNode; color: string }[] = [
    { value: "text", label: "Văn bản", icon: <MessageSquare className="w-3.5 h-3.5" />, color: "text-blue-500" },
    { value: "rating", label: "Đánh giá", icon: <Star className="w-3.5 h-3.5" />, color: "text-amber-500" },
    { value: "choice", label: "Lựa chọn", icon: <CheckSquare className="w-3.5 h-3.5" />, color: "text-emerald-500" },
    { value: "yesno", label: "Có / Không", icon: <ToggleLeft className="w-3.5 h-3.5" />, color: "text-violet-500" },
];

function generateId() {
    return Math.random().toString(36).slice(2, 9);
}

function QuestionCard({
    question,
    index,
    total,
    onChange: onFieldChange,
    onRemove,
}: {
    question: Question;
    index: number;
    total: number;
    onChange: (updated: Question) => void;
    onRemove: () => void;
}) {
    const currentType = QUESTION_TYPES.find((t) => t.value === question.type) ?? QUESTION_TYPES[0];

    const updateOptions = (i: number, val: string) => {
        const newOpts = [...(question.options ?? ["", "", ""])];
        newOpts[i] = val;
        onFieldChange({ ...question, options: newOpts });
    };

    const addOption = () => {
        const newOpts = [...(question.options ?? []), ""];
        onFieldChange({ ...question, options: newOpts });
    };

    const removeOption = (i: number) => {
        const newOpts = (question.options ?? []).filter((_, idx) => idx !== i);
        onFieldChange({ ...question, options: newOpts });
    };

    return (
        <div className="group relative rounded-xl border border-border bg-card shadow-sm transition-shadow hover:shadow-md">
            {/* Drag handle + number */}
            <div className="flex items-center gap-2 px-4 pt-3.5 pb-2 border-b border-border/60">
                <div className="cursor-grab opacity-30 group-hover:opacity-70 transition-opacity">
                    <GripVertical className="w-4 h-4 text-muted-foreground" />
                </div>
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold">
                    {index + 1}
                </span>
                <span className="text-xs text-muted-foreground font-medium">
                    / {total}
                </span>

                {/* Type selector */}
                <div className="ml-auto relative group/type">
                    <button className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg border border-border bg-muted/60 hover:bg-muted transition-colors ${currentType.color}`}>
                        {currentType.icon}
                        {currentType.label}
                        <ChevronDown className="w-3 h-3 opacity-60" />
                    </button>
                    {/* Dropdown */}
                    <div className="absolute right-0 top-full mt-1 z-20 min-w-[140px] rounded-xl border border-border bg-popover shadow-xl opacity-0 pointer-events-none group-hover/type:opacity-100 group-hover/type:pointer-events-auto transition-all">
                        {QUESTION_TYPES.map((t) => (
                            <button
                                key={t.value}
                                onClick={() => onFieldChange({ ...question, type: t.value })}
                                className={`flex items-center gap-2 w-full px-3 py-2 text-xs font-medium hover:bg-muted transition-colors first:rounded-t-xl last:rounded-b-xl ${t.color} ${t.value === question.type ? "bg-muted" : ""}`}
                            >
                                {t.icon}
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Delete */}
                <button
                    onClick={onRemove}
                    aria-label="Xóa câu hỏi"
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors ml-1"
                >
                    <Trash2 className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* Content */}
            <div className="px-4 py-3 space-y-3">
                <textarea
                    className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring/50 transition-all"
                    rows={2}
                    placeholder={`Nội dung câu hỏi ${index + 1}…`}
                    value={question.text}
                    onChange={(e) => onFieldChange({ ...question, text: e.target.value })}
                />

                {/* Choice options */}
                {question.type === "choice" && (
                    <div className="space-y-2">
                        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">
                            Các lựa chọn
                        </p>
                        {(question.options ?? ["", "", ""]).map((opt, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full border-2 border-primary/40 flex-shrink-0" />
                                <input
                                    type="text"
                                    className="flex-1 h-8 px-2.5 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/50 transition-all"
                                    placeholder={`Lựa chọn ${i + 1}`}
                                    value={opt}
                                    onChange={(e) => updateOptions(i, e.target.value)}
                                />
                                {(question.options ?? []).length > 2 && (
                                    <button
                                        onClick={() => removeOption(i)}
                                        className="p-1 text-muted-foreground hover:text-destructive transition-colors"
                                    >
                                        <Trash2 className="w-3 h-3" />
                                    </button>
                                )}
                            </div>
                        ))}
                        <button
                            onClick={addOption}
                            className="flex items-center gap-1.5 text-xs text-primary hover:text-primary/80 font-medium transition-colors"
                        >
                            <Plus className="w-3.5 h-3.5" />
                            Thêm lựa chọn
                        </button>
                    </div>
                )}

                {/* Rating preview */}
                {question.type === "rating" && (
                    <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((n) => (
                            <div
                                key={n}
                                className="w-8 h-8 rounded-full border-2 border-amber-300 bg-amber-50 flex items-center justify-center text-xs font-semibold text-amber-600 select-none"
                            >
                                {n}
                            </div>
                        ))}
                        <span className="text-xs text-muted-foreground ml-1">/ 5 sao</span>
                    </div>
                )}

                {/* Yes/No preview */}
                {question.type === "yesno" && (
                    <div className="flex gap-2">
                        <div className="flex-1 py-1.5 rounded-lg border-2 border-emerald-300 bg-emerald-50 text-center text-xs font-semibold text-emerald-600 select-none">
                            ✓ Có
                        </div>
                        <div className="flex-1 py-1.5 rounded-lg border-2 border-red-300 bg-red-50 text-center text-xs font-semibold text-red-500 select-none">
                            ✕ Không
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function SurveyEditor({ questions, setQuestions, onChange }: Props) {
    const addQuestion = (type: QuestionType = "text") => {
        const newQ: Question = {
            id: generateId(),
            text: "",
            type,
            options: type === "choice" ? ["", "", ""] : undefined,
        };
        setQuestions([...questions, newQ]);
        onChange();
    };

    const updateQuestion = (index: number, updated: Question) => {
        const newQs = [...questions];
        newQs[index] = updated;
        setQuestions(newQs);
        onChange();
    };

    const removeQuestion = (index: number) => {
        setQuestions(questions.filter((_, i) => i !== index));
        onChange();
    };

    return (
        <div className="flex flex-col gap-3">
            {questions.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-border rounded-xl bg-muted/20">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-3">
                        <Plus className="w-7 h-7 text-primary" />
                    </div>
                    <p className="text-sm font-medium text-foreground">Chưa có câu hỏi nào</p>
                    <p className="text-xs text-muted-foreground mt-1 mb-4">
                        Dùng AI để tạo tự động hoặc thêm thủ công bên dưới.
                    </p>
                    <Button size="sm" onClick={() => addQuestion("text")}>
                        <Plus className="mr-1.5 h-4 w-4" />
                        Thêm câu hỏi đầu tiên
                    </Button>
                </div>
            ) : (
                questions.map((q, i) => (
                    <QuestionCard
                        key={q.id}
                        question={q}
                        index={i}
                        total={questions.length}
                        onChange={(updated) => updateQuestion(i, updated)}
                        onRemove={() => removeQuestion(i)}
                    />
                ))
            )}

            {/* Add question toolbar */}
            {questions.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                    {QUESTION_TYPES.map((t) => (
                        <button
                            key={t.value}
                            onClick={() => addQuestion(t.value)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border text-xs font-medium bg-background hover:bg-muted transition-colors ${t.color}`}
                        >
                            {t.icon}
                            {t.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}

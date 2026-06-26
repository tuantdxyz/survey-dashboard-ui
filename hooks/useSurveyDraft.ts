import { useCallback } from "react";

/** Persists survey drafts to localStorage. */
export function useSurveyDraft(key = "survey-draft") {
    const saveDraft = useCallback(
        (data: unknown) => {
            try {
                localStorage.setItem(key, JSON.stringify(data));
            } catch (e) {
                console.error("[useSurveyDraft] Failed to save draft:", e);
            }
        },
        [key]
    );

    const loadDraft = useCallback((): unknown | null => {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            console.error("[useSurveyDraft] Failed to load draft:", e);
            return null;
        }
    }, [key]);

    return { saveDraft, loadDraft };
}

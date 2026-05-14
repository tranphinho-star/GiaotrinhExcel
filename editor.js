/* ===== Editor Module - Bổ sung lý thuyết / bài tập ===== */

const Editor = (() => {
    const STORAGE_KEY = 'excel_tutorial_user_content';

    // Get all user-added content from localStorage
    function getUserContent() {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            return data ? JSON.parse(data) : {};
        } catch {
            return {};
        }
    }

    // Save user content to localStorage
    function saveUserContent(content) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    }

    // Get user content for a specific chapter
    function getChapterContent(chapterId) {
        const all = getUserContent();
        return all[chapterId] || { theory: [], exercises: [] };
    }

    // Add a theory item to a chapter
    function addTheory(chapterId, title, content) {
        const all = getUserContent();
        if (!all[chapterId]) {
            all[chapterId] = { theory: [], exercises: [] };
        }
        all[chapterId].theory.push({
            id: Date.now(),
            title,
            content,
            addedAt: new Date().toISOString()
        });
        saveUserContent(all);
    }

    // Add an exercise to a chapter
    function addExercise(chapterId, title, content, type) {
        const all = getUserContent();
        if (!all[chapterId]) {
            all[chapterId] = { theory: [], exercises: [] };
        }
        all[chapterId].exercises.push({
            id: Date.now(),
            title,
            content,
            type: type || 'practice',
            addedAt: new Date().toISOString()
        });
        saveUserContent(all);
    }

    // Delete a user-added item
    function deleteItem(chapterId, section, itemId) {
        const all = getUserContent();
        if (all[chapterId] && all[chapterId][section]) {
            all[chapterId][section] = all[chapterId][section].filter(item => item.id !== itemId);
            saveUserContent(all);
        }
    }

    // Get completed chapters
    function getCompletedChapters() {
        try {
            const data = localStorage.getItem('excel_tutorial_completed');
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    // Toggle chapter completion
    function toggleChapterComplete(chapterId) {
        let completed = getCompletedChapters();
        if (completed.includes(chapterId)) {
            completed = completed.filter(id => id !== chapterId);
        } else {
            completed.push(chapterId);
        }
        localStorage.setItem('excel_tutorial_completed', JSON.stringify(completed));
        return completed;
    }

    // Quiz progress
    function getQuizScores() {
        try {
            const data = localStorage.getItem('excel_tutorial_quiz_scores');
            return data ? JSON.parse(data) : {};
        } catch {
            return {};
        }
    }

    function saveQuizScore(chapterId, score, total) {
        const scores = getQuizScores();
        scores[chapterId] = { score, total, date: new Date().toISOString() };
        localStorage.setItem('excel_tutorial_quiz_scores', JSON.stringify(scores));
    }

    return {
        getChapterContent,
        addTheory,
        addExercise,
        deleteItem,
        getCompletedChapters,
        toggleChapterComplete,
        getQuizScores,
        saveQuizScore
    };
})();

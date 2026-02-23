// ============================================
// HolaHoreca - Storage & Progress Tracking
// Uses localStorage for persistence
// ============================================

const Storage = {
    KEY: 'holahoreca_data',

    getDefaultData() {
        return {
            // Word progress: { wordKey: { level: 0-5, lastSeen: timestamp, correctCount: 0, wrongCount: 0 } }
            wordProgress: {},
            // Completed lessons
            completedLessons: [],
            // Stats
            xp: 0,
            totalCorrect: 0,
            totalWrong: 0,
            lessonsCompleted: 0,
            perfectLessons: 0,
            reviewSessions: 0,
            wordsLearned: 0,
            themesCompleted: 0,
            totalMinutes: 0,
            // Streak
            streak: 0,
            maxStreak: 0,
            lastActiveDate: null,
            // Daily tracking
            dailyMinutesToday: 0,
            dailyDate: null,
            // Achievements unlocked
            achievements: [],
            // Activity calendar (date strings -> true)
            activeDays: {},
            // First time flag
            isFirstTime: true,
        };
    },

    load() {
        try {
            const raw = localStorage.getItem(this.KEY);
            if (raw) {
                const data = JSON.parse(raw);
                // Merge with defaults to handle new fields
                return { ...this.getDefaultData(), ...data };
            }
        } catch (e) {
            console.error('Error loading data:', e);
        }
        return this.getDefaultData();
    },

    save(data) {
        try {
            localStorage.setItem(this.KEY, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving data:', e);
        }
    },

    getWordKey(word) {
        return word.es.toLowerCase().replace(/[^a-záéíóúñü\s]/gi, '').trim();
    },

    getWordProgress(data, word) {
        const key = this.getWordKey(word);
        if (!data.wordProgress[key]) {
            data.wordProgress[key] = {
                level: 0, // 0=new, 1=seen, 2=learning, 3=reviewing, 4=learned, 5=mastered
                lastSeen: 0,
                correctCount: 0,
                wrongCount: 0,
                nextReview: 0,
            };
        }
        return data.wordProgress[key];
    },

    updateWordProgress(data, word, correct) {
        const progress = this.getWordProgress(data, word);
        progress.lastSeen = Date.now();

        if (correct) {
            progress.correctCount++;
            if (progress.level < 5) {
                progress.level++;
            }
            // Set next review based on spaced repetition
            const intervals = [0, 60000, 300000, 3600000, 86400000, 604800000]; // 0, 1m, 5m, 1h, 1d, 1w
            progress.nextReview = Date.now() + (intervals[progress.level] || 604800000);
        } else {
            progress.wrongCount++;
            // Drop back, but not below 1
            if (progress.level > 1) {
                progress.level = Math.max(1, progress.level - 1);
            } else {
                progress.level = 1;
            }
            progress.nextReview = Date.now() + 60000; // Review in 1 minute
        }

        // Count total learned words (level >= 4)
        data.wordsLearned = Object.values(data.wordProgress).filter(w => w.level >= 4).length;

        this.save(data);
        return progress;
    },

    updateStreak(data) {
        const today = new Date().toISOString().split('T')[0];

        if (data.dailyDate !== today) {
            // New day
            data.dailyMinutesToday = 0;
            data.dailyDate = today;

            // Check streak
            if (data.lastActiveDate) {
                const lastDate = new Date(data.lastActiveDate);
                const todayDate = new Date(today);
                const diffDays = Math.floor((todayDate - lastDate) / 86400000);

                if (diffDays === 1) {
                    data.streak++;
                } else if (diffDays > 1) {
                    data.streak = 1;
                }
            } else {
                data.streak = 1;
            }

            data.lastActiveDate = today;
            data.maxStreak = Math.max(data.maxStreak, data.streak);
        }

        // Mark day as active
        data.activeDays[today] = true;

        this.save(data);
    },

    addDailyMinutes(data, minutes) {
        const today = new Date().toISOString().split('T')[0];
        if (data.dailyDate !== today) {
            data.dailyMinutesToday = 0;
            data.dailyDate = today;
        }
        data.dailyMinutesToday += minutes;
        data.totalMinutes += minutes;
        this.save(data);
    },

    getWordsNeedingReview(data) {
        const now = Date.now();
        const allWords = this.getAllWords();
        return allWords.filter(word => {
            const key = this.getWordKey(word);
            const progress = data.wordProgress[key];
            if (!progress) return false;
            return progress.level > 0 && progress.level < 5 && progress.nextReview <= now;
        });
    },

    getAllWords() {
        const words = [];
        THEMES.forEach(theme => {
            theme.lessons.forEach(lesson => {
                lesson.words.forEach(word => {
                    words.push({ ...word, themeId: theme.id, lessonId: lesson.id });
                });
            });
        });
        return words;
    },

    getNextLesson(data) {
        for (const theme of THEMES) {
            // Check if theme is unlocked
            if (theme.unlockAfter && !this.isThemeCompleted(data, theme.unlockAfter)) {
                continue;
            }
            for (const lesson of theme.lessons) {
                if (!data.completedLessons.includes(lesson.id)) {
                    return { theme, lesson };
                }
            }
        }
        return null; // All lessons completed
    },

    isThemeCompleted(data, themeId) {
        const theme = THEMES.find(t => t.id === themeId);
        if (!theme) return false;
        return theme.lessons.every(l => data.completedLessons.includes(l.id));
    },

    isThemeUnlocked(data, theme) {
        if (!theme.unlockAfter) return true;
        return this.isThemeCompleted(data, theme.unlockAfter);
    },

    getThemeProgress(data, theme) {
        const totalWords = theme.lessons.reduce((sum, l) => sum + l.words.length, 0);
        let learnedWords = 0;
        theme.lessons.forEach(lesson => {
            lesson.words.forEach(word => {
                const key = this.getWordKey(word);
                const progress = data.wordProgress[key];
                if (progress && progress.level >= 4) {
                    learnedWords++;
                }
            });
        });
        return { total: totalWords, learned: learnedWords, percent: totalWords > 0 ? Math.round((learnedWords / totalWords) * 100) : 0 };
    },

    getOverallProgress(data) {
        const allWords = this.getAllWords();
        const totalWords = allWords.length;
        let learnedWords = 0;
        allWords.forEach(word => {
            const key = this.getWordKey(word);
            const progress = data.wordProgress[key];
            if (progress && progress.level >= 4) {
                learnedWords++;
            }
        });
        return { total: totalWords, learned: learnedWords, percent: totalWords > 0 ? Math.round((learnedWords / totalWords) * 100) : 0 };
    },

    checkAchievements(data) {
        const newAchievements = [];
        ACHIEVEMENTS.forEach(achievement => {
            if (!data.achievements.includes(achievement.id) && achievement.condition(data)) {
                data.achievements.push(achievement.id);
                newAchievements.push(achievement);
            }
        });
        if (newAchievements.length > 0) {
            this.save(data);
        }
        return newAchievements;
    },

    getLevel(xp) {
        let currentLevel = LEVELS[0];
        for (const level of LEVELS) {
            if (xp >= level.minXp) {
                currentLevel = level;
            }
        }
        return currentLevel;
    },

    getNextLevel(xp) {
        for (const level of LEVELS) {
            if (xp < level.minXp) {
                return level;
            }
        }
        return null; // Max level
    }
};

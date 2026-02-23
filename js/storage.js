// ============================================
// HolaHoreca - Storage & Progress Tracking
// Multi-user support with localStorage
// ============================================

const PROFILE_EMOJIS = ['👨‍🍳', '👩‍🍳', '🧑‍🍳', '💃', '🕺', '🦊', '🐱', '🌮', '🎸', '🌻'];
const MAX_PROFILES = 5;

const Storage = {
    PROFILES_KEY: 'holahoreca_profiles',
    USER_KEY_PREFIX: 'holahoreca_user_',
    OLD_KEY: 'holahoreca_data', // For migration

    // --- Profile Management ---

    getProfilesData() {
        try {
            const raw = localStorage.getItem(this.PROFILES_KEY);
            if (raw) {
                return JSON.parse(raw);
            }
        } catch (e) {
            console.error('Error loading profiles:', e);
        }
        return { profiles: [], lastUserId: null };
    },

    saveProfilesData(profilesData) {
        try {
            localStorage.setItem(this.PROFILES_KEY, JSON.stringify(profilesData));
        } catch (e) {
            console.error('Error saving profiles:', e);
        }
    },

    getProfiles() {
        return this.getProfilesData().profiles;
    },

    getLastUserId() {
        return this.getProfilesData().lastUserId;
    },

    createProfile(name, emoji) {
        const profilesData = this.getProfilesData();
        if (profilesData.profiles.length >= MAX_PROFILES) return null;

        const id = 'user_' + Date.now();
        const profile = { id, name, emoji };
        profilesData.profiles.push(profile);
        profilesData.lastUserId = id;
        this.saveProfilesData(profilesData);

        // Initialize empty user data
        this.save(this.getDefaultData(), id);

        return profile;
    },

    deleteProfile(userId) {
        const profilesData = this.getProfilesData();
        profilesData.profiles = profilesData.profiles.filter(p => p.id !== userId);
        if (profilesData.lastUserId === userId) {
            profilesData.lastUserId = profilesData.profiles.length > 0 ? profilesData.profiles[0].id : null;
        }
        this.saveProfilesData(profilesData);

        // Remove user data
        try {
            localStorage.removeItem(this.USER_KEY_PREFIX + userId);
        } catch (e) {
            console.error('Error removing user data:', e);
        }
    },

    setActiveUser(userId) {
        const profilesData = this.getProfilesData();
        profilesData.lastUserId = userId;
        this.saveProfilesData(profilesData);
    },

    getProfile(userId) {
        const profiles = this.getProfiles();
        return profiles.find(p => p.id === userId) || null;
    },

    // --- Migration: move old single-user data to first profile ---

    migrateOldData() {
        try {
            const oldRaw = localStorage.getItem(this.OLD_KEY);
            if (!oldRaw) return false;

            const oldData = JSON.parse(oldRaw);
            const profilesData = this.getProfilesData();

            // Only migrate if no profiles exist yet
            if (profilesData.profiles.length > 0) return false;

            // Create a profile for the existing data
            const id = 'user_migrated';
            const profile = { id, name: 'Speler 1', emoji: '👨‍🍳' };
            profilesData.profiles.push(profile);
            profilesData.lastUserId = id;
            this.saveProfilesData(profilesData);

            // Save old data under new key
            const migratedData = { ...this.getDefaultData(), ...oldData };
            this.save(migratedData, id);

            // Remove old key
            localStorage.removeItem(this.OLD_KEY);

            return true;
        } catch (e) {
            console.error('Migration error:', e);
            return false;
        }
    },

    // --- User Data ---

    getDefaultData() {
        return {
            wordProgress: {},
            completedLessons: [],
            xp: 0,
            totalCorrect: 0,
            totalWrong: 0,
            lessonsCompleted: 0,
            perfectLessons: 0,
            reviewSessions: 0,
            wordsLearned: 0,
            themesCompleted: 0,
            totalMinutes: 0,
            streak: 0,
            maxStreak: 0,
            lastActiveDate: null,
            dailyMinutesToday: 0,
            dailyDate: null,
            achievements: [],
            activeDays: {},
            isFirstTime: true,
        };
    },

    load(userId) {
        try {
            const raw = localStorage.getItem(this.USER_KEY_PREFIX + userId);
            if (raw) {
                const data = JSON.parse(raw);
                return { ...this.getDefaultData(), ...data };
            }
        } catch (e) {
            console.error('Error loading user data:', e);
        }
        return this.getDefaultData();
    },

    save(data, userId) {
        if (!userId) {
            console.error('save() called without userId');
            return;
        }
        try {
            localStorage.setItem(this.USER_KEY_PREFIX + userId, JSON.stringify(data));
        } catch (e) {
            console.error('Error saving user data:', e);
        }
    },

    // --- Word Progress ---

    getWordKey(word) {
        return word.es.toLowerCase().replace(/[^a-záéíóúñü\s]/gi, '').trim();
    },

    getWordProgress(data, word) {
        const key = this.getWordKey(word);
        if (!data.wordProgress[key]) {
            data.wordProgress[key] = {
                level: 0,
                lastSeen: 0,
                correctCount: 0,
                wrongCount: 0,
                nextReview: 0,
            };
        }
        return data.wordProgress[key];
    },

    updateWordProgress(data, word, correct, userId) {
        const progress = this.getWordProgress(data, word);
        progress.lastSeen = Date.now();

        if (correct) {
            progress.correctCount++;
            if (progress.level < 5) {
                progress.level++;
            }
            const intervals = [0, 60000, 300000, 3600000, 86400000, 604800000];
            progress.nextReview = Date.now() + (intervals[progress.level] || 604800000);
        } else {
            progress.wrongCount++;
            if (progress.level > 1) {
                progress.level = Math.max(1, progress.level - 1);
            } else {
                progress.level = 1;
            }
            progress.nextReview = Date.now() + 60000;
        }

        data.wordsLearned = Object.values(data.wordProgress).filter(w => w.level >= 4).length;

        this.save(data, userId);
        return progress;
    },

    updateStreak(data, userId) {
        const today = new Date().toISOString().split('T')[0];

        if (data.dailyDate !== today) {
            data.dailyMinutesToday = 0;
            data.dailyDate = today;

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

        data.activeDays[today] = true;

        this.save(data, userId);
    },

    addDailyMinutes(data, minutes, userId) {
        const today = new Date().toISOString().split('T')[0];
        if (data.dailyDate !== today) {
            data.dailyMinutesToday = 0;
            data.dailyDate = today;
        }
        data.dailyMinutesToday += minutes;
        data.totalMinutes += minutes;
        this.save(data, userId);
    },

    // --- Queries (unchanged, data-only) ---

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
            if (theme.unlockAfter && !this.isThemeCompleted(data, theme.unlockAfter)) {
                continue;
            }
            for (const lesson of theme.lessons) {
                if (!data.completedLessons.includes(lesson.id)) {
                    return { theme, lesson };
                }
            }
        }
        return null;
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

    checkAchievements(data, userId) {
        const newAchievements = [];
        ACHIEVEMENTS.forEach(achievement => {
            if (!data.achievements.includes(achievement.id) && achievement.condition(data)) {
                data.achievements.push(achievement.id);
                newAchievements.push(achievement);
            }
        });
        if (newAchievements.length > 0) {
            this.save(data, userId);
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
        return null;
    }
};

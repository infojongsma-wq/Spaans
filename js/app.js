// ============================================
// HolaHoreca - Main Application Controller
// Multi-user support
// ============================================

const App = {
    data: null,
    currentUserId: null,
    currentExercises: [],
    currentExerciseIndex: 0,
    currentExercise: null,
    currentLesson: null,
    currentTheme: null,
    lessonStartTime: null,
    lessonTimer: null,
    lessonSeconds: 0,
    lessonCorrect: 0,
    lessonTotal: 0,
    lessonWords: [],
    isReview: false,
    dictFilter: 'all',
    selectedEmoji: null,

    init() {
        // Try migrating old single-user data first
        Storage.migrateOldData();

        const profiles = Storage.getProfiles();
        const lastUserId = Storage.getLastUserId();

        if (profiles.length === 0) {
            // No profiles yet — show profile creation screen
            this.showScreen('screen-profiles');
            UI.renderProfiles();
        } else if (lastUserId && profiles.find(p => p.id === lastUserId)) {
            // Auto-select last used profile
            this.selectUser(lastUserId);
        } else {
            // Show profile picker
            this.showScreen('screen-profiles');
            UI.renderProfiles();
        }
    },

    // --- Profile Management ---

    selectUser(userId) {
        this.currentUserId = userId;
        Storage.setActiveUser(userId);
        this.data = Storage.load(userId);

        // Update streak
        Storage.updateStreak(this.data, this.currentUserId);

        // Check if returning user
        if (!this.data.isFirstTime) {
            const lastDate = this.data.lastActiveDate;
            if (lastDate) {
                const today = new Date().toISOString().split('T')[0];
                const lastDateObj = new Date(lastDate);
                const todayObj = new Date(today);
                const diffDays = Math.floor((todayObj - lastDateObj) / 86400000);

                if (diffDays >= 2) {
                    setTimeout(() => {
                        const msgs = KUDOS.comeback;
                        UI.showKudo(msgs[Math.floor(Math.random() * msgs.length)], '👋');
                    }, 500);
                } else if (this.data.streak > 1) {
                    setTimeout(() => {
                        const msgs = KUDOS.streakMessages;
                        const msg = msgs[Math.floor(Math.random() * msgs.length)].replace('{n}', this.data.streak);
                        UI.showKudo(msg, '🔥');
                    }, 500);
                }
            }
        } else {
            this.data.isFirstTime = false;
            Storage.save(this.data, this.currentUserId);
        }

        this.updateUI();
        this.showScreen('screen-home');
    },

    showCreateUser() {
        const form = document.getElementById('new-profile-form');
        form.classList.remove('hidden');

        // Render emoji picker
        const picker = document.getElementById('profile-emoji-picker');
        let html = '';
        PROFILE_EMOJIS.forEach((emoji, i) => {
            html += `<button class="emoji-option ${i === 0 ? 'selected' : ''}" onclick="App.pickEmoji('${emoji}', this)">${emoji}</button>`;
        });
        picker.innerHTML = html;
        this.selectedEmoji = PROFILE_EMOJIS[0];

        // Clear and focus name input
        const input = document.getElementById('new-profile-name');
        input.value = '';
        setTimeout(() => input.focus(), 100);
    },

    pickEmoji(emoji, btn) {
        this.selectedEmoji = emoji;
        document.querySelectorAll('.emoji-option').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
    },

    confirmCreateUser() {
        const nameInput = document.getElementById('new-profile-name');
        const name = nameInput.value.trim();

        if (!name) {
            nameInput.style.borderColor = 'var(--primary)';
            nameInput.placeholder = 'Vul je naam in...';
            nameInput.focus();
            return;
        }

        const emoji = this.selectedEmoji || PROFILE_EMOJIS[0];
        const profile = Storage.createProfile(name, emoji);

        if (profile) {
            this.cancelCreateUser();
            this.selectUser(profile.id);
        }
    },

    cancelCreateUser() {
        document.getElementById('new-profile-form').classList.add('hidden');
    },

    deleteUser(userId, name) {
        if (!confirm(`Weet je zeker dat je het profiel "${name}" wilt verwijderen? Alle voortgang gaat verloren.`)) {
            return;
        }

        Storage.deleteProfile(userId);

        // If the current user was deleted, go back to profiles
        if (this.currentUserId === userId) {
            this.currentUserId = null;
            this.data = null;
        }

        const profiles = Storage.getProfiles();
        if (profiles.length === 0) {
            this.showScreen('screen-profiles');
            UI.renderProfiles();
        } else if (!this.currentUserId) {
            this.showScreen('screen-profiles');
            UI.renderProfiles();
        } else {
            UI.renderProfiles();
        }
    },

    // --- UI & Navigation ---

    updateUI() {
        UI.updateTopBar(this.data);
        UI.updateGlobalProgress(this.data);
        UI.updateHomeScreen(this.data);
    },

    showScreen(screenId) {
        document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
        const screen = document.getElementById(screenId);
        if (screen) {
            screen.classList.add('active');
        }

        // Show/hide top bar elements when on profiles screen
        const userBadge = document.getElementById('user-badge');
        const progressContainer = document.getElementById('global-progress-container');
        if (screenId === 'screen-profiles') {
            userBadge.style.display = 'none';
            progressContainer.style.display = 'none';
        } else {
            userBadge.style.display = '';
            progressContainer.style.display = '';
        }

        switch (screenId) {
            case 'screen-home':
                this.updateUI();
                break;
            case 'screen-profiles':
                UI.renderProfiles();
                break;
            case 'screen-themes':
                UI.renderThemes(this.data);
                break;
            case 'screen-dictionary':
                UI.renderDictionary(this.data, this.dictFilter, '');
                break;
            case 'screen-achievements':
                UI.renderAchievements(this.data);
                break;
            case 'screen-stats':
                UI.renderStats(this.data);
                break;
        }
    },

    // --- Lessons ---

    startDailySession() {
        const next = Storage.getNextLesson(this.data);
        if (!next) {
            UI.showKudo('Je hebt alle lessen voltooid! Probeer de herhaling.', '🎉');
            return;
        }
        this.startLesson(next.theme, next.lesson);
    },

    startLesson(theme, lesson) {
        this.currentTheme = theme;
        this.currentLesson = lesson;
        this.isReview = false;
        this.currentExercises = Engine.generateLessonExercises(lesson, this.data);
        this.currentExerciseIndex = 0;
        this.lessonCorrect = 0;
        this.lessonTotal = 0;
        this.lessonWords = lesson.words;
        this.lessonSeconds = 0;
        this.lessonStartTime = Date.now();

        this.showScreen('screen-lesson');
        this.startTimer();
        this.showCurrentExercise();
    },

    startReview() {
        const reviewWords = Storage.getWordsNeedingReview(this.data);
        if (reviewWords.length === 0) {
            UI.showKudo('Geen herhalingen nodig. Ga door met nieuwe lessen!', '✅');
            return;
        }

        this.isReview = true;
        this.currentTheme = null;
        this.currentLesson = null;
        this.currentExercises = Engine.generateReviewExercises(reviewWords, this.data);
        this.currentExerciseIndex = 0;
        this.lessonCorrect = 0;
        this.lessonTotal = 0;
        this.lessonWords = reviewWords;
        this.lessonSeconds = 0;
        this.lessonStartTime = Date.now();

        this.showScreen('screen-lesson');
        this.startTimer();
        this.showCurrentExercise();
    },

    showThemeLessons(themeId) {
        const theme = THEMES.find(t => t.id === themeId);
        if (!theme) return;

        const nextLesson = theme.lessons.find(l => !this.data.completedLessons.includes(l.id));
        if (nextLesson) {
            this.startLesson(theme, nextLesson);
        } else {
            UI.showKudo(`Je hebt alle lessen van "${theme.name}" al voltooid!`, '✅');
        }
    },

    showCurrentExercise() {
        if (this.currentExerciseIndex >= this.currentExercises.length) {
            this.completeLesson();
            return;
        }

        this.currentExercise = this.currentExercises[this.currentExerciseIndex];
        const content = document.getElementById('lesson-content');
        content.innerHTML = Engine.renderExercise(this.currentExercise);

        UI.updateLessonProgress(this.currentExerciseIndex, this.currentExercises.length);

        if (this.currentExercise.type === 'typing') {
            setTimeout(() => {
                const input = document.getElementById('typing-input');
                if (input) input.focus();
            }, 100);
        }
    },

    recordAnswer(correct) {
        if (this.currentExercise && this.currentExercise.word) {
            Storage.updateWordProgress(this.data, this.currentExercise.word, correct, this.currentUserId);

            if (this.currentExercise.phase !== 'intro') {
                this.lessonTotal++;
                if (correct) {
                    this.lessonCorrect++;
                    this.data.totalCorrect++;
                } else {
                    this.data.totalWrong++;
                }
                Storage.save(this.data, this.currentUserId);
            }
        }
    },

    nextExercise(isFlashcard) {
        if (isFlashcard && this.currentExercise) {
            Storage.updateWordProgress(this.data, this.currentExercise.word, true, this.currentUserId);

            const totalSeen = Object.values(this.data.wordProgress).filter(w => w.level > 0).length;
            if (totalSeen === 1) {
                setTimeout(() => {
                    const msgs = KUDOS.firstWord;
                    UI.showKudo(msgs[Math.floor(Math.random() * msgs.length)], '🌟');
                }, 200);
            }
        }

        this.currentExerciseIndex++;
        this.showCurrentExercise();
    },

    completeLesson() {
        this.stopTimer();

        const timeSeconds = this.lessonSeconds;
        const isPerfect = this.lessonTotal > 0 && this.lessonCorrect === this.lessonTotal;

        let xp = 10;
        xp += this.lessonCorrect * 5;
        if (isPerfect && this.lessonTotal > 0) xp += 20;
        if (this.data.streak > 1) xp += Math.min(this.data.streak * 2, 20);

        this.data.xp += xp;
        this.data.lessonsCompleted++;
        if (isPerfect && this.lessonTotal > 0) this.data.perfectLessons++;

        if (this.currentLesson && !this.data.completedLessons.includes(this.currentLesson.id)) {
            this.data.completedLessons.push(this.currentLesson.id);
        }

        if (this.isReview) {
            this.data.reviewSessions++;
        }

        const minutes = timeSeconds / 60;
        Storage.addDailyMinutes(this.data, minutes, this.currentUserId);

        if (this.currentTheme) {
            const wasComplete = Storage.isThemeCompleted(this.data, this.currentTheme.id);
            if (!wasComplete && Storage.isThemeCompleted(this.data, this.currentTheme.id)) {
                this.data.themesCompleted++;
                setTimeout(() => {
                    const msgs = KUDOS.themeComplete;
                    UI.showKudo(msgs[Math.floor(Math.random() * msgs.length)], '🎓');
                }, 1500);
            }
        }

        Storage.save(this.data, this.currentUserId);

        this.checkMilestones();

        const newAchievements = Storage.checkAchievements(this.data, this.currentUserId);
        if (newAchievements.length > 0) {
            setTimeout(() => {
                UI.showAchievement(newAchievements[0]);
                newAchievements.slice(1).forEach((a, i) => {
                    setTimeout(() => UI.showAchievement(a), (i + 1) * 2000);
                });
            }, 800);
        }

        UI.renderLessonComplete({
            correct: this.lessonCorrect,
            total: this.lessonTotal,
            xp: xp,
            timeSeconds: timeSeconds,
            words: this.lessonWords,
            isPerfect: isPerfect
        });

        this.showScreen('screen-lesson-complete');
    },

    checkMilestones() {
        const learned = this.data.wordsLearned;
        const milestones = [
            { count: 10, kudos: KUDOS.milestone10 },
            { count: 25, kudos: KUDOS.milestone25 },
            { count: 50, kudos: KUDOS.milestone50 },
            { count: 100, kudos: KUDOS.milestone100 },
        ];

        milestones.forEach(milestone => {
            const key = `milestone_${milestone.count}`;
            if (learned >= milestone.count && !this.data[key]) {
                this.data[key] = true;
                Storage.save(this.data, this.currentUserId);
                setTimeout(() => {
                    const msg = milestone.kudos[Math.floor(Math.random() * milestone.kudos.length)];
                    UI.showKudo(msg, '🎊');
                }, 500);
            }
        });
    },

    endLesson() {
        this.stopTimer();
        if (this.lessonSeconds > 10) {
            const minutes = this.lessonSeconds / 60;
            Storage.addDailyMinutes(this.data, minutes, this.currentUserId);
        }
        this.showScreen('screen-home');
    },

    startTimer() {
        this.lessonSeconds = 0;
        this.lessonTimer = setInterval(() => {
            this.lessonSeconds++;
            UI.updateLessonTimer(this.lessonSeconds);
        }, 1000);
    },

    stopTimer() {
        if (this.lessonTimer) {
            clearInterval(this.lessonTimer);
            this.lessonTimer = null;
        }
    },

    closeAchievement() {
        document.getElementById('achievement-overlay').classList.add('hidden');
    },

    // Dictionary
    filterDictionary() {
        const query = document.getElementById('dict-search').value;
        UI.renderDictionary(this.data, this.dictFilter, query);
    },

    filterDictCategory(filter, btn) {
        this.dictFilter = filter;
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
        this.filterDictionary();
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});

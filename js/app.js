// ============================================
// HolaHoreca - Main Application Controller
// Ties everything together
// ============================================

const App = {
    data: null,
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

    init() {
        this.data = Storage.load();

        // Update streak
        Storage.updateStreak(this.data);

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
            Storage.save(this.data);
        }

        this.updateUI();
        this.showScreen('screen-home');
    },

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

        // Render screen-specific content
        switch (screenId) {
            case 'screen-home':
                this.updateUI();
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

    // Start the next daily lesson
    startDailySession() {
        const next = Storage.getNextLesson(this.data);
        if (!next) {
            UI.showKudo('Je hebt alle lessen voltooid! Probeer de herhaling.', '🎉');
            return;
        }
        this.startLesson(next.theme, next.lesson);
    },

    // Start a specific lesson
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

    // Start review session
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

    // Start a lesson from a theme
    showThemeLessons(themeId) {
        const theme = THEMES.find(t => t.id === themeId);
        if (!theme) return;

        // Find the first uncompleted lesson in this theme
        const nextLesson = theme.lessons.find(l => !this.data.completedLessons.includes(l.id));
        if (nextLesson) {
            this.startLesson(theme, nextLesson);
        } else {
            // All lessons completed, offer review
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

        // Auto-focus typing input
        if (this.currentExercise.type === 'typing') {
            setTimeout(() => {
                const input = document.getElementById('typing-input');
                if (input) input.focus();
            }, 100);
        }
    },

    recordAnswer(correct) {
        if (this.currentExercise && this.currentExercise.word) {
            Storage.updateWordProgress(this.data, this.currentExercise.word, correct);

            if (this.currentExercise.phase !== 'intro') {
                this.lessonTotal++;
                if (correct) {
                    this.lessonCorrect++;
                    this.data.totalCorrect++;
                } else {
                    this.data.totalWrong++;
                }
                Storage.save(this.data);
            }
        }
    },

    nextExercise(isFlashcard) {
        if (isFlashcard && this.currentExercise) {
            // Mark flashcard word as seen
            Storage.updateWordProgress(this.data, this.currentExercise.word, true);

            // Check if this is the first word ever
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

        // Calculate XP
        let xp = 10; // Base XP for completing
        xp += this.lessonCorrect * 5; // Per correct answer
        if (isPerfect && this.lessonTotal > 0) xp += 20; // Perfect bonus
        if (this.data.streak > 1) xp += Math.min(this.data.streak * 2, 20); // Streak bonus

        this.data.xp += xp;
        this.data.lessonsCompleted++;
        if (isPerfect && this.lessonTotal > 0) this.data.perfectLessons++;

        // Mark lesson as completed
        if (this.currentLesson && !this.data.completedLessons.includes(this.currentLesson.id)) {
            this.data.completedLessons.push(this.currentLesson.id);
        }

        if (this.isReview) {
            this.data.reviewSessions++;
        }

        // Track time
        const minutes = timeSeconds / 60;
        Storage.addDailyMinutes(this.data, minutes);

        // Check theme completion
        if (this.currentTheme) {
            const wasComplete = Storage.isThemeCompleted(this.data, this.currentTheme.id);
            // We need to re-check after marking lesson complete
            if (!wasComplete && Storage.isThemeCompleted(this.data, this.currentTheme.id)) {
                this.data.themesCompleted++;
                setTimeout(() => {
                    const msgs = KUDOS.themeComplete;
                    UI.showKudo(msgs[Math.floor(Math.random() * msgs.length)], '🎓');
                }, 1500);
            }
        }

        Storage.save(this.data);

        // Check milestones
        this.checkMilestones();

        // Check achievements
        const newAchievements = Storage.checkAchievements(this.data);
        if (newAchievements.length > 0) {
            setTimeout(() => {
                UI.showAchievement(newAchievements[0]);
                // Queue additional achievements
                newAchievements.slice(1).forEach((a, i) => {
                    setTimeout(() => UI.showAchievement(a), (i + 1) * 2000);
                });
            }, 800);
        }

        // Show completion screen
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
                Storage.save(this.data);
                setTimeout(() => {
                    const msg = milestone.kudos[Math.floor(Math.random() * milestone.kudos.length)];
                    UI.showKudo(msg, '🎊');
                }, 500);
            }
        });
    },

    endLesson() {
        this.stopTimer();
        // Save any partial progress
        if (this.lessonSeconds > 10) {
            const minutes = this.lessonSeconds / 60;
            Storage.addDailyMinutes(this.data, minutes);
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

    // Dictionary functions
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

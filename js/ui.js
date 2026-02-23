// ============================================
// HolaHoreca - UI Controller
// Handles screen rendering and updates
// ============================================

const UI = {
    updateTopBar(data) {
        document.getElementById('streak-count').textContent = data.streak;
        document.getElementById('xp-count').textContent = data.xp;

        // Update user badge
        const profile = App.currentUserId ? Storage.getProfile(App.currentUserId) : null;
        const badgeName = document.getElementById('user-badge-name');
        const badgeEmoji = document.getElementById('user-badge-emoji');
        if (profile) {
            badgeName.textContent = profile.name;
            badgeEmoji.textContent = profile.emoji;
        }
    },

    updateGlobalProgress(data) {
        const progress = Storage.getOverallProgress(data);
        document.getElementById('global-progress-bar').style.width = progress.percent + '%';
        document.getElementById('progress-percent').textContent = progress.percent + '%';

        const level = Storage.getLevel(data.xp);
        const nextLevel = Storage.getNextLevel(data.xp);
        let levelText = `Niveau: ${level.icon} ${level.name} (${level.nameNl})`;
        if (nextLevel) {
            levelText += ` — ${nextLevel.minXp - data.xp} XP tot ${nextLevel.name}`;
        }
        document.getElementById('progress-level').textContent = levelText;
    },

    updateHomeScreen(data) {
        // Welcome greeting based on time
        const hour = new Date().getHours();
        let greeting;
        if (hour < 12) greeting = '¡Buenos días!';
        else if (hour < 18) greeting = '¡Buenas tardes!';
        else greeting = '¡Buenas noches!';

        document.getElementById('welcome-greeting').textContent = greeting;

        // Daily goal
        const dailyMin = Math.min(data.dailyMinutesToday || 0, 6);
        document.getElementById('daily-minutes').textContent = Math.round(dailyMin);
        document.getElementById('daily-progress-fill').style.width = Math.min((dailyMin / 6) * 100, 100) + '%';

        if (dailyMin >= 6) {
            document.getElementById('welcome-sub').textContent = '🎉 Dagelijks doel behaald! Supergoed!';
        } else {
            document.getElementById('welcome-sub').textContent = 'Klaar om Spaans te leren voor je stage?';
        }

        // Next lesson hint
        const next = Storage.getNextLesson(data);
        if (next) {
            document.getElementById('next-lesson-hint').textContent =
                `${next.theme.emoji} ${next.lesson.title}`;
        } else {
            document.getElementById('next-lesson-hint').textContent = 'Alle lessen voltooid! 🎉';
        }

        // Review count
        const reviewWords = Storage.getWordsNeedingReview(data);
        if (reviewWords.length > 0) {
            document.getElementById('review-count').textContent =
                `${reviewWords.length} woord${reviewWords.length === 1 ? '' : 'en'} om te herhalen`;
        } else {
            document.getElementById('review-count').textContent = 'Geen herhalingen nodig op dit moment';
        }
    },

    renderProfiles() {
        const grid = document.getElementById('profiles-grid');
        const profiles = Storage.getProfiles();
        let html = '';

        profiles.forEach(profile => {
            // Load user data to show stats
            const userData = Storage.load(profile.id);
            const level = Storage.getLevel(userData.xp);
            const statsText = `${level.icon} ${level.nameNl} — ${userData.xp} XP — 🔥 ${userData.streak}`;

            html += `
                <div class="profile-card" onclick="App.selectUser('${profile.id}')">
                    <div class="profile-card-emoji">${profile.emoji}</div>
                    <div class="profile-card-info">
                        <div class="profile-card-name">${Engine.escapeHtml(profile.name)}</div>
                        <div class="profile-card-stats">${statsText}</div>
                    </div>
                    <button class="profile-card-delete" onclick="event.stopPropagation(); App.deleteUser('${profile.id}', '${Engine.escapeHtml(profile.name)}')" title="Verwijder profiel">✕</button>
                </div>
            `;
        });

        // Add "new profile" button if under limit
        if (profiles.length < MAX_PROFILES) {
            html += `
                <div class="profile-add-card" onclick="App.showCreateUser()">
                    <span class="profile-add-icon">+</span>
                    <span>Nieuw profiel aanmaken</span>
                </div>
            `;
        }

        grid.innerHTML = html;
    },

    renderThemes(data) {
        const grid = document.getElementById('themes-grid');
        let html = '';

        THEMES.forEach(theme => {
            const unlocked = Storage.isThemeUnlocked(data, theme);
            const completed = Storage.isThemeCompleted(data, theme.id);
            const progress = Storage.getThemeProgress(data, theme);

            let statusClass = '';
            let statusIcon = '';
            if (completed) {
                statusClass = 'completed';
                statusIcon = '✅';
            } else if (!unlocked) {
                statusClass = 'locked';
                statusIcon = '🔒';
            } else {
                statusIcon = '→';
            }

            html += `
                <div class="theme-card ${statusClass}"
                     onclick="${unlocked ? `App.showThemeLessons('${theme.id}')` : ''}"
                     style="border-left-color: ${theme.color}">
                    <div class="theme-emoji">${theme.emoji}</div>
                    <div class="theme-info">
                        <div class="theme-name">${theme.name}</div>
                        <div class="theme-desc">${theme.description}</div>
                        <div class="theme-progress">
                            <div class="theme-progress-track">
                                <div class="theme-progress-fill" style="width: ${progress.percent}%; background: ${theme.color}"></div>
                            </div>
                            <div class="theme-progress-text">${progress.learned}/${progress.total} woorden${!unlocked ? ' — Voltooi "' + THEMES.find(t => t.id === theme.unlockAfter)?.name + '" eerst' : ''}</div>
                        </div>
                    </div>
                    <div class="theme-status">${statusIcon}</div>
                </div>
            `;
        });

        grid.innerHTML = html;
    },

    renderDictionary(data, filter, searchQuery) {
        const list = document.getElementById('dictionary-list');
        const allWords = Storage.getAllWords();
        let html = '';

        const filteredWords = allWords.filter(word => {
            const key = Storage.getWordKey(word);
            const progress = data.wordProgress[key];

            // Apply category filter
            if (filter === 'learned' && (!progress || progress.level < 4)) return false;
            if (filter === 'reviewing' && (!progress || progress.level < 1 || progress.level >= 4)) return false;
            if (filter === 'new' && progress && progress.level > 0) return false;

            // Apply search
            if (searchQuery) {
                const q = searchQuery.toLowerCase();
                return word.es.toLowerCase().includes(q) || word.nl.toLowerCase().includes(q);
            }

            return true;
        });

        if (filteredWords.length === 0) {
            html = '<div style="text-align:center; color: var(--text-light); padding: 20px;">Geen woorden gevonden</div>';
        } else {
            filteredWords.forEach(word => {
                const key = Storage.getWordKey(word);
                const progress = data.wordProgress[key];
                let statusClass = 'new';
                let statusText = 'Nieuw';

                if (progress) {
                    if (progress.level >= 4) {
                        statusClass = 'learned';
                        statusText = 'Geleerd';
                    } else if (progress.level >= 1) {
                        statusClass = 'reviewing';
                        statusText = 'Aan het leren';
                    }
                }

                html += `
                    <div class="dict-item">
                        <div>
                            <div class="dict-spanish">${Engine.escapeHtml(word.es)}</div>
                            <div class="dict-dutch">${Engine.escapeHtml(word.nl)}</div>
                        </div>
                        <span class="dict-status ${statusClass}">${statusText}</span>
                    </div>
                `;
            });
        }

        list.innerHTML = html;
    },

    renderAchievements(data) {
        const list = document.getElementById('achievements-list');
        let html = '';

        ACHIEVEMENTS.forEach(achievement => {
            const unlocked = data.achievements.includes(achievement.id);
            html += `
                <div class="achievement-item ${unlocked ? 'unlocked' : 'locked'}">
                    <div class="achievement-icon">${achievement.icon}</div>
                    <div class="achievement-info">
                        <h3>${achievement.name}</h3>
                        <p>${achievement.desc}</p>
                    </div>
                    <div class="achievement-check">${unlocked ? '✅' : '🔒'}</div>
                </div>
            `;
        });

        list.innerHTML = html;
    },

    renderStats(data) {
        const grid = document.getElementById('stats-grid');
        const allWords = Storage.getAllWords();
        const learned = Object.values(data.wordProgress).filter(w => w.level >= 4).length;
        const inProgress = Object.values(data.wordProgress).filter(w => w.level >= 1 && w.level < 4).length;

        grid.innerHTML = `
            <div class="stats-card">
                <div class="stats-card-value">${data.xp}</div>
                <div class="stats-card-label">Totale XP</div>
            </div>
            <div class="stats-card">
                <div class="stats-card-value">${data.streak}</div>
                <div class="stats-card-label">Huidige reeks</div>
            </div>
            <div class="stats-card">
                <div class="stats-card-value">${learned}</div>
                <div class="stats-card-label">Woorden geleerd</div>
            </div>
            <div class="stats-card">
                <div class="stats-card-value">${inProgress}</div>
                <div class="stats-card-label">Aan het leren</div>
            </div>
            <div class="stats-card">
                <div class="stats-card-value">${data.lessonsCompleted}</div>
                <div class="stats-card-label">Lessen voltooid</div>
            </div>
            <div class="stats-card">
                <div class="stats-card-value">${data.perfectLessons}</div>
                <div class="stats-card-label">Perfecte lessen</div>
            </div>
            <div class="stats-card">
                <div class="stats-card-value">${Math.round(data.totalMinutes)}</div>
                <div class="stats-card-label">Minuten geleerd</div>
            </div>
            <div class="stats-card">
                <div class="stats-card-value">${data.achievements.length}/${ACHIEVEMENTS.length}</div>
                <div class="stats-card-label">Prestaties</div>
            </div>
        `;

        // Calendar
        this.renderCalendar(data);
    },

    renderCalendar(data) {
        const calendarGrid = document.getElementById('calendar-grid');
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const today = now.getDate();

        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDay = new Date(year, month, 1).getDay();
        // Convert Sunday=0 to Monday=0
        const startDay = firstDay === 0 ? 6 : firstDay - 1;

        const dayLabels = ['Ma', 'Di', 'Wo', 'Do', 'Vr', 'Za', 'Zo'];
        let html = '';

        dayLabels.forEach(d => {
            html += `<div class="calendar-day calendar-day-header">${d}</div>`;
        });

        // Empty cells before first day
        for (let i = 0; i < startDay; i++) {
            html += '<div class="calendar-day"></div>';
        }

        for (let d = 1; d <= daysInMonth; d++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
            const isActive = data.activeDays && data.activeDays[dateStr];
            const isToday = d === today;

            html += `<div class="calendar-day ${isActive ? 'active' : ''} ${isToday ? 'today' : ''}">${d}</div>`;
        }

        calendarGrid.innerHTML = html;
    },

    showKudo(message, icon) {
        const toast = document.getElementById('kudo-toast');
        const msgEl = document.getElementById('kudo-message');
        const iconEl = document.getElementById('kudo-icon');

        iconEl.textContent = icon || '🎉';
        msgEl.textContent = message;
        toast.classList.remove('hidden');

        // Auto-hide after 3 seconds
        clearTimeout(this._kudoTimeout);
        this._kudoTimeout = setTimeout(() => {
            toast.classList.add('hidden');
        }, 3000);
    },

    showAchievement(achievement) {
        document.getElementById('achievement-badge').textContent = achievement.icon;
        document.getElementById('achievement-title').textContent = achievement.name;
        document.getElementById('achievement-desc').textContent = achievement.desc;
        document.getElementById('achievement-overlay').classList.remove('hidden');
    },

    updateLessonProgress(current, total) {
        const fill = document.getElementById('lesson-progress-fill');
        const count = document.getElementById('lesson-step-count');
        if (fill) fill.style.width = (current / total * 100) + '%';
        if (count) count.textContent = `${current}/${total}`;
    },

    updateLessonTimer(seconds) {
        const timer = document.getElementById('lesson-timer');
        if (timer) {
            const m = Math.floor(seconds / 60);
            const s = seconds % 60;
            timer.textContent = `${m}:${String(s).padStart(2, '0')}`;
        }
    },

    renderLessonComplete(results) {
        document.getElementById('complete-correct').textContent =
            `${results.correct}/${results.total}`;
        document.getElementById('complete-xp').textContent = `+${results.xp}`;

        const m = Math.floor(results.timeSeconds / 60);
        const s = results.timeSeconds % 60;
        document.getElementById('complete-time').textContent = `${m}:${String(s).padStart(2, '0')}`;

        // Words summary
        let wordsHtml = '';
        if (results.words && results.words.length > 0) {
            const uniqueWords = [...new Map(results.words.map(w => [w.es, w])).values()];
            uniqueWords.forEach(w => {
                wordsHtml += `<div class="complete-word-item"><span>${Engine.escapeHtml(w.es)}</span><span>${Engine.escapeHtml(w.nl)}</span></div>`;
            });
        }
        document.getElementById('complete-words').innerHTML = wordsHtml;

        // Random kudo
        const kudoList = results.isPerfect ? KUDOS.perfectLesson : KUDOS.lessonComplete;
        const kudo = kudoList[Math.floor(Math.random() * kudoList.length)];
        document.getElementById('complete-kudo').textContent = kudo;
    }
};

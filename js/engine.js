// ============================================
// HolaHoreca - Learning Engine
// Handles exercise generation and lesson flow
// ============================================

const Engine = {
    // Generate exercises for a lesson
    generateLessonExercises(lesson, data) {
        const exercises = [];
        const words = lesson.words;

        // Phase 1: Introduction (flashcards for all new words)
        words.forEach(word => {
            exercises.push({
                type: 'flashcard',
                word: word,
                phase: 'intro'
            });
        });

        // Phase 2: Recognition (multiple choice - Spanish to Dutch)
        const shuffledWords = this.shuffle([...words]);
        shuffledWords.forEach(word => {
            exercises.push({
                type: 'multipleChoice',
                word: word,
                direction: 'es-nl',
                allWords: words,
                phase: 'recognition'
            });
        });

        // Phase 3: Reverse (multiple choice - Dutch to Spanish)
        const shuffledWords2 = this.shuffle([...words]);
        shuffledWords2.forEach(word => {
            exercises.push({
                type: 'multipleChoice',
                word: word,
                direction: 'nl-es',
                allWords: words,
                phase: 'production'
            });
        });

        // Phase 4: Typing (type the Spanish word)
        const shuffledWords3 = this.shuffle([...words]);
        shuffledWords3.slice(0, 3).forEach(word => {
            exercises.push({
                type: 'typing',
                word: word,
                phase: 'production'
            });
        });

        return exercises;
    },

    // Generate review exercises from words needing review
    generateReviewExercises(words, data) {
        if (words.length === 0) return [];

        const exercises = [];
        const reviewWords = words.slice(0, 8); // Max 8 words per review

        // Mix of exercise types
        reviewWords.forEach(word => {
            const allWords = Storage.getAllWords();
            const rand = Math.random();

            if (rand < 0.3) {
                exercises.push({
                    type: 'multipleChoice',
                    word: word,
                    direction: 'es-nl',
                    allWords: allWords,
                    phase: 'review'
                });
            } else if (rand < 0.6) {
                exercises.push({
                    type: 'multipleChoice',
                    word: word,
                    direction: 'nl-es',
                    allWords: allWords,
                    phase: 'review'
                });
            } else {
                exercises.push({
                    type: 'typing',
                    word: word,
                    phase: 'review'
                });
            }
        });

        return this.shuffle(exercises);
    },

    // Generate match exercises
    generateMatchExercise(words) {
        const pairs = this.shuffle([...words]).slice(0, 4);
        return {
            type: 'match',
            pairs: pairs,
            phase: 'recognition'
        };
    },

    // Get wrong answers for multiple choice
    getDistractors(correctWord, allWords, count, direction) {
        const distractors = [];
        const available = allWords.filter(w => {
            if (direction === 'es-nl') {
                return w.nl !== correctWord.nl;
            } else {
                return w.es !== correctWord.es;
            }
        });

        const shuffled = this.shuffle([...available]);
        for (let i = 0; i < Math.min(count, shuffled.length); i++) {
            distractors.push(shuffled[i]);
        }

        // If not enough distractors from lesson, add generic ones
        const fallbacks = direction === 'es-nl'
            ? ['het water', 'de tafel', 'dank u', 'de rekening', 'het menu', 'het bier', 'de koffie', 'het bord']
            : ['el agua', 'la mesa', 'gracias', 'la cuenta', 'el menú', 'la cerveza', 'el café', 'el plato'];

        while (distractors.length < count) {
            const fallback = fallbacks[distractors.length % fallbacks.length];
            const val = direction === 'es-nl' ? correctWord.nl : correctWord.es;
            if (fallback !== val) {
                distractors.push(direction === 'es-nl'
                    ? { nl: fallback, es: '' }
                    : { es: fallback, nl: '' }
                );
            }
            if (distractors.length >= count) break;
        }

        return distractors.slice(0, count);
    },

    // Render a flashcard exercise
    renderFlashcard(exercise) {
        const word = exercise.word;
        return `
            <div class="exercise">
                <div class="exercise-type-label">Nieuw woord</div>
                <div class="flashcard" id="flashcard" onclick="Engine.flipCard()">
                    <div class="flashcard-front" id="card-front">
                        <div class="flashcard-word">${this.escapeHtml(word.es)}</div>
                        <div class="flashcard-phonetic">[${this.escapeHtml(word.phonetic)}]</div>
                        <div class="tap-hint">Tik om te draaien</div>
                    </div>
                    <div class="flashcard-back" id="card-back" style="display:none">
                        <div class="flashcard-word">${this.escapeHtml(word.es)}</div>
                        <div class="flashcard-translation">${this.escapeHtml(word.nl)}</div>
                        <div class="flashcard-example">"${this.escapeHtml(word.example)}"</div>
                        <div class="flashcard-example" style="color: var(--text-light); font-size: 0.8rem; margin-top: 4px;">${this.escapeHtml(word.exampleNl)}</div>
                    </div>
                </div>
                <button class="btn-continue" id="btn-continue" onclick="App.nextExercise(true)">Begrepen! Volgende →</button>
            </div>
        `;
    },

    flipCard() {
        const front = document.getElementById('card-front');
        const back = document.getElementById('card-back');
        const btn = document.getElementById('btn-continue');

        if (front.style.display !== 'none') {
            front.style.display = 'none';
            back.style.display = 'block';
            btn.classList.add('visible');
        } else {
            front.style.display = 'block';
            back.style.display = 'none';
        }
    },

    // Render multiple choice exercise
    renderMultipleChoice(exercise) {
        const word = exercise.word;
        const direction = exercise.direction;
        const prompt = direction === 'es-nl' ? word.es : word.nl;
        const promptSub = direction === 'es-nl'
            ? 'Wat betekent dit in het Nederlands?'
            : 'Hoe zeg je dit in het Spaans?';

        const correctAnswer = direction === 'es-nl' ? word.nl : word.es;
        const distractors = this.getDistractors(word, exercise.allWords, 3, direction);
        const options = this.shuffle([
            { text: correctAnswer, correct: true },
            ...distractors.map(d => ({
                text: direction === 'es-nl' ? d.nl : d.es,
                correct: false
            }))
        ]);

        let choicesHtml = '';
        options.forEach((opt, i) => {
            choicesHtml += `<button class="choice-btn" data-correct="${opt.correct}" onclick="Engine.handleChoice(this, ${opt.correct})">${this.escapeHtml(opt.text)}</button>`;
        });

        const hintText = direction === 'es-nl' && word.phonetic ? `Uitspraak: [${word.phonetic}]` : '';

        return `
            <div class="exercise">
                <div class="exercise-type-label">${direction === 'es-nl' ? 'Spaans → Nederlands' : 'Nederlands → Spaans'}</div>
                <div class="exercise-prompt">${this.escapeHtml(prompt)}</div>
                <div class="exercise-prompt-sub">${promptSub}</div>
                ${hintText ? `<div class="exercise-hint">${hintText}</div>` : ''}
                <div class="choices-grid" id="choices-grid">
                    ${choicesHtml}
                </div>
                <div id="exercise-feedback-area"></div>
                <button class="btn-continue" id="btn-continue" onclick="App.nextExercise()">Volgende →</button>
            </div>
        `;
    },

    handleChoice(btn, isCorrect) {
        const grid = document.getElementById('choices-grid');
        const buttons = grid.querySelectorAll('.choice-btn');
        const feedbackArea = document.getElementById('exercise-feedback-area');

        // Disable all buttons
        buttons.forEach(b => {
            b.classList.add('disabled');
            if (b.dataset.correct === 'true') {
                b.classList.add('correct');
            }
        });

        if (isCorrect) {
            btn.classList.add('correct');
            feedbackArea.innerHTML = '<div class="exercise-feedback correct">✓ Goed zo!</div>';
            App.recordAnswer(true);
        } else {
            btn.classList.add('wrong');
            feedbackArea.innerHTML = '<div class="exercise-feedback wrong">✗ Helaas, dat was niet juist.</div>';
            App.recordAnswer(false);
        }

        document.getElementById('btn-continue').classList.add('visible');
    },

    // Render typing exercise
    renderTyping(exercise) {
        const word = exercise.word;
        const spanishChars = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];

        let charsHtml = '';
        spanishChars.forEach(ch => {
            charsHtml += `<button class="char-btn" onclick="Engine.insertChar('${ch}')">${ch}</button>`;
        });

        return `
            <div class="exercise">
                <div class="exercise-type-label">Typ het Spaanse woord</div>
                <div class="exercise-prompt">${this.escapeHtml(word.nl)}</div>
                <div class="exercise-prompt-sub">Typ het Spaanse woord</div>
                <div class="exercise-hint" id="typing-hint">Hint: begint met "${this.escapeHtml(word.es.charAt(0))}"</div>
                <div class="typing-input-wrapper">
                    <input type="text" class="typing-input" id="typing-input"
                           placeholder="Typ hier..."
                           autocomplete="off" autocapitalize="off" spellcheck="false"
                           onkeydown="if(event.key==='Enter')Engine.checkTyping()">
                    <div class="spanish-chars">${charsHtml}</div>
                    <button class="btn-check typing-submit" onclick="Engine.checkTyping()">Controleer</button>
                </div>
                <div id="exercise-feedback-area"></div>
                <button class="btn-continue" id="btn-continue" onclick="App.nextExercise()">Volgende →</button>
            </div>
        `;
    },

    insertChar(ch) {
        const input = document.getElementById('typing-input');
        if (input) {
            const pos = input.selectionStart;
            const val = input.value;
            input.value = val.slice(0, pos) + ch + val.slice(pos);
            input.focus();
            input.setSelectionRange(pos + ch.length, pos + ch.length);
        }
    },

    checkTyping() {
        const input = document.getElementById('typing-input');
        const feedbackArea = document.getElementById('exercise-feedback-area');
        if (!input || !App.currentExercise) return;

        const userAnswer = input.value.trim().toLowerCase();
        const correctAnswer = App.currentExercise.word.es.toLowerCase();

        // Allow some leniency: ignore accents for comparison, but show correct version
        const normalize = (str) => str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¿¡]/g, '');

        input.disabled = true;

        if (userAnswer === correctAnswer) {
            input.classList.add('correct');
            feedbackArea.innerHTML = '<div class="exercise-feedback correct">✓ Perfect!</div>';
            App.recordAnswer(true);
        } else if (normalize(userAnswer) === normalize(correctAnswer)) {
            input.classList.add('correct');
            feedbackArea.innerHTML = `<div class="exercise-feedback correct">✓ Bijna perfect! Let op de accenten: <strong>${this.escapeHtml(App.currentExercise.word.es)}</strong></div>`;
            App.recordAnswer(true);
        } else {
            input.classList.add('wrong');
            feedbackArea.innerHTML = `<div class="exercise-feedback wrong">✗ Het juiste antwoord is: <strong>${this.escapeHtml(App.currentExercise.word.es)}</strong></div>`;
            App.recordAnswer(false);
        }

        document.getElementById('btn-continue').classList.add('visible');
    },

    // Render the current exercise
    renderExercise(exercise) {
        switch (exercise.type) {
            case 'flashcard':
                return this.renderFlashcard(exercise);
            case 'multipleChoice':
                return this.renderMultipleChoice(exercise);
            case 'typing':
                return this.renderTyping(exercise);
            default:
                return '<p>Onbekend oefentype</p>';
        }
    },

    // Utility functions
    shuffle(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    },

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
};

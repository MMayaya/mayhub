(function () {
    'use strict';

    const fullWordList = window.MayGrade10LifeSciencesTerm1Content.hangman;
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const keyboard = document.getElementById('keyboard');
    const modal = document.getElementById('gameModal');
    const nextButton = document.getElementById('modalBtn');
    const parts = [...document.querySelectorAll('.hangman-figure > *')];
    let remainingWords, chosenWord, guessedLetters, mistakes, completed, solved;
    let wordResolved = false;
    let certificateShown = false;

    function updateProgress() {
        const progress = document.querySelector('.hangman-progress');
        progress.setAttribute('aria-valuemax', fullWordList.length);
        progress.setAttribute('aria-valuenow', completed);
        document.getElementById('progressFill').style.width = (completed / fullWordList.length * 100) + '%';
        document.getElementById('progressText').textContent = completed + ' / ' + fullWordList.length + ' Terms Completed';
        document.getElementById('scoreText').textContent = 'Solved: ' + solved;
        document.getElementById('mistakeText').textContent = (6 - mistakes) + ' incorrect letters remaining';
    }

    function renderWord() {
        const display = document.getElementById('wordDisplay');
        display.replaceChildren();
        for (const letter of chosenWord.word) {
            const box = document.createElement('span');
            box.className = /[A-Z]/.test(letter) ? 'hangman-letter' : 'hangman-separator';
            box.textContent = /[A-Z]/.test(letter) ? (guessedLetters.has(letter) ? letter : '\u00a0') : letter;
            display.appendChild(box);
        }
        display.setAttribute('aria-label', [...chosenWord.word].map(letter => /[A-Z]/.test(letter) && !guessedLetters.has(letter) ? 'blank' : letter).join(' '));
    }

    function resolveWord(won) {
        if (wordResolved) return;
        wordResolved = true;
        completed++;
        if (won) solved++;
        keyboard.querySelectorAll('button').forEach(button => { button.disabled = true; });
        updateProgress();
        document.getElementById('modalTitle').textContent = won ? 'Correct!' : 'Term revealed';
        document.getElementById('modalMsg').textContent = won ? 'You solved the Life Sciences term.' : 'Keep learning — try the next term.';
        document.getElementById('modalWord').textContent = chosenWord.word;
        nextButton.textContent = remainingWords.length ? 'Next term →' : 'View certificate';
        modal.hidden = false;
        nextButton.focus();
    }

    function guess(letter) {
        if (wordResolved || certificateShown || guessedLetters.has(letter) || !letters.includes(letter)) return;
        guessedLetters.add(letter);
        const button = document.getElementById('key-' + letter);
        button.disabled = true;
        if (chosenWord.word.includes(letter)) {
            button.classList.add('correct');
            window.MayHubSounds?.playCorrect();
            renderWord();
            if ([...chosenWord.word].every(character => !/[A-Z]/.test(character) || guessedLetters.has(character))) resolveWord(true);
        } else {
            button.classList.add('incorrect');
            parts[mistakes].style.visibility = 'visible';
            mistakes++;
            window.MayHubSounds?.playWrong();
            updateProgress();
            if (mistakes === 6) resolveWord(false);
        }
    }

    function nextWord() {
        modal.hidden = true;
        if (!remainingWords.length) {
            if (certificateShown) return;
            certificateShown = true;
            window.MayHubCertificates.showScored({
                gameTitle: document.body.dataset.certificateGame,
                category: 'Hangman',
                correct: solved,
                total: fullWordList.length,
                onReplay: resetGame
            });
            return;
        }
        wordResolved = false;
        chosenWord = remainingWords.splice(Math.floor(Math.random() * remainingWords.length), 1)[0];
        guessedLetters = new Set();
        mistakes = 0;
        parts.forEach(part => { part.style.visibility = 'hidden'; });
        document.getElementById('topicTag').textContent = chosenWord.topic;
        document.getElementById('hintBox').textContent = chosenWord.hint;
        keyboard.replaceChildren();
        for (const letter of letters) {
            const button = document.createElement('button');
            button.type = 'button';
            button.id = 'key-' + letter;
            button.textContent = letter;
            button.setAttribute('aria-label', 'Guess ' + letter);
            button.addEventListener('click', () => guess(letter));
            keyboard.appendChild(button);
        }
        renderWord();
        updateProgress();
    }

    function resetGame() {
        remainingWords = [...fullWordList];
        completed = 0;
        solved = 0;
        certificateShown = false;
        nextWord();
    }

    nextButton.addEventListener('click', nextWord);
    document.addEventListener('keydown', event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
        const certificate = document.querySelector('.mayhub-cert-overlay');
        if (!modal.hidden || (certificate && getComputedStyle(certificate).display !== 'none')) return;
        const letter = event.key.toUpperCase();
        if (/^[A-Z]$/.test(letter)) guess(letter);
    });
    resetGame();
})();

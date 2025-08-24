document.addEventListener('DOMContentLoaded', () => {
    const elements = {
        quizContainer: document.getElementById('quiz-container'),
        questionContainer: document.getElementById('question-container'),
        resultsContainer: document.getElementById('results-container'),
        startBtn: document.getElementById('start-btn'),
        restartBtn: document.getElementById('restart-btn'),
        progressBar: document.getElementById('progress-bar'),
        scoreValue: document.getElementById('score-value'),
        questionText: document.getElementById('question-text'),
        optionsContainer: document.getElementById('options-container'),
        feedbackContainer: document.getElementById('feedback-container'),
        scoreText: document.getElementById('score-text'),
        performanceMessage: document.getElementById('performance-message'),
    };

    let questions = [];
    let currentQuestionIndex = 0;
    let score = 0;

    fetch('questions.json')
        .then(response => response.json())
        .then(data => {
            questions = data;
        });

    const startQuiz = () => {
        currentQuestionIndex = 0;
        score = 0;
        updateScore();
        updateProgress();
        elements.quizContainer.classList.add('d-none');
        elements.resultsContainer.classList.add('d-none');
        elements.questionContainer.classList.remove('d-none');
        displayQuestion();
    };

    const displayQuestion = () => {
        clearFeedback();
        const question = questions[currentQuestionIndex];
        elements.questionText.textContent = question.question;
        elements.optionsContainer.innerHTML = '';
        question.options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option;
            button.classList.add('btn', 'btn-lg', 'w-100', 'text-start');
            button.addEventListener('click', () => handleAnswer(option, button));
            elements.optionsContainer.appendChild(button);
        });
    };

    const handleAnswer = (selectedOption, button) => {
        const question = questions[currentQuestionIndex];
        const isCorrect = selectedOption === question.answer;

        if (isCorrect) {
            score++;
            button.classList.add('correct');
            showFeedback('Correct!', 'success');
        } else {
            button.classList.add('incorrect');
            showFeedback(`Incorrect! The right answer is: ${question.answer}`, 'danger');
        }

        Array.from(elements.optionsContainer.children).forEach(btn => {
            btn.disabled = true;
            if (btn.textContent === question.answer) {
                btn.classList.add('correct');
            }
        });

        updateScore();
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                updateProgress();
                displayQuestion();
            } else {
                showResults();
            }
        }, 2000);
    };

    const updateScore = () => {
        elements.scoreValue.textContent = score;
    };

    const updateProgress = () => {
        const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
        elements.progressBar.style.width = `${progress}%`;
    };

    const showFeedback = (message, type) => {
        elements.feedbackContainer.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    };

    const clearFeedback = () => {
        elements.feedbackContainer.innerHTML = '';
    };

    const showResults = () => {
        elements.questionContainer.classList.add('d-none');
        elements.resultsContainer.classList.remove('d-none');
        elements.scoreText.textContent = `${score} / ${questions.length}`;

        const percentage = (score / questions.length) * 100;
        let message = '';
        if (percentage === 100) {
            message = 'Outstanding! You are a true genius!';
        } else if (percentage >= 75) {
            message = 'Impressive! Your knowledge is vast.';
        } else if (percentage >= 50) {
            message = 'Well done! You have a solid foundation.';
        } else {
            message = 'Keep practicing! Every attempt is a step forward.';
        }
        elements.performanceMessage.textContent = message;
    };

    elements.startBtn.addEventListener('click', startQuiz);
    elements.restartBtn.addEventListener('click', startQuiz);
});
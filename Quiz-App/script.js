

const quizData = [
            {
                question: "What is the capital of France?",
                options: ["Berlin", "Madrid", "Paris", "Rome"],
                answer: "Paris"
            },
            {
                question: "Which planet is known as the Red Planet?",
                options: ["Venus", "Mars", "Jupiter", "Saturn"],
                answer: "Mars"
            },
            {
                question: "What is the largest mammal?",
                options: ["Elephant", "Blue Whale", "Giraffe", "Polar Bear"],
                answer: "Blue Whale"
            },
            {
                question: "Who painted the Mona Lisa?",
                options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
                answer: "Leonardo da Vinci"
            },
            {
                question: "Which language runs in a web browser?",
                options: ["Java", "C", "Python", "JavaScript"],
                answer: "JavaScript"
            },
            {
                question: "The Earth's core is primarily composed of:",
                options: ["Iron and Nickel", "Gold and Silver", "Oxygen and Silicon", "Magnesium and Aluminum"],
                answer: "Iron and Nickel"
            },
            {
                question: "Which country hosted the 2020 Summer Olympics?",
                options: ["China", "Japan", "Brazil", "France"],
                answer: "Japan"
            },
            {
                question: "The Great Pyramid of Giza is located in:",
                options: ["Iraq", "Egypt", "Morocco", "Sudan"],
                answer: "Egypt"
            },
            {
                question: "Which element has the chemical symbol 'O'?",
                options: ["Gold", "Oxygen", "Osmium", "Oganesson"],
                answer: "Oxygen"
            },
            {
                question: "How many continents are there on Earth?",
                options: ["5", "6", "7", "8"],
                answer: "7"
            }
        ];
        
        // DOM elements
        const welcomeScreen = document.getElementById('welcome-screen');
        const quizScreen = document.getElementById('quiz-screen');
        const resultsScreen = document.getElementById('results-screen');
        const startBtn = document.getElementById('start-btn');
        const questionText = document.getElementById('question-text');
        const optionsContainer = document.getElementById('options-container');
        const currentQuestionEl = document.getElementById('current-question');
        const totalQuestionsEl = document.getElementById('total-questions');
        const scoreEl = document.getElementById('score');
        const progressBar = document.getElementById('progress-bar');
        const feedback = document.getElementById('feedback');
        const feedbackText = document.getElementById('feedback-text');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const finalScoreEl = document.getElementById('final-score');
        const maxScoreEl = document.getElementById('max-score');
        const resultsMessage = document.getElementById('results-message');
        const restartBtn = document.getElementById('restart-btn');
        
        // Quiz state
        let currentQuestionIndex = 0;
        let score = 0;
        let userAnswers = new Array(quizData.length).fill(null);
        
        // Initialize quiz
        function initQuiz() {
            totalQuestionsEl.textContent = quizData.length;
            maxScoreEl.textContent = quizData.length;
        }
        
        // Start quiz
        function startQuiz() {
            welcomeScreen.classList.add('hidden');
            quizScreen.classList.remove('hidden');
            loadQuestion();
        }
        
        // Load question
        function loadQuestion() {
            const currentQuestion = quizData[currentQuestionIndex];
            questionText.textContent = currentQuestion.question;
            currentQuestionEl.textContent = currentQuestionIndex + 1;
            
            // Clear previous options
            optionsContainer.innerHTML = '';
            
            // Create options
            currentQuestion.options.forEach((option, index) => {
                const optionBtn = document.createElement('button');
                optionBtn.className = 'w-full text-left btn-option border border-gray-200 rounded-lg py-3 px-4 hover:bg-gray-50 transition-all';
                optionBtn.textContent = option;
                
                // If this option was previously selected, show appropriate styling
                if (userAnswers[currentQuestionIndex] !== null) {
                    if (option === currentQuestion.answer) {
                        optionBtn.classList.add('correct');
                    } else if (option === userAnswers[currentQuestionIndex] && option !== currentQuestion.answer) {
                        optionBtn.classList.add('incorrect');
                    }
                }
                
                optionBtn.addEventListener('click', () => selectOption(option, optionBtn));
                optionsContainer.appendChild(optionBtn);
            });
            
            // Update progress
            progressBar.style.width = `${((currentQuestionIndex + 1) / quizData.length) * 100}%`;
            
            // Update navigation buttons
            prevBtn.disabled = currentQuestionIndex === 0;
            
            // Hide feedback if moving to new question
            feedback.classList.add('hidden');
        }
        
        // Select option
        function selectOption(selectedOption, optionElement) {
            const currentQuestion = quizData[currentQuestionIndex];
            
            // Don't allow changing answer after selection
            if (userAnswers[currentQuestionIndex] !== null) return;
            
            // Store user answer
            userAnswers[currentQuestionIndex] = selectedOption;
            
            // Check if answer is correct
            const isCorrect = selectedOption === currentQuestion.answer;
            
            // Highlight selected option
            if (isCorrect) {
                optionElement.classList.add('correct');
                score++;
                scoreEl.textContent = score;
            } else {
                optionElement.classList.add('incorrect');
                
                // Highlight correct answer
                const options = optionsContainer.querySelectorAll('.btn-option');
                options.forEach(option => {
                    if (option.textContent === currentQuestion.answer) {
                        option.classList.add('correct');
                    }
                });
            }
            
            // Show feedback
            feedbackText.textContent = isCorrect 
                ? "Correct! Well done." 
                : `Incorrect. The correct answer is: ${currentQuestion.answer}`;
            feedback.classList.remove('hidden');
        }
        
        // Show results
        function showResults() {
            quizScreen.classList.add('hidden');
            resultsScreen.classList.remove('hidden');
            
            finalScoreEl.textContent = score;
            
            // Calculate percentage
            const percentage = (score / quizData.length) * 100;
            
            if (percentage >= 80) {
                resultsMessage.innerHTML = `
                    <p class="text-xl font-medium text-green-600">Excellent work!</p>
                    <p class="mt-2">You have a strong knowledge base. Keep up the good work!</p>
                `;
            } else if (percentage >= 50) {
                resultsMessage.innerHTML = `
                    <p class="text-xl font-medium text-blue-600">Good effort!</p>
                    <p class="mt-2">You know quite a bit, but there's room for improvement.</p>
                `;
            } else {
                resultsMessage.innerHTML = `
                    <p class="text-xl font-medium text-orange-500">Keep learning!</p>
                    <p class="mt-2">Review the topics and try again. You'll improve!</p>
                `;
            }
        }
        
        // Reset quiz
        function resetQuiz() {
            currentQuestionIndex = 0;
            score = 0;
            userAnswers = new Array(quizData.length).fill(null);
            scoreEl.textContent = '0';
            resultsScreen.classList.add('hidden');
            welcomeScreen.classList.remove('hidden');
        }
        
        // Event listeners
        startBtn.addEventListener('click', startQuiz);
        restartBtn.addEventListener('click', resetQuiz);
        
        prevBtn.addEventListener('click', () => {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                loadQuestion();
            }
        });
        
        nextBtn.addEventListener('click', () => {
            if (currentQuestionIndex < quizData.length - 1) {
                currentQuestionIndex++;
                loadQuestion();
            } else {
                showResults();
            }
        });
        
        // Initialize
        initQuiz();
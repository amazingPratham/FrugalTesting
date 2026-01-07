<?php
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Frugal Testing - Dynamic Quiz</title>
    <link rel="stylesheet" href="assets/css/styles.css">
    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
<main class="container">
    <header>
        <h1>Frugal Testing - Dynamic Quiz</h1>
        <p>Select a category and difficulty, then start the quiz.</p>
    </header>

    <section id="landing">
        <div class="controls">
            <label>Category:
                <select id="categorySelect">
                    <option value="all">All</option>
                    <option value="math">Math</option>
                    <option value="science">Science</option>
                    <option value="general">General</option>
                </select>
            </label>
            <label>Difficulty:
                <select id="difficultySelect">
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                </select>
            </label>
            <button id="startBtn" class="btn">Start Quiz</button>
        </div>
    </section>

    <section id="quizSection" class="hidden">
        <div id="questionHeader">
            <div id="qIndex"></div>
            <div id="timer">Time: <span id="timeLeft">0</span>s</div>
        </div>
        <div id="questionBox"></div>
        <ul id="optionsList"></ul>
        <div class="nav">
            <button id="prevBtn" class="btn">Previous</button>
            <button id="nextBtn" class="btn">Next</button>
            <button id="submitBtn" class="btn primary">Submit Quiz</button>
        </div>
    </section>

    <section id="resultSection" class="hidden">
        <h2>Result Analysis</h2>
        <div id="summary"></div>
        <canvas id="pieChart" width="400" height="200"></canvas>
        <canvas id="barChart" width="600" height="200"></canvas>
        <div id="detailList"></div>
        <button id="restartBtn" class="btn">Restart</button>
    </section>

    <footer>
        <small>Built for Frugal Testing Software Engineer task.</small>
    </footer>
 </main>

<script src="assets/js/questions.js"></script>
<script src="assets/js/quiz.js"></script>
</body>
</html>

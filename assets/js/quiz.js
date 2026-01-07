// Quiz runtime
(function(){
    const categorySelect = document.getElementById('categorySelect');
    const difficultySelect = document.getElementById('difficultySelect');
    const startBtn = document.getElementById('startBtn');
    const landing = document.getElementById('landing');
    const quizSection = document.getElementById('quizSection');
    const resultSection = document.getElementById('resultSection');
    const qIndexEl = document.getElementById('qIndex');
    const questionBox = document.getElementById('questionBox');
    const optionsList = document.getElementById('optionsList');
    const timeLeftEl = document.getElementById('timeLeft');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const restartBtn = document.getElementById('restartBtn');

    let filtered = [];
    let current = 0;
    let answers = [];
    let timer = null;
    let timePerQuestion = 20;
    const DIFFICULTY_TIME = {easy:20, medium:30, hard:45};

    function resetState(){
        filtered = [];
        current = 0;
        answers = [];
        clearInterval(timer);
        timer = null;
    }

    function startQuiz(){
        resetState();
        const cat = categorySelect.value;
        const diff = difficultySelect.value;
        timePerQuestion = DIFFICULTY_TIME[diff] || 20;
        filtered = QUESTIONS.filter(q=> (cat==='all' || q.category===cat) && q.difficulty===diff);
        if(filtered.length===0){
            filtered = QUESTIONS.filter(q=> q.difficulty===diff);
        }
        if(filtered.length===0){
            filtered = QUESTIONS.slice(0,4);
        }
        answers = filtered.map(q=>({id:q.id, selected:null, timeSpent:0, correct:false}));
        landing.classList.add('hidden');
        quizSection.classList.remove('hidden');
        showQuestion(0);
    }

    function showQuestion(index){
        current = index;
        const q = filtered[current];
        qIndexEl.textContent = `Question ${current+1} / ${filtered.length}`;
        questionBox.textContent = q.question;
        optionsList.innerHTML = '';
        q.options.forEach((opt,i)=>{
            const li = document.createElement('li');
            li.textContent = opt;
            li.dataset.index = i;
            li.addEventListener('click', ()=>selectOption(i));
            if(answers[current].selected===i) li.classList.add('selected');
            optionsList.appendChild(li);
        });
        
        startTimer();
    }

    function selectOption(index){
        
        [...optionsList.children].forEach(li=>li.classList.remove('selected'));
        const selectedLi = optionsList.querySelector(`li[data-index='${index}']`);
        if(selectedLi) selectedLi.classList.add('selected');
        
        const elapsed = (DIFFICULTY_TIME[difficultySelect.value] || timePerQuestion) - parseInt(timeLeftEl.textContent,10);
        answers[current].selected = index;
        answers[current].timeSpent = elapsed;
        const realAnswer = filtered[current].answer;
        answers[current].correct = (index === realAnswer);
    }

    function startTimer(){
        clearInterval(timer);
        let time = DIFFICULTY_TIME[difficultySelect.value] || timePerQuestion;
        timeLeftEl.textContent = time;
        timer = setInterval(()=>{
            time -= 1;
            if(time < 0){
                clearInterval(timer);
                
                if(answers[current].selected===null){
                    answers[current].selected = null;
                    answers[current].timeSpent = DIFFICULTY_TIME[difficultySelect.value] || timePerQuestion;
                    answers[current].correct = false;
                }
                // move to next or finish
                if(current < filtered.length-1) showQuestion(current+1);
                else finishQuiz();
            } else {
                timeLeftEl.textContent = time;
            }
        },1000);
    }

    function prevQuestion(){
        if(current>0) showQuestion(current-1);
    }

    function nextQuestion(){
        if(current<filtered.length-1) showQuestion(current+1);
    }

    function finishQuiz(){
        clearInterval(timer);
        quizSection.classList.add('hidden');
        renderResults();
        resultSection.classList.remove('hidden');
    }

    function renderResults(){
        const correctCount = answers.filter(a=>a.correct).length;
        const wrongCount = answers.length - correctCount;
        const total = answers.length;
        const totalTime = answers.reduce((s,a)=>s+(a.timeSpent||0),0);
        const summary = document.getElementById('summary');
        summary.innerHTML = `<p><strong>Score:</strong> ${correctCount} / ${total} (${Math.round((correctCount/total)*100)}%)<br/><strong>Total time spent:</strong> ${totalTime}s</p>`;

        
        const pieCtx = document.getElementById('pieChart').getContext('2d');
        new Chart(pieCtx, {type:'pie', data:{labels:['Correct','Incorrect'], datasets:[{data:[correctCount, wrongCount], backgroundColor:['#2ecc71','#e74c3c']}]}});

        
        const labels = filtered.map((q,i)=>`Q${i+1}`);
        const times = answers.map(a=>a.timeSpent||0);
        const barCtx = document.getElementById('barChart').getContext('2d');
        new Chart(barCtx, {type:'bar', data:{labels:labels,datasets:[{label:'Time (s)',data:times,backgroundColor:'#2b6df6'}]}});

        
        const detailList = document.getElementById('detailList');
        detailList.innerHTML = '';
        filtered.forEach((q,i)=>{
            const a = answers[i];
            const div = document.createElement('div');
            div.innerHTML = `<strong>Q${i+1}:</strong> ${q.question} <br/>Your answer: ${a.selected===null?'<em>Unanswered</em>':q.options[a.selected]} ${a.correct?'<span style="color:green">(Correct)</span>':'<span style="color:red">(Incorrect)</span>'} <br/>Time: ${a.timeSpent || 0}s`;
            detailList.appendChild(div);
        });
    }

    function restart(){
        resultSection.classList.add('hidden');
        landing.classList.remove('hidden');
    }

    
    startBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', prevQuestion);
    nextBtn.addEventListener('click', nextQuestion);
    submitBtn.addEventListener('click', finishQuiz);
    restartBtn.addEventListener('click', restart);

})();

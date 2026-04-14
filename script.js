// 상태 관리
let currentGrade = 2;
let score = 0;
let correctAnswer = 0;

// 화면 전환 함수
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    document.getElementById(screenId).classList.add('active');

    if (screenId === 'learn-screen') {
        initLearnScreen();
    } else if (screenId === 'game-screen') {
        startGame();
    }
}

// 학습 화면 초기화
function initLearnScreen() {
    const selector = document.querySelector('.grade-selector');
    selector.innerHTML = '';
    
    for (let i = 2; i <= 9; i++) {
        const btn = document.createElement('button');
        btn.className = `grade-btn ${i === currentGrade ? 'active' : ''}`;
        btn.textContent = `${i}단`;
        btn.onclick = () => {
            currentGrade = i;
            updateLearnUI();
        };
        selector.appendChild(btn);
    }
    updateLearnUI();
}

function updateLearnUI() {
    // 버튼 활성화 표시
    document.querySelectorAll('.grade-btn').forEach((btn, idx) => {
        btn.classList.toggle('active', (idx + 2) === currentGrade);
    });

    const display = document.getElementById('table-display');
    display.innerHTML = '';
    
    for (let i = 1; i <= 9; i++) {
        const row = document.createElement('div');
        row.className = 'table-row';
        row.innerHTML = `${currentGrade} x ${i} = <strong>${currentGrade * i}</strong>`;
        display.appendChild(row);
    }
}

// 게임 로직
function startGame() {
    score = 0;
    document.getElementById('current-score').textContent = score;
    nextQuestion();
}

function nextQuestion() {
    const feedback = document.getElementById('feedback');
    feedback.textContent = '';
    
    const num1 = Math.floor(Math.random() * 8) + 2; // 2 ~ 9
    const num2 = Math.floor(Math.random() * 9) + 1; // 1 ~ 9
    correctAnswer = num1 * num2;

    document.getElementById('quiz-question').innerHTML = `${num1} <span style="color:#ff8b94">x</span> ${num2} = ?`;

    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';

    // 보기 생성 (정답 1개 + 오답 3개)
    const options = [correctAnswer];
    while (options.length < 4) {
        const wrong = (Math.floor(Math.random() * 8) + 2) * (Math.floor(Math.random() * 9) + 1);
        if (!options.includes(wrong)) {
            options.push(wrong);
        }
    }

    // 보기 섞기
    options.sort(() => Math.random() - 0.5);

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => checkAnswer(opt, btn);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected, btn) {
    if (selected === correctAnswer) {
        score += 10;
        document.getElementById('current-score').textContent = score;
        btn.classList.add('correct');
        document.getElementById('feedback').textContent = "딩동댕! 잘했어요! 🎉";
        createParticles(btn);
        
        setTimeout(() => {
            nextQuestion();
        }, 1000);
    } else {
        btn.classList.add('wrong');
        document.getElementById('feedback').textContent = "우와앙~ 다시 해봐요! 😭";
        setTimeout(() => {
            btn.classList.remove('wrong');
        }, 500);
    }
}

// 파티클 효과
function createParticles(element) {
    const container = document.getElementById('particle-container');
    const rect = element.getBoundingClientRect();
    const colors = ['#ff8b94', '#ffaaa5', '#ffd3b6', '#a8e6cf', '#fdffab'];

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const size = Math.random() * 10 + 5;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.left = `${rect.left + rect.width / 2}px`;
        particle.style.top = `${rect.top + rect.height / 2}px`;

        container.appendChild(particle);

        const destX = (Math.random() - 0.5) * 300;
        const destY = (Math.random() - 0.5) * 300;

        const anim = particle.animate([
            { transform: 'translate(0, 0)', opacity: 1 },
            { transform: `translate(${destX}px, ${destY}px)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });

        anim.onfinish = () => particle.remove();
    }
}

// 메인 화면 캐릭터 변경 재미 요소
const characters = ['🐰', '🐱', '🐶', '🦄', '🦁', '🐸', '🐼', '🦊'];
setInterval(() => {
    const char = document.getElementById('main-character');
    if (char) {
        char.textContent = characters[Math.floor(Math.random() * characters.length)];
    }
}, 3000);

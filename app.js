// State
let vocabData = [];
let currentIndex = 0;
let correctCount = 0;
let wrongCount = 0;
let isFlipped = false;

// DOM Elements
const screens = {
    setup: document.getElementById('setup-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const btnStart = document.getElementById('btn-start');
const flashcard = document.getElementById('flashcard');
const controls = document.querySelector('.controls');
const evalControls = document.getElementById('eval-controls');

// Text Elements
const els = {
    progress: document.getElementById('progress-text'),
    statCorrect: document.getElementById('stat-correct'),
    statWrong: document.getElementById('stat-wrong'),
    kanjiFront: document.getElementById('word-kanji'),
    kanjiBack: document.getElementById('word-kanji-back'),
    furigana: document.getElementById('word-furigana'),
    romaji: document.getElementById('word-romaji'),
    meaning: document.getElementById('word-meaning'),
};

// Events
btnStart.addEventListener('click', loadCSV);
document.getElementById('btn-speak').addEventListener('click', () => speakWord());
document.getElementById('btn-flip').addEventListener('click', flipCard);
flashcard.addEventListener('click', () => !isFlipped && flipCard());
document.getElementById('btn-correct').addEventListener('click', () => answer(true));
document.getElementById('btn-wrong').addEventListener('click', () => answer(false));
document.getElementById('btn-restart').addEventListener('click', restartGame);

// CSV Parsing
async function loadCSV() {
    try {
        btnStart.textContent = '載入中...';
        btnStart.disabled = true;
        const response = await fetch('jlpt-n5-complete-vocabulary.csv');
        if (!response.ok) throw new Error('檔案不存在或無法讀取');
        const text = await response.text();
        parseCSV(text);
    } catch (e) {
        alert('載入失敗！如果你是直接雙擊開啟 index.html，瀏覽器可能會因為安全性阻擋讀取本地檔案。請改用 Live Server 或是啟動本機伺服器。錯誤：' + e.message);
        btnStart.textContent = '開始測驗';
        btnStart.disabled = false;
    }
}

function parseCSV(text) {
    const lines = text.trim().split('\n');
    lines.shift(); // 移除 Header
    
    vocabData = lines.map(line => {
        // 利用 Regex 處理 CSV 中欄位包含逗號與雙引號的情境（例如 "light, bright"）
        const parts = line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
        const kanji = parts[0]?.replace(/^"|"$/g, '').trim();
        const furigana = parts[1]?.replace(/^"|"$/g, '').trim();
        const romaji = parts[2]?.replace(/^"|"$/g, '').trim();
        const meaning = parts[3]?.replace(/^"|"$/g, '').trim();
        
        return { kanji, furigana, romaji, meaning };
    }).filter(v => v.kanji);

    if (vocabData.length === 0) {
        alert('解析失敗：找不到有效的單字資料');
        return;
    }

    shuffleArray(vocabData);
    startGame();
}

function startGame() {
    currentIndex = 0;
    correctCount = 0;
    wrongCount = 0;
    switchScreen('quiz');
    loadQuestion();
}

function loadQuestion() {
    if (currentIndex >= vocabData.length) return showResults();

    const word = vocabData[currentIndex];
    isFlipped = false;
    flashcard.classList.remove('flipped');
    
    els.kanjiFront.textContent = word.kanji;
    els.kanjiBack.textContent = word.kanji;
    els.furigana.textContent = word.furigana || '';
    els.romaji.textContent = word.romaji || '';
    els.meaning.textContent = word.meaning || '';
    
    els.progress.textContent = `進度：${currentIndex + 1} / ${vocabData.length}`;
    els.statCorrect.textContent = correctCount;
    els.statWrong.textContent = wrongCount;

    controls.classList.remove('hidden');
    evalControls.classList.add('hidden');
    
    // 自動發音
    speakWord(word.kanji);
}

function flipCard() {
    isFlipped = true;
    flashcard.classList.add('flipped');
    controls.classList.add('hidden');
    evalControls.classList.remove('hidden');
}

function answer(isCorrect) {
    if (isCorrect) correctCount++;
    else wrongCount++;
    
    currentIndex++;
    loadQuestion();
}

function showResults() {
    switchScreen('result');
    document.getElementById('final-total').textContent = vocabData.length;
    document.getElementById('final-correct').textContent = correctCount;
    document.getElementById('final-wrong').textContent = wrongCount;
    const rate = Math.round((correctCount / vocabData.length) * 100) || 0;
    document.getElementById('final-rate').textContent = rate;
}

function restartGame() {
    shuffleArray(vocabData);
    startGame();
}

// 語音發音
function speakWord(text) {
    const word = text || vocabData[currentIndex]?.kanji;
    if (!word) return;
    
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = 'ja-JP';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
}

// Utils
function switchScreen(screenName) {
    Object.values(screens).forEach(s => s.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

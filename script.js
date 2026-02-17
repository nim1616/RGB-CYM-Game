/* QUESTIONS */
const rgbQuestions = [
    { question: "Red + Green", answer: "yellow" },
    { question: "Red + Blue", answer: "magenta" },
    { question: "Green + Blue", answer: "cyan" }
];

const cmyQuestions = [
    { question: "Cyan + Magenta", answer: "blue" },
    { question: "Magenta + Yellow", answer: "red" },
    { question: "Yellow + Cyan", answer: "green" }
];

/* NAVIGATION */
function showSection(id) {
    document.getElementById("home").style.display = "none";
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
    document.getElementById(id).style.display = "flex";

    if (id === "rgb") loadRGB();
    if (id === "cmy") loadCMY();
    if (id === "both") startBoth();
}

function goHome() {
    document.querySelectorAll(".section").forEach(sec => sec.style.display = "none");
    document.getElementById("home").style.display = "flex";
}

/* SHUFFLE HELPER */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/* ====== RGB ONE-BY-ONE ====== */
let rgbPool = [], currentRGB = 0;
function loadRGB() {
    rgbPool = [...rgbQuestions];
    shuffleArray(rgbPool);
    currentRGB = 0;
    showRGBQuestion();
}
function showRGBQuestion() {
    const q = rgbPool[currentRGB];
    document.getElementById("rgbQuestions").innerHTML = `
        <h3>${q.question} = </h3>
        <input type="text" id="rgbAnswer">
        <span id="rgbResult"></span>
    `;
    document.getElementById("rgbNextBtn").disabled = true; // Next disabled by default
}
function checkRGB() {
    const ans = document.getElementById("rgbAnswer").value.trim().toLowerCase();
    const result = document.getElementById("rgbResult");
    if(ans === rgbPool[currentRGB].answer) {
        result.innerHTML = " ✅ Correct!";
        document.getElementById("rgbNextBtn").disabled = false;
    } else {
        result.innerHTML = " ❌ Try again!";
        document.getElementById("rgbNextBtn").disabled = true;
    }
}
function nextRGB() {
    currentRGB++;
    if(currentRGB >= rgbPool.length) shuffleArray(rgbPool), currentRGB=0;
    showRGBQuestion();
}

/* ====== CMY ONE-BY-ONE ====== */
let cmyPool = [], currentCMY = 0;
function loadCMY() {
    cmyPool = [...cmyQuestions];
    shuffleArray(cmyPool);
    currentCMY = 0;
    showCMYQuestion();
}
function showCMYQuestion() {
    const q = cmyPool[currentCMY];
    document.getElementById("cmyQuestions").innerHTML = `
        <h3>${q.question} = </h3>
        <input type="text" id="cmyAnswer">
        <span id="cmyResult"></span>
    `;
    document.getElementById("cmyNextBtn").disabled = true;
}
function checkCMY() {
    const ans = document.getElementById("cmyAnswer").value.trim().toLowerCase();
    const result = document.getElementById("cmyResult");
    if(ans === cmyPool[currentCMY].answer) {
        result.innerHTML = " ✅ Correct!";
        document.getElementById("cmyNextBtn").disabled = false;
    } else {
        result.innerHTML = " ❌ Try again!";
        document.getElementById("cmyNextBtn").disabled = true;
    }
}
function nextCMY() {
    currentCMY++;
    if(currentCMY>=cmyPool.length) shuffleArray(cmyPool), currentCMY=0;
    showCMYQuestion();
}

/* ====== SINGLE COLOUR ====== */
let singlePool=[], currentSingle=0;
function startSingle(mode){
    if(mode==="rgb") singlePool = [
        {question:"Red", answer:"magenta and yellow"},
        {question:"Green", answer:"yellow and cyan"},
        {question:"Blue", answer:"cyan and magenta"}
    ];
    else singlePool = [
        {question:"Cyan", answer:"green and blue"},
        {question:"Magenta", answer:"red and blue"},
        {question:"Yellow", answer:"red and green"}
    ];
    shuffleArray(singlePool);
    currentSingle=0;
    showSingle();
}
function showSingle(){
    const q=singlePool[currentSingle];
    document.getElementById("singleQuestion").innerHTML=`
        <h3>Which two colours make ${q.question}?</h3>
        <input type="text" id="singleAnswer">
        <span id="singleResult"></span>
    `;
    document.getElementById("singleNextBtn").disabled = true;
}
function checkSingle(){
    const ans = document.getElementById("singleAnswer").value
                 .trim().toLowerCase()
                 .split(/\s+and\s+|\s*,\s*|\s+/);
    const correct = singlePool[currentSingle].answer
                    .toLowerCase()
                    .split(/\s+and\s+|\s*,\s*|\s+/);
    const isCorrect = ans.length===correct.length && correct.every(c=>ans.includes(c));
    const result = document.getElementById("singleResult");
    if(isCorrect){
        result.innerHTML=" ✅ Correct!";
        document.getElementById("singleNextBtn").disabled=false;
    } else {
        result.innerHTML=" ❌ Try again!";
        document.getElementById("singleNextBtn").disabled=true;
    }
}
function nextSingle(){
    currentSingle++;
    if(currentSingle>=singlePool.length) shuffleArray(singlePool), currentSingle=0;
    showSingle();
}

/* ====== MIXED ====== */
let mixedPool=[], currentMixed=0;
function startBoth(){
    mixedPool = [...rgbQuestions,...cmyQuestions];
    shuffleArray(mixedPool);
    currentMixed=0;
    showBothQuestion();
}
function showBothQuestion(){
    const q=mixedPool[currentMixed];
    document.getElementById("bothQuestions").innerHTML=`
        <h3>${q.question} = </h3>
        <input type="text" id="mixedAnswer">
        <span id="mixedResult"></span>
    `;
    document.getElementById("bothNextBtn").disabled=true;
}
function checkBoth(){
    const ans = document.getElementById("mixedAnswer").value.trim().toLowerCase();
    const result = document.getElementById("mixedResult");
    if(ans === mixedPool[currentMixed].answer){
        result.innerHTML=" ✅ Correct!";
        document.getElementById("bothNextBtn").disabled=false;
    } else {
        result.innerHTML=" ❌ Try again!";
        document.getElementById("bothNextBtn").disabled=true;
    }
}
function nextBoth(){
    currentMixed++;
    if(currentMixed>=mixedPool.length) shuffleArray(mixedPool), currentMixed=0;
    showBothQuestion();
}

/* ====== UNWANTED ====== */
let unwantedPool=[], currentUnwanted=0;
function startUnwanted(mode){
    if(mode==="rgb") unwantedPool = [
        {question:"Yellow", answer:"blue"},
        {question:"Magenta", answer:"green"},
        {question:"Cyan", answer:"red"}
    ];
    else unwantedPool = [
        {question:"Red", answer:"cyan"},
        {question:"Green", answer:"magenta"},
        {question:"Blue", answer:"yellow"}
    ];
    shuffleArray(unwantedPool);
    currentUnwanted=0;
    showUnwanted();
}
function showUnwanted(){
    const q = unwantedPool[currentUnwanted];
    document.getElementById("unwantedQuestion").innerHTML=`
        <h3>Unwanted colour of ${q.question}?</h3>
        <input type="text" id="unwantedAnswer">
        <span id="unwantedResult"></span>
    `;
    document.getElementById("unwantedNextBtn").disabled=true;
}
function checkUnwanted(){
    const ans = document.getElementById("unwantedAnswer").value.trim().toLowerCase();
    const result = document.getElementById("unwantedResult");
    if(ans === unwantedPool[currentUnwanted].answer){
        result.innerHTML=" ✅ Correct!";
        document.getElementById("unwantedNextBtn").disabled=false;
    } else {
        result.innerHTML=" ❌ Try again!";
        document.getElementById("unwantedNextBtn").disabled=true;
    }
}
function nextUnwanted(){
    currentUnwanted++;
    if(currentUnwanted>=unwantedPool.length) shuffleArray(unwantedPool), currentUnwanted=0;
    showUnwanted();
}


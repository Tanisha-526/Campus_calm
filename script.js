// --- NAVIGATION ---
function goToHome() { window.location.href = "index.html"; }
function goToLogin() { window.location.href = "student_login.html"; }
function goToFacultyLogin() { window.location.href = "faculty_login.html"; }

// --- LOGIN LOGIC ---
function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username && password) {
        // Save student ID (username) so dashboard knows who is logged in
        localStorage.setItem("currentStudentId", username);
        window.location.href = "student_dashboard.html";
    } else {
        document.getElementById("error").innerText = "Invalid credentials";
    }
}

function facultyLogin() {
    const u = document.getElementById("facultyUsername").value;
    const p = document.getElementById("facultyPassword").value;
    if (u === "faculty" && p === "1234") {
        window.location.href = "faculty_dashboard.html";
    } else {
        document.getElementById("facultyError").innerText = "Invalid credentials";
    }
}

// --- FACULTY DASHBOARD ACTIONS ---

// Load data into faculty inputs when they search for a student
function loadStudent() {
    const id = document.getElementById("studentId").value;
    if (id.trim() === "") return;

    document.getElementById("studentData").style.display = "block";

    const savedAtt = JSON.parse(localStorage.getItem(`student_${id}_attendance`));
    const savedMarks = JSON.parse(localStorage.getItem(`student_${id}_marks`));

    if (savedAtt) {
        document.getElementById("fac-att-maths").value = savedAtt.maths;
        document.getElementById("fac-att-physics").value = savedAtt.physics;
        document.getElementById("fac-att-computer").value = savedAtt.computer;
    }
    if (savedMarks) {
        document.getElementById("fac-mid-maths").value = savedMarks.maths.mid;
        document.getElementById("fac-end-maths").value = savedMarks.maths.end;
        document.getElementById("fac-mid-physics").value = savedMarks.physics.mid;
        document.getElementById("fac-end-physics").value = savedMarks.physics.end;
        document.getElementById("fac-mid-computer").value = savedMarks.computer.mid;
        document.getElementById("fac-end-computer").value = savedMarks.computer.end;
    }
}

// Save data from faculty dashboard to localStorage
function saveStudentData() {
    const studentId = document.getElementById("studentId").value;
    if (!studentId) {
        alert("Enter Student ID first");
        return;
    }

    const attendance = {
        maths: document.getElementById("fac-att-maths").value,
        physics: document.getElementById("fac-att-physics").value,
        computer: document.getElementById("fac-att-computer").value
    };

    const marks = {
        maths: {
            mid: document.getElementById("fac-mid-maths").value,
            end: document.getElementById("fac-end-maths").value
        },
        physics: {
            mid: document.getElementById("fac-mid-physics").value,
            end: document.getElementById("fac-end-physics").value
        },
        computer: {
            mid: document.getElementById("fac-mid-computer").value,
            end: document.getElementById("fac-end-computer").value
        }
    };

    localStorage.setItem(`student_${studentId}_attendance`, JSON.stringify(attendance));
    localStorage.setItem(`student_${studentId}_marks`, JSON.stringify(marks));
    alert("Data Saved Successfully!");
}

// --- STUDENT DASHBOARD ACTIONS ---

function showSection(id) {
    document.querySelectorAll(".section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

// THIS IS THE FIX: Matches IDs in your Student Dashboard HTML
function loadStudentDashboardData() {
    const studentId = localStorage.getItem("currentStudentId");
    if (!studentId) return;

    const attendance = JSON.parse(localStorage.getItem(`student_${studentId}_attendance`));
    const marks = JSON.parse(localStorage.getItem(`student_${studentId}_marks`));

    if (attendance) {
        // Matches <td id="fac-att-maths">
        if(document.getElementById("fac-att-maths")) document.getElementById("fac-att-maths").innerText = attendance.maths + "%";
        if(document.getElementById("fac-att-physics")) document.getElementById("fac-att-physics").innerText = attendance.physics + "%";
        if(document.getElementById("fac-att-computer")) document.getElementById("fac-att-computer").innerText = attendance.computer + "%";
    }

    if (marks) {
        // Matches <td id="fac-mid-mathss"> (Note the double 's' in your HTML for maths)
        if(document.getElementById("fac-mid-mathss")) document.getElementById("fac-mid-mathss").innerText = marks.maths.mid;
        if(document.getElementById("fac-end-maths")) document.getElementById("fac-end-maths").innerText = marks.maths.end;

        if(document.getElementById("fac-mid-physics")) document.getElementById("fac-mid-physics").innerText = marks.physics.mid;
        if(document.getElementById("fac-end-physics")) document.getElementById("fac-end-physics").innerText = marks.physics.end;

        if(document.getElementById("fac-mid-computer")) document.getElementById("fac-mid-computer").innerText = marks.computer.mid;
        if(document.getElementById("fac-end-computer")) document.getElementById("fac-end-computer").innerText = marks.computer.end;
    }
}

// --- GRAPH LOGIC ---
let chartInstance = null;
function showGraph(subject) {
    const ctx = document.getElementById('marksChart').getContext('2d');
    if (chartInstance) chartInstance.destroy();

    // Get live values from the table (so graph matches updated data)
    const mMid = parseInt(document.getElementById("fac-mid-mathss").innerText);
    const mEnd = parseInt(document.getElementById("fac-end-maths").innerText);
    const pMid = parseInt(document.getElementById("fac-mid-physics").innerText);
    const pEnd = parseInt(document.getElementById("fac-end-physics").innerText);
    const cMid = parseInt(document.getElementById("fac-mid-computer").innerText);
    const cEnd = parseInt(document.getElementById("fac-end-computer").innerText);

    let data = [];
    if (subject === 'maths') data = [mMid, mEnd];
    else if (subject === 'physics') data = [pMid, pEnd];
    else if (subject === 'computer') data = [cMid, cEnd];
    else if (subject === 'total') data = [(mMid + pMid + cMid) / 3, (mEnd + pEnd + cEnd) / 3];

    chartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Mid Term', 'End Term'],
            datasets: [{ label: 'Marks', data: data, backgroundColor: '#b7a9f5' }]
        },
        options: { scales: { y: { beginAtZero: true, max: 100 } } }
    });
}

function goHome() {
    window.location.href = "index.html";
}
function goBack() {
    window.history.back();
}
function selectLanguage(lang) {
    localStorage.setItem("workerLanguage", lang);
    window.location.href = "worker_dashboard.html";
}
document.addEventListener("DOMContentLoaded", () => {
    const textEl = document.getElementById("workerText");
    const lang = localStorage.getItem("workerLanguage");

    if (!textEl) return;

    if (lang === "hindi") {
        textEl.innerText = "जानिए आप कैसा महसूस कर रहे हैं";
    } else {
        textEl.innerText = "Find how you are feeling";
    }
});

function scrollToRoles() {
    document.getElementById("roles").scrollIntoView({
        behavior: "smooth"
    });
}

// ==========================================
// --- CALM BOT LOGIC (English Version) ---
// ==========================================

function toggleBot() {
    const botWindow = document.getElementById('calmBotWindow');
    if (botWindow.style.display === 'flex') {
        botWindow.style.display = 'none';
    } else {
        botWindow.style.display = 'flex';
    }
}

function updateChat(text) {
    const content = document.getElementById('botContent');
    content.innerHTML = `<p>${text}</p>`;
}

// 1. Breathing Exercise
function startBreathing() {
    updateChat("Sit comfortably... <br><b>Inhale deeply... 🌬</b>");
    
    setTimeout(() => {
        updateChat("<b>Hold for a moment... 😐</b>");
    }, 4000);

    setTimeout(() => {
        updateChat("<b>Exhale slowly... 😮‍💨</b>");
    }, 8000);

    setTimeout(() => {
        updateChat("Great job! 🌿 <br> Do you want to try again?");
    }, 12000);
}

// 2. Color Game (Grounding)
function playColorGame() {
    updateChat("Let's play a game! 🎨<br><br>Look around and find <b>5 Red items</b>.<br><br>Click 'Done' when you find them.");
    
    // Store original buttons
    const options = document.querySelector('.bot-options');
    if(!window.originalBotButtons) {
        window.originalBotButtons = options.innerHTML;
    }
    
    options.innerHTML = `<button onclick="colorLevel2()">✅ Done, found them!</button>`;
}

function colorLevel2() {
    updateChat("Awesome! 👏<br>Now find <b>3 Blue items</b> around you.");
    const options = document.querySelector('.bot-options');
    options.innerHTML = `<button onclick="finishGame()">✅ Yes, got them!</button>`;
}

function finishGame() {
    updateChat("Wow! You are a great observer. 🌟<br>This helps ground you in the present moment.");
    
    // Restore menu
    setTimeout(() => {
        document.querySelector('.bot-options').innerHTML = window.originalBotButtons;
        updateChat("How else can I help you?");
    }, 3000);
}

// 3. Motivation Quote
function calmQuote() {
    const quotes = [
        "Don't worry, this too shall pass. 🌿",
        "Take a deep breath. You are not alone. 🤗",
        "You are stronger than you think. 💪",
        "Peace comes from within. Do not seek it without. 🧘‍♂️",
        "One step at a time. You've got this! ✨"
    ];
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    updateChat(randomQuote);
}


// ==========================================
// --- CALM BOT FINAL LOGIC (All Features) ---
// ==========================================

// 1. Toggle Bot Window
function toggleBot() {
    const botWindow = document.getElementById('calmBotWindow');
    const displayStatus = botWindow.style.display;
    
    if (displayStatus === 'flex') {
        botWindow.style.display = 'none';
    } else {
        botWindow.style.display = 'flex';
        showMainMenu(); // Always reset to main menu when opening
    }
}

// 2. Helper to Update Text
function updateChat(text) {
    document.getElementById('botContent').innerHTML = `<p>${text}</p>`;
}

// 3. Show Main Menu (The Hub)
function showMainMenu() {
    updateChat("Hello! How can I help you today? 🌿");
    
    const options = document.querySelector('.bot-options');
    options.innerHTML = `
        <button onclick="startMoodCheck()">📝 Mood Check</button>
        <button onclick="openWorryBox()">🗑️ Worry Box</button>
        <button onclick="startStretches()">🙆‍♂️ Stretches</button>
        <button onclick="tellJoke()">😂 Joke/Riddle</button>
        <button onclick="startBreathing()">🌬 Breathing</button>
        <button onclick="playColorGame()">🎨 Color Game</button>
    `;
}

// --- FEATURE 1: MOOD CHECK-IN ---
function startMoodCheck() {
    updateChat("How are you feeling right now?");
    const options = document.querySelector('.bot-options');
    options.innerHTML = `
        <button onclick="handleMood('happy')">😃 Happy</button>
        <button onclick="handleMood('tired')">😴 Tired</button>
        <button onclick="handleMood('anxious')">😰 Anxious</button>
        <button onclick="showMainMenu()">🔙 Back</button>
    `;
}

function handleMood(mood) {
    if (mood === 'happy') {
        updateChat("That's great! Keep smiling! ✨ <br>Here is a quote for you:");
        setTimeout(calmQuote, 1500);
    } else if (mood === 'tired') {
        updateChat("You seem exhausted. Let's do some quick stretches to wake up!");
        const options = document.querySelector('.bot-options');
        options.innerHTML = `<button onclick="startStretches()">🙆‍♂️ Start Stretches</button>`;
    } else if (mood === 'anxious') {
        updateChat("It's okay. Take a deep breath. Let's do a breathing exercise together.");
        const options = document.querySelector('.bot-options');
        options.innerHTML = `<button onclick="startBreathing()">🌬 Start Breathing</button>`;
    }
}

// --- FEATURE 2: WORRY BOX ---
function openWorryBox() {
    updateChat("Write your worry below, then press 'Delete' to let it go. 🗑️");
    
    // Inject Input Box into the Chat Area
    const content = document.getElementById('botContent');
    content.innerHTML += `
        <br>
        <textarea id="worryInput" placeholder="Type your worry here..." style="width:100%; height:60px; margin-top:10px; border-radius:5px; border:1px solid #ccc; padding:5px;"></textarea>
    `;
    
    const options = document.querySelector('.bot-options');
    options.innerHTML = `
        <button onclick="deleteWorry()" style="background:#ff6b6b; color:white;">🗑️ DELETE WORRY</button>
        <button onclick="showMainMenu()">🔙 Back</button>
    `;
}

function deleteWorry() {
    const input = document.getElementById('worryInput');
    if (input.value.trim() === "") {
        updateChat("The box is empty! That's a good thing. 😉");
    } else {
        updateChat("<b>Poof!</b> 💨 <br>Your worry has been deleted. <br>Focus on right now.");
    }
    setTimeout(showMainMenu, 3000);
}

// --- FEATURE 3: DESK STRETCHES ---
function startStretches() {
    const stretches = [
        "Roll your shoulders back 5 times. 🔄",
        "Tilt your head gently to the left, then right. 💆‍♂️",
        "Look away from the screen for 20 seconds. 👀",
        "Stretch your arms up high towards the ceiling! 🙌"
    ];
    
    let count = 0;
    
    function nextStretch() {
        if (count < stretches.length) {
            updateChat(`<b>Stretch ${count + 1}:</b><br>${stretches[count]}`);
            count++;
        } else {
            updateChat("All done! You should feel more relaxed now. 🌿");
            setTimeout(showMainMenu, 3000);
        }
    }
    
    nextStretch(); // Start first one immediately
    
    const options = document.querySelector('.bot-options');
    options.innerHTML = `
        <button onclick="${nextStretch.name}()">Next Stretch ➡</button>
        <button onclick="showMainMenu()">Done ✅</button>
    `;
    // We have to attach the function to window to make it accessible in innerHTML button if defined inside
    window.nextStretch = nextStretch; 
}


// --- FEATURE 4: JOKES/RIDDLES ---
function tellJoke() {
    const jokes = [
        "Why did the scarecrow win an award? <br>Because he was outstanding in his field! 🌾",
        "What do you call a fake noodle? <br>An Impasta! 🍝",
        "Riddle: What has keys but can't open locks? <br><b>A Piano! 🎹</b>",
        "Parallel lines have so much in common. It’s a shame they’ll never meet. 📏"
    ];
    const random = jokes[Math.floor(Math.random() * jokes.length)];
    updateChat(random);
    
    const options = document.querySelector('.bot-options');
    options.innerHTML = `
        <button onclick="tellJoke()">😂 Another One</button>
        <button onclick="showMainMenu()">🔙 Back</button>
    `;
}

// --- EXISTING FEATURES (Breathing, Color, Quotes) ---

function startBreathing() {
    updateChat("Sit comfortably... <br><b>Inhale deeply... 🌬</b>");
    document.querySelector('.bot-options').innerHTML = ""; // Hide buttons
    setTimeout(() => { updateChat("<b>Hold... 😐</b>"); }, 4000);
    setTimeout(() => { updateChat("<b>Exhale slowly... 😮‍💨</b>"); }, 8000);
    setTimeout(() => { 
        updateChat("Great job! 🌿"); 
        showMainMenu();
    }, 12000);
}

function playColorGame() {
    updateChat("Find <b>5 Red items</b> around you. 🔴<br>Click Done when found.");
    const options = document.querySelector('.bot-options');
    options.innerHTML = `<button onclick="colorLevel2()">✅ Done!</button>`;
}

function colorLevel2() {
    updateChat("Great! Now find <b>3 Blue items</b>. 🔵");
    const options = document.querySelector('.bot-options');
    options.innerHTML = `<button onclick="finishGame()">✅ Found them!</button>`;
}

function finishGame() {
    updateChat("You are grounded in the present moment now. 🌟");
    setTimeout(showMainMenu, 3000);
}

function calmQuote() {
    const quotes = [
        "This too shall pass. 🌿",
        "You are enough just as you are. 💜",
        "One step at a time. 👣"
    ];
    updateChat(quotes[Math.floor(Math.random() * quotes.length)]);
    setTimeout(showMainMenu, 3000);
}
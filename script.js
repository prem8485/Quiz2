// Assessment functionality: registration photo, timer, questions, results, and admin panel.
// =============================================
// QUESTION BANK - 100 QUESTIONS
// =============================================




// =============================================
// GLOBAL VARIABLES
// =============================================

let studentName = "";
let rollNumber = "";
let studentSection = "";

let currentQuestion = 0;
let answers = [];
let reviewQuestions = [];

let timeLeft = 15 * 60;
let timer = null;

let testStarted = false;
let testSubmitted = false;
let registrationComplete = false;

let capturedPhotoData = null;
let cameraStream = null;


// =============================================
// ASSESSMENT SCHEDULE
// =============================================

// Actual examination start date and time. Month is zero-based: 11 = December.
const assessmentStartTime = new Date(2026, 11, 27, 14, 14, 0).getTime();

// Registration becomes active 5 minutes before the scheduled examination
// and remains open until 15 minutes after the scheduled start time.
const registrationOpenTime = assessmentStartTime - (5 * 60 * 1000);
const registrationCloseTime = assessmentStartTime + (15 * 60 * 1000);

function formatAssessmentDateTime(timestamp) {
    return new Date(timestamp).toLocaleString(undefined, {
        weekday: "long", year: "numeric", month: "long", day: "numeric",
        hour: "2-digit", minute: "2-digit", second: "2-digit"
    });
}

function formatRemainingTime(milliseconds) {
    const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1000));
    return Math.floor(totalSeconds / 60) + "m " + String(totalSeconds % 60).padStart(2, "0") + "s";
}

function updateAssessmentSchedule() {
    const now = Date.now();
    const countdown = document.getElementById("assessmentCountdown");
    const startButton = document.getElementById("startTestBtn");

    const instructionModal = document.getElementById("instructionModal");
    if (instructionModal && instructionModal.style.display === "flex" &&
        document.getElementById("instructionAcknowledgement").checked) {
        updateInstructionStartInfo();
    }

    const scheduled = new Date(assessmentStartTime);
    document.getElementById("scheduleDate").textContent = scheduled.toLocaleDateString(undefined, {
        day: "numeric", month: "long", year: "numeric"
    });
    document.getElementById("scheduleTime").textContent = scheduled.toLocaleTimeString(undefined, {
        hour: "2-digit", minute: "2-digit", second: "2-digit"
    });

    if (now < registrationOpenTime) {
        countdown.style.display = "none";
        startButton.disabled = true;
        startButton.textContent = "Registration Opens 5 Minutes Before Exam";
    } else if (now < registrationCloseTime) {
        countdown.style.display = "none";
        startButton.disabled = false;
        startButton.textContent = "Register for Examination";
    } else {
        countdown.style.display = "none";
        startButton.disabled = true;
        startButton.textContent = "Registration Closed";
        stopStudentCamera();
        const photoMessage = document.getElementById("photoMessage");
        if (photoMessage) photoMessage.textContent = "Registration time has expired.";
    }
}
updateAssessmentSchedule();
setInterval(updateAssessmentSchedule, 1000);

// =============================================
// CAMERA FUNCTIONS
// =============================================

async function openStudentCamera() {

    const video = document.getElementById("cameraVideo");

    const message = document.getElementById("photoMessage");

    if (!navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia) {

        message.textContent =
            "Camera access requires HTTPS or localhost in a supported browser.";

        return;
    }

    try {

        stopStudentCamera();

        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user" },
            audio: false
        });

        video.srcObject = cameraStream;

        video.style.display = "block";

        document.getElementById("photoPreview").style.display = "none";

        document.getElementById("capturePhotoBtn").style.display = "inline-block";

        document.getElementById("retakePhotoBtn").style.display = "none";

        message.textContent =
            "Camera ready. Please take your photo.";

    } catch (error) {

        message.textContent =
            "Unable to access the camera. Please allow camera permission and try again.";
    }
}

function stopStudentCamera() {

    if (cameraStream) {

        cameraStream.getTracks().forEach(function(track) {
            track.stop();
        });

        cameraStream = null;
    }

    const video = document.getElementById("cameraVideo");

    if (video) {
        video.srcObject = null;
    }
}

function captureStudentPhoto() {

    const video = document.getElementById("cameraVideo");

    if (!cameraStream || !video.videoWidth) {

        document.getElementById("photoMessage").textContent =
            "Please open the camera and wait until the video appears.";

        return;
    }

    const canvas = document.getElementById("photoCanvas");

    const context = canvas.getContext("2d");

    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    capturedPhotoData = canvas.toDataURL("image/jpeg", 0.9);

    const preview = document.getElementById("photoPreview");

    preview.src = capturedPhotoData;

    preview.style.display = "block";

    video.style.display = "none";

    document.getElementById("capturePhotoBtn").style.display = "none";

    document.getElementById("retakePhotoBtn").style.display = "inline-block";

    document.getElementById("photoMessage").textContent =
        "Photo captured. You can retake it or start the test.";

    stopStudentCamera();
}

document.getElementById("openCameraBtn")
    .addEventListener("click", openStudentCamera);

document.getElementById("capturePhotoBtn")
    .addEventListener("click", captureStudentPhoto);

document.getElementById("retakePhotoBtn")
    .addEventListener("click", openStudentCamera);


// =============================================
// FULLSCREEN FUNCTIONS
// =============================================

function requestFullScreen() {

    const element = document.documentElement;

    if (element.requestFullscreen) {

        element.requestFullscreen().catch(function(error) {
            console.log("Full-screen request failed:", error);
        });

    } else if (element.webkitRequestFullscreen) {

        element.webkitRequestFullscreen();

    } else if (element.msRequestFullscreen) {

        element.msRequestFullscreen();
    }
}

function checkFullScreen() {

    if (!testStarted || testSubmitted) return;

    const warning =
        document.getElementById("fullscreenWarning");

    const isFullScreen =
        document.fullscreenElement ||
        document.webkitFullscreenElement ||
        document.msFullscreenElement;

    warning.style.display = isFullScreen ? "none" : "flex";
}

document.addEventListener("fullscreenchange", checkFullScreen);

document.addEventListener("webkitfullscreenchange", checkFullScreen);


// =============================================
// DISABLE SOME BROWSER ACTIONS
// =============================================

["contextmenu", "copy", "cut", "paste"].forEach(function(eventName) {

    document.addEventListener(eventName, function(event) {

        if (testStarted && !testSubmitted) {
            event.preventDefault();
        }

    });

});

document.addEventListener("keydown", function(event) {

    if (!testStarted || testSubmitted) return;

    const key = event.key.toLowerCase();

    if (
        (event.ctrlKey && ["c", "v", "x", "a", "u", "p", "s"].includes(key)) ||
        (event.metaKey && ["c", "v", "x", "a", "p", "s"].includes(key)) ||
        event.key === "F12" ||
        (event.ctrlKey && event.shiftKey && ["i", "j", "c"].includes(key))
    ) {

        event.preventDefault();
        event.stopPropagation();
    }

    if (event.key === "PrintScreen") {

        event.preventDefault();

        showScreenshotWarning();

        try {

            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText("").catch(function() {});
            }

        } catch (error) {}
    }

});

function showScreenshotWarning() {

    if (!testStarted || testSubmitted) return;

    document.getElementById("screenshotWarning").style.display = "flex";
}

function dismissScreenshotWarning() {

    document.getElementById("screenshotWarning").style.display = "none";
}



// =============================================
// START TEST
// =============================================

async function startTest() {

    if (!Array.isArray(questions) || questions.length !== 100) {
        alert("Question bank error: exactly 100 questions are required.");
        return;
    }

    const now = Date.now();

    if (now < registrationOpenTime) {
        alert("Registration will become active at " + formatAssessmentDateTime(registrationOpenTime) + ".");
        return;
    }
    if (now >= registrationCloseTime) {
        document.getElementById("startTestBtn").disabled = true;
        alert("Registration closed at " + formatAssessmentDateTime(registrationCloseTime) + ".");
        return;
    }

    studentName = document.getElementById("studentName").value.trim();
    rollNumber = document.getElementById("rollNumber").value.trim();
    studentSection = document.getElementById("studentSection").value;

    const error = document.getElementById("errorMessage");

    if (!studentName || !rollNumber || !studentSection) {
        error.textContent = "Please fill all details.";
        error.style.display = "block";
        return;
    }

    error.style.display = "none";

    // Registration is complete. Instructions are mandatory before starting.
    registrationComplete = true;
    const acknowledgement = document.getElementById("instructionAcknowledgement");
    const beginButton = document.getElementById("beginExamBtn");
    acknowledgement.checked = false;
    beginButton.disabled = true;
    acknowledgement.parentElement.style.display = "flex";
    beginButton.style.display = "block";
    document.getElementById("closeInstructionsBtn").style.display = "none";
    document.getElementById("instructionModal").style.display = "flex";
    updateInstructionStartInfo();
}

function openInstructionsPanel() {
    if (!testStarted || testSubmitted) return;

    // During the examination, instructions are view-only; the student can close them and return.
    document.getElementById("instructionAcknowledgement").parentElement.style.display = "none";
    document.getElementById("beginExamBtn").style.display = "none";
    document.getElementById("closeInstructionsBtn").style.display = "block";
    document.getElementById("instructionModal").style.display = "flex";
}

function closeInstructionsPanel() {
    if (testStarted) {
        document.getElementById("instructionModal").style.display = "none";
    }
}

function toggleBeginExamButton() {
    updateInstructionStartInfo();
}

function updateInstructionStartInfo() {
    const acknowledged = document.getElementById("instructionAcknowledgement").checked;
    const beginButton = document.getElementById("beginExamBtn");
    const info = document.getElementById("instructionStartInfo");

    if (!acknowledged) {
        info.textContent = "Please acknowledge the instructions to view the examination countdown.";
        beginButton.disabled = true;
        beginButton.textContent = "Start Examination →";
        return;
    }

    const remaining = assessmentStartTime - Date.now();
    if (remaining > 0) {
       info.innerHTML =
        "<strong style='color: red;'>Examination starts in </strong>" +
        "<span style='color: red; font-weight: bold;'>" +
        formatRemainingTime(remaining) +
        "</span>";

    beginButton.disabled = true;
    beginButton.textContent = "Please Wait for Examination Start";
    } else {
        info.innerHTML = "<strong>Examination start time reached</strong> " +
            "<br>Scheduled time: " + formatAssessmentDateTime(assessmentStartTime);
        beginButton.disabled = false;
        beginButton.textContent = "Start Examination →";
    }
}

function beginExam() {
    if (!registrationComplete) {
        alert("Please complete student registration before starting the examination.");
        return;
    }
    if (!document.getElementById("instructionAcknowledgement").checked) {
        alert("Please read and acknowledge all examination instructions before starting.");
        return;
    }
    if (Date.now() < assessmentStartTime) {
        alert("The examination will start at: " + formatAssessmentDateTime(assessmentStartTime));
        updateInstructionStartInfo();
        return;
    }
    if (Date.now() >= registrationCloseTime) {
        alert("The registration window has closed.");
        return;
    }

    document.getElementById("instructionModal").style.display = "none";
    document.getElementById("instructionCornerBtn").style.display = "block";
    document.getElementById("instructionAcknowledgement").parentElement.style.display = "flex";
    document.getElementById("beginExamBtn").style.display = "block";
    document.getElementById("closeInstructionsBtn").style.display = "none";

    stopStudentCamera();

    const candidatePhoto = document.getElementById("candidatePhoto");
    if (capturedPhotoData) {
        candidatePhoto.src = capturedPhotoData;
        candidatePhoto.style.display = "inline-block";
    } else {
        candidatePhoto.removeAttribute("src");
        candidatePhoto.style.display = "none";
    }

    document.getElementById("displayName").textContent = studentName;
    document.getElementById("displayRoll").textContent = "Roll No: " + rollNumber;
    document.getElementById("displaySection").textContent = "Section: " + studentSection;

    const watermarkText = document.getElementById("watermarkText");
    watermarkText.innerHTML = "";
    for (let i = 0; i < 50; i++) {
        const span = document.createElement("span");
        span.textContent = rollNumber;
        watermarkText.appendChild(span);
    }

    document.getElementById("rollWatermark").style.display = "block";
    currentQuestion = 0;
    answers = new Array(questions.length).fill(null);
    reviewQuestions = new Array(questions.length).fill(false);
    timeLeft = 05 * 60;
    testStarted = true;
    testSubmitted = false;
    document.body.classList.add("test-active");
    document.getElementById("totalQuestions").textContent = questions.length;
    createPalette();
    document.getElementById("registrationPage").style.display = "none";
    document.getElementById("testPage").style.display = "block";
    showQuestion();
    startTimer();
    requestFullScreen();
}

// =============================================
// QUESTION PALETTE
// =============================================

function createPalette() {

    const palette = document.getElementById("palette");

    palette.innerHTML = "";

    questions.forEach(function(_, index) {

        const button = document.createElement("button");

        button.textContent = index + 1;

        button.onclick = function() {

            currentQuestion = index;

            showQuestion();
        };

        palette.appendChild(button);
    });
}


// Four subjects: each subject covers 25 consecutive questions.
function getSubjectForQuestion(index) {
    const subjects = ["Python", "Java", "C", "Computer Architecture"];
    return subjects[Math.floor(index / 25)] || "General Assessment";
}

// =============================================
// DISPLAY QUESTION
// =============================================

function showQuestion() {

    const q = questions[currentQuestion];
    const subjectName = getSubjectForQuestion(currentQuestion);
    const currentSubject = document.getElementById("currentSubject");
    const sidebarSubject = document.getElementById("sidebarSubject");
    if (currentSubject) currentSubject.textContent = subjectName;
    if (sidebarSubject) sidebarSubject.textContent = subjectName;

    document.getElementById("questionNumber").textContent =
        currentQuestion + 1;

    document.getElementById("qNo").textContent =
        currentQuestion + 1;

    document.getElementById("question").textContent =
        q.question;

    const options = document.getElementById("options");

    options.innerHTML = "";

    q.options.forEach(function(option, index) {

        const label = document.createElement("label");

        label.className = "option";

        const radio = document.createElement("input");

        radio.type = "radio";

        radio.name = "answer";

        radio.checked = answers[currentQuestion] === index;

        const text = document.createTextNode(option);

        label.appendChild(radio);

        label.appendChild(text);

        if (radio.checked) {
            label.classList.add("selected");
        }

        label.onclick = function() {

            answers[currentQuestion] = index;

            showQuestion();
        };

        options.appendChild(label);
    });

    updatePalette();
}


// =============================================
// UPDATE QUESTION PALETTE
// =============================================

function updatePalette() {

    const buttons = document.querySelectorAll(".palette button");

    buttons.forEach(function(button, index) {

        button.className = "";

        if (answers[index] !== null) {
            button.classList.add("answered");
        }

        if (reviewQuestions[index]) {
            button.classList.add("review");
        }

        if (index === currentQuestion) {
            button.classList.add("current");
        }
    });

    // Scroll only the vertical question-number palette. The question card
    // and answer options are not scrolled or animated.
    const paletteContainer = document.getElementById("paletteContainer");
    const activeButton = buttons[currentQuestion];

    if (paletteContainer && activeButton) {
        const buttonTop = activeButton.offsetTop;
        const buttonBottom = buttonTop + activeButton.offsetHeight;
        const visibleTop = paletteContainer.scrollTop;
        const visibleBottom = visibleTop + paletteContainer.clientHeight;

        if (buttonTop < visibleTop) {
            paletteContainer.scrollTo({ top: buttonTop - 8, behavior: "smooth" });
        } else if (buttonBottom > visibleBottom) {
            paletteContainer.scrollTo({ top: buttonBottom - paletteContainer.clientHeight + 8, behavior: "smooth" });
        }
    }
}


// =============================================
// QUESTION NAVIGATION
// =============================================

function nextQuestion() {

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        showQuestion();
    }
}

function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;

        showQuestion();
    }
}

function markReview() {

    reviewQuestions[currentQuestion] =
        !reviewQuestions[currentQuestion];

    updatePalette();
}

function clearAnswer() {

    answers[currentQuestion] = null;

    showQuestion();
}


// =============================================
// TEST TIMER
// =============================================

function startTimer() {

    clearInterval(timer);

    timer = setInterval(function() {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timer);

            alert("Time is over. Your test will be submitted automatically.");

            submitTest(true);
        }

    }, 1000);

    updateTimer();
}

function updateTimer() {

    const minutes = Math.floor(timeLeft / 60);

    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}


// =============================================
// SUBMIT TEST
// =============================================

function submitTest(automatic = false) {

    if (testSubmitted) return;

    if (!automatic &&
        !confirm("Are you sure you want to submit the test?")) {

        return;
    }

    testSubmitted = true;

    testStarted = false;


    clearInterval(timer);

    document.getElementById("fullscreenWarning").style.display = "none";

    document.getElementById("screenshotWarning").style.display = "none";

    document.body.classList.remove("test-active");

    document.getElementById("rollWatermark").style.display = "none";

    let correct = 0;

    let wrong = 0;

    let attempted = 0;

    let notAttempted = 0;

    const answerDetails = questions.map(function(question, index) {

        const selected = answers[index];

        let status;

        if (selected === null) {

            notAttempted++;

            status = "Not Attempted";

        } else {

            attempted++;

            if (selected === question.answer) {

                correct++;

                status = "Correct";

            } else {

                wrong++;

                status = "Wrong";
            }
        }

        return {
            question: question.question,
            options: question.options,
            selectedIndex: selected,
            selectedAnswer: selected === null ?
                "Not Attempted" : question.options[selected],
            correctIndex: question.answer,
            correctAnswer: question.options[question.answer],
            status: status
        };
    });

    const resultRecord = {

        id: String(Date.now()) + "-" + rollNumber,

        name: studentName,

        rollNumber: rollNumber,

        section: studentSection,

        photo: capturedPhotoData || null,

        total: questions.length,

        attempted: attempted,

        correct: correct,

        wrong: wrong,

        notAttempted: notAttempted,

        percentage: Number(
            ((correct / questions.length) * 100).toFixed(2)
        ),

        submittedAt: new Date().toLocaleString(),

        answers: answerDetails
    };

    try {

        const savedResults = JSON.parse(
            localStorage.getItem("onlineAssessmentResults") || "[]"
        );

        savedResults.push(resultRecord);

        localStorage.setItem(
            "onlineAssessmentResults",
            JSON.stringify(savedResults)
        );

    } catch (error) {

        alert(
            "The result could not be saved in this browser. Storage may be full. Please contact the administrator."
        );

        testSubmitted = false;

        testStarted = true;


        return;
    }

    document.getElementById("testPage").style.display = "none";

    document.getElementById("registrationPage").style.display = "none";

    document.getElementById("submissionMessage").style.display = "flex";

    if (document.fullscreenElement && document.exitFullscreen) {

        document.exitFullscreen().catch(function() {});
    }

    window.scrollTo(0, 0);
}


// =============================================
// ADMIN LOGIN PAGE
// =============================================

function showAdminLogin() {

    stopStudentCamera();

    document.getElementById("registrationPage").style.display = "none";
    document.getElementById("instructionCornerBtn").style.display = "none";

    document.getElementById("testPage").style.display = "none";

    document.getElementById("submissionMessage").style.display = "none";

    document.getElementById("adminDashboard").style.display = "none";

    document.getElementById("adminLoginPage").style.display = "flex";

    document.getElementById("adminLoginError").style.display = "none";
}

function backToRegistration() {

    document.getElementById("adminLoginPage").style.display = "none";

    document.getElementById("registrationPage").style.display = "flex";

    updateAssessmentSchedule();
}


// =============================================
// ADMIN LOGIN AUTHENTICATION
// =============================================

async function adminLogin() {

    const username =
        document.getElementById("adminUsername").value.trim();

    const password =
        document.getElementById("adminPassword").value;

    const error =
        document.getElementById("adminLoginError");

    const storedPasswordHash =
        "5994471abb01112afcc18159f6cc74b4f511b99806da59b3caf5a9c173cacfc5";

    try {

        const msgBuffer = new TextEncoder().encode(password);

        const hashBuffer =
            await crypto.subtle.digest("SHA-256", msgBuffer);

        const hashArray =
            Array.from(new Uint8Array(hashBuffer));

        const computedHash =
            hashArray.map(b => b.toString(16).padStart(2, "0")).join("");

        if (username === "admin" &&
            computedHash === storedPasswordHash) {

            document.getElementById("adminLoginPage").style.display = "none";

            document.getElementById("adminDashboard").style.display = "flex";

            document.getElementById("adminPassword").value = "";

            renderAdminResults();

        } else {

            error.textContent = "Incorrect username or password.";

            error.style.display = "block";
        }

    } catch (err) {

        error.textContent =
            "Admin login requires a supported secure browser context.";

        error.style.display = "block";
    }
}


// =============================================
// ADMIN LOGOUT
// =============================================

function adminLogout() {

    document.getElementById("adminDashboard").style.display = "none";

    document.getElementById("adminLoginPage").style.display = "flex";

    document.getElementById("adminUsername").value = "";

    document.getElementById("adminPassword").value = "";
}


// =============================================
// DISPLAY ADMIN RESULTS
// =============================================

function renderAdminResults() {

    const container =
        document.getElementById("adminResults");

    let results = [];

    try {

        results = JSON.parse(
            localStorage.getItem("onlineAssessmentResults") || "[]"
        );

    } catch (error) {

        results = [];
    }

    container.innerHTML = "";

    if (!results.length) {

        container.textContent =
            "No assessment results have been saved in this browser yet.";

        return;
    }

    const wrapper = document.createElement("div");

    wrapper.className = "admin-table-wrap";

    const table = document.createElement("table");

    table.className = "admin-table";

    const thead = document.createElement("thead");

    thead.innerHTML =
        "<tr>" +
        "<th>Photo</th>" +
        "<th>Name</th>" +
        "<th>Roll Number</th>" +
        "<th>Section</th>" +
        "<th>Score</th>" +
        "<th>Correct</th>" +
        "<th>Wrong</th>" +
        "<th>Submitted</th>" +
        "<th>Details</th>" +
        "</tr>";

    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    results.slice().reverse().forEach(function(result) {

        const tr = document.createElement("tr");

        const photoCell = document.createElement("td");

        if (result.photo) {

            const img = document.createElement("img");

            img.src = result.photo;

            img.alt = "Student photo";

            img.className = "admin-photo";

            photoCell.appendChild(img);

        } else {

            photoCell.textContent = "No photo";
        }

        const values = [

            result.name,
            result.rollNumber,
            result.section,
            result.correct + " / " + result.total,
            result.correct,
            result.wrong,
            result.submittedAt

        ];

        tr.appendChild(photoCell);

        values.forEach(function(value) {

            const td = document.createElement("td");

            td.textContent = value == null ? "" : String(value);

            tr.appendChild(td);
        });

        const actionCell = document.createElement("td");

        const detailsButton = document.createElement("button");

        detailsButton.className = "details-btn";

        detailsButton.textContent = "View Answers";

        detailsButton.onclick = function() {

            showResultDetails(result.id);
        };

        actionCell.appendChild(detailsButton);

        tr.appendChild(actionCell);

        tbody.appendChild(tr);
    });

    table.appendChild(tbody);

    wrapper.appendChild(table);

    container.appendChild(wrapper);

    const detailsContainer = document.createElement("div");

    detailsContainer.id = "resultDetailsContainer";

    container.appendChild(detailsContainer);
}


// =============================================
// VIEW STUDENT ANSWER DETAILS
// =============================================

function showResultDetails(resultId) {

    const results = JSON.parse(
        localStorage.getItem("onlineAssessmentResults") || "[]"
    );

    const result = results.find(function(item) {
        return item.id === resultId;
    });

    if (!result) return;

    const container =
        document.getElementById("resultDetailsContainer");

    container.innerHTML = "";

    const section = document.createElement("section");

    section.className = "result-details";

    const heading = document.createElement("h2");

    heading.textContent =
        "Answer Details — " + result.name +
        " (" + result.rollNumber + ")";

    section.appendChild(heading);

    const summary = document.createElement("p");

    summary.textContent =
        "Score: " + result.correct + "/" + result.total +
        " | Correct: " + result.correct +
        " | Wrong: " + result.wrong +
        " | Not attempted: " + result.notAttempted +
        " | Percentage: " + result.percentage + "%";

    section.appendChild(summary);

    (result.answers || []).forEach(function(answer, index) {

        const card = document.createElement("div");

        card.className =
            "admin-answer " +
            (answer.status === "Correct" ? "correct" :
            answer.status === "Wrong" ? "wrong" : "unanswered");

        const question = document.createElement("h3");

        question.textContent =
            "Q" + (index + 1) + ". " + answer.question;

        const chosen = document.createElement("p");

        chosen.textContent =
            "Student answer: " + answer.selectedAnswer;

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            "Correct answer: " + answer.correctAnswer;

        const status = document.createElement("strong");

        status.textContent = answer.status;

        card.append(question, chosen, correctAnswer, status);

        section.appendChild(card);
    });

    container.appendChild(section);

    section.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// =============================================
// EXPORT RESULTS TO CSV
// =============================================

function exportResultsCSV() {

    const results = JSON.parse(
        localStorage.getItem("onlineAssessmentResults") || "[]"
    );

    if (!results.length) {

        alert("There are no results to export.");

        return;
    }

    function csvCell(value) {

        return '"' +
            String(value == null ? "" : value)
            .replace(/"/g, '""') +
            '"';
    }

    const rows = [

        [
            "Name",
            "Roll Number",
            "Section",
            "Score",
            "Total",
            "Correct",
            "Wrong",
            "Not Attempted",
            "Percentage",
            "Submitted At",
            "Photo Data"
        ]

    ];

    results.forEach(function(result) {

        rows.push([

            result.name,
            result.rollNumber,
            result.section,
            result.correct,
            result.total,
            result.correct,
            result.wrong,
            result.notAttempted,
            result.percentage,
            result.submittedAt,
            result.photo || ""

        ]);
    });

    const csv = rows.map(function(row) {

        return row.map(csvCell).join(",");

    }).join("\r\n");

    const blob = new Blob(
        [csv],
        { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "assessment-results.csv";

    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);
}


// =============================================
// DELETE ALL RESULTS
// =============================================

function clearAllResults() {

    const confirmed = confirm(
        "Delete ALL saved assessment results from this browser? This cannot be undone."
    );

    if (!confirmed) return;

    localStorage.removeItem("onlineAssessmentResults");

    renderAdminResults();
}

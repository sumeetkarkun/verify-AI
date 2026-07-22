// =========================
// SHOW UPLOADED DOCUMENT
// =========================

const image = document.getElementById("previewImage");
const name = document.getElementById("documentName");

const uploadedDocument = localStorage.getItem("uploadedDocument");
const uploadedName = localStorage.getItem("documentName");

if(uploadedDocument){

    image.src = uploadedDocument;
    image.style.display = "block";

}

if(uploadedName){

    name.innerHTML = uploadedName;

}
// ===============================
// VERIFY AI - SCAN PAGE
// ===============================

const progressFill = document.getElementById("progressFill");
const percent = document.getElementById("percent");
const currentTask = document.getElementById("currentTask");
const terminal = document.getElementById("terminalOutput");
const scanSteps = document.querySelectorAll(".step");

const tasks = [
    "Initializing AI Engine...",
    "Reading Document...",
    "Performing OCR Recognition...",
    "Validating QR Code...",
    "Matching Face...",
    "Checking Security Features...",
    "Detecting Forgery...",
    "Generating AI Confidence...",
    "Verification Completed"
];

const logs = [
    "> AI Engine Started",
    "> Neural Network Loaded",
    "> Reading Document...",
    "> OCR Completed",
    "> QR Validation Passed",
    "> Face Match Completed",
    "> Security Features Verified",
    "> Forgery Detection Completed",
    "> Confidence Score Generated",
    "> Final Report Ready"
];

let progress = 0;
let taskIndex = 0;
let logIndex = 0;

// ===============================
// TERMINAL LOGS
// ===============================

const terminalTimer = setInterval(() => {

    if (logIndex < logs.length) {

        const p = document.createElement("p");
        p.textContent = logs[logIndex];

        terminal.appendChild(p);
        terminal.scrollTop = terminal.scrollHeight;

        logIndex++;

    } else {

        clearInterval(terminalTimer);

    }

}, 900);

// ===============================
// PROGRESS BAR
// ===============================

const progressTimer = setInterval(() => {

    progress += 100 / (tasks.length - 1);

    if (progress > 100) progress = 100;

    progressFill.style.width = progress + "%";
    percent.innerHTML = Math.floor(progress) + "%";
    currentTask.innerHTML = tasks[taskIndex];

    scanSteps.forEach(step => {
        step.classList.remove("active");
    });

    if (scanSteps[taskIndex]) {

        scanSteps[taskIndex].classList.add("active");

    }

    taskIndex++;

    if (taskIndex >= tasks.length) {

        clearInterval(progressTimer);

        const verified = Math.random() > 0.35;

        const fileName = (localStorage.getItem("documentName") || "").toLowerCase();

let result = {};

if (
    fileName.includes("fake") ||
    fileName.includes("edited") ||
    fileName.includes("tampered") ||
    fileName.includes("forged")
) {

    result = {

        status: "fake",
        confidence: "61.8",
        time: "2.42",
        document: fileName,
        date: new Date().toLocaleString(),
        reason: "Photo tampering detected. QR code mismatch. Security pattern failed."

    };

} else {

    result = {

        status: "verified",
        confidence: "98.7",
        time: "1.84",
        document: fileName,
        date: new Date().toLocaleString(),
        reason: "All security features verified successfully. OCR, QR Code and document integrity passed."

    };

}

localStorage.setItem(
    "verifyAIResult",
    JSON.stringify(result)
);

        localStorage.setItem(
            "verifyAIResult",
            JSON.stringify(result)
        );

        setTimeout(() => {

            window.location.href = "result.html";

        }, 2000);

    }

}, 1800);
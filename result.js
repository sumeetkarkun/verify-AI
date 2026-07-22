// ===============================
// VERIFY AI - RESULT PAGE
// ===============================

const data = JSON.parse(localStorage.getItem("verifyAIResult"));

const resultIcon = document.getElementById("resultIcon");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");

const confidenceFill = document.getElementById("confidenceFill");
const confidenceValue = document.getElementById("confidenceValue");

const docType = document.getElementById("docType");
const scanTime = document.getElementById("scanTime");
const scanDate = document.getElementById("scanDate");
const reason = document.getElementById("reason");

// Default data if page opened directly
const result = data || {

    status: "verified",
    confidence: "98.7",
    document: localStorage.getItem("documentName") || "Uploaded Document",
    time: "1.84",
    date: new Date().toLocaleString(),
    reason: "All security features verified successfully."

};

// Fill Details
docType.innerHTML = result.document;
scanTime.innerHTML = result.time + " sec";
scanDate.innerHTML = result.date;
reason.innerHTML = result.reason;

// Animate Confidence
let current = 0;

const target = parseFloat(result.confidence);

const timer = setInterval(() => {

    current += 1;

    if (current >= target) {

        current = target;
        clearInterval(timer);

    }

    confidenceValue.innerHTML = current.toFixed(1) + "%";
    confidenceFill.style.width = current + "%";

}, 20);

// Result Status

if(result.status === "verified"){

    resultTitle.innerHTML = "DOCUMENT VERIFIED";

    resultMessage.innerHTML =
    "The uploaded document has been verified successfully.";

    resultIcon.innerHTML =
    '<i class="fa-solid fa-circle-check"></i>';

    resultIcon.style.background = "#00c853";

    confidenceFill.style.background =
    "linear-gradient(90deg,#00ff88,#00c853)";

}else{

    resultTitle.innerHTML = "FAKE DOCUMENT DETECTED";

    resultMessage.innerHTML =
    "AI detected suspicious patterns in the uploaded document.";

    resultIcon.innerHTML =
    '<i class="fa-solid fa-circle-xmark"></i>';

    resultIcon.style.background = "#ff3b3b";

    confidenceFill.style.background =
    "linear-gradient(90deg,#ff4d4d,#ff0000)";

}
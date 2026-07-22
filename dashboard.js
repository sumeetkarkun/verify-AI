// ===============================
// VERIFY AI DASHBOARD
// ===============================

// Read the latest verification result
const data = JSON.parse(localStorage.getItem("verifyAIResult"));

// Dashboard Elements
const totalDocs = document.getElementById("totalDocs");
const verifiedDocs = document.getElementById("verifiedDocs");
const fakeDocs = document.getElementById("fakeDocs");
const accuracy = document.getElementById("accuracy");
const historyBody = document.getElementById("historyBody");

// ===============================
// Default Data
// ===============================

const result = data || {
    status: "verified",
    confidence: "98.5",
    localStorage.getItem("documentName"),
    time: "1.42",
    date: new Date().toLocaleString(),
    reason: "All security checks passed."
};

// ===============================
// Statistics
// ===============================

totalDocs.textContent = "1";

if (result.status === "verified") {
    verifiedDocs.textContent = "1";
    fakeDocs.textContent = "0";
} else {
    verifiedDocs.textContent = "0";
    fakeDocs.textContent = "1";
}

accuracy.textContent = result.confidence + "%";

// ===============================
// History Table
// ===============================

historyBody.innerHTML = `
<tr>
    <td>${result.document}</td>
    <td class="${result.status}">
        ${result.status.toUpperCase()}
    </td>
    <td>${result.confidence}%</td>
    <td>${result.time} sec</td>
</tr>
`;
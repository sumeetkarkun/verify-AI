alert("JavaScript Loaded");
/* ==========================================
   VERIFY AI
   Premium JavaScript
========================================== */

// ===============================
// LOADER
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 3000);

});

// ===============================
// UPLOAD BUTTON
// ===============================

const uploadBtn = document.getElementById("uploadBtn");

if(uploadBtn){

    uploadBtn.addEventListener("click", ()=>{

        document.body.style.opacity="0";

        setTimeout(()=>{

            window.location.href="scan.html";

        },600);

    });

}

// ===============================
// COUNTER ANIMATION
// ===============================

const counters = document.querySelectorAll(".counter");

const counterObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            const counter = entry.target;

            const target = +counter.dataset.target;

            let current = 0;

            const increment = target/120;

            function updateCounter(){

                current += increment;

                if(current < target){

                    counter.innerText = Math.ceil(current);

                    requestAnimationFrame(updateCounter);

                }else{

                    counter.innerText = target;

                }

            }

            updateCounter();

            counterObserver.unobserve(counter);

        }

    });

},{
    threshold:.5
});

counters.forEach(counter=>{

    counterObserver.observe(counter);

});

// ===============================
// SCROLL REVEAL
// ===============================

const revealItems = document.querySelectorAll(

".step-card,.why-card,.doc-box,.stat-card"

);

const revealObserver = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.2
});

revealItems.forEach(item=>{

    item.style.opacity="0";

    item.style.transform="translateY(60px)";

    item.style.transition=".8s";

    revealObserver.observe(item);

});

// ===============================
// PARALLAX EFFECT
// ===============================

document.addEventListener("mousemove",(e)=>{

    const x=(window.innerWidth/2-e.clientX)/30;

    const y=(window.innerHeight/2-e.clientY)/30;

    const ai=document.querySelector(".ai-center");

    if(ai){

        ai.style.transform=`translate(${x}px,${y}px)`;

    }

});

// ===============================
// FLOATING DOCUMENTS
// ===============================

const docs=document.querySelectorAll(".document");

docs.forEach((doc,index)=>{

    let angle=index*60;

    setInterval(()=>{

        angle+=0.6;

        const radius=220;

        const x=Math.cos(angle*Math.PI/180)*radius;

        const y=Math.sin(angle*Math.PI/180)*radius;

        doc.style.transform=`translate(${x}px,${y}px)`;

    },30);

});

// ===============================
// GLOW BUTTON EFFECT
// ===============================

const buttons=document.querySelectorAll("button");

buttons.forEach(btn=>{

    btn.addEventListener("mousemove",(e)=>{

        const rect=btn.getBoundingClientRect();

        const x=e.clientX-rect.left;

        const y=e.clientY-rect.top;

        btn.style.setProperty("--x",x+"px");

        btn.style.setProperty("--y",y+"px");

    });

});

// ===============================
// RANDOM PARTICLE TWINKLE
// ===============================

const particles=document.querySelectorAll(".particles span");

setInterval(()=>{

    particles.forEach(p=>{

        const size=Math.random()*10+5;

        p.style.width=size+"px";

        p.style.height=size+"px";

        p.style.opacity=Math.random();

    });

},2000);

// ===============================
// SMOOTH SCROLL
// ===============================

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
/* ==========================================
   VERIFY AI
   SCRIPT.JS - PART 2
========================================== */

/* ===========================
   AI CORE PULSE
=========================== */

const aiCore = document.querySelector(".ai-core");

if(aiCore){

    setInterval(()=>{

        aiCore.animate([

            {
                transform:"scale(1)",
                filter:"brightness(1)"
            },

            {
                transform:"scale(1.08)",
                filter:"brightness(1.5)"
            },

            {
                transform:"scale(1)",
                filter:"brightness(1)"
            }

        ],{

            duration:1800

        });

    },1800);

}

/* ===========================
   DOCUMENT GLOW RANDOMIZER
=========================== */

const documents = document.querySelectorAll(".document");

setInterval(()=>{

    documents.forEach(card=>{

        const glow=Math.random()*35+20;

        card.style.boxShadow=`
        0 0 ${glow}px rgba(55,200,255,.55),
        0 0 ${glow*2}px rgba(55,200,255,.25)
        `;

    });

},1200);

/* ===========================
   LASER BRIGHTNESS
=========================== */

const laser=document.querySelector(".scan-line");

if(laser){

setInterval(()=>{

laser.style.opacity=".4";

setTimeout(()=>{

laser.style.opacity="1";

},250);

},4000);

}

/* ===========================
   RANDOM NODE BLINK
=========================== */

const nodes=document.querySelectorAll(".node");

setInterval(()=>{

nodes.forEach(node=>{

node.style.opacity=Math.random();

node.style.transform=`scale(${Math.random()+0.7})`;

});

},600);

/* ===========================
   FLOATING BACKGROUND
=========================== */

let backgroundOffset=0;

function animateBackground(){

backgroundOffset+=0.3;

document.body.style.backgroundPosition=
`0px ${backgroundOffset}px`;

requestAnimationFrame(animateBackground);

}

animateBackground();

/* ===========================
   MOUSE GLOW
=========================== */

const glow=document.createElement("div");

glow.className="mouseGlow";

document.body.appendChild(glow);

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});

/* ===========================
   RIPPLE EFFECT
=========================== */

document.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

ripple.className="ripple";

ripple.style.left=e.clientX+"px";

ripple.style.top=e.clientY+"px";

document.body.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},900);

});

/* ===========================
   TYPEWRITER EFFECT
=========================== */

const heroTitle=document.querySelector(".hero-left h1 span");

if(heroTitle){

const text="Within Seconds";

heroTitle.innerHTML="";

let index=0;

function typing(){

if(index<text.length){

heroTitle.innerHTML+=text.charAt(index);

index++;

setTimeout(typing,120);

}

}

typing();

}

/* ===========================
   LIVE CLOCK
=========================== */

const liveClock=document.createElement("div");

liveClock.className="liveClock";

document.body.appendChild(liveClock);

setInterval(()=>{

const now=new Date();

liveClock.innerHTML=

now.toLocaleTimeString();

},1000);

/* ===========================
   RANDOM STATUS
=========================== */

const statusMessages=[

"AI Engine Active",

"Neural Network Ready",

"OCR Module Online",

"Face Matching Active",

"Forgery Detection Ready",

"QR Scanner Connected",

"Database Synced"

];

const status=document.createElement("div");

status.className="systemStatus";

document.body.appendChild(status);

let statusIndex=0;

setInterval(()=>{

status.innerHTML=

`<i class="fa-solid fa-circle-check"></i> ${statusMessages[statusIndex]}`;

statusIndex++;

if(statusIndex>=statusMessages.length){

statusIndex=0;

}

},2500);

/* ===========================
   FLOATING NUMBERS
=========================== */

function createBinary(){

const binary=document.createElement("div");

binary.className="binary";

binary.innerHTML=Math.random()>0.5?"1":"0";

binary.style.left=Math.random()*100+"vw";

binary.style.animationDuration=

Math.random()*8+6+"s";

document.body.appendChild(binary);

setTimeout(()=>{

binary.remove();

},14000);

}

setInterval(createBinary,350);

/* ===========================
   PERFORMANCE LOG
=========================== */

console.log("%cVERIFY AI Loaded Successfully",

"color:#37c8ff;font-size:18px;font-weight:bold");

console.log("AI Modules Initialized");
console.log("OCR Ready");
console.log("Neural Engine Ready");
console.log("Fraud Detection Ready");
console.log("Dashboard Connected");
console.log("Version 2.0");

/* ===========================
   END
=========================== */
/* ==========================================
   SCAN PAGE AI ENGINE
========================================== */

const progressFill = document.getElementById("progressFill");
const percent = document.getElementById("percent");
const currentTask = document.getElementById("currentTask");
const terminal = document.getElementById("terminalOutput");
const scanSteps = document.querySelectorAll(".steps .step");

if(progressFill){

const tasks=[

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

const logs=[

"> AI Engine Booted Successfully",
"> Loading Neural Network...",
"> Document Captured",
"> OCR Extraction Complete",
"> 1,248 Characters Analysed",
"> QR Structure Valid",
"> Face Region Located",
"> Face Match Score : 98%",
"> Security Pattern Matched",
"> Metadata Verified",
"> Font Consistency Passed",
"> Image Tampering : None",
"> AI Confidence Generated",
"> Final Decision Ready"

];

let progress=0;
let taskIndex=0;
let logIndex=0;

/* -----------------------
Terminal Output
----------------------- */

const terminalTimer=setInterval(()=>{

if(logIndex<logs.length){

const line=document.createElement("p");

line.innerHTML=logs[logIndex];

terminal.appendChild(line);

terminal.scrollTop=terminal.scrollHeight;

logIndex++;

}else{

clearInterval(terminalTimer);

}

},900);

/* -----------------------
Progress Animation
----------------------- */

const progressTimer=setInterval(()=>{

progress+=100/(tasks.length-1);

if(progress>100) progress=100;

progressFill.style.width=progress+"%";

percent.innerHTML=Math.floor(progress)+"%";

currentTask.innerHTML=tasks[taskIndex];

scanSteps.forEach((step,index)=>{

step.classList.remove("active");

if(index<taskIndex){

step.classList.add("done");

}

});

if(scanSteps[taskIndex]){

scanSteps[taskIndex].classList.add("active");

}

taskIndex++;

if(taskIndex>=tasks.length){

clearInterval(progressTimer);

/* -----------------------
Generate Demo Result
----------------------- */

const verified=Math.random()>0.35;

const result={

status:verified?"verified":"fake",

confidence:verified?

(Math.random()*3+96).toFixed(1):

(Math.random()*18+52).toFixed(1),

time:(Math.random()*1.5+1).toFixed(2),

localStorage.getItem("documentName"),

date:new Date().toLocaleString(),

reason:verified?

"All security checks passed."

:"Suspicious document pattern detected."

};

localStorage.setItem(

"verifyAIResult",

JSON.stringify(result)

);

/* -----------------------
Redirect
----------------------- */

setTimeout(()=>{

window.location.href="result.html";

},2500);

}

},1800);

}

/* ==========================================
AI CLOCK
========================================== */

const scanClock=document.createElement("div");

scanClock.className="liveClock";

document.body.appendChild(scanClock);

setInterval(()=>{

scanClock.innerHTML=

new Date().toLocaleTimeString();

},1000);

/* ==========================================
SCAN PULSE
========================================== */

const scanner=document.querySelector(".scanner");

if(scanner){

setInterval(()=>{

scanner.animate([

{

transform:"scale(1)"

},

{

transform:"scale(1.03)"

},

{

transform:"scale(1)"

}

],{

duration:1500

});

},1500);

}

/* ==========================================
AI STATUS BAR
========================================== */

const aiStatus=document.createElement("div");

aiStatus.className="systemStatus";

document.body.appendChild(aiStatus);

const statusText=[

"Neural Engine Online",

"OCR Ready",

"QR Scanner Active",

"Forgery Detection Active",

"Face Matching Online",

"Database Connected"

];

let statusIndex=0;

setInterval(()=>{

aiStatus.innerHTML=

`<i class="fa-solid fa-circle-check"></i> ${statusText[statusIndex]}`;

statusIndex++;

if(statusIndex>=statusText.length){

statusIndex=0;

}

},2200);
/* ==========================================
   RESULT PAGE
========================================== */

const resultCard=document.getElementById("resultCard");

if(resultCard){

const data=JSON.parse(localStorage.getItem("verifyAIResult"));

if(data){

const icon=document.getElementById("resultIcon");

const title=document.getElementById("resultTitle");

const message=document.getElementById("resultMessage");

const confidence=document.getElementById("confidenceValue");

const fill=document.getElementById("confidenceFill");

const documentType=document.getElementById("documentType");

const processTime=document.getElementById("processTime");

const verifyDate=document.getElementById("verifyDate");

const remarks=document.getElementById("remarks");

/* -------------------------
Fill Information
------------------------- */

documentType.innerHTML=data.document;

processTime.innerHTML=data.time+" sec";

verifyDate.innerHTML=data.date;

remarks.innerHTML=data.reason;

/* -------------------------
Animate Confidence
------------------------- */

let current=0;

const target=parseFloat(data.confidence);

const counter=setInterval(()=>{

current+=1;

if(current>=target){

current=target;

clearInterval(counter);

}

confidence.innerHTML=current.toFixed(1);

fill.style.width=current+"%";

},20);

/* -------------------------
Verified
------------------------- */

if(data.status==="verified"){

resultCard.classList.add("verified");

title.innerHTML="DOCUMENT VERIFIED";

message.innerHTML=

"AI successfully verified this document.";

icon.innerHTML=

'<i class="fa-solid fa-circle-check"></i>';

fill.style.background=

"linear-gradient(90deg,#00ff88,#00d97a)";

launchConfetti();

}

/* -------------------------
Fake
------------------------- */

else{

resultCard.classList.add("fake");

title.innerHTML="SUSPICIOUS DOCUMENT";

message.innerHTML=

"Possible forgery detected by AI.";

icon.innerHTML=

'<i class="fa-solid fa-triangle-exclamation"></i>';

fill.style.background=

"linear-gradient(90deg,#ff3c3c,#ff8c00)";

warningFlash();

}

}

}

/* ==========================================
CONFETTI
========================================== */

function launchConfetti(){

for(let i=0;i<120;i++){

const piece=document.createElement("div");

piece.className="confetti";

piece.style.left=Math.random()*100+"vw";

piece.style.animationDuration=

(Math.random()*2+2)+"s";

piece.style.background=

`hsl(${Math.random()*360},100%,60%)`;

document.body.appendChild(piece);

setTimeout(()=>{

piece.remove();

},4000);

}

}

/* ==========================================
WARNING FLASH
========================================== */

function warningFlash(){

let count=0;

const flash=setInterval(()=>{

document.body.style.boxShadow=

"0 0 80px rgba(255,0,0,.4) inset";

setTimeout(()=>{

document.body.style.boxShadow="none";

},250);

count++;

if(count==5){

clearInterval(flash);

}

},700);

}

/* ==========================================
END
========================================== */
/* ==========================================
   DASHBOARD PAGE
========================================== */

const totalScans = document.getElementById("totalScans");
const verifiedDocs = document.getElementById("verifiedDocs");
const fakeDocs = document.getElementById("fakeDocs");

if(totalScans){

    const result = JSON.parse(localStorage.getItem("verifyAIResult"));

    let total = 1250;
    let verified = 1185;
    let fake = 65;

    if(result){

        total++;

        if(result.status === "verified"){
            verified++;
        }else{
            fake++;
        }

        document.getElementById("historyDocument").innerHTML =
        result.document;

        document.getElementById("historyStatus").innerHTML =
        result.status === "verified"
        ? "<span style='color:#00ff88;font-weight:bold;'>VERIFIED</span>"
        : "<span style='color:#ff4444;font-weight:bold;'>SUSPICIOUS</span>";

        document.getElementById("historyConfidence").innerHTML =
        result.confidence + "%";

        document.getElementById("historyTime").innerHTML =
        result.time + " sec";

    }

    animateCounter(totalScans,total);
    animateCounter(verifiedDocs,verified);
    animateCounter(fakeDocs,fake);

}

/* ==========================================
COUNTER FUNCTION
========================================== */

function animateCounter(element,target){

    let current=0;

    const speed=Math.ceil(target/100);

    const timer=setInterval(()=>{

        current+=speed;

        if(current>=target){

            current=target;

            clearInterval(timer);

        }

        element.innerHTML=current;

    },20);

}

/* ==========================================
LIVE CLOCK
========================================== */

const dashClock=document.createElement("div");

dashClock.className="liveClock";

document.body.appendChild(dashClock);

setInterval(()=>{

    dashClock.innerHTML=
    new Date().toLocaleTimeString();

},1000);

/* ==========================================
SYSTEM STATUS
========================================== */

const dashboardStatus=document.createElement("div");

dashboardStatus.className="systemStatus";

document.body.appendChild(dashboardStatus);

const dashboardMessages=[

"AI Engine Running",

"Neural Network Connected",

"Cloud Database Online",

"OCR Service Active",

"Face Matching Ready",

"Forgery Detection Active",

"Security Monitoring Enabled"

];

let dashboardIndex=0;

setInterval(()=>{

dashboardStatus.innerHTML=

`<i class="fa-solid fa-circle-check"></i>
${dashboardMessages[dashboardIndex]}`;

dashboardIndex++;

if(dashboardIndex>=dashboardMessages.length){

dashboardIndex=0;

}

},2500);

/* ==========================================
CARD ANIMATION
========================================== */

const dashCards=document.querySelectorAll(".dash-card");

dashCards.forEach((card,index)=>{

    card.style.opacity="0";

    card.style.transform="translateY(40px)";

    setTimeout(()=>{

        card.style.transition=".7s";

        card.style.opacity="1";

        card.style.transform="translateY(0)";

    },index*250);

});

/* ==========================================
STATUS BOX ANIMATION
========================================== */

const statusBoxes=document.querySelectorAll(".status-box");

statusBoxes.forEach(box=>{

box.addEventListener("mouseenter",()=>{

box.style.transform="scale(1.04)";

});

box.addEventListener("mouseleave",()=>{

box.style.transform="scale(1)";

});

});

/* ==========================================
TABLE ROW EFFECT
========================================== */

const rows=document.querySelectorAll("table tr");

rows.forEach(row=>{

row.addEventListener("mouseenter",()=>{

row.style.transition=".3s";

row.style.background="rgba(55,200,255,.12)";

});

row.addEventListener("mouseleave",()=>{

row.style.background="transparent";

});

});

/* ==========================================
LIVE SCAN COUNT
========================================== */

if(totalScans){

setInterval(()=>{

let current=parseInt(totalScans.innerHTML);

current++;

totalScans.innerHTML=current;

},15000);

}

/* ==========================================
VERIFY AI
========================================== */

console.log("Dashboard Loaded Successfully");
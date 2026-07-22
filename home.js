// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    if(loader){
        setTimeout(()=>{
            loader.style.opacity="0";
            loader.style.visibility="hidden";
        },2000);
    }

});

// =========================
// CREATE FILE INPUT
// =========================

const fileInput = document.createElement("input");

fileInput.type = "file";
fileInput.accept = ".pdf,.png,.jpg,.jpeg";
fileInput.style.display = "none";

document.body.appendChild(fileInput);

// =========================
// UPLOAD BUTTON
// =========================

const uploadBtn = document.getElementById("uploadBtn");

if(uploadBtn){

    uploadBtn.onclick = function(){

        fileInput.click();

    };

}

// =========================
// FILE SELECTED
// =========================

fileInput.onchange = function(){

    const file = this.files[0];

    if(!file) return;

    localStorage.setItem("documentName", file.name);

    const reader = new FileReader();

    reader.onload = function(e){

        localStorage.setItem("uploadedDocument", e.target.result);

        window.location.href = "scan.html";

    };

    reader.readAsDataURL(file);

};

// =========================
// START VERIFICATION BUTTON
// =========================

document.querySelectorAll("button").forEach(btn=>{

    if(btn.innerText.includes("Start Verification")){

        btn.onclick=function(){

            fileInput.click();

        }

    }

});

// =========================
// COUNTER
// =========================

document.querySelectorAll(".counter").forEach(counter=>{

    const target = Number(counter.dataset.target);

    let count = 0;

    const timer = setInterval(()=>{

        count++;

        counter.innerHTML = count;

        if(count >= target){

            clearInterval(timer);

        }

    },20);

});
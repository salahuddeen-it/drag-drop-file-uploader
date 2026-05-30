const dropArea = document.getElementById("dropArea");

const fileInput = document.getElementById("fileInput");

const browseBtn = document.getElementById("browseBtn");

const preview = document.getElementById("preview");

const error = document.getElementById("error");

const progressBar = document.getElementById("progressBar");

const removeBtn = document.getElementById("removeBtn");

const darkModeBtn = document.getElementById("darkModeBtn");

const progressText = document.getElementById("progressText");



/* =========================
   Browse Button
========================= */

browseBtn.addEventListener("click", () => {

  fileInput.click();

});




/* =========================
   File Select
========================= */

fileInput.addEventListener("change", (e) => {

  const file = e.target.files[0];

  handleFile(file);

});



/* =========================
   Drag Over
========================= */

dropArea.addEventListener("dragover", (e) => {

  e.preventDefault();

  dropArea.classList.add("active");

});



/* =========================
   Drag Leave
========================= */

dropArea.addEventListener("dragleave", () => {

  dropArea.classList.remove("active");

});



/* =========================
   Drop File
========================= */

dropArea.addEventListener("drop", (e) => {

  e.preventDefault();

  dropArea.classList.remove("active");

  const file = e.dataTransfer.files[0];

  handleFile(file);

});



/* =========================
   Handle File
========================= */

function handleFile(file){

  error.innerText = "";

  const validTypes = ["image/jpg", "image/png", "image/gif"];



  /* File Validation */

  if(!validTypes.includes(file.type)){

    error.innerText = "Only JPG, PNG & GIF files allowed";

    return;

  }


  /* File Reader */

  const reader = new FileReader();

  reader.onload = function(){

    preview.src = reader.result;

    preview.style.display = "block";
    
    preview.src = reader.result;

    preview.style.display = "block";

  removeBtn.style.display = "inline-block";

    /* Save in localStorage */

    localStorage.setItem("uploadedImage", reader.result);

  };



  /*if(file.type === "application/pdf"){

  preview.style.display = "none";

  error.innerText = "PDF selected successfully";

}
else{

  const reader = new FileReader();

  reader.onload = function(){

    preview.src = reader.result;
    preview.style.display = "block";

    localStorage.setItem(
      "uploadedImage",
      reader.result
    );

  };

  reader.readAsDataURL(file);

}*/


  reader.readAsDataURL(file);



  simulateProgress();
console.log(file.name)
}



/* =========================
   Progress Bar
========================= */

function simulateProgress(){

  let progress = 0;

  progressBar.style.width = "0%";

  progressText.innerText = "0%";



  const interval = setInterval(() => {

    progress += 10;

    progressBar.style.width = progress + "%";

    progressText.innerText = progress + "%";



    if(progress >= 100){

      clearInterval(interval);

    }

  }, 200);

}



/* =========================
   Load Saved Image
========================= */

window.addEventListener("load", () => {

  const savedImage = localStorage.getItem("uploadedImage");

  if(savedImage){

    preview.src = savedImage;

    preview.style.display = "block";

    removeBtn.style.display = "inline-block";

    progressBar.style.width = "100%";

    progressText.innerText = "100%";


  }

});

/* =========================
   Remove Image
========================= */

removeBtn.addEventListener("click", () => {

  preview.src = "";

  preview.style.display = "none";

  removeBtn.style.display = "none";

  progressBar.style.width = "0%";

  localStorage.removeItem("uploadedImage");

});

darkModeBtn.addEventListener("click", () => {

  document.body.classList.toggle("dark");

});


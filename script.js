
let currentSlide = 0;

setInterval(()=>{

if(photos.length > 0){

document.getElementById(
"slider"
).src =
photos[currentSlide];

currentSlide++;

if(
currentSlide >=
photos.length
){

currentSlide = 0;

}

}

},3000);








const themeBtn =
document.getElementById("themeBtn");

themeBtn.onclick=()=>{

document.body.classList.toggle("dark");

}



const searchBox =
document.getElementById("searchBox");

searchBox.addEventListener(
"keyup",
function(){

const value =
this.value.toLowerCase();

document
.querySelectorAll(".card")
.forEach(card=>{

card.style.display =
card.innerHTML
.toLowerCase()
.includes(value)
? "block"
: "none";

});

});















const input =
document.getElementById("imageInput");

const gallery =
document.getElementById("gallery");

let photos =
JSON.parse(
localStorage.getItem("photos")
) || [];

function savePhotos(){

localStorage.setItem(
"photos",
JSON.stringify(photos)
);

}

function renderPhotos(){

gallery.innerHTML = "";

photos.forEach((photo,index)=>{

gallery.innerHTML += `

<div class="card">

<img src="${photo}"
onclick="openPhoto('${photo}')">

<button
onclick="deletePhoto(${index})">

حذف الصورة

</button>

</div>

`;

});

}

input.addEventListener(
"change",
function(e){

const files = e.target.files;

for(let file of files){

const reader =
new FileReader();

reader.onload = function(event){

photos.push(
event.target.result
);

savePhotos();

renderPhotos();

}

reader.readAsDataURL(file);

}

}
);

function deletePhoto(index){

photos.splice(index,1);

savePhotos();

renderPhotos();

}

const viewer =
document.getElementById("viewer");

const bigImage =
document.getElementById("bigImage");

function openPhoto(src){

viewer.style.display="flex";

bigImage.src = src;

}

document.querySelector(".close")
.onclick = ()=>{

viewer.style.display="none";

}

renderPhotos();


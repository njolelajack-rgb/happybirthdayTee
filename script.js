const text = document.getElementById("text")

const introMusic = document.getElementById("introMusic")
const galleryMusic = document.getElementById("galleryMusic")

const introGallery = document.getElementById("introGallery")
const photoGallery = document.getElementById("photoGallery")

const replay = document.getElementById("replay")

let heartInterval

/* START STORY */

document.body.addEventListener("click", startStory, {once:true})

function startStory(){

introMusic.play()

startIntroGallery()

}

/* INTRO CARTOON GALLERY */

function startIntroGallery(){

const images=[

"assets/cartoon1.png",
"assets/cartoon2.png",
"assets/cartoon3.png",
"assets/cartoon4.jpeg"

]

const messages=[

"Once upon a time ❤️",
"Two hearts met...",
"And something beautiful began",
"A story that keeps growing..."

]

let i=0

function showNext(){

if(i>=images.length) return

introGallery.innerHTML=""

let img=document.createElement("img")
img.src=images[i]

introGallery.appendChild(img)

setTimeout(()=>{ img.classList.add("show") },100)

text.innerHTML=messages[i]

/* fade out before next */

setTimeout(()=>{
img.classList.remove("show")
},3000)

i++

setTimeout(showNext,4000)

}

showNext()

}

/* START REAL GALLERY AFTER 30s */

setTimeout(()=>{

introMusic.pause()
galleryMusic.play()

startFloatingHearts()

startPhotoGallery()

},30000)

/* FLOATING HEARTS */

function startFloatingHearts(){

heartInterval=setInterval(()=>{

let heart=document.createElement("div")

heart.innerHTML="❤️"

heart.style.position="absolute"
heart.style.left=Math.random()*100+"%"
heart.style.bottom="0px"
heart.style.fontSize="54px"
heart.style.opacity="0.8"
heart.style.pointerEvents="none"

heart.style.transition="transform 6s linear, opacity 6s"

document.body.appendChild(heart)

setTimeout(()=>{

heart.style.transform="translateY(-800px)"
heart.style.opacity="0"

},100)

setTimeout(()=>{

heart.remove()

},6000)

},800)

}

/* PHOTO GALLERY */

function startPhotoGallery(){

const photos=[

"photos/photo1.jpeg",
"photos/photo2.jpeg",
"photos/photo3.jpeg",
"photos/photo4.jpeg",
"photos/photo5.jpeg",
"photos/photo6.jpeg"

]

const messages=[

"Our memories ❤️",
"Every moment with you matters",
"You make my world brighter",
"My favorite place is beside you",
"Happy Birthday My Love ❤️"

]

let i=0

function showNext(){

if(i>=photos.length){

clearInterval(heartInterval)

replay.style.display="block"

return

}

photoGallery.innerHTML=""

let img=document.createElement("img")

img.src=photos[i]

photoGallery.appendChild(img)

setTimeout(()=>{ img.classList.add("show") },100)

text.innerHTML=messages[i]

/* fade out except last photo */

if(i < photos.length-1){

setTimeout(()=>{
img.classList.remove("show")
},4000)

}

i++

setTimeout(showNext,5000)

}

showNext()

}

/* REPLAY */

replay.onclick=function(){

location.reload()

}

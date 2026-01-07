const CORRECT_PASSWORD="2904";

function unlock(){
if(document.getElementById("password").value===CORRECT_PASSWORD){
document.getElementById("lockScreen").style.display="none";
document.getElementById("app").style.display="block";
}else{
document.getElementById("error").textContent="Wrong password";
}
}

function openTab(id){
document.querySelectorAll("iframe,.timer-box,.table-box")
.forEach(e=>e.style.display="none");
const el=document.getElementById(id);
if(el) el.style.display="block";
}

function openYouTube(){
window.open("https://www.youtube.com","_blank");
}

let timeLeft=1500,interval;
function updateTimer(){
let m=Math.floor(timeLeft/60),s=timeLeft%60;
document.getElementById("time").textContent=`${m}:${s.toString().padStart(2,"0")}`;
}
function startTimer(){
if(interval) return;
interval=setInterval(()=>{
if(timeLeft>0){timeLeft--;updateTimer();}
else{clearInterval(interval);interval=null;alert("Time up!");}
},1000);
}
function resetTimer(){
clearInterval(interval);interval=null;timeLeft=1500;updateTimer();
}
updateTimer();

function toggleFullScreen(){
if(!document.fullscreenElement){document.documentElement.requestFullscreen();}
else{document.exitFullscreen();}
}

setInterval(()=>{
const now=new Date();
document.getElementById("clock").textContent=now.toLocaleTimeString([],{
hour:'2-digit',minute:'2-digit'
});
},1000);

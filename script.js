// Quotes
const quotes=[
"Learning never stops.",
"Code with purpose.",
"Dream. Build. Repeat."
];
let i=0;
setInterval(()=>{
document.getElementById("quote").textContent=quotes[i++%quotes.length];
},2000);

// Reveal animations
document.addEventListener("scroll",()=>{
document.querySelectorAll(".reveal").forEach(r=>{
if(r.getBoundingClientRect().top<window.innerHeight-100)
r.classList.add("show");
});
});

// Timeline glow
document.addEventListener("scroll",()=>{
document.querySelectorAll(".node").forEach(n=>{
if(n.getBoundingClientRect().top<window.innerHeight-50)
n.classList.add("active");
});
});

// Magnetic button
document.querySelectorAll(".magnetic").forEach(btn=>{
btn.addEventListener("mousemove",e=>{
const r=btn.getBoundingClientRect();
btn.style.transform=`translate(${(e.clientX-r.x-r.width/2)/5}px,
${(e.clientY-r.y-r.height/2)/5}px)`;
});
btn.addEventListener("mouseleave",()=>btn.style.transform="");
});

// Easter egg
let clicks=0;
document.getElementById("logo").onclick=()=>{
if(++clicks===5)alert("✨ Secret unlocked — Keep building, Aashritha 🚀");
};
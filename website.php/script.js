// ===============================
// PowerGen Solutions
// Professional JavaScript
// ===============================

// Loader

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});

// ===============================
// Mobile Navigation
// ===============================

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuBtn.classList.toggle("active");

});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.classList.remove("active");

    });

});

// ===============================
// Sticky Navbar
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        header.style.padding = "0px";

        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";

    }

    else{

        header.style.boxShadow = "none";

    }

});

// ===============================
// Scroll Animation
// ===============================

const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},{
threshold:.2
});

document.querySelectorAll(".fade-up,.zoom").forEach(el=>{

observer.observe(el);

});

// ===============================
// Back To Top Button
// ===============================

const topBtn = document.createElement("div");

topBtn.className="top-btn";

topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.classList.add("show");

}

else{

topBtn.classList.remove("show");

}

});

topBtn.addEventListener("click",()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

});

// ===============================
// Counter Animation
// ===============================

const counters=document.querySelectorAll(".box h2");

const speed=150;

counters.forEach(counter=>{

const update=()=>{

const target=+counter.innerText.replace("+","");

const count=+counter.getAttribute("data-count")||0;

const increment=target/speed;

if(count<target){

counter.setAttribute("data-count",Math.ceil(count+increment));

counter.innerText=Math.ceil(count+increment)+"+";

setTimeout(update,20);

}

else{

counter.innerText=target+"+";

}

};

update();

});
// ==========================================
// DARK MODE TOGGLE
// ==========================================

const darkBtn = document.createElement("div");

darkBtn.className = "dark-toggle";

darkBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

document.body.appendChild(darkBtn);

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        darkBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';

        localStorage.setItem("theme","dark");

    }

    else{

        darkBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';

        localStorage.setItem("theme","light");

    }

});

if(localStorage.getItem("theme")=="dark"){

    document.body.classList.add("dark");

    darkBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

}

// ==========================================
// ACTIVE NAVIGATION
// ==========================================

const sections=document.querySelectorAll("section");

const navItems=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(scrollY>=sectionTop){

current=section.getAttribute("id");

}

});

navItems.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href").includes(current)){

link.classList.add("active");

}

});

});

// ==========================================
// SMOOTH BUTTON ANIMATION
// ==========================================

document.querySelectorAll(".btn,.btn2").forEach(button=>{

button.addEventListener("mouseenter",()=>{

button.style.transform="translateY(-5px) scale(1.03)";

});

button.addEventListener("mouseleave",()=>{

button.style.transform="translateY(0) scale(1)";

});

});

// ==========================================
// PRODUCT SEARCH
// ==========================================

const searchBox=document.querySelector("#search");

if(searchBox){

searchBox.addEventListener("keyup",()=>{

const value=searchBox.value.toLowerCase();

document.querySelectorAll(".card").forEach(card=>{

const text=card.innerText.toLowerCase();

card.style.display=text.includes(value)?"block":"none";

});

});

}

// ==========================================
// PRODUCT FILTER
// ==========================================

const filterButtons=document.querySelectorAll(".filter-btn");

filterButtons.forEach(button=>{

button.addEventListener("click",()=>{

const filter=button.dataset.filter;

document.querySelectorAll(".card").forEach(card=>{

if(filter==="all"){

card.style.display="block";

}

else if(card.classList.contains(filter)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

});

// ==========================================
// IMAGE HOVER EFFECT
// ==========================================

document.querySelectorAll(".card img").forEach(img=>{

img.addEventListener("mousemove",()=>{

img.style.transform="scale(1.1) rotate(1deg)";

});

img.addEventListener("mouseleave",()=>{

img.style.transform="scale(1)";

});

});

// ==========================================
// SCROLL PROGRESS BAR
// ==========================================

const progress=document.createElement("div");

progress.className="progress-bar";

document.body.appendChild(progress);

window.addEventListener("scroll",()=>{

const totalHeight=document.documentElement.scrollHeight-window.innerHeight;

const progressHeight=(window.pageYOffset/totalHeight)*100;

progress.style.width=progressHeight+"%";

});

// ==========================================
// PAGE REVEAL EFFECT
// ==========================================

window.addEventListener("load",()=>{

document.body.style.opacity="1";

document.body.style.transition="opacity .8s";

});

// ==========================================
// PARALLAX HERO EFFECT
// ==========================================

window.addEventListener("scroll",()=>{

const hero=document.querySelector(".hero");

if(hero){

hero.style.backgroundPositionY=window.pageYOffset*.4+"px";

}

});
// ======================================
// TESTIMONIAL AUTO SLIDER
// ======================================

const testimonials = document.querySelectorAll(".testimonial");

let testimonialIndex = 0;

function showTestimonial(){

    testimonials.forEach((item)=>{

        item.style.display="none";

    });

    if(testimonials.length>0){

        testimonialIndex++;

        if(testimonialIndex>testimonials.length){

            testimonialIndex=1;

        }

        testimonials[testimonialIndex-1].style.display="block";

    }

}

setInterval(showTestimonial,5000);

showTestimonial();


// ======================================
// TYPING EFFECT
// ======================================

const typingText=document.querySelector(".typing");

const words=[
"Industrial Generators",
"Silent Generators",
"Diesel Generators",
"Portable Generators",
"Power Solutions"
];

let wordIndex=0;
let letterIndex=0;
let deleting=false;

function typingEffect(){

if(!typingText) return;

const currentWord=words[wordIndex];

if(!deleting){

typingText.textContent=currentWord.substring(0,letterIndex++);

if(letterIndex>currentWord.length){

deleting=true;

setTimeout(typingEffect,1500);

return;

}

}

else{

typingText.textContent=currentWord.substring(0,letterIndex--);

if(letterIndex<0){

deleting=false;

wordIndex++;

if(wordIndex>=words.length){

wordIndex=0;

}

}

}

setTimeout(typingEffect,deleting?60:120);

}

typingEffect();


// ======================================
// CONTACT FORM VALIDATION
// ======================================

const form=document.querySelector("#contactForm");

if(form){

form.addEventListener("submit",(e)=>{

const name=document.querySelector("#name").value.trim();

const email=document.querySelector("#email").value.trim();

const message=document.querySelector("#message").value.trim();

if(name==="" || email==="" || message===""){

e.preventDefault();

showToast("Please fill all required fields.");

return;

}

const emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

if(!emailPattern.test(email)){

e.preventDefault();

showToast("Please enter a valid email.");

}

});

}


// ======================================
// TOAST NOTIFICATION
// ======================================

function showToast(text){

const toast=document.createElement("div");

toast.className="toast";

toast.innerText=text;

document.body.appendChild(toast);

setTimeout(()=>{

toast.classList.add("show");

},100);

setTimeout(()=>{

toast.classList.remove("show");

setTimeout(()=>{

toast.remove();

},400);

},3000);

}


// ======================================
// NEWSLETTER SUBSCRIBE
// ======================================

const subscribe=document.querySelector("#subscribe");

if(subscribe){

subscribe.addEventListener("submit",(e)=>{

e.preventDefault();

showToast("Thank you for subscribing!");

subscribe.reset();

});

}


// ======================================
// BUTTON RIPPLE EFFECT
// ======================================

document.querySelectorAll(".btn,.btn2").forEach(button=>{

button.addEventListener("click",(e)=>{

const circle=document.createElement("span");

const diameter=Math.max(button.clientWidth,button.clientHeight);

circle.style.width=diameter+"px";

circle.style.height=diameter+"px";

circle.style.left=e.offsetX-diameter/2+"px";

circle.style.top=e.offsetY-diameter/2+"px";

circle.classList.add("ripple");

button.appendChild(circle);

setTimeout(()=>{

circle.remove();

},600);

});

});


// ======================================
// LAZY IMAGE LOADING
// ======================================

const lazyImages=document.querySelectorAll("img");

const imageObserver=new IntersectionObserver((entries,observer)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

const img=entry.target;

img.src=img.dataset.src || img.src;

img.classList.add("loaded");

observer.unobserve(img);

}

});

});

lazyImages.forEach(img=>{

imageObserver.observe(img);

});


// ======================================
// SCROLL REVEAL
// ======================================

window.addEventListener("scroll",()=>{

document.querySelectorAll(".card,.service,.box").forEach(item=>{

const position=item.getBoundingClientRect().top;

if(position<window.innerHeight-100){

item.classList.add("active");

}

});

});


// ======================================
// CONSOLE MESSAGE
// ======================================

console.log("%cPowerGen Solutions","color:#0F4C81;font-size:28px;font-weight:bold;");

console.log("%cProfessional Generator Website Developed Successfully.","color:#00A896;font-size:16px;");

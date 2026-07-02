const slides=document.querySelectorAll(".slide");

let index=0;

setInterval(()=>{

slides[index].classList.remove("active");

index++;

if(index>=slides.length){

index=0;

}

slides[index].classList.add("active");

},3000);

window.addEventListener("scroll",function(){

const header=document.querySelector("header");

header.classList.toggle("scrolled",window.scrollY>50);

});

const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>300){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

    const updateCounter=()=>{

        const target=+counter.dataset.target;

        const current=+counter.innerText;

        const increment=Math.ceil(target/100);

        if(current<target){

            counter.innerText=current+increment;

            setTimeout(updateCounter,20);

        }else{

            counter.innerText=target;

        }

    }

    updateCounter();

});
window.addEventListener("load",()=>{

    const loader=document.getElementById("loader");

    loader.style.display="none";

});
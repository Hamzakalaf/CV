const text =[ "Web Developer" , "Desktop Software Developer" , "Android Software Developer" , "Problem solver" ,
    "Propose future plans" , "Organaning updates" ,
];
let count = 0;
let index = 0;
let letter = "";
let currentText = "";

(function type(){
    if(count === text.length){
        count = 0; 
    }
    currentText =text[count];
    letter = currentText.slice(0, ++index);
    document.getElementById("typing").textContent = letter;
    if(letter.length === currentText.length){
        count++;
        index = 0;
        setTimeout(type , 1000);
    }else{
        setTimeout(type , 100)
    }
})();

const cards = document.querySelectorAll(".card");
window.addEventListener("scroll",()=>{
    cards.forEach(card=>{
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < window.innerHeight - 100){
            card.classList.add("show");
        }
    });
});


particlesJS("particles-js", {
  particles: {
    number: { value: 50 },
    color: { value: "#ffd900" },
    shape: { type: "circle" },
    opacity: { value: 0.5 },
    size: { value: 3 },
    line_linked: { enable: true, distance: 150, color: "#ffd900", opacity: 0.4 },
    move: { enable: true, speed: 2 }
  }
}
);
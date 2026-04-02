function UI(){
    this.buttonBox = document.querySelector(".button-box");
    this.quizBox = document.querySelector(".quiz-box");
    this.scoreBox = document.querySelector(".score-box");
    this.body = document.querySelector("#body");
    this.btnStart  = document.querySelector(".btn-start");
    this.btnNext = document.querySelector(".btn-next");
    this.btnReplay = document.querySelector(".btn-replay");
    this.qCounter = document.querySelector(".question-counter");
    this.correctIcon = '<i class="bi bi-check-circle"></i>';
    this.inCorrectIcon = '<i class="bi bi-x-circle"></i>';
    this.scoreText  = document.querySelector(".score-text");
    this.timeText = document.querySelector(".time-text");
    this.timeSecond = document.querySelector(".time-second");
    this.time  = document.querySelector(".time");
}

UI.prototype.soruGoster = function(soru){

    this.body.innerHTML="";

    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");

    const question = document.createElement("h4");
    question.classList.add("question-text");
    question.textContent = soru.soru;

    const list = document.createElement("div");
    list.classList.add("option-list");

    const options = soru.siklar;

    for(let [key,value] of Object.entries(options)){
        const option  =  document.createElement("div");
        option.classList.add("option");
        option.addEventListener("click",cevapKontrolu);

        const span  = document.createElement("span");
        span.textContent = key+") "+value;

        option.appendChild(span);
        list.appendChild(option);
    }

    cardBody.appendChild(question);
    cardBody.appendChild(list);

   this.body.appendChild(cardBody);
}

UI.prototype.soruSayisiniGoster = function(){
    ui.qCounter.innerHTML = `${quiz.soruIndex+1} / ${quiz.sorular.length}`;
} 


UI.prototype.disableAllOption = function(){
    const options  = document.querySelectorAll(".option");
    for(let option of options){
        option.classList.add("disabled");
    }
}



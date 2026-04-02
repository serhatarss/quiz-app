const soruListesi = [
    new Soru(
        "1-Türkiye’nin başkenti neresidir?",
        { a: "İstanbul", b: "Ankara", c: "İzmir", d: "Bursa" },
        "b"
    ),
    new Soru(
        "2-Türkiye’nin en büyük gölü hangisidir?",
        { a: "Tuz Gölü", b: "Van Gölü", c: "Eğirdir Gölü", d: "Sapanca Gölü" },
        "b"
    ),
    new Soru(
        "3-Türkiye’nin para birimi hangisidir?",
        { a: "Euro", b: "Dolar", c: "Türk Lirası", d: "Ruble" },
        "c"
    ),
    new Soru(
        "4-Türkiye’nin en yüksek dağı hangisidir?",
        { a: "Uludağ", b: "Erciyes Dağı", c: "Kaçkar Dağı", d: "Ağrı Dağı" },
        "d"
    ),
];

const quiz = new Quiz(soruListesi);
const ui = new UI();

ui.btnStart.addEventListener("click",function(){
    ui.soruSayisiniGoster();
    ui.buttonBox.classList.remove("active");
    ui.quizBox.classList.add("active");
    ui.soruGoster(quiz.soruGetir());
    KalanSure(10);
});

ui.btnNext.addEventListener("click",function(){
   quiz.soruIndex += 1;
   clearInterval(intervalId);

     if(quiz.soruIndex < 4 ){
             ui.soruGoster(quiz.soruGetir());
             ui.soruSayisiniGoster();
     }
     else{
        ui.quizBox.classList.remove("active");
        ui.scoreBox.classList.add("active");
        dogruSayisi();
        ui.timeText.innerHTML = "Kalan Süre";
     }

     ui.btnNext.classList.remove("show");
     KalanSure(10);
     ui.timeText.innerHTML = "Kalan Süre";
     ui.time.classList.remove("time-up");
}); 

ui.btnReplay.addEventListener("click",function(){
    clearInterval(intervalId);
    quiz.soruIndex = 0;
    ui.btnStart.click();
    ui.scoreBox.classList.remove("active");
    ui.soruSayisiniGoster();
    quiz.dogruCevapSayisi=0;
    ui.timeText.innerHTML = "Kalan Süre";
    ui.time.classList.remove("time-up");
});


function cevapKontrolu(e){

    const answer = e.target.textContent[0];
    const kontrol = quiz.sorular[quiz.soruIndex].cevapGoster(answer);

    let isaretlenen = e.target;

    if(e.target.tagName == "SPAN"){
         isaretlenen = e.target.parentElement;
    }
    

    if(kontrol){
       isaretlenen.classList.add("correct");
       isaretlenen.innerHTML += ui.correctIcon;
       quiz.dogruCevapSayisi += 1;
    }
    else{
        isaretlenen.classList.add("incorrect");
        isaretlenen.innerHTML += ui.inCorrectIcon;
    }

    ui.disableAllOption();
    ui.btnNext.classList.add("show");
    clearInterval(intervalId);

}

function dogruSayisi(){
    ui.scoreText.textContent = `${quiz.sorular.length} soruda ${quiz.dogruCevapSayisi} doğru cevap verdiniz.`;
}

let intervalId;
function KalanSure(time){
 geriSay();
 
 intervalId = setInterval(geriSay,1000);

    function geriSay(){
        if(time>=0){
            ui.timeSecond.innerHTML = time;
            time--;
        }
        else{
            ui.timeText.innerHTML = "Süre Bitti";
            ui.disableAllOption();
            ui.btnNext.classList.add("show");
            clearInterval(intervalId);
            ui.time.classList.add("time-up");
        }
    }
}
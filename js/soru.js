function Soru(soru, siklar, cevap ){
    this.soru=soru;
    this.siklar=siklar;
    this.cevap=cevap;
}

Soru.prototype.cevapGoster = function(cevap){
  return this.cevap == cevap;
}
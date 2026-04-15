let pisteet = 0;
let perKlikki = 1;
let auto = 0;

function klikkaa(){
    pisteet += perKlikki;
    paivita();
}

function ostaKlikki(){
    if(pisteet >= 10){
        pisteet -= 10;
        perKlikki++;
        paivita();
    }
}

function ostaAuto(){
    if(pisteet >= 20){
        pisteet -= 20;
        auto++;
        paivita();
    }
}

// automaattinen pisteiden kasvu
setInterval(function(){
    pisteet += auto;
    paivita();
}, 1000);

function paivita(){
    document.getElementById("pisteet").textContent = pisteet;
    document.getElementById("perKlikki").textContent = perKlikki;
}
// Denne koden gjør at vi matcher aktivitetene i html i js.
const aktiviteter = [
    {id: 1, navn: "Fotball bane", pris: "Gratis", alder: "6-12"},
    {id: 2, navn: "Tur i skogen", pris: "Gratis", alder: "0-6"},
    {id: 3, navn: "Sykkelutleie", pris: "Lavpris", alder: "12-16"},
    {id: 4, navn: "Klatring", pris: "Høypris", alder: "16-18"},
    {id: 5, navn: "Fallskjermhopping", pris: "Høypris", alder: "18+"},
];

let favoritter = [];

//Bytter mellom skjermer 

function visSkjerm(navn) {
    const skjermer = document.querySelectorAll('.skjerm');
    alleSkjermene.forEach(s => s.classList.remove('aktiv'))

    const valgtSkjerm = document.getElementById(navn);
    if (valgtSkjerm) {
        valgtSkjerm.classList.add('aktiv');
    }
}

// viser aktivtetslisten i #liste-boks 

function tegnliste(liste) {
    const boks = document.querySelector('liste-boks')
    boks.innerHTML = '';

    if (list.length === 0) {
        boks.innerHTML = '<p>Ingen aktiviteter funnet.</p>';
        return;
    }
   
}
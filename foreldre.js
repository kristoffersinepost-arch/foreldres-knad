// Liste med aktiviteter
const aktiviteter = [
  { id: 1, navn: "Fotballbane", pris: "Gratis", alder: "6-12" },
  { id: 2, navn: "Tur i skogen", pris: "Gratis", alder: "0-6" },
  { id: 3, navn: "Sykkelutleie", pris: "Lavpris", alder: "12-16" },
  { id: 4, navn: "Klatrepark", pris: "Høypris", alder: "16-18" },
  { id: 5, navn: "Kafé og brettspill", pris: "Lavpris", alder: "18-" }
];

// Husker sidene du har vært innom
let historikk = ["hjem"];

// Bytter mellom skjermene og lagrer historikk
function visSkjerm(navn) {
  const alleSkjermer = document.querySelectorAll('.skjerm');
  alleSkjermer.forEach(s => s.classList.remove('aktiv'));

  const valgtSkjerm = document.getElementById(navn);
  if (valgtSkjerm) {
    valgtSkjerm.classList.add('aktiv');
    if (historikk[historikk.length - 1] !== navn) {
      historikk.push(navn);
    }
  }
}

// Går ett steg tilbake (eller til hjem hvis du er på første side)
function gaatilbake() {
  if (historikk.length > 1) {
    historikk.pop();
    const forrigeSide = historikk[historikk.length - 1];

    const alleSkjermer = document.querySelectorAll('.skjerm');
    alleSkjermer.forEach(s => s.classList.remove('aktiv'));

    const maalSkjerm = document.getElementById(forrigeSide);
    if (maalSkjerm) {
      maalSkjerm.classList.add('aktiv');
    }
  } else {
    visSkjerm("hjem");
  }
}

// Viser aktivitetskortene i #liste-boks
function tegnListe(liste) {
  const boks = document.getElementById('liste-boks');
  boks.innerHTML = "";

  if (liste.length === 0) {
    boks.innerHTML = "<p>Ingen aktiviteter passer dette filteret.</p>";
    return;
  }

  liste.forEach(akt => {
    const alderTekst = akt.alder === "18-" ? "18+ år" : akt.alder + " år";

    boks.innerHTML += `
      <div class="kort">
        <div>
          <strong>${akt.navn}</strong><br>
          <small>${akt.pris} | ${alderTekst}</small>
        </div>
        <button onclick="byttHjerte(this)">🤍</button>
      </div>
    `;
  });
}

// Bare bytter ikon visuelt når man trykker (lagrer ingenting)
function byttHjerte(knapp) {
  knapp.textContent = knapp.textContent === "🤍" ? "❤️" : "🤍";
}

// Filtrering på pris
function filtrerPris(pris) {
  if (pris === "alle") {
    tegnListe(aktiviteter);
  } else {
    const filtrert = aktiviteter.filter(a => a.pris === pris);
    tegnListe(filtrert);
  }
  visSkjerm('aktiviteter');
}

// Filtrering på alder
function filtrer() {
  const valgtAlder = document.getElementById('alder-valg').value;
  if (valgtAlder === "alle") {
    tegnListe(aktiviteter);
  } else {
    const filtrert = aktiviteter.filter(a => a.alder === valgtAlder);
    tegnListe(filtrert);
  }
  visSkjerm('aktiviteter');
}

// Viser alle aktiviteter når siden åpnes
tegnListe(aktiviteter);
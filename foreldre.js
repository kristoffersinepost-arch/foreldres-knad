const aktiviteter = [
  { id: 1, navn: "Fotballbane", pris: "Gratis", alder: "6-12" },
  { id: 2, navn: "Tur i skogen", pris: "Gratis", alder: "0-6" },
  { id: 3, navn: "Sykkelutleie", pris: "Lavpris", alder: "12-16" },
  { id: 4, navn: "Klatrepark", pris: "Høypris", alder: "16-18" },
  { id: 5, navn: "Kafé og brettspill", pris: "Lavpris", alder: "18-" }
];

let historikk = ["skjerm-hjem"];
let favoritter = [];

function oppdaterTilbakeKnapp(skjermId) {
  const knapp = document.getElementById("header-tilbake");
  if (!knapp) return;
  knapp.classList.toggle("skjult", skjermId === "skjerm-hjem");
}

function byttSkjerm(navn) {
  const skjermId = navn.startsWith("skjerm-") ? navn : "skjerm-" + navn;

  document.querySelectorAll(".skjerm").forEach(s => s.classList.remove("aktiv"));

  const valgtSkjerm = document.getElementById(skjermId);
  if (valgtSkjerm) {
    valgtSkjerm.classList.add("aktiv");
    oppdaterTilbakeKnapp(skjermId);

    if (historikk[historikk.length - 1] !== skjermId) {
      historikk.push(skjermId);
    }
  }
}

function gaatilbake() {
  if (historikk.length > 1) {
    historikk.pop();
    const forrigeId = historikk[historikk.length - 1];

    document.querySelectorAll(".skjerm").forEach(s => s.classList.remove("aktiv"));

    const maalSkjerm = document.getElementById(forrigeId);
    if (maalSkjerm) {
      maalSkjerm.classList.add("aktiv");
      oppdaterTilbakeKnapp(forrigeId);
    }
  } else {
    byttSkjerm("hjem");
  }
}

function tegnListe(liste) {
  const boks = document.getElementById("aktivitets-liste");
  if (!boks) return;
  boks.innerHTML = "";

  if (liste.length === 0) {
    boks.innerHTML = "<p>Ingen aktiviteter passer dette filteret.</p>";
    return;
  }

  liste.forEach(akt => {
    const alderTekst = akt.alder === "18-" ? "18+ år" : akt.alder + " år";
    const erFavoritt = favoritter.includes(akt.id);
    const hjerteIkon = erFavoritt ? "❤️" : "🤍";

    boks.innerHTML += `
      <div class="kort">
        <div>
          <strong>${akt.navn}</strong><br>
          <small>${akt.pris} | ${alderTekst}</small>
        </div>
        <button onclick="byttHjerte(${akt.id})">${hjerteIkon}</button>
      </div>
    `;
  });
}

function byttHjerte(id) {
  if (favoritter.includes(id)) {
    favoritter = favoritter.filter(favId => favId !== id);
  } else {
    favoritter.push(id);
  }

  tegnListe(aktiviteter);
  tegnFavoritter();
}

function tegnFavoritter() {
  const favBoks = document.getElementById("favoritt-liste");
  if (!favBoks) return;

  const lagrede = aktiviteter.filter(akt => favoritter.includes(akt.id));

  if (lagrede.length === 0) {
    favBoks.innerHTML = "<p>Ingen favoritter lagt til ennå.</p>";
    return;
  }

  favBoks.innerHTML = "";
  lagrede.forEach(akt => {
    const alderTekst = akt.alder === "18-" ? "18+ år" : akt.alder + " år";
    favBoks.innerHTML += `
      <div class="kort">
        <div>
          <strong>${akt.navn}</strong><br>
          <small>${akt.pris} | ${alderTekst}</small>
        </div>
        <button onclick="byttHjerte(${akt.id})">❤️</button>
      </div>
    `;
  });
}

function filtrerPris(pris) {
  if (pris === "alle") {
    tegnListe(aktiviteter);
  } else {
    const filtrert = aktiviteter.filter(a => a.pris === pris);
    tegnListe(filtrert);
  }
  byttSkjerm("aktiviteter");
}

function filtrerAlder() {
  const valgtAlder = document.getElementById("filter-alder").value;
  if (valgtAlder === "alle") {
    tegnListe(aktiviteter);
  } else {
    const filtrert = aktiviteter.filter(a => a.alder === valgtAlder);
    tegnListe(filtrert);
  }
  byttSkjerm("aktiviteter");
}

tegnListe(aktiviteter);
tegnFavoritter();
oppdaterTilbakeKnapp("skjerm-hjem");
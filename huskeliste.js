"use strict";

function initPage(event) {
  
let avsnitt = document.createElement("p");

// Lager en tekstnode
let node = document.createTextNode("ny tekstnode");

// Legger tekstnoden inn i p-noden
avsnitt.appendChild(node);

// Legger p-noden inn i et eksisterende element i DOMen
let elem = document.getElementById("mindiv");
elem.appendChild(avsnitt);
}
let knaapp = document.getElementById("nyKnapp");
window.addEventListener("load", initPage);


// Prøv å utføre setningene inne i initPage
// med og uten defer på importen i HTML-filen.
// Og sjekk feilmeldinger i konsollet.

// Med defer kunne vi kalle direkte på initPage
// (trenger ikke å vente eksplisitt på window load).
// initPage();



// Global array to store all users
let b = [];

function leggTilTekst(Event){
	// Lager et p-node
	let avsnitt = document.createElement("p");

	// Lager en tekstnode
	let node = document.createTextNode(bruker.value + " ( " + epost.value + " ) " );

	// Legger tekstnoden inn i p-noden
	avsnitt.appendChild(node);

	// Legger p-noden inn i et eksisterende element i DOMen
	let elem = document.getElementById("mindiv");
	elem.appendChild(avsnitt);

	// Oppretter b1-objektet med de nåværende verdiene og legger til i b-arrayet
	let b1 = {
		brukernavn: bruker.value,
		epost: epost.value,
		passord: passord.value
	};
	b.push(b1);
	console.log(b);

    function sendDataToPHP() {
    fetch('ekko.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(b)
    })
    .then(response => response.text())
    .then(data => {
        console.log('Server response:', data);
    })
    .catch(error => {
        console.error('Error:', error);
    });
}
    sendDataToPHP(); // This sends the array to PHP every time a user is added
}



let knapp = document.getElementById("Knapp");
knapp.addEventListener("click", leggTilTekst);

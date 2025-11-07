

function numeroRandom ( min, max ) {
    const result = Math.floor (Math.random() * ( max-min + 1 ) + min );
    return result; 
}
 
 const numeroMin = 0;
 const numeroMax = 5;

 for (let i= 0; i < 5; i ++); {
    alert ( numeroRandom (numeroMin, numeroMax) );
    
 }

let puntata = prompt( "Scegli pari o dispari" );
console.log(`L'utente ha scelto di puntare su: ${puntata}`);

if (puntata != "pari" && puntata != "dispari") {
    alert ("Errore: puoi scegliere solo tra pari e dispari. Ho scleto dispari per te.")
    puntata = "Dispari"
    console.log("nuovo valore:", puntata);
}

// Scelta numero dell'utente

let numeroUtente = parseInt ( prompt ("Scegli un numero tra 0 e 5") );
console.log(`l'utente ha scelto: ${numeroUtente}`);

  if( numeroUtente >5 || numeroUtente <0  || isNaN(numeroUtente) ); {
    
    numeroUtente = 3;
    console.log(`nuovo valore: ${numeroUtente}`);
}

//Numero scelto dal computer








// Esercizio FizzBuzz

/**creo un for per contare da 1 a 100;
 * creo la variabile numero;
 * SE 
 *  il numero che stampo è divisibile per 3 o per 5 
 *  numero = FizzBuzz;
 * ALTRIMENTI SE
 *  il numero che stampo è divisibile solamente per 3
 *  numero = Fizz;
 * ALTRIMENTI SE
 *  il numero che stampo è divisibile solamente per 5
 *  numero = Buzz;
 * ALTRIMENTI
 *  numero = i;
 *  STAMPA
 * console.log(numero);
 */


for (let i = 1; i <= 100 ; i++) {
    let number = i;
    if (number % 3 === 0 && number % 5 === 0) {
        number = "FizzBuzz";
    } else if (number % 3 === 0) {
        number = "Fizz";
    } else if (number % 5 === 0) {
        number = "Buzz"
    }
        
    console.log(number);
}



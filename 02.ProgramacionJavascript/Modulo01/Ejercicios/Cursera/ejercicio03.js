// Tarea 1
// Escriba un bucle "for" que realice exactamente el mismo código repetitivo que éste:

// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log('Counting completed!')

for (let i = 1; i <= 6; i++){
    if(i != 6){
        console.log(i);
    }else {
        console.log('Counting completed!')
    }
}

// Tarea 2 
// Escriba un bucle "for" que realice exactamente el mismo código repetitivo que éste:

// console.log(5)
// console.log(4)
// console.log(3)
// console.log(2)
// console.log(1)
// console.log('Countdown finished!')

for (let i = 5; i >= 0; i--){
    if(i != 0){
        console.log(i);
    }else {
        console.log('Countdown finished!');
    }
}

// Tarea 3
// Escriba un bucle "while" que ejecute exactamente el mismo código repetitivo que éste:

// console.log(1)
// console.log(2)
// console.log(3)
// console.log(4)
// console.log(5)
// console.log('Counting completed!')

let contador = 1;

while (contador <= 5) {
    console.log(contador);
    contador += 1;
}

console.log('Counting completed!');


// Tarea 4
// Escriba un bucle "while" que ejecute exactamente el mismo código repetitivo que éste:

// console.log(5)
// console.log(4)
// console.log(3)
// console.log(2)
// console.log(1)
// console.log('Countdown finished!')

// Restablecer
// Nota: En el bucle while, decremente el valor de i usando: i = i - 1. También puede utilizar i-- 
// como en el ejemplo anterior. Ambas versiones dan el mismo resultado. 

let i = 5;

while (i >= 1) {
    console.log(i);
    i--;
}

console.log('Countdown finished!');

// Tarea 5
// Escriba un bucle "while" que realice exactamente el mismo código repetitivo que éste:

// console.log(2018)
// console.log(2019)
// console.log(2020)
// console.log(2021)
// console.log(2022)

let año = 2018

while (año <= 2022){
    console.log(año);
    año++;
}
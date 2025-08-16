let arrayImagenes = ['cero.jpg','uno.jpg','dos.jpg'];
let indice = 0;
let $marco = document.querySelector('#marco');
$marco.src = arrayImagenes[indice]

function mas() {
      indice += 1;
    if (indice >= arrayImagenes.length) {
        indice = 0;
    }
    $marco.src = arrayImagenes[indice]
}

function menos() {
    indice -= 1;
    if (indice < 0) {
        indice = arrayImagenes.length - 1
    }
    $marco.src = arrayImagenes[indice]
}
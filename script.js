let numero = 0

function aumentar(value) {
    const newNumber = numero + value;

    if (newNumber >10){
        numero = 10;
    alert ('the limit is 10!')
    } else {
        numero = newNumber;
    }
    update()
}
function anular() {
    numero = 0;
    update()
}

function update() {
    const p = document.querySelector('#resultado')
    p.innerText = numero
    update()

}
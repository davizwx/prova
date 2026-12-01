let grupos = 4
grupo1 = 0
grupo2 = 0
grupo3 = 0
grupo4 = 0
let mostrar
const JOGADORES_POR_GRUPO = 10;
function distribua() {
let min = 1;
let max = 100;
let dif= max - min;
let num = Math.floor(Math.random() * (max - min +1 )) + min;
if(num <= 25){
    grupo1 ++
}
if(num <=50){
    grupo2 ++
}
if(num <= 75){
    grupo3 ++
}
if(num <= 100){
    grupo4 ++
}
let mostrar = document.getElementById("resultado");

}

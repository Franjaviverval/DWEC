"use strict"

/*
Crea una función que reciba un número en milisegundos y genere un temporizador que escriba el texto "Tiempo concluido" cuando pasen esos milisegundos.
Realmente la función no escribe, genera una promesa cuyo resultado es el texto nombrado. En caso de que no se cumpla la promesa, el resultado será el texto: "El tiempo no va bien".
Se decidirá que la promesa no se ha cumplido cuando pase el doble de tiempo que el indicado. Crea un programa que invoque esta función (con 5 segundos) y escriba por pantalla
(elemento HTML) los resultados de la promesa
*/
function escribirLinea(linea) {
   const parrafo = document.createElement('P');
   parrafo.textContent = linea;
   document.querySelector('.console').append(parrafo);
}


function createTimer(ms) {
   //Devolvemos una promesa
   return new Promise((resolve, reject) => {
      //Si tarda el tiempo que debe tardar mandamos el mensaje de ok en resolve
      const timer1 = setTimeout(() => {
         clearTimeout(timer2); //Si ejecutamos este codigo, paramos el timer2
         resolve("Tiempo concluido");
      }, ms); //clearTimeout(timer1);

      //Si tarda el doble de tiempo, enviamos el mensaje de no va bien por reject
      const timer2 = setTimeout(() => {
         clearTimeout(timer1); //Si ejecutamos este codigo paramos el timer1
         reject("El tiempo no va bien");
      }, ms * 2);
   });
}

/*NOTA: Si no hubieramos usado clearTimeOut, ambos timers se ejecutarían, a los 5 segundos se mostraría el mensaje del resolve
        pero el timer2 seguiría corriendo en segundo plano. si lo ejecutamos en consola veremos que la ejecucion no finaliza hasta terminar todos los timers.
*/

/*NOTA2: Si quisieramos verificar que funciona correctamente podríamos ejecutar un clearTimeout del timer1
         De esta forma se ejecutara el mensaje de reject a los 10sg.
*/

const ms = 5000;
escribirLinea(`A los ${ms / 1000} segundos se escribirá el mensaje`);

createTimer(5000)
   .then(message => { escribirLinea(message); })
   .catch(errorMessage => { escribirLinea(errorMessage) });
"use strict"

/*
Crea una página que muestre el número de visitas que has realizado en la página. La cookie
que creas caducará en un mes. Si se visita la página más de 10 veces, el contador se pondrá
a cero y se borrará la cookie existente.
*/

function getCookie(cname) {
   const key = cname + '=';
   /*
   creamos un array de cookies "key = valor". al guardarse separadas por ';'
   usamos ese caracter como separador para obtener un array en donde cada celda
   es una cookie diferente.
   */
   for (let cookie of document.cookie.split(';')) {
      cookie = cookie.trim(); //Le quitamos los espacios en blanco

      //Verificamos si esta es la cookie que buscamos
      if (cookie.startsWith(key))
         //si lo es, nos quedamos con la parte del valor, es decir, lo que hay a partir de donde acaba "cname ="
         return cookie.substring(key.length);
   }

   return null; //Si las recorremos todas y no esta el cname que buscamos. devolvemos null
}

function setCookie(cname, cvalue, exdays) {
   const time = new Date();

   time.setTime(time.getTime() + (exdays * 24 * 60 * 60 * 1000));
   const expires = "expires=" + time.toUTCString();

   document.cookie = cname + "=" + cvalue + ";" + expires + ";path=/";
}

function setCounter(value) {
   document.getElementById('view-counter').textContent = value;
}


const COOKIE_NAME = 'loads';
const VIEWS_TO_RESET = 10;

const value = getCookie(COOKIE_NAME);
if (!value) { //Si no hay cookie, creamos una y establecemos el contador en 1
   setCookie(COOKIE_NAME, 1, 30); //Entenderemos mes como 30 dias
   setCounter(1);
}
else {
   if (value >= VIEWS_TO_RESET) { //Si llegamos al limite eliminamos la cookie y contador a 0
      setCookie(COOKIE_NAME, 0, -10);
      setCounter(0);
   }
   else{ // Si no hemos llegado al limite sumanos 1 a las visitas
      setCookie(COOKIE_NAME, Number(value) + 1, 30);
      setCounter(Number(value) + 1);
   }
}
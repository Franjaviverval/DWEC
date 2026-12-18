"use strict"

function showNotification(){
   Notification.requestPermission().then(permission => { //Pedimos permiso al usuario
        if (permission === "granted") {                  //Si tenemos permiso creamos la notificacion
            const myNotification = new Notification('Nuevo video publicado', {
                body: "Se ha publicado un nuevo video, ¡click para verlo!",
                icon: "https://cdn-icons-png.flaticon.com/512/4503/4503949.png"
            });

            myNotification.addEventListener('click', (e) =>{ //Le añadimos el evento click a la notificacion
               window.open('ejercicio1_video.html', '_self'); //Nos redirige a la pagina del video. Sin '_self' lo haría en una pestaña nueva. 
            });
        }
    });
}

function timeout(ms) { //Funcion timeout que devuelve una promesa tal y como indica el ejercicio
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function initializeTimer(seconds) {    
    for (let i = seconds; i > 0; i--) { //repetimos tantos segundos como nos indiquen
        document.querySelector('#timer').textContent = 'Vídeo disponible en: ' + i + ' segundos'; //Podríamos haber mostrado únicamente la i, pero así queda más claro
        await timeout(1000); //Esperamos a que termine nuestra funcion timeout.. en este caso tardará un segundo        
    }

    document.querySelector('#timer').textContent = 'Vídeo ya disponible'; //En lugar de mostrar el 0, mostraremos este mensaje, algo más claro.
    showNotification();
}

initializeTimer(5);
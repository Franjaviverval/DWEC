"use strict"

const video = document.querySelector('#current-video');


function toggleShowDuration(){
   const duration = document.querySelector('.duration');

   if(duration.hasAttribute('hidden')){
      duration.removeAttribute('hidden');
      document.querySelector('.duration').textContent = 'Duración: ' + Math.floor(video.duration / 60) + ':' + Math.floor(video.duration % 60);
   }
   else
      duration.setAttribute('hidden', true);
}

function togglePause(){
   if(video.paused)  
      video.play();    //Play si esta en pausa
    else
      video.pause();   //Si no, lo ponemosen pausa
}

document.addEventListener('contextmenu', (e) =>{
  e.preventDefault(); // cancela el menu contextual al clicar con el boton derecho  
});

video.addEventListener('mousedown', (e)=>{   
   switch(e.buttons){
      case 1: //Boton izquierdo
         togglePause(); //Activamos/desactivamos la pausa con click izquierdo
         break;
      case 2: //Boton derecho
         toggleShowDuration();  //Activamos/Desactivamos mostrar la duracion con click derecho
         break;
   }
});

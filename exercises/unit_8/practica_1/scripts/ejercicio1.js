"use strict"

function showError(errorMessage) {
   document.querySelector('.console__error').textContent = errorMessage;
}

function showUser(user) {
   showError(''); //Limpiamos la etiqueta de errores que pudiera haber de una anterior busqueda

   //Mostramos la información de user que nos iteresa: imagen, nombre, apellido, email...
   document.querySelector('#user-image').src = user.picture.large;
   document.querySelector('#user-name').textContent = user.name.first + " " + user.name.last;
   document.querySelector('#user-email').innerHTML = '<span class="user-card__info">Email: </span>' + user.email;
   document.querySelector('#user-address').textContent = user.location.street.name + " " + user.location.street.number;
   document.querySelector('#user-state').textContent = user.location.state + " (" + user.location.country + ")";
}

function loadUser() {
   fetch('https://randomuser.me/api/')
      .then((response) => { //Si obtenemos respuesta ok devolvemos la respuesta en formato json si no lanzamos un error
         if (response.ok) {
            return response.json();
         } else {
            throw new Error(`HTTP error! status: ${response.status}`);
         }
      })
      .then((data) => { //pasamos la parte del objeto con los datos que nos interesan a nuestra funcion showUser
         showUser(data.results[0]);
      })
      .catch((error) => { //En caso que se produczca algúnerror lo recogemos y lo mostramos mediante nuestra función showError
         showError('Error en la petición:' + error);
      });
}

document.getElementById('btn-refresh').addEventListener('click', loadUser);

loadUser();
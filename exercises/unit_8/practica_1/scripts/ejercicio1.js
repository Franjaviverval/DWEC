"use strict"

function showError(errorMessage) {
   document.querySelector('.console__error').textContent = errorMessage;
}

function showUser(user) {
   document.querySelector('#user-image').src = user.picture.large;
   document.querySelector('#user-name').textContent = user.name.first + " " + user.name.last;
   document.querySelector('#user-email').innerHTML = '<span class="user-card__info">Email: </span>' + user.email;
   document.querySelector('#user-address').textContent = user.location.street.name + " " + user.location.street.number;
   document.querySelector('#user-state').textContent = user.location.state + " (" + user.location.country + ")";
}

function loadUser() {
   fetch('https://randomuser.me/api/')
      .then((response) => {
         if (response.ok) {
            return response.json();
         } else {
            throw new Error(`HTTP error! status: ${response.status}`);
         }
      })
      .then((data) => {
         showUser(data.results[0]);
      })
      .catch((error) => {
         showError('Error en la petición:', error);
      });
}

document.getElementById('btn-refresh').addEventListener('click', loadUser);

loadUser();
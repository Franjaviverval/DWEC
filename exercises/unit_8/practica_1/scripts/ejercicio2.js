"use strict"

function showStatus(msg, style='error'){
    const item = document.createElement('P'); //creamos un parrafo con una clase y el mensaje de estado
    item.className = style;
    item.textContent = msg;
    document.querySelector('.status-msg').append(item); //añadimos el parrafo en la etiqueta correcta
}

function showProduct(product){
    const title = document.createElement('H2'); //creamos un titulo para la tarjeta
    title.textContent = 'Datos del producto';

    const productInfo = document.createElement('P'); //creamos un parrafo en el que añadir la información recibida
    productInfo.className = 'card__info';
    productInfo.textContent = `${product.id} ${product.title} -> ${product.price}€`;

    const fragment = document.createDocumentFragment(); //creamos un fragmento auxiliar en el que añadir los elementos y luego insertarlos de una en la pagina
    fragment.append(title);
    fragment.append(productInfo);
    
    document.querySelector('.card').append(fragment);
}

async function loadProduct(id){
    try{
        const response = await fetch(`https://dummyjson.com/products/${id}`); //Hacemos la llamada. si no hay respuesta.ok lanzamos error
        if(!response.ok)
            throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();      //Formatemos la respuesta a Json
        if(data.id) {                             //La pagina puede devolver objetos con datos undefined en caso de no encontrar la id
            showProduct(data);                   //Si hay id, es un objeto con datos y lo mostramos
            sendData({id: `${data.id}`, nombre: `${data.title}`, precio: `${data.price}`}); //Enviamos el producto a la otra pagina por post
        }
        else                                     //Si no hay id, lo consideraremos un error y lo lanzaremos
            throw new Error(`HTTP error! status: ${response.status}`);
    }catch(error){                               //Recogemos los errores y mostramos su mensaje
        showStatus('Error en la petición: ' + error);
    }
}


function search(){
    //Limpiamos los anteriores mensajes antes de hacer la consulta
    document.querySelector('.status-msg').textContent = '';
    document.querySelector('.card').textContent = '';
    document.querySelector('.sent-info').textContent = '';

    const id = document.querySelector('#input-id').value;

    loadProduct(id);
}

function showSentData(data){
    const item = document.createElement('P');    
    item.textContent = 'Producto enviado por post: ' + data.json.nombre;
    document.querySelector('.sent-info').append(item); //añadimos el parrafo en la etiqueta correcta
}

function sendData(product){
    fetch('https://httpbin.org/post', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(product)
    })
    .then(response => {
        if(response.ok){
            showStatus('Estado: ' + response.status, 'succed');
            return response.json();
        }
        else{
            throw new Error(`HTTP error! status: ${response.status}`);
        }
    })
    .then(data =>{
        showSentData(data);                
    })
    .catch(error => {
        showStatus('Error en la petición: ' + error);
    });
}


document.getElementById('btn-search').addEventListener('click', search);


const btnCargar = document.getElementById('btnCargar');
const lista = document.getElementById('ListaUsuario');

btnCargar.addEventListener("click",() => {
    // 1.iniciar la peticion de fetch
    fetch('https://jsonplaceholder.typicode.com/users')
      .then ((respuesta) => {
         // 2. verificar si la respuesta es exitisa
          if (!respuesta.ok) throw new error ("Error en la red");
          // 3. convertir la respuesta a JSON
         return respuesta.json();
        })
        .then(datos => {
         // 4. limpiar la lista antes de agg nuevos elementos
         lista.innerHTML = "";
         // 5. Recorrer los datos y crear elementos HTL
          datos.forEach(usuario => {
             const li = document.createElement('li');
             li.textContent = '$ { usuario.name} - Email: ${ usuario.email}'
              lista.appendChild(li)
           })

        })
.catch(error => console.error ('Hubo un problema'))

})

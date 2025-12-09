logoutStart(); //Para que al refrescar la página se reincie elimine la cookie por si se encontraba la sesión iniciada

let loggedIn = false;

const favoritesContainer = document.getElementById("favoritesContainer");
const loginBox = document.getElementById("loginBox");
const registerBox = document.getElementById("registerBox");
const statsContainer = document.getElementById("statsContainer");

//Listener del register form para registrar usuarios en la BD
const registerForm = document.getElementById("registerForm");
registerForm.addEventListener("submit", async function(event) {
    try
    {
        event.preventDefault(); //Hace que no se refresque la página al enviar el formulario

        const name = document.getElementById("registerName").value;
        const email = document.getElementById("registerEmail").value;
        const password = document.getElementById("registerPassword").value;
    
        const response = await fetch("/api/register.php", {
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({name, email, password})
        });
        const data = await response.json();
        console.log(data);

        let icon = data.status ? "success" : "error";
        Swal.fire({
            text: data.mensaje,
            icon: icon,
            timer: 1000,
            showConfirmButton: false
        });

        if(data['status'])
        {
            toggleContainer(registerBox);
            overlayFunc();
        }

        this.reset(); //Reinicia el formulario
    }
    catch(error)
    {
        console.log("Error en el listener del register form: "+ error);
    }
});

//Listener del login form el cual devuelve true o false para saber si un usuario se ha registrado
const loginForm = document.getElementById("loginForm");
loginForm.addEventListener("submit", async function(event) {
    try
    {
        event.preventDefault(); //No se refresca la página

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
    
        const response = await fetch("/api/login.php", {
            method: "POST",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({email, password})
        });
        const data = await response.json();
        console.log(data);
    
        if(data.status)
        {
            login(data);
            cargarHistorial();
        }
        else
        {
            //libreria para notificacion de mensajes
            Swal.fire({
                text: data.mensaje,
                icon: "error",
                timer: 1000,
                showConfirmButton: false
            });
        }

        this.reset(); //Reinicia el formulario luego de enviarlo
    }
    catch(error)
    {
        console.log("Error en el listener del login form: "+ error);
    }
});

//Listener al boton de logout
const loginButton = document.getElementById("loginButton");
const registerButton = document.getElementById("registerButton");
const logoutButton = document.getElementById("logoutButton");
logoutButton.addEventListener("click", async () => {
    //hacemos un fetch para destruir la sesión del usuario
    const response = await fetch("/api/logout.php");
    const data = await response.json();
    console.log(data);

    //Mostramos nuevamente los botones de login y register
    loginButton.style.display = "block";
    registerButton.style.display = "block";
    sidebar();
    overlayFunc();

    loggedIn = false;
});

//Recarga el historial de busqueda
async function cargarHistorial() {
    try
    {
        const response = await fetch("/api/search_history.php", {
            method: "GET"
        });
        const data = await response.json();
        console.log(data);
    
        const ul = document.getElementById("searchHistory");
        ul.innerHTML = ""; //vaciamos la lista para evitar duplicar los datos
        //data.slice(-3) agarra los ultimos 3 elementos del array, o sea, las ultimas 3 busquedas
        data.slice(-3).forEach(search => {
            //div donde se almacenará el boton de favorito y la busqueda
            const liContainer = document.createElement("div");
    
            const search_query = search['search_query'];
            const lat = search['lat'];
            const lng = search['lng'];
    
            //Se le asocia a la busqueda un boton para agregar la busqueda a favoritos
            const favButton = document.createElement("button");
            favButton.setAttribute("type", "button");
            favButton.classList.add("button");
            favButton.textContent = "Añadir a favoritos";
            favButton.style.marginBottom = "15px";
            favButton.addEventListener("click", async () => {
                const response = await fetch("/api/bookmarks.php", {
                    method: "POST",
                    headers: {"Content-Type" : "application/json"},
                    body: JSON.stringify({search_query, lat, lng})
                });
                const data = await response.json();
                console.log(data);
            });
    
            const li = document.createElement("li");
            li.textContent = search['search_query'];
            
            //Le agregamos un event listener para que cuando se haga click te envie a la zona en el mapa
            li.addEventListener("click", () => {
                map.setView({"lat" : lat, "lng" : lng});
                let marker = L.marker({"lat" : lat, "lng" : lng}).addTo(map).bindPopup(search_query).openPopup();
                markers.push(marker);
                overlayFunc();
                sidebar();
            });
    
            liContainer.appendChild(li);
            liContainer.appendChild(favButton);
            ul.appendChild(liContainer);
        });
    }
    catch(error)
    {
        console.log("Error en cargarHistorial()");
        console.log(error);
    }
}

async function cargarFavoritos() {
    try
    {
        const favoritesUl = document.getElementById("favoritesUl");
        favoritesUl.innerHTML = "";
    
        const response = await fetch("/api/bookmarks.php", {
            method: "GET"
        });
        const data = await response.json();
        console.log(data);
    
        //Por cada bookmark mostraremos un boton para eliminar o editar
        data.forEach(bookmark => {
            const id = bookmark.id;
            const bookmarkName = bookmark.name ? bookmark.name : "";

            //Elementos que usarmos por cada bookmark
            const liContainer = document.createElement("div");
            const li = document.createElement("li");
            const editButton = document.createElement("button");
            const deleteButton = document.createElement("button");
            //Editamos los elementos
            li.innerHTML = `<p style="text-align:center;">${bookmarkName}</p>${bookmark.search_query}`;
    
            editButton.setAttribute("type", "button");
            editButton.classList.add("button");
            editButton.textContent = "Editar";
    
            deleteButton.setAttribute("type", "button");
            deleteButton.classList.add("button");
            deleteButton.textContent = "Eliminar";
            deleteButton.style.marginBottom = "15px";

            //Agregamos el contenido y ambos botones al contenedor de la lista
            liContainer.appendChild(li);
            liContainer.appendChild(editButton);
            liContainer.appendChild(deleteButton);
            favoritesUl.appendChild(liContainer);

            //Los listener
            deleteButton.addEventListener("click", async () => {
                const response = await fetch("/api/bookmarks.php", {
                    method: "DELETE",
                    headers: {"Content-Type" : "application/json"},
                    body: JSON.stringify({id})
                });
                const data = await response.json();
                console.log(data);
                cargarFavoritos();
            });

            li.addEventListener("click", () => {
                toggleContainer(favoritesContainer);
                overlayFunc();
                map.setView({"lat" : bookmark.lat, "lng" : bookmark.lng});
                let marker = L.marker({"lat" : bookmark.lat, "lng" : bookmark.lng}).addTo(map).bindPopup(bookmark.search_query).openPopup();
                markers.push(marker);
            });

            //Oculta el li y muestra el contenido de nuevo pero en un input para ser editado
            editButton.addEventListener("click", async () => {
                //Ocultamos los botones de eliminar, editar y el texto original
                editButton.style.display = "none";
                deleteButton.style.display = "none";
                li.style.display = "none";

                //Creamos los botones de confirmar y cancelar
                const confirmButton = document.createElement("button");
                confirmButton.classList.add("button");
                confirmButton.setAttribute("type", "button");
                confirmButton.textContent = "Confirmar";

                const cancelButton = document.createElement("button");
                cancelButton.classList.add("button");
                cancelButton.setAttribute("type", "button");
                cancelButton.textContent = "Cancelar";
                cancelButton.style.marginBottom = "15px";

                //El input que reemplazara el texto del nombre
                const bookmarkInput = document.createElement("input");
                bookmarkInput.setAttribute("type", "text");
                bookmarkInput.setAttribute("placeholder", "Nombre");
                bookmarkInput.value = bookmarkName;

                //Agregamos los botones y el input al div
                liContainer.appendChild(bookmarkInput);
                liContainer.appendChild(confirmButton);
                liContainer.appendChild(cancelButton);

                //Ahora listeners de los botones
                cancelButton.addEventListener("click", () => {
                    //Simplemente oculta el input y botones de confirmar y cancelar y vuelve a mostrar los originales
                    bookmarkInput.style.display = "none";
                    confirmButton.style.display = "none";
                    cancelButton.style.display = "none";

                    li.style.display = "contents";
                    editButton.style.display = "block";
                    deleteButton.style.display = "block";
                    cargarFavoritos();
                });

                confirmButton.addEventListener("click", async () => {
                    const name = bookmarkInput.value;
                    const response = await fetch("/api/bookmarks.php", {
                        method: "PUT",
                        headers: {"Content-Type" : "application/json"},
                        body: JSON.stringify({name, id})
                    });
                    const data = await response.json();
                    console.log(data);
                    cargarFavoritos();

                    bookmarkInput.style.display = "none";
                    confirmButton.style.display = "none";
                    cancelButton.style.display = "none";

                    li.style.display = "contents";
                    editButton.style.display = "block";
                    deleteButton.style.display = "block";
                });

            });
        });
    }
    catch(error)
    {
        console.log("Error en cargarFavoritos()");
        console.log(error);
    }
}

//Función que carga el gráfico 
let chartVariable = null;
async function loadCharts(url) {
    //utilizando la variable url evitamos tener que hacer un fetch dos veces dependiendo de si son municipalidades o zonas lo que se pide
    const response = await fetch(`/api/search_log.php?${url}`, {
        method: "GET"
    });
    const data = await response.json();
    console.log(data);

    //Estas variables indican cuales son los "titulos" y cual es el valor asociado
    const labels = data.map(item => item.label);
    const values = data.map(item => item.count);

    //Esto es necesario debido a que da error si se intenta generar nuevamente el gráfico sin destruirlo anteriormente
    if(chartVariable !== null)
        chartVariable.destroy();

    //Creamos el gráfico
    const ctx = document.getElementById("chart").getContext("2d");
    chartVariable = new Chart(ctx, {
        type: "bar",
        data: {
            labels: labels,
            datasets: [{
                label: "Busquedas",
                data: values,
                backgroundColor: 'rgba(54, 162, 235, 0.5)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

async function handleGoogleSignIn(google)
{
    try
    {
        const authToken = google.credential;
        console.log(google);
        const response = await fetch("/api/google-auth.php", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({token: authToken})
        });
        const data = await response.json();
        if(data.status)
        {
            login(data);
        }
    }
    catch(error)
    {
        console.log("Error en HandleGoogleSignIn"+ error);
    }
}

//---------------------------------Listeners o funciones de javascript para visualización----------------------------------------------------------

//Añadimos un event listener al boton en la barra lateral, al darle click le aplicará el estilo a la barra para que se expanda y muestre su contenido
const sidebarButton = document.getElementById("sidebarToggle");
sidebarButton.addEventListener("click", () => {
    sidebar();
    overlayFunc();
});

//Este foreach recorre los botones que activan los divs de: favorites, stats, login y register. Les agrega un listener que activa el div correspondiente
Array.from(document.getElementsByClassName("toggleButton")).forEach(button => {
    button.addEventListener("click", () => {
        let divId = button.getAttribute("data-div");
        const div = document.getElementById(divId);
        toggleContainer(div);

        if(divId == "statsContainer")
        {
            showCharts();
            overlayFunc();
        }
        else if(divId == "favoritesContainer")
        {
            cargarFavoritos();
            sidebar();
        }
        else
        {
            sidebar();
        }

        overlay.style.zIndex = "1003";
    });
});

//Foreach que recorre los botones para agregarles la funcionalidad de cerrar el div en el que se encuentran
//getElementsByClassName devuelve un 'HTMLCollection' hay que convertirlo en array
Array.from(document.getElementsByClassName("cancelButton")).forEach(button => {
    button.addEventListener("click", function () { //No utilizamos función flecha porque necesitamos usar el 'this'
        //Los "cancelButton" se encuentran dentro de un div, pero se quiere ocultar el padre de ese div por eso se usa '.parentElement.parentElement'
        toggleContainer(this.parentElement.parentElement);
        overlayFunc();
    })
});

//Función que cambia el estilo de la barra lateral, si está expandida se contrae y viceversa
function sidebar() {
    const sidebar = document.getElementById("sidebar");
    toggleContainer(sidebar);

    if(sidebar.classList.contains("show"))
    {
        sidebarContent.style.display = "contents";
        if(loggedIn)
        {
            userContent.style.display = "contents";
            cargarHistorial();
        }
    }
    else
    {
        sidebarContent.style.display = "none";
        if(loggedIn)
        {
            userContent.style.display = "none";
        }
    }
}

//Al hacerle click al overlay se oculta y en caso de que la barra lateral esté expandida se contrae y también se ocultan los formularios
const overlay = document.getElementById("overlay");
const userContent = document.getElementById("userContent");
const sidebarContent = document.getElementById("sidebarContent");
overlay.addEventListener("click", () => {
    const sidebar = document.getElementById("sidebar");
    divs = [favoritesContainer, loginBox, registerBox, statsContainer, sidebar];
    divs.forEach(container => {
        if(container.classList.contains("show"))
            container.classList.remove("show");
    });
    sidebarContent.style.display = "none";
    userContent.style.display = "none";

    overlayFunc();
});

//función que activa y desactiva el overlay (la capa negra al abrir los menus)
function overlayFunc() {
    toggleContainer(overlay);
    /*Cuando se abre el login, register, etc. el overlay se pone encima de la barra lateral, por lo tanto, cuando se oculta el overlay hay que ponerlo
    por debajo de la barra lateral nuevamente*/
    if(overlay.style.zIndex > 1001)
    {
        //Hacemos un timeout para que de tiempo a que se ejecute la animacion de fadeout antes de que el overlay se posicione por debajo de la barra
        setTimeout(() => {
            overlay.style.zIndex = "1001";
        }, 300);
    }
}

//Funcion que muestra los datos al usuario al hacer login
function login(data) {
    loginButton.style.display = "none";
    registerButton.style.display = "none";

    //libreria para notificacion de mensajes
    Swal.fire({
        text: data.mensaje,
        icon: "success",
        timer: 1000,
        showConfirmButton: false
    });
    toggleContainer(document.getElementById("loginBox"));
    overlayFunc();

    document.getElementById("user_name").textContent = "Hola "+ data.user +" Bienvenido.";

    loggedIn = true;
}

//Listener que elimina los marcadores del mapa (recorre el array donde se encuentran almacenados los marcadores y los va eliminando)
const deleteMarkersButton = document.getElementById("deleteMarkers");
deleteMarkersButton.addEventListener("click", () => {
    markers.forEach(marker => {
        marker.remove();
    });
});

//Una función que activa o desactiva los poligonos del mapa
const togglePolygons = document.getElementById("togglePolygons");
let polygonsOff = false;

togglePolygons.addEventListener("click", () =>{
    if(polygonsOff)
    {
        map.addLayer(geojsonLayer);
        polygonsOff = false;
    }
    else
    {
        map.removeLayer(geojsonLayer);
        polygonsOff = true;
    }
});

//Esta es la función que carga el gráfico cuando se da al boton de la página principal
let municipalitiesOn = false;
function showCharts() {
    //Con esta variable indicamos si vamos a pedir las municipalidades o las zonas
    let url = "";
    if(municipalitiesOn) 
        url = "municipalities"
    else
        url = "zones"

    loadCharts(url);
}

//El boton que sale al mostrar las estadísticas que permite ciclar entre zonas o municipios
const cycleStats = document.getElementById("cycleStats");
cycleStats.addEventListener("click", () => {
    if(municipalitiesOn)
    {
        cycleStats.textContent = "Mostrando zonas";
        url = "zones";
        municipalitiesOn = false;
        loadCharts(url);
    }
    else
    {
        cycleStats.textContent = "Mostrando municipios";
        url = "municipalities";
        municipalitiesOn = true;
        loadCharts(url);
    }
});

//Con esta función vamos a activar o desactivar los divs de: login, register, stats, favorites, sidebar y el overlay
function toggleContainer(container) 
{
    if(!container.classList.contains("show"))
        container.classList.add("show");
    else
        container.classList.remove("show");
}

//cambiar
async function logoutStart() {await fetch("/api/logout.php")};
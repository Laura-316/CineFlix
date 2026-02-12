let USUARIOS = {
    admin: "admin123",
    usuario: "1234",
    demo: "demo"
};

let usuarioActual = null;
let peliculasGlobales = [];

//INICIALIACION DE APP//
document.addEventListener("DOMContentLoaded", () => {
    inicializarApp();
    eventos();
});

function inicializarApp() {
    cargarUsuarioRegistrado();
    let userlogged = localStorage.getItem("usuarioLogueado");
    if (userlogged) {
        usuarioActual = JSON.parse(userlogged);
        mostrarDashboard();
    }

    //cargar datos de peliculas de ejemplo la primera 

    if (!localStorage.getItem("peliculas")) {
        cargarDatosEjemplos();
    }
}

function cargarUsuarioRegistrado() {
    let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados"));
    if (usuariosRegistrados) {
        Object.assign(USUARIOS, usuariosRegistrados);
    }
}

// Eventos//
function eventos() {
    document.querySelector("#formLogin").addEventListener("submit", login);
    document.querySelector("#btnSalida").addEventListener("click", logout);
    document.querySelector("#formRegistro").addEventListener("submit", register);
}

function login(e) {
    e.preventDefault();
    let user = document.querySelector("#inputUser").value;
    let password = document.querySelector("#inputPassword").value;

    if (USUARIOS[user] && USUARIOS[user] === password) {
        usuarioActual = user;
        localStorage.setItem("usuarioLogueado", JSON.stringify(user));
        mostrarDashboard();
        document.querySelector("#formLogin").reset();
    } else {
        alert("Contraseña o usuario incorrectos");
    }
}

function mostrarDashboard() {
    document.querySelector("#loginSection").style.display = "none";
    document.querySelector("#btnEntrada").style.display = "none";
    document.querySelector("#dashboard").style.display = "block";
    document.querySelector("#btnSalida").style.display = "block";
    document.querySelector(".userLogged").textContent = usuarioActual;

    cargarPeliculas();
}

function mostrarLogin() {
    document.querySelector("#loginSection").style.display = "flex";
    document.querySelector("#btnEntrada").style.display = "block";
    document.querySelector("#dashboard").style.display = "none";
    document.querySelector("#btnSalida").style.display = "none";
}

function logout() {
    let confirmar = confirm("¿deseas cerrar sesion?");
    if (confirmar) {
        usuarioActual = null;
        localStorage.removeItem("usuarioLogueado");
        mostrarLogin();
        document.querySelector("#formLogin").reset();
    }
}
function register(e) {
    e.preventDefault();

    let nombre = document.querySelector("#inputNombre").value.trim();
    let email = document.querySelector("#inputEmail").value.trim();
    let usuario = document.querySelector("#inputUserReg").value.trim();
    let password = document.querySelector("#inputPasswordReg").value.trim();
    let confirmPassword = document.querySelector("#inputConfirmPasswordReg").value.trim();

    // 1. Verificar campos vacíos
    if (!nombre || !email || !usuario || !password || !confirmPassword) {
        alert("Por favor, complete todos los campos.");
        return; // Sale de la función si falta algo
    }

    // 2. Validar si el usuario ya existe
    if (USUARIOS[usuario]) {
        alert("El usuario ya existe, por favor elige otro.");
        return;
    }

    // 3. Validar longitud del usuario
    if (usuario.length < 4) {
        alert("El usuario debe contener al menos 4 caracteres.");
        return;
    }

    // 4. Validar longitud de la contraseña
    if (password.length < 6) {
        alert("La contraseña debe tener al menos 6 caracteres.");
        return;
    }

    // 5. Validar que las contraseñas coincidan
    if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    USUARIOS[usuario] = password;
    let usuariosRegistrados = JSON.parse(localStorage.getItem("usuariosRegistrados")) || {};
    usuariosRegistrados[usuario] = password;
    localStorage.setItem("usuariosRegistrados", JSON.stringify(usuariosRegistrados));

    alert("Usuario " + usuario + " registrado con éxito 💗");
    document.querySelector("#formRegistro").reset();
}

/*PELICULAS DE EJEMPLO*/
function cargarDatosEjemplos(){
    let peliculasEjemplo = [
        {
            id:1,
            titulo:"inception",
            genero:"Ciencia Ficcion",
            director:"Christopher Nolan",
            ano:2010,
            calificacion:8.8,
            descripcion: "Inception (Origen) es un thriller de ciencia ficción de Christopher Nolan sobre Dom Cobb (Leonardo DiCaprio), un experto extractor que roba secretos corporativos infiltrándose en los sueños. Para recuperar su vida y regresar con sus hijos, debe realizar la misión inversa: implantar una idea (inception) en el subconsciente de un heredero, enfrentando peligrosos riesgos proyectados",
            imagen:"https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_FMjpg_UX1000_.jpg",
            fecha: new Date()

        },
          {
            id:2,
            titulo:"Siniestro",
            genero:"Terror",
            director:"Scott Derrickson",
            ano:2012,
            calificacion:6.8,
            descripcion: "Ellison Oswald, escritor de historias criminales está en una mala racha, no ha tenido un éxito en más de 10 años y está desesperado. Cuando descubre una película que muestra las muertes de una familia, él promete resolver el misterio. Él mueve a su propia familia a la casa de las víctimas y se pone a trabajar. Sin embargo, cuando unas imágenes antiguas y otras pistas apuntan a una presencia sobrenatural, Ellison descubre que vivir en esa casa podría poner a su propia familia en peligro.",
            imagen:"https://images.justwatch.com/poster/243703215/s718/sinister.jpg",
            fecha: new Date()

        },

           {
            id:3,
            titulo:"Yo antes de ti",
            genero:"Drama",
            director:"Thea Sharrock",
            ano:2016,
            calificacion:7.4,
            descripcion: "La vida de Louisa Clark, una chica alegre y alocada, que va empalmando un trabajo con otro para ayudar a su familia a subsistir, cambia por completo cuando comienza a trabajar como cuidadora de un joven millonario, quien quedó paralítico tras un accidente. Poco a poco, se va estableciendo entre ellos una conexión cada vez más íntima.",
            imagen:"https://play-lh.googleusercontent.com/9fX_4vPaf_FhS79QBE0ZDszOT6h8aKeGQuEcdLRFyttkqjaNHSF9RfFimVZiF8G2bWZJ",
            fecha: new Date()

        }
    ];

    //guardar en localStorage
    localStorage.setItem("peliculas", JSON.stringify(peliculasEjemplo));
}

//Cargar peliculas de ejemplo

function cargarPeliculas() {
    let peliculas = localStorage.getItem ("peliculas");
    peliculasGlobales = peliculas ? JSON.parse(peliculas): [];

    renderizarGrid(peliculasGlobales);
}

function renderizarGrid (pelis) {
    let grid  = document.querySelector("#gridPeliculas");
    let sinResultados = document.querySelector("#sinResultados")

    if (pelis.length === 0 ) {
        grid.innerHTML = "";
        sinResultados.style.display = "block";
        return;
        
    }

   sinResultados.style.display = "none";
grid.innerHTML = pelis.map( p => 
     `
        <div class="col-md-6 col-lg-4 col-xl-3">
            <div class="movie-card">
                <img src="${p.imagen}" class="movie-image" onerror="this.src='https://media.istockphoto.com/id/1147544807/es/vector/no-imagen-en-miniatura-gr%C3%A1fico-vectorial.jpg?s=612x612&w=0&k=20&c=Bb7KlSXJXh3oSDlyFjIaCiB9llfXsgS7mHFZs6qUgVk='">
                <div class="movie-content">
                    <h5 class="movie-title">${p.titulo}</h5>
                    <span class="movie-genero">${p.genero}</span>
                    <div class="movie-meta"> <b>${p.ano}</b> - ${p.director}</div>
                    <div class="movie-rating"> ⭐ ${p.calificacion}</div>
                    <div class="movie-description"> ${p.descripcion.substring(0, 200)} </div>
                    <div class="movie-actions">
                        <button class="btn btn-info" onclick="verDetalles('${p.id}')">Ver detalles</button>
                        <button class="btn btn-warning" onclick="editarPelicula('${p.id}')">Editar</button>
                        <button class="btn btn-danger" onclick="eliminarPelicula('${p.id}')">Eliminar</button>
                    </div>
                </div>
            </div>
        </div>
    `
).join("");

}
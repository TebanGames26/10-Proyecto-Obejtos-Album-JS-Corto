// Se crea el objeto para álbum:
let album = {
    banda: "Mägo de Oz",
    nombre: "Finisterra",
    aniopub: "Domingo 14 de Mayo del " + 2000,
    genero: "Folk Metal",
    cd1: ["Prólogo","Satania","La Cruz de Santiago","La Danza del Fuego", "Hasta Que El Cuerpo Aguante",
        "El Señor de Los Gramillos","Polla Dura No Cree En Dios","Maite Zaitut","Duerme...","Es Hora de Marchar"],
    cd2: ["Fiesta Pagana","El Que Quiera Entender Que Entienda","Los Renglones Torcidos de Dios","Kelpie","Tres Tristes Tigres",
        "A Costa da Morte","La Santa Compaña","Conxuro","Astaroth","Finisterra"],

    // Insertamos carátula del álbum:
    caratula: "Mago_Finisterra.png"
}

// Llamamos objetos y atributos:
document.getElementById("banda").textContent = album.banda;
document.getElementById("nombre").textContent = album.nombre;
document.getElementById("aniopub").textContent = album.aniopub;
document.getElementById("genero").textContent = album.genero;
document.getElementById("caratula").src = album.caratula;

// Funcion para mostrar y ocultar canciones de CD1:
function mostrarCD1() {
    let contenedor = document.getElementById("contenedorCD1");
    let lista = document.getElementById("listaCD1");

    if (contenedor.style.display === "block") {
        contenedor.style.display = "none";
        lista.innerHTML = "";
    } else {
        contenedor.style.display = "block";
        lista.innerHTML = "";
        album.cd1.forEach(cancion => {
            let li = document.createElement("li");
            li.textContent = cancion;
            lista.appendChild(li);
        });
    }
}

// Funcion para mostrar y ocultar canciones de CD2:
function mostrarCD2() {
    let contenedor = document.getElementById("contenedorCD2");
    let lista = document.getElementById("listaCD2");

    if (contenedor.style.display === "block") {
        contenedor.style.display = "none";
        lista.innerHTML = "";
    } else {
        contenedor.style.display = "block";
        lista.innerHTML = "";
        album.cd2.forEach(cancion => {
            let li = document.createElement("li");
            li.textContent = cancion;
            lista.appendChild(li);
        });
    }
}


// Lista de colores secuenciales para el título:
let colores = ["red", "orange", "yellow", "green", "blue", "indigo", "violet", "brown", "black", "white"];
let indexColor = 0;

// Función para cambiar color de títulos de página:
function cambiarColorTitulo() {
    let nuevoColor = colores[indexColor];

    // Cambia el color del título principal:
    document.getElementById("titulo").style.color = nuevoColor;

    // Cambia el color de todos los <h2> (subtítulos):
    let subtitulosH2 = document.querySelectorAll("h2");
    subtitulosH2.forEach(sub => {
        sub.style.color = nuevoColor;
    });

    // Cambia el color de todos los <h3> (Lista CD1/CD2):
    let subtitulosH3 = document.querySelectorAll("h3");
    subtitulosH3.forEach(sub => {
        sub.style.color = nuevoColor;
    });

    // Avanza al siguiente color en la lista:
    indexColor = (indexColor + 1) % colores.length;
}

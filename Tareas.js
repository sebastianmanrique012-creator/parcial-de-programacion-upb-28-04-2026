let tareas = [];

function crearTarea() {
    console.log("\n---crear nueva tarea ---");
    
    let titulo = prompt("ingrese el título: ");
    let descripcion = prompt("ingrese la descripción: ");
    let estado = false;
    let tarea = {
        titulo: titulo,
        descripcion: descripcion,
        estado: estado
    };

    tareas.push(tarea);
    console.log("tarea creada con éxito.\n");
}
function filtrarTareas() {
    console.log("\n---filtrar tareas ---");
    
    let opcion = prompt("ingrese estado (true = disponible, false = no disponible): ");
    let estadoBuscado = opcion === "true";
    let resultado = tareas.filter(tarea => tarea.estado === estadoBuscado);

    if (resultado.length === 0) {
        console.log(" No hay tareas con ese estado.\n");
    } else {
        console.log("\n📋 Tareas encontradas:");
        resultado.forEach((tarea, index) => {
            console.log(`\ntarea ${index + 1}`);
            console.log(`título: ${tarea.titulo}`);
            console.log(`descripción: ${tarea.descripcion}`);
            console.log(`estado: ${tarea.estado ? "Disponible" : "No disponible"}`);
        });
    }
}
function iniciarApp() {
    let salir = false;

    while (!salir) {
        console.log("\n--- MENÚ ---");
        console.log("1.crear tarea");
        console.log("2.filtrar tareas por estado");
        console.log("3.salir");

        let opcion = prompt("Seleccione una opción: ");

        switch (opcion) {
            case "1":
                crearTarea();
                break;
            case "2":
                filtrarTareas();
                break;
            case "3":
                salir = true;
                console.log("saliendo del programa...");
                break;
            default:
                console.log("opción no válida.");
        }
    }
}
iniciarApp();

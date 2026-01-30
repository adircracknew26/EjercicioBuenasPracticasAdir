//código comentado borrado

// Variables globales (accesibles desde toda la aplicación)
var registros = [];
var contador = 0;
//eliminación de valores quemados
//eliminación de valores quemados


//eliminación de valores quemados

//impresión de mensajes de salida eliminados (console.logs)

// Función principal de inicialización
function inicializar() {
    //impresión de mensajes de salida eliminados (console.logs)
    
    // Event listener para el formulario
    document.getElementById('registroForm').addEventListener('submit', function(e) {
        e.preventDefault();
        guardarRegistro();
    });
    
    //impresión de mensajes de salida eliminados (console.logs)
}

// Función para guardar un registro
function guardarRegistro() {
    //impresión de mensajes de salida eliminados (console.logs)
    
    // Obtener valores del formulario
    var nombre = document.getElementById('nombre').value;
    var apellido1 = document.getElementById('apellido1').value;
    var apellido2 = document.getElementById('apellido2').value;
    var telefono = document.getElementById('telefono').value;
    var curp = document.getElementById('curp').value;
    var email = document.getElementById('email').value;
    
    
    //impresión de mensajes de salida eliminados (console.logs)
    // alerta para algún campo vacío
    if (nombre == "" ||apellido1 == "" || apellido2 == "" || telefono == "" || curp == "" || email == "") {
        alert("No puede haber campos vacíos") //impresión de mensajes de salida eliminados
        return;
    }
    
    
   //código comentado eliminado
    
    // Crear objeto de registro
    var nuevoRegistro = {
        id: contador++,
        nombre: nombre,
        apellido1: apellido1,
        apellido2: apellido2,
        nombreCompleto: nombre + " " + apellido1 + " " + apellido2,
        telefono: telefono,
        curp: curp,
        email: email,
        fechaRegistro: new Date().toISOString(),
        //eliminación de valores quemados
        //eliminación de valores quemados
    };
    
    //impresión de mensajes de salida eliminados (console.logs)
    
    // Agregar al arreglo global
    registros.push(nuevoRegistro);
    
    //impresión de mensajes de salida eliminados (console.logs)
    //impresión de mensajes de salida eliminados (console.logs)
    
    // Mostrar en tabla
    agregarFilaTabla(nuevoRegistro);
    
    // Limpiar formulario
    document.getElementById('registroForm').reset();
    
    //impresión de mensajes de salida eliminados (console.logs)
    //impresión de mensajes de salida eliminados (console.logs)
    
    // Simulación de envío a servidor eiminado
    //eliminación de valores quemados
}

// Función para agregar fila a la tabla
function agregarFilaTabla(registro) {
    var tabla = document.getElementById('tablaRegistros');
    
    // Construcción de HTML
    var nuevaFila = "<tr>" +
        "<td>" + registro.nombreCompleto + "</td>" +
        "<td>" + registro.telefono + "</td>" +
        "<td>" + registro.curp + "</td>" +
        "<td>" + registro.email + "</td>" +
        "</tr>";
    
    //impresión de mensajes de salida eliminados (console.logs)
    
    // Insertar directamente en la tabla
    tabla.innerHTML += nuevaFila;
    
    //impresión de mensajes de salida eliminados (console.logs)
}

// Función eliminada

    //impresión de mensajes de salida eliminados (console.logs)
    //eliminación de valores quemados
    //impresión de mensajes de salida eliminados (console.logs)

//código comentado eliminado

// Función de diagnóstico eliminado

    //impresión de mensajes de salida eliminados (console.logs) y valores quemados


// Ejecutar diagnóstico eliminado
//eliminación de valores quemados


//código comentado eliminado

// Variable global adicional eliminado
//eliminación de valor quemado

// Inicializar cuando cargue el DOM
window.addEventListener('DOMContentLoaded', function() {
    console.log("DOM cargado. Iniciando aplicación...");
    inicializar();
    
    
    //impresión de mensajes de salida eliminados 
    //impresión de mensajes de salida eliminados 
    //impresión de mensajes de salida eliminados
    
});

//código comentado eliminado

//impresión de mensajes de salida eliminados (console.logs)

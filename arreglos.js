const muertes = [];

function registrarMuertes() {
    const entrada = document.getElementById("cantidadMuertes").value;
    const resultado = document.getElementById("resultadoMuertes");

    if (entrada === "") {
        resultado.innerText = "Ingresa la cantidad de hoy.";
        return;
    }

    const cantidad = Number(entrada);

    if (!Number.isInteger(cantidad) || cantidad < 0) {
        resultado.innerText = "Ingresa un número entero mayor o igual a cero.";
        return;
    }

    if (muertes.length === 7) {
        resultado.innerText = "Ya se registraron los siete días.";
        return;
    }

    muertes.push(cantidad);
    const mayor = Math.max(...muertes);
    const diaMayor = muertes.indexOf(mayor) + 1;
    resultado.innerText = "Registros por día: " + muertes.join(" | ") +
        ". Máximo: día " + diaMayor + " (" + mayor + ").";
    document.getElementById("cantidadMuertes").value = "";
}

const nombre = [];

function agregarNombre() {
    const entrada = document.getElementById("nuevoNombre");
    const resultado = document.getElementById("resultadoNombres");
    const nuevoNombre = entrada.value.trim();

    if (nuevoNombre === "") {
        resultado.innerText = "Escribe un nombre.";
        return;
    }

    nombre.push(nuevoNombre);
    resultado.innerText = "Nombres: " + nombre.join(" | ");
    entrada.value = "";
}

function separarLetras() {
    const palabra = document.getElementById("palabra").value.trim();
    const resultado = document.getElementById("resultadoLetras");

    if (palabra === "") {
        resultado.innerText = "Escribe una palabra.";
        return;
    }

    const letra = Array.from(palabra);
    resultado.innerText = "Letras: " + letra.join(" - ");
}

const sueldos = [];

function agregarSueldo() {
    const entrada = document.getElementById("sueldo").value;
    const resultado = document.getElementById("resultadoSueldos");

    if (entrada === "") {
        resultado.innerText = "Escribe un sueldo.";
        return;
    }

    const sueldo = Number(entrada);

    if (!Number.isFinite(sueldo) || sueldo < 0) {
        resultado.innerText = "Ingresa un sueldo válido mayor o igual a cero.";
        return;
    }

    sueldos.push(sueldo);
    const promedio = sueldos.reduce((suma, valor) => suma + valor, 0) / sueldos.length;
    resultado.innerText = "Sueldos registrados: " + sueldos.length +
        ". Promedio: $" + promedio.toFixed(2);
    document.getElementById("sueldo").value = "";
}

const agenda = [];

function agregarEvento() {
    const fecha = document.getElementById("fechaEvento").value;
    const entrada = document.getElementById("evento");
    const resultado = document.getElementById("resultadoAgenda");
    const actividad = entrada.value.trim();

    if (fecha === "" || actividad === "") {
        resultado.innerText = "Escribe la fecha y la actividad.";
        return;
    }

    agenda.push({ fecha: fecha, actividad: actividad });
    resultado.innerText = "Agenda: " + agenda
        .map(evento => evento.fecha + " - " + evento.actividad)
        .join(" | ");
    entrada.value = "";
}

function calcularTotal() {
    const primerValor = document.getElementById("numeroUno").value;
    const segundoValor = document.getElementById("numeroDos").value;
    const resultado = document.getElementById("resultadoTotal");

    if (primerValor === "" || segundoValor === "") {
        resultado.innerText = "Ingresa los dos números.";
        return;
    }

    const total = [Number(primerValor), Number(segundoValor)];

    if (!total.every(Number.isFinite)) {
        resultado.innerText = "Ingresa números válidos.";
        return;
    }

    const suma = total.reduce((acumulado, numero) => acumulado + numero, 0);
    resultado.innerText = "Total: " + suma;
}

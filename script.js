// Ejercicio 1
function calcular() {
    let piezas=parseInt(document.getElementById("piezas").value);
    let precio=parseFloat(document.getElementById("precio").value);

    let total=piezas*precio;

    if (piezas>=10) {
        let descuento=total*0.35;
        total=total-descuento;
        document.getElementById("resultado").innerText=" $"+total+" precio con descuento.";
    } else {
        document.getElementById("resultado").innerText=" $"+total+" precio sin descuento.";
    }
}

// Ejercicio 2
function calcularSueldo() {
    let sueldo=parseFloat(document.getElementById("sueldo").value);
    let categoria=parseInt(document.getElementById("categoria").value);
    let porcentaje=0;

    switch (categoria) {
        case 1: porcentaje=0.20; break; //Soporte
        case 2: porcentaje=0.40; break; //Project Manager
        case 3: porcentaje=0.25; break; //Programador Jr
        case 4: porcentaje=0.35; break; //Programador Sr
    }

    let sueldoFinal=sueldo+(sueldo*porcentaje);

    document.getElementById("resultadoSueldo").innerText = "Sueldo final con aumento $"+sueldoFinal;
}

// Ejercicio 3
function calcularTabla() {
    let t1 = parseInt(document.getElementById("numTabla1").value);
    let t2 = parseInt(document.getElementById("numTabla2").value);
    let textoTabla = "";

    if (isNaN(t1) || isNaN(t2)) {
        document.getElementById("resultadoTabla").innerText = "Selecciona las dos tablas.";
        return;
    }

    textoTabla+="<b>Tabla del "+t1+"</b><br>";
    for (let i=1; i<=10; i++) {
        textoTabla+=t1+" x "+i+" = "+(t1*i)+"<br>";
    }

    textoTabla+="<br>";

    textoTabla+="<b>Tabla del "+t2+"</b><br>";
    for (let i=1; i<=10;i++) {
        textoTabla+=t2+" x "+i+" = "+(t2*i)+"<br>";
    }
    document.getElementById("resultadoTabla").innerHTML = textoTabla;
}

// Ejercicio 4
function adivinarNumero() {
    let numeroSecreto = Math.floor(Math.random()*10)+1;
    let intento = parseInt(document.getElementById("numUsuario").value);

    if (intento===numeroSecreto) {
        document.getElementById("resultadoSecreto").innerText = "Lo lograste! el número era "+numeroSecreto+"";
    } else {
        document.getElementById("resultadoSecreto").innerText = "Fallaste, el número secreto era "+numeroSecreto+". Intenta de otra vez.";
    }
}

// Calculadora básica
function calcularOperacion() {
    const primerValor = document.getElementById("operando1").value;
    const segundoValor = document.getElementById("operando2").value;
    const operacion = document.getElementById("operacion").value;
    const resultado = document.getElementById("resultadoCalculadora");

    if (primerValor === "" || segundoValor === "" || operacion === "") {
        resultado.innerText = "Ingresa los dos números y selecciona una operación.";
        return;
    }

    const numero1 = Number(primerValor);
    const numero2 = Number(segundoValor);
    let calculo;

    switch (operacion) {
        case "sumar":
            calculo = numero1 + numero2;
            break;
        case "restar":
            calculo = numero1 - numero2;
            break;
        case "multiplicar":
            calculo = numero1 * numero2;
            break;
        case "dividir":
            if (numero2 === 0) {
                resultado.innerText = "No se puede dividir entre cero.";
                return;
            }
            calculo = numero1 / numero2;
            break;
        default:
            resultado.innerText = "Selecciona una operación válida.";
            return;
    }

    resultado.innerText = "Resultado: " + calculo;
}
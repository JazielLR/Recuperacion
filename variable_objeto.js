const conversor = {
    factoresEnKg: {
        kg: 1,
        g: 0.001,
        mg: 0.000001
    },

    convertir(cantidad, origen, destino) {
        const factorOrigen = this.factoresEnKg[origen];
        const factorDestino = this.factoresEnKg[destino];

        if (
            !Number.isFinite(cantidad) ||
            cantidad < 0 ||
            factorOrigen === undefined ||
            factorDestino === undefined
        ) {
            return null;
        }

        return cantidad*factorOrigen/factorDestino;
    }
};

function realizarConversion() {
    const cantidadIngresada = document.getElementById("cantidad").value;
    const origen = document.getElementById("origen").value;
    const destino = document.getElementById("destino").value;
    const resultado = document.getElementById("resultado");

    if (cantidadIngresada.trim() === "") {
        resultado.innerText = "Ingresa una cantidad para convertir.";
        return;
    }

    const cantidad = Number(cantidadIngresada);
    const conversion = conversor.convertir(cantidad, origen, destino);

    if (conversion === null) {
        resultado.innerText = "Ingresa una cantidad válida y mayor o igual a cero.";
        return;
    }

    resultado.innerText = "Resultado: "+conversion+" "+destino;
}

const calculadoraIMC = {
    calcular(peso, altura) {
        if (
            !Number.isFinite(peso) ||
            !Number.isFinite(altura) ||
            peso <= 0 ||
            altura <= 0
        ) {
            return null;
        }

        return peso/(altura*altura);
    }
};

function realizarIMC() {
    const pesoIngresado = document.getElementById("peso").value;
    const alturaIngresada = document.getElementById("altura").value;
    const resultado = document.getElementById("resultadoIMC");

    if (pesoIngresado.trim() === "" || alturaIngresada.trim() === "") {
        resultado.innerText = "Ingresa el peso y la altura.";
        return;
    }

    const imc = calculadoraIMC.calcular(
        Number(pesoIngresado),
        Number(alturaIngresada)
    );

    if (imc === null) {
        resultado.innerText = "Ingresa un peso y una altura mayores que cero.";
        return;
    }

    resultado.innerText = "Resultado IMC: "+imc.toFixed(2);
}

const circulo = {
    pi: Math.PI,

    calcularArea(radio) {
        if (!Number.isFinite(radio) || radio <= 0) {
            return null;
        }

        return this.pi*radio*radio;
    }
};

function calcularAreaCirculo() {
    const radioIngresado = document.getElementById("radioCirculo").value;
    const resultado = document.getElementById("resultadoCirculo");

    if (radioIngresado.trim() === "") {
        resultado.innerText = "Ingresa el radio del círculo.";
        return;
    }

    const area = circulo.calcularArea(Number(radioIngresado));

    if (area === null) {
        resultado.innerText = "Ingresa un radio mayor que cero.";
        return;
    }

    resultado.innerText = "Área: "+area.toFixed(2)+" cm²";
}

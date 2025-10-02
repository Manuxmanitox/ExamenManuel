function cifrar() {
    const texto = document.getElementById("textoEntrada").value;
    const desplazamiento = parseInt(document.getElementById("desplazamiento").value);
    let resultado = "";

    for (let i = 0; i < texto.length; i++) {
        let char = texto[i];
        if (char.match(/[a-z]/i)) {  // Cifrar solo letras
            const code = texto.charCodeAt(i);
            let offset = (char == char.toUpperCase()) ? 65 : 97;
            let shiftedCode = ((code - offset + desplazamiento) % 26 + 26) % 26 + offset; // Manejar desplazamientos negativos
            char = String.fromCharCode(shiftedCode);
        }
        resultado += char;
    }

    document.getElementById("textoSalida").value = resultado;
}

function descifrar() {
    const texto = document.getElementById("textoEntrada").value;
    const desplazamiento = parseInt(document.getElementById("desplazamiento").value);
    let resultado = "";

    for (let i = 0; i < texto.length; i++) {
        let char = texto[i];
        if (char.match(/[a-z]/i)) {  // Descifrar solo letras
            const code = texto.charCodeAt(i);
            let offset = (char == char.toUpperCase()) ? 65 : 97;
            let shiftedCode = ((code - offset - desplazamiento) % 26 + 26) % 26 + offset;  // Manejar desplazamientos negativos
            char = String.fromCharCode(shiftedCode);
        }
        resultado += char;
    }

    document.getElementById("textoSalida").value = resultado;
}
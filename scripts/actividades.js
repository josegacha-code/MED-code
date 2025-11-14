// =========================================
//  FUNCIÓN: EJERCICIO DE TRIVIA
// =========================================
export function iniciarTrivia() {

    // Obtener botones correctos (los que tienen ID)
    const correctButtons = document.querySelectorAll(".trivia-exercise button[id]");

    // Obtener botones incorrectos (los que tienen class="error")
    const incorrectButtons = document.querySelectorAll(".trivia-exercise button.error");

    // Si la página NO contiene la trivia → salir
    if (correctButtons.length === 0) return;

    // Eventos para respuestas correctas
    correctButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault(); // evita recargar
            alert("✔️ ¡Correcto!");
        });
    });

    // Eventos para respuestas incorrectas
    incorrectButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            alert("❌ Incorrecto. Intenta de nuevo.");
        });
    });
}
// ================================
// FUNCIÓN DEL EJERCICIO COMPLETAR PALABRAS
// ================================
export function iniciarCompleteWords() {

    // ========== RESPUESTAS CORRECTAS ==========
    const respuestasCorrectas = [
        "Internet de las Cosas",     // span id="0"
        "orientado al hardware",     // span id="1"
        "médico",                    // span id="2"
        "inteligencia artificial",   // span id="3"
        "cálculos"                   // span id="4"
    ];

    // ========== DRAG & DROP DE PALABRAS ==========
    const palabras = document.querySelectorAll(".word");
    const espacios = document.querySelectorAll(".complete-words span");

    if (palabras.length === 0 || espacios.length === 0) {
        // Si la página no contiene la actividad → salir sin error
        return;
    }

    palabras.forEach(palabra => {
        palabra.addEventListener("dragstart", e => {
            e.dataTransfer.setData("text", e.target.dataset.word);
        });
    });

    espacios.forEach(span => {
        span.addEventListener("dragover", e => e.preventDefault());

        span.addEventListener("drop", e => {
            e.preventDefault();

            const palabra = e.dataTransfer.getData("text");
            span.textContent = palabra;

            span.style.backgroundColor = "#d1ffd1";
            span.style.padding = "2px 4px";
        });
    });


    // ========== VERIFICACIÓN DE RESPUESTAS ==========
    const btnConfirm = document.getElementById("btn-confirm");

    btnConfirm.addEventListener("click", () => {
        let incorrectas = [];

        espacios.forEach(span => {
            const id = Number(span.id);
            const palabraIngresada = span.textContent.trim();

            if (palabraIngresada !== respuestasCorrectas[id]) {
                incorrectas.push({
                    numero: id,
                    incorrecta: palabraIngresada,
                    correcta: respuestasCorrectas[id]
                });

                span.style.backgroundColor = "#ffd1d1";
            } else {
                span.style.backgroundColor = "#d1ffd1";
            }
        });

        if (incorrectas.length === 0) {
            alert("✔️ ¡Correcto! Todas las respuestas son válidas.");
        } else {
            let msj = "❌ Respuestas incorrectas:\n\n";

            incorrectas.forEach(item => {
                msj += `• Campo ${item.numero}: ingresaste "${item.incorrecta}", pero debería ser "${item.correcta}"\n`;
            });

            alert(msj);
        }
    });
}
// Función genérica para evaluar respuestas
export function evaluarRespuesta(respuestaCorrecta, respuestaUsuario) {
    if (respuestaUsuario === respuestaCorrecta) {
        alert("✔️ ¡Correcto!");
    } else {
        alert("❌ Incorrecto. Inténtalo de nuevo.");
    }
}

// Eventos para los botones del ejercicio 1
document.getElementById("true1").addEventListener("click", function () {
    evaluarRespuesta("falso", "verdadero");  
});

document.getElementById("false1").addEventListener("click", function () {
    evaluarRespuesta("falso", "falso");      
});

// Eventos para los botones del ejercicio 2
document.getElementById("true2").addEventListener("click", function () {
    evaluarRespuesta("verdadero", "verdadero");
});

document.getElementById("false2").addEventListener("click", function () {
    evaluarRespuesta("verdadero", "falso");
});

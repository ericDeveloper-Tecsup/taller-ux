 const nota = document.getElementById("nota");
        const boton = document.getElementById("btnAgregar");
        const lista = document.getElementById("lista");
        const mensaje = document.getElementById("mensaje");

        let ultimaNotaEliminada = null;

        nota.addEventListener("input", () => {

    const valor = Number(nota.value);

    boton.disabled =
        nota.value.trim() === "" ||
        valor < 0 ||
        valor > 20;
});

        boton.addEventListener("click", agregar);

        function agregar() {

    const texto = nota.value.trim();
    const valor = Number(texto);

    if (texto === "" || valor < 0 || valor > 20) {
        mensaje.textContent = "⚠️ Ingrese una nota válida entre 0 y 20";
        return;
    }

    const item = document.createElement("li");

    item.innerHTML = `
        ${valor}
        <button class="eliminar">Eliminar</button>
    `;

    item.querySelector(".eliminar")
        .addEventListener("click", () => {

            ultimaNotaEliminada = valor;

            item.remove();

            mensaje.innerHTML = `
                Nota eliminada.
                <button onclick="deshacer()">
                    Deshacer
                </button>
            `;
        });

    lista.appendChild(item);

    mensaje.textContent = "✅ Nota agregada";

    nota.value = "";

    boton.disabled = true;
}

        function deshacer() {

            if (ultimaNotaEliminada === null) return;

            nota.value = ultimaNotaEliminada;

            agregar();

            ultimaNotaEliminada = null;

            mensaje.textContent = "✅ Acción deshecha";
        }
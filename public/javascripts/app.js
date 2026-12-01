console.clear()
console.log("Iniciando...")


document.querySelector("#admin-table")?.addEventListener("submit",(ev)=>{
    const confirmacion = confirm("Desea eliminar?");
    if(!confirmacion) ev.preventDefault();
    return;
})

// Filtra las filas de la tabla de admin según la categoría seleccionada
document.querySelector("#filtro-categoria")?.addEventListener("change", () => {
        const categoria = filtroCategoria.value;
        document.querySelectorAll("#admin-table tbody tr").forEach(fila => {
            const visible = !categoria || (fila.dataset.category === categoria);
            if (!visible) {
                fila.classList.add("oculto");
            } else {
                fila.classList.remove("oculto");
            }
        });
    });

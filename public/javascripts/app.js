console.clear()
console.log("Iniciando...")


/*
 * Evita el borrado accidental de juegos desde el panel de administración.
 * Al enviar el formulario de la tabla #admin-table, pide confirmación al usuario.
 * Si el usuario cancela, se impide el envío del formulario con ev.preventDefault().
 */
document.querySelector("#admin-table")?.addEventListener("submit",(ev)=>{
    const confirmacion = confirm("Desea eliminar?");
    if(!confirmacion) ev.preventDefault();
    return;
})

/*
 * Filtra las filas de la tabla de administración según la categoría seleccionada
 * en el select #filtro-categoria.
 *
 * Cómo se realiza el filtrado:
 * 1. Se escucha el evento 'change' del select de categorías.
 * 2. Se lee el valor seleccionado (la categoría o vacío si se elige "todas").
 * 3. Se recorren todas las filas (<tr>) del cuerpo de la tabla #admin-table.
 * 4. Para cada fila se compara su atributo data-category con la categoría elegida:
 *    - Si no se ha elegido ninguna categoría (valor vacío), todas las filas se muestran.
 *    - Si la categoría de la fila coincide con la seleccionada, la fila se muestra.
 *    - En cualquier otro caso, la fila se oculta añadiendo la clase CSS "oculto".
 * 5. Se utiliza classList.add / classList.remove para aplicar o quitar la clase
 *    "oculto", que oculta la fila mediante CSS (display: none).
 */
const filtroCategoria = document.querySelector("#filtro-categoria");

    filtroCategoria?.addEventListener("change", () => {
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

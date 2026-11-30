console.clear()
console.log("Iniciando...")


document.querySelector("#admin-table")?.addEventListener("submit",(ev)=>{
    const confirmacion = confirm("Desea eliminar?");
    if(!confirmacion) ev.preventDefault();
    return;
})
function cambiarsesion(){
    let boton = document.getElementById("btn-sesion");

    if (boton.innerText === "Iniciar Sesión"){
        boton.innerText = "Cerrar Sesión";
    }
    
    else{
        boton.innerText = "Iniciar Sesión";
    }
}

function darLike(elemento){
    
    const seccion = elemento.closest("section");
    const contador = seccion.querySelector("span");
    const nombreAnimal = seccion.querySelector("h3").innerText;

    let likes = parseInt(contador.innerText);

    if (elemento.classList.contains("likes")) {
        likes--;
        elemento.classList.remove("likes");
        elemento.innerText = "Me gusta";
        alert("Quitaste tu like a " + nombreAnimal + " :(");
    } else{
        likes++;
        elemento.classList.add("likes");
        elemento.innerText = "Ya no me gusta";
        alert("Diste me gusta a " + nombreAnimal + "!");

    }
    contador.innerText = likes;
}

function agregarDefinicion(elemento){
    elemento.remove();
}


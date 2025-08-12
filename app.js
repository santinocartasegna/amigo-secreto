// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

//función para agregar nombres al array OK
function agregarAmigo(){
    let input = document.getElementById("amigo");
    let nombreAmigo=input.value;
    if (nombreAmigo!==""){
        //creamos una segunda variable que almacena el nombre ingresado en minusq.
        let nombreLower=nombreAmigo.toLowerCase();
        
        //operador lógico NOT "!" para invertir el valor booleano, es decir, queremos que entre al if solo si 
        //el nombre ingresado no existe.
        //.some es una propiedad de los arrays que recorre uno por uno los elementos y los compara.
        if (!amigos.some(a => a.toLowerCase() === nombreLower)){
            amigos.push(nombreAmigo);
            input.value="";
            console.log(listaAmigos);
            //luego de ser creada la funcion, la llamamos desde la condición para que por cada nombre
            //se agregue un li a la lista.
            mostrarAmigo();
        } 
        else {
            alert ("Introduzca otro nombre")
        }
    } else {
        alert("Por favor, inserte un nombre.");
    }
}

//función para actualizar la lista de amigos?
function mostrarAmigo(){
    let lista=document.getElementById("listaAmigos");
    lista.innerHTML="";
    //este for se utiliza para recorrer el array 
    for (let i = 0; i < amigos.length; i++) {
        let nombre = amigos[i];
        
        //esto permite modificar el contenido de la lista y agregar por cada bucle, el nuevo nombre de amigo
        lista.innerHTML += `<li>${nombre}</li>`
    }
}

function sortearAmigo (){
    //compruebo que mi array tenga 1 o mas elementos
    if (amigos.length>0){
        //obtengo un indice para recorrer que sea la misma cantidad de elementos o menos del array.
        let indice= Math.floor(Math.random()*amigos.length);
        //con ese indice, busco la posición dentro del array
        let amigoSorteado = amigos[indice];
        //llamo al elemento de mi html 
        document.getElementById("resultado").innerHTML=`El amigo sorteado es: ${amigoSorteado}`;
        //.splice para borrar la posición del amigo sorteado, "indice" es la posición.
        amigos.splice(indice, 1);
    } else {
        document.getElementById("resultado").innerHTML="No hay amigos para sortear.";
        //activamos el boton nuevo sorteo y bloqueamos el de sortear.
        document.getElementById("botonNuevoSorteo").removeAttribute("disabled");
        document.getElementById("botonSortearAmigo").disabled="true";
    }
}

function limpiarArrayAmigos(){
    amigos=[];
}

function limpiarLista(){
    document.getElementById("resultado").innerHTML="";
    document.getElementById("listaAmigos").innerHTML="";
}

function condicionesIniciales(){
    limpiarArrayAmigos();
    limpiarLista();
    document.getElementById("botonSortearAmigo").disabled=false;
    document.getElementById("botonNuevoSorteo").disabled=true;
}

const formulario = document getElementtById{"formulario"};

formulario.addEventListener{
    "submit",function(event){
        event.preventDefault();

        const nombre = document.getElementById
        ("name").Value.trim();
        const edad = document.getElementById
        ("age").Value.trim();
        const email = document.getElementById
        ("email").Value,trim()
        const telefono = document.getElementById
        ("phone").Value.trim();

        //Elementos de error
        const errorNombre = document.getElementById("errorName");
        const errorAge = document.getElementById("errorAge");
        const errorEmail = document.getElementById("errorEmail");
        const errorPhone = document.getElementById("errorPhone");

        const mensaje = document.getElementById("mensaje");

        //Tecnica del Centinela
        let valido = true;
        if(nombre === ""){
            errorName.textContent = "El nombre es obligatorio."
            valido = false;
        }else{
            errorName.textContent = "";
        }
        if(valido){
            mensaje.textContent = "Registro correcto" ;
        }else{
            mensaje.textContent =""
        }
    }
}

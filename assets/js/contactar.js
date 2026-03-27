
function enviarmensaje(){
    
    let nombre = document.getElementById('nombre').value;
   

        let correo = document.getElementById('correo').value;
    

        let mensaje = document.getElementById('mensaje').value;
    

    if(!nombre || !correo || !mensaje){
        //alert("Faltan datos")
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!"
            
        });

    }
    else{
        //alert("Su mensaje a sido enviado")
        Swal.fire({
            icon: "success",
            title: "¡Enviado!",
            text: "Su mensaje ha sido enviado con éxito."
        });
    }
 
    }
 
document.addEventListener("DOMContentLoaded", () => { 
    const modal = document.getElementById('modal-saludo');
    const btn = document.getElementById('btnSaludo');

    const nombreGuardado = localStorage.getItem('nombreUsuario');
    const apellidoGuardado = localStorage.getItem('apellidoUsuario');
    const edadGuardada = localStorage.getItem('edadUsuario');

    if (nombreGuardado && apellidoGuardado && edadGuardada) {
        modal.classList.remove('active'); // <-- 🔥 CORRECCIÓN
        mostrarSaludo(nombreGuardado, apellidoGuardado, edadGuardada);
    } else {
        modal.classList.add('active');
    }

    btn.addEventListener('click', () => {
        const nombre = document.getElementById('nombreInput').value.trim();
        const apellido = document.getElementById('apellidoInput').value.trim();
        const edad = parseInt(document.getElementById('edadInput').value);

        if(!nombre || !apellido || isNaN(edad)){
            alert("Por favor completa todos los campos correctamente.");
            return;
        }

        localStorage.setItem('nombreUsuario', nombre);
        localStorage.setItem('apellidoUsuario', apellido);
        localStorage.setItem('edadUsuario', edad);

        mostrarSaludo(nombre, apellido, edad);
        modal.classList.remove('active');
    });

    function mostrarSaludo(nombre, apellido, edad) {
        let mensajeEdad = obtenerMensajeEdad(edad); // <-- ahora viene de edad.js
        
        const saludoDiv = document.createElement('div');
        saludoDiv.style.background = "rgba(108, 92, 231,0.1)";
        saludoDiv.style.padding = "15px 20px";
        saludoDiv.style.borderRadius = "12px";
        saludoDiv.style.textAlign = "center";
        saludoDiv.style.margin = "20px auto";
        saludoDiv.style.maxWidth = "600px";
        saludoDiv.style.boxShadow = "0 6px 18px rgba(0,0,0,0.5)";
        saludoDiv.innerHTML = `<strong>Hola ${nombre} ${apellido}!</strong> - ${mensajeEdad}`;

        if (!document.querySelector(".saludo-usuario")) {
            saludoDiv.classList.add("saludo-usuario");
            document.body.insertBefore(saludoDiv, document.querySelector('main'));
        }
    }
});
document.getElementById('miFormulario').addEventListener('submit', async (e) => {
    e.preventDefault(); 

    const nombre = document.getElementById('nombre').value;
    const mensaje = document.getElementById('mensaje').value;
    const respuestaDiv = document.getElementById('respuesta');

    try {
        const response = await fetch('/api/mensaje', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, mensaje })
        });

        const data = await response.json();
        respuestaDiv.style.color = "green";
        respuestaDiv.innerText = data.status;
    } catch (error) {
        respuestaDiv.style.color = "red";
        respuestaDiv.innerText = "Error al conectar con el servidor.";
    }
});
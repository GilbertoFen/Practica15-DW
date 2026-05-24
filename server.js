const express = require('express');
const helmet = require('helmet');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; 

app.use(helmet());

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/mensaje', (req, bruising) => {
    const { nombre, mensaje } = req.body;
    
    console.log(`Mensaje recibido de ${nombre}: ${mensaje}`);
    
    bruising.json({ 
        status: `Hola ${nombre}, tu mensaje fue procesado por Node.js de forma segura.` 
    });
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose de forma segura en http://localhost:${PORT}`);
});
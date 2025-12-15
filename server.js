const http = require('http');
const mongoose = require('mongoose');

const port = process.env.PORT || 3000;

// Recuperamos la "llave" de la base de datos desde las variables de entorno de Azure
const connectionString = process.env.AZURE_COSMOS_CONNECTIONSTRING;

// --- 1. CONFIGURACIÓN DE MONGOOSE (Base de Datos) ---
// Definimos cómo es un "Dato" (Schema)
const LogSchema = new mongoose.Schema({
  message: String,
  date: { type: Date, default: Date.now }
});
const Log = mongoose.model('Log', LogSchema);

// Intentamos conectar (solo si existe la variable, para evitar errores locales)
if (connectionString) {
  mongoose.connect(connectionString)
    .then(() => console.log('✅ Conectado a Cosmos DB'))
    .catch(err => console.error('❌ Error conectando a DB:', err));
} else {
  console.log('⚠️ No se encontró la cadena de conexión (AZURE_COSMOS_CONNECTIONSTRING)');
}

// --- 2. EL SERVIDOR WEB ---
const server = http.createServer(async (req, res) => {
  
  // API: Guardar datos (Backend)
  if (req.url === '/api/add' && req.method === 'POST') {
    try {
        const newLog = new Log({ message: 'Visita registrada desde la Web!' });
        await newLog.save(); 
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'Guardado correctamente en la BD' }));
    } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'Error al guardar', error: e.toString() }));
    }
    return;
  }

  // API: Leer datos (Backend)
  if (req.url === '/api/list') {
    try {
        // Busca los últimos 10 registros
        const logs = await Log.find().sort({ date: -1 }).limit(10); 
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(logs));
    } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify([]));
    }
    return;
  }

  // FRONTEND: Servir la página HTML
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Practica Final Azure</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; text-align: center; padding: 40px; background-color: #f0f2f5; }
          h1 { color: #0078d4; }
          button { padding: 15px 30px; font-size: 18px; cursor: pointer; background-color: #0078d4; color: white; border: none; border-radius: 5px; }
          button:hover { background-color: #005a9e; }
          ul { list-style: none; padding: 0; max-width: 600px; margin: 20px auto; text-align: left; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
          li { padding: 15px; border-bottom: 1px solid #eee; }
          li:last-child { border-bottom: none; }
          .timestamp { color: #888; font-size: 0.9em; margin-right: 10px; }
        </style>
      </head>
      <body>
        <h1>☁️ Front + Back + Base de Datos ☁️</h1>
        <p>Esta aplicación guarda cada clic directamente en <strong>Azure Cosmos DB</strong>.</p>
        
        <button onclick="registrarVisita()">💾 Registrar mi visita</button>
        
        <h3 id="status" style="height: 20px; color: green; margin-top: 20px;"></h3>
        
        <h3>Últimos registros en la Base de Datos:</h3>
        <ul id="lista">Cargando datos...</ul>

        <script>
          async function registrarVisita() {
            document.getElementById('status').innerText = 'Guardando...';
            const res = await fetch('/api/add', { method: 'POST' });
            const data = await res.json();
            document.getElementById('status').innerText = data.status;
            cargarLista(); // Recargar la lista al terminar
          }

          async function cargarLista() {
            const res = await fetch('/api/list');
            const data = await res.json();
            const lista = document.getElementById('lista');
            lista.innerHTML = '';
            if(data.length === 0) { lista.innerHTML = '<li style="text-align:center">Aún no hay datos. ¡Sé el primero!</li>'; return; }
            
            data.forEach(item => {
              const li = document.createElement('li');
              const date = new Date(item.date).toLocaleString();
              li.innerHTML = '<span class="timestamp">' + date + '</span> ' + item.message;
              lista.appendChild(li);
            });
          }
          // Cargar lista al entrar
          cargarLista();
        </script>
      </body>
    </html>
  `;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.end(html);
});

server.listen(port, () => {
  console.log(`Servidor escuchando en puerto ${port}`);
});
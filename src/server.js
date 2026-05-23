'use strict';

const { createApp } = require('./app');

const port = Number(process.env.PORT || 3000);
const app = createApp();

const server = app.listen(port, () => {
  console.log(`Servidor en ejecucion en el puerto ${port}`);
});

function shutdown(signal) {
  console.log(`Recibida senal ${signal}. Cerrando servidor...`);
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);


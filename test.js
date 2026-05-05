const http = require('http');
//Mercado Ramos Alma Angelina
const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/products',
    method: 'GET'
};

const req = http.request(options, (res) => {
    if (res.statusCode === 403 || res.statusCode === 401) {
        console.log("Test OK: La API protegió la ruta correctamente");
        process.exit(0); // Salir con éxito
    } else {
        console.log('Test falló');
        process.exit(1); // Salir con error
    }
});

req.on('error', () => {
    console.log("Error conexión");
    process.exit(1); // Salir con error
});

req.end();
const http = require('http');
const fs = require('fs');

const options = {
    hostname: 'localhost',
    port: 8888,
    path: '/api/config/pantallas',
    method: 'GET'
};

const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => { data += chunk; });
    res.on('end', () => {
        fs.writeFileSync('api_response_debug.json', data);
        console.log('Response saved to api_response_debug.json');
        process.exit(0);
    });
});

req.on('error', (e) => {
    console.error(`problem with request: ${e.message}`);
    process.exit(1);
});

req.end();

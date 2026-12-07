import http from 'node:http' //modules

http.createServer((req, res) =>{
    res.writeHead(200, { 'Content-type': 'text/plain' });
    res.end('Hello World! From node.js');  
}).listen(8080, () => console.log('Server is running on : http://localhost:8080'));
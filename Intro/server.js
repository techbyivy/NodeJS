import http from 'node:http'
http.createServer((req, res) => {
    res.WriteHead(200, {'content-type': 'text/plain'})
    res.end("Hello World from Node js")
}).listen(8080,()=>console.log("Server is running on http://localhost:8080"))
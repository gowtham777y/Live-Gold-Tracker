import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'
import { handleGET } from './utils/routeHandlers.js'
import { handlePOST } from './utils/routeHandlers.js'

const PORT = 8000

const server = http.createServer(async (req,res) => {
    const __dirname = import.meta.dirname
    if (!req.url.startsWith('/api')){
        return await serveStatic(req,res,__dirname)
    } else if (req.url === '/api/status'){
        res.statusCode = 200;
        res.end()
    } else if (req.url === '/api'){
        if (req.method === 'GET'){
            handleGET(req,res);
        } else if (req.method === 'POST'){
            handlePOST(req,res);
        }
    }
})

server.listen(PORT,()=>{
    console.log(`Server Started on port ${PORT}`)
})
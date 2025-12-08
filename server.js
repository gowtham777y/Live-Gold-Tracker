import http from 'node:http'
import { serveStatic } from './utils/serveStatic.js'

const PORT = 8000

const server = http.createServer(async (req,res) => {
    const __dirname = import.meta.dirname
    if (!req.url.startsWith('/api')){
        return await serveStatic(req,res,__dirname)
    } else if (req.url === '/api/status'){
        res.statusCode = 200;
        res.end()
    }
})

server.listen(PORT,()=>{
    console.log(`Server Started on port ${PORT}`)
})
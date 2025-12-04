import http from 'node:http'

const PORT = 8000

const server = http.createServer((req,res) => {
    console.log('Server Started')
})

server.listen(PORT,()=>{
    console.log(`Server Started on port ${PORT}`)
})
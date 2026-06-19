import { createServer } from "node:http"


// variavel server que recebe a função createServer que recebe uma função que recebe req e res como parametro
const server = createServer((req, res) => {
    res.end("ola mundo")
})


server.listen(3000,() => {
    console.log("ta rodando em http://localhost:3000")
}) 
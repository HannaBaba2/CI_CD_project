import express from "express"


const server = express()
const PORT =8000;


server.get('/',(req,res)=>{

    res.end("CI/CD applications");
})
server.listen(()=>{

    console.log(`Serveur demarré sur http://127.0.0.1:${PORT}`);
})
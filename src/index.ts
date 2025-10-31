//
import express from 'express'
import { Bootstrap } from './app.controller';
import { initSocket } from './socket.io';
const app = express()
const port = 3000
const server = app.listen(port,()=>{
    console.log('server is running on port ',port);
})
Bootstrap(app,express)
initSocket(server)
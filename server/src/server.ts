import 'dotenv/config'
import { createServer } from 'node:http'
import app from './app.js'
import { connectDB } from './config/db.js'
import { initializeRealtimeServer } from './socket.js'

const port = process.env.PORT || 3000

const startServer = async (): Promise<void> => {
    await connectDB()

    const httpServer = createServer(app)
    initializeRealtimeServer(httpServer)

    httpServer.listen(port, () => {
        console.log(`Server avviato su http://localhost:${port}`)
    })
}

startServer()
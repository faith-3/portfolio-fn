import 'dotenv/config'
import express from 'express'
import mongoose from 'mongoose'
import { Sequelize } from 'sequelize'

const app = express()
app.use(express.json())

const BASE_PORT = Number(process.env.PORT) || 4000
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/pfolio'
const SQL_STORAGE = process.env.SQLITE_PATH || 'pfolio.sqlite'

// MongoDB (Mongoose)
mongoose.connect(MONGO_URI).then(() => {
  console.log('Connected to MongoDB')
}).catch(err => {
  console.error('MongoDB connection error', err)
})

// Sequelize (SQLite in dev)
export const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: SQL_STORAGE,
  logging: false
})

app.get('/health', (_req, res) => {
  res.json({ ok: true })
})

async function startServer(port: number, attemptsLeft: number) {
  const server = app.listen(port, async () => {
    try {
      await sequelize.authenticate()
      console.log('Sequelize connected')
    } catch (e) {
      console.error('Sequelize connection failed', e)
    }
    console.log(`Server running on http://localhost:${port}`)
  })

  server.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      const nextPort = port + 1
      console.warn(`Port ${port} in use, retrying on ${nextPort}...`)
      setTimeout(() => startServer(nextPort, attemptsLeft - 1), 200)
    } else {
      console.error('Server failed to start', err)
      process.exit(1)
    }
  })
}

startServer(BASE_PORT, 10)


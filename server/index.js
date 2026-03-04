import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { initDatabase } from './db.js'
import obrasRouter from './routes/obras.js'
import tarefasRouter from './routes/tarefas.js'
import restricoesRouter from './routes/restricoes.js'
import riscosRouter from './routes/riscos.js'
import semanasRouter from './routes/semanas.js'
import equipeRouter from './routes/equipe.js'

const app = express()
const PORT = 3001

// Middleware
app.use(cors())
app.use(bodyParser.json())

// Inicializar banco de dados
initDatabase()

// Routes
app.use('/api/obras', obrasRouter)
app.use('/api/tarefas', tarefasRouter)
app.use('/api/restricoes', restricoesRouter)
app.use('/api/riscos', riscosRouter)
app.use('/api/semanas', semanasRouter)
app.use('/api/equipe', equipeRouter)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`✅ Servidor MENSURA OS 2.1 rodando em http://localhost:${PORT}`)
})

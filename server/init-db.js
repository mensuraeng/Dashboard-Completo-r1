/**
 * Script para inicializar o banco de dados
 * Executa: node server/init-db.js
 */

import { db, initDatabase } from './db.js'

initDatabase()

setTimeout(() => {
  console.log('✅ Banco de dados inicializado com sucesso!')
  db.close()
  process.exit(0)
}, 1000)

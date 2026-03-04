import express from 'express'
import { runAsync, getAsync, allAsync } from '../db.js'

const router = express.Router()

// GET todas as restrições
router.get('/', async (req, res) => {
  try {
    const { obra_id } = req.query
    let sql = `
      SELECT
        r.*,
        o.nome as obra_nome,
        t.nome as tarefa_nome,
        s.semana,
        e.nome as responsavel_nome,
        CASE
          WHEN r.data_limite_remocao < datetime('now') AND r.removida = 0 THEN 1
          ELSE 0
        END as vencida
      FROM restricoes r
      LEFT JOIN obras o ON r.obra_id = o.id
      LEFT JOIN tarefas t ON r.tarefa_id = t.id
      LEFT JOIN semanas_lean s ON r.semana_id = s.id
      LEFT JOIN equipe e ON r.responsavel_remocao_id = e.id
      WHERE 1=1
    `
    const params = []

    if (obra_id) {
      sql += ' AND r.obra_id = ?'
      params.push(obra_id)
    }

    sql += ' ORDER BY r.data_limite_remocao ASC'
    const restricoes = await allAsync(sql, params)
    res.json(restricoes)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET restrições abertas (vencidas e em aberto)
router.get('/alerta/vencidas', async (req, res) => {
  try {
    const restricoes = await allAsync(`
      SELECT
        r.*,
        o.nome as obra_nome,
        t.nome as tarefa_nome,
        e.nome as responsavel_nome
      FROM restricoes r
      LEFT JOIN obras o ON r.obra_id = o.id
      LEFT JOIN tarefas t ON r.tarefa_id = t.id
      LEFT JOIN equipe e ON r.responsavel_remocao_id = e.id
      WHERE r.data_limite_remocao < datetime('now')
        AND r.removida = 0
      ORDER BY r.data_limite_remocao ASC
    `)
    res.json(restricoes)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST criar restrição
router.post('/', async (req, res) => {
  try {
    const {
      nome,
      obra_id,
      tarefa_id,
      semana_id,
      tipo,
      descricao,
      responsavel_remocao_id,
      data_limite_remocao
    } = req.body

    const result = await runAsync(`
      INSERT INTO restricoes
      (nome, obra_id, tarefa_id, semana_id, tipo, descricao, responsavel_remocao_id, data_limite_remocao)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [nome, obra_id, tarefa_id, semana_id, tipo, descricao, responsavel_remocao_id, data_limite_remocao])

    res.status(201).json({ id: result.id, message: 'Restrição criada' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT atualizar restrição
router.put('/:id', async (req, res) => {
  try {
    const { nome, tipo, descricao, responsavel_remocao_id, data_limite_remocao, removida, status } = req.body

    const result = await runAsync(`
      UPDATE restricoes
      SET nome = ?, tipo = ?, descricao = ?, responsavel_remocao_id = ?,
          data_limite_remocao = ?, removida = ?, status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [nome, tipo, descricao, responsavel_remocao_id, data_limite_remocao, removida || 0, status, req.params.id])

    res.json({ message: 'Restrição atualizada', changes: result.changes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

import express from 'express'
import { runAsync, getAsync, allAsync } from '../db.js'

const router = express.Router()

// GET todos os riscos
router.get('/', async (req, res) => {
  try {
    const { obra_id } = req.query
    let sql = `
      SELECT
        r.*,
        o.nome as obra_nome,
        e.nome as responsavel_nome,
        CASE
          WHEN r.status != 'Encerrado' THEN r.score
          ELSE 0
        END as score_aberto,
        CASE
          WHEN r.data_alvo < datetime('now') AND r.status != 'Encerrado' THEN 1
          ELSE 0
        END as vencido
      FROM riscos r
      LEFT JOIN obras o ON r.obra_id = o.id
      LEFT JOIN equipe e ON r.responsavel_id = e.id
      WHERE 1=1
    `
    const params = []

    if (obra_id) {
      sql += ' AND r.obra_id = ?'
      params.push(obra_id)
    }

    sql += ' ORDER BY r.score DESC'
    const riscos = await allAsync(sql, params)
    res.json(riscos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET riscos críticos (score >= 15)
router.get('/alerta/criticos', async (req, res) => {
  try {
    const riscos = await allAsync(`
      SELECT
        r.*,
        o.nome as obra_nome,
        e.nome as responsavel_nome
      FROM riscos r
      LEFT JOIN obras o ON r.obra_id = o.id
      LEFT JOIN equipe e ON r.responsavel_id = e.id
      WHERE r.score >= 15 AND r.status != 'Encerrado'
      ORDER BY r.score DESC
    `)
    res.json(riscos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET riscos vencidos (data alvo passou)
router.get('/alerta/vencidos', async (req, res) => {
  try {
    const riscos = await allAsync(`
      SELECT
        r.*,
        o.nome as obra_nome,
        e.nome as responsavel_nome
      FROM riscos r
      LEFT JOIN obras o ON r.obra_id = o.id
      LEFT JOIN equipe e ON r.responsavel_id = e.id
      WHERE r.data_alvo < datetime('now') AND r.status != 'Encerrado'
      ORDER BY r.data_alvo ASC
    `)
    res.json(riscos)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST criar risco
router.post('/', async (req, res) => {
  try {
    const {
      nome,
      obra_id,
      categoria,
      tipo,
      descricao,
      causa_potencial,
      consequencia,
      probabilidade,
      impacto,
      responsavel_id,
      data_alvo
    } = req.body

    const result = await runAsync(`
      INSERT INTO riscos
      (nome, obra_id, categoria, tipo, descricao, causa_potencial, consequencia,
       probabilidade, impacto, responsavel_id, data_alvo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [nome, obra_id, categoria, tipo, descricao, causa_potencial, consequencia,
        probabilidade, impacto, responsavel_id, data_alvo])

    res.status(201).json({ id: result.id, message: 'Risco criado' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT atualizar risco
router.put('/:id', async (req, res) => {
  try {
    const {
      nome,
      categoria,
      tipo,
      descricao,
      causa_potencial,
      consequencia,
      probabilidade,
      impacto,
      status,
      estrategia_resposta,
      responsavel_id,
      data_alvo
    } = req.body

    const result = await runAsync(`
      UPDATE riscos
      SET nome = ?, categoria = ?, tipo = ?, descricao = ?, causa_potencial = ?,
          consequencia = ?, probabilidade = ?, impacto = ?, status = ?,
          estrategia_resposta = ?, responsavel_id = ?, data_alvo = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [nome, categoria, tipo, descricao, causa_potencial, consequencia,
        probabilidade, impacto, status, estrategia_resposta, responsavel_id, data_alvo, req.params.id])

    res.json({ message: 'Risco atualizado', changes: result.changes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

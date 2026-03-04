import express from 'express'
import { runAsync, getAsync, allAsync } from '../db.js'

const router = express.Router()

// GET toda equipe
router.get('/', async (req, res) => {
  try {
    const equipe = await allAsync(`
      SELECT
        e.*,
        (SELECT AVG(ppc) FROM semanas_lean WHERE engenheiro_id = e.id) as ppc_medio,
        (SELECT AVG(irr) FROM semanas_lean WHERE engenheiro_id = e.id) as irr_medio,
        (SELECT MAX(iao_semana) FROM semanas_lean WHERE engenheiro_id = e.id) as iao_atual,
        (SELECT faixa FROM semanas_lean WHERE engenheiro_id = e.id ORDER BY created_at DESC LIMIT 1) as faixa_atual,
        (SELECT COUNT(*) FROM obras WHERE engenheiro_responsavel_id = e.id) as obras_responsavel
      FROM equipe e
      ORDER BY e.nome ASC
    `)
    res.json(equipe)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET engenheiro por ID
router.get('/:id', async (req, res) => {
  try {
    const engenheiro = await getAsync(`
      SELECT
        e.*,
        (SELECT AVG(ppc) FROM semanas_lean WHERE engenheiro_id = e.id) as ppc_medio,
        (SELECT AVG(irr) FROM semanas_lean WHERE engenheiro_id = e.id) as irr_medio,
        (SELECT MAX(iao_semana) FROM semanas_lean WHERE engenheiro_id = e.id) as iao_atual,
        (SELECT faixa FROM semanas_lean WHERE engenheiro_id = e.id ORDER BY created_at DESC LIMIT 1) as faixa_atual
      FROM equipe e
      WHERE e.id = ?
    `, [req.params.id])
    res.json(engenheiro)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET engenheiros em alerta (faixa vermelha)
router.get('/alerta/desempenho', async (req, res) => {
  try {
    const engenheiros = await allAsync(`
      SELECT DISTINCT
        e.*,
        (SELECT AVG(ppc) FROM semanas_lean WHERE engenheiro_id = e.id) as ppc_medio,
        (SELECT AVG(irr) FROM semanas_lean WHERE engenheiro_id = e.id) as irr_medio,
        (SELECT MAX(iao_semana) FROM semanas_lean WHERE engenheiro_id = e.id) as iao_atual,
        (SELECT faixa FROM semanas_lean WHERE engenheiro_id = e.id ORDER BY created_at DESC LIMIT 1) as faixa_atual
      FROM equipe e
      JOIN semanas_lean s ON e.id = s.engenheiro_id
      WHERE s.faixa = 'Vermelho'
      ORDER BY s.iao_semana ASC
    `)
    res.json(engenheiros)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST criar engenheiro
router.post('/', async (req, res) => {
  try {
    const { nome, cargo } = req.body

    const result = await runAsync(`
      INSERT INTO equipe (nome, cargo)
      VALUES (?, ?)
    `, [nome, cargo])

    res.status(201).json({ id: result.id, message: 'Engenheiro criado' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT atualizar engenheiro
router.put('/:id', async (req, res) => {
  try {
    const { nome, cargo } = req.body

    const result = await runAsync(`
      UPDATE equipe
      SET nome = ?, cargo = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [nome, cargo, req.params.id])

    res.json({ message: 'Engenheiro atualizado', changes: result.changes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

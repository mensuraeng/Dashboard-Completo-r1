import express from 'express'
import { runAsync, getAsync, allAsync } from '../db.js'

const router = express.Router()

// GET todas as obras
router.get('/', async (req, res) => {
  try {
    const obras = await allAsync(`
      SELECT
        o.*,
        e.nome as engenheiro_nome,
        (SELECT MAX(score) FROM riscos WHERE obra_id = o.id AND status != 'Encerrado') as risco_global,
        (SELECT ppc FROM semanas_lean WHERE obra_id = o.id ORDER BY created_at DESC LIMIT 1) as ppc_atual,
        (SELECT irr FROM semanas_lean WHERE obra_id = o.id ORDER BY created_at DESC LIMIT 1) as irr_atual,
        (SELECT iao_semana FROM semanas_lean WHERE obra_id = o.id ORDER BY created_at DESC LIMIT 1) as iao_atual
      FROM obras o
      LEFT JOIN equipe e ON o.engenheiro_responsavel_id = e.id
      ORDER BY o.created_at DESC
    `)
    res.json(obras)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET obra por ID
router.get('/:id', async (req, res) => {
  try {
    const obra = await getAsync(`
      SELECT
        o.*,
        e.nome as engenheiro_nome,
        (SELECT COUNT(*) FROM tarefas WHERE obra_id = o.id) as total_tarefas,
        (SELECT COUNT(*) FROM tarefas WHERE obra_id = o.id AND status = 'Concluída') as tarefas_concluidas,
        (SELECT COUNT(*) FROM restricoes WHERE obra_id = o.id AND removida = 0) as restricoes_abertas,
        (SELECT COUNT(*) FROM riscos WHERE obra_id = o.id AND status != 'Encerrado') as riscos_abertos
      FROM obras o
      LEFT JOIN equipe e ON o.engenheiro_responsavel_id = e.id
      WHERE o.id = ?
    `, [req.params.id])
    res.json(obra)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST criar nova obra
router.post('/', async (req, res) => {
  try {
    const { nome, cliente, tipo, valor_contrato, data_inicio, data_fim_baseline, engenheiro_responsavel_id } = req.body
    const result = await runAsync(`
      INSERT INTO obras (nome, cliente, tipo, valor_contrato, data_inicio, data_fim_baseline, engenheiro_responsavel_id)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [nome, cliente, tipo, valor_contrato, data_inicio, data_fim_baseline, engenheiro_responsavel_id])

    res.status(201).json({ id: result.id, message: 'Obra criada com sucesso' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT atualizar obra
router.put('/:id', async (req, res) => {
  try {
    const { nome, cliente, tipo, valor_contrato, data_inicio, data_fim_baseline, status, percentual_fisico } = req.body
    const result = await runAsync(`
      UPDATE obras
      SET nome = ?, cliente = ?, tipo = ?, valor_contrato = ?,
          data_inicio = ?, data_fim_baseline = ?, status = ?, percentual_fisico = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [nome, cliente, tipo, valor_contrato, data_inicio, data_fim_baseline, status, percentual_fisico, req.params.id])

    res.json({ message: 'Obra atualizada', changes: result.changes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

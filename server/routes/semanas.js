import express from 'express'
import { runAsync, getAsync, allAsync } from '../db.js'

const router = express.Router()

// GET todas as semanas lean
router.get('/', async (req, res) => {
  try {
    const { obra_id } = req.query
    let sql = `
      SELECT
        s.*,
        o.nome as obra_nome,
        e.nome as engenheiro_nome,
        (SELECT COUNT(*) FROM tarefas WHERE semana_execucao_id = s.id AND status = 'Concluída') as tarefas_concluidas,
        (SELECT COUNT(*) FROM tarefas WHERE semana_execucao_id = s.id) as total_tarefas
      FROM semanas_lean s
      LEFT JOIN obras o ON s.obra_id = o.id
      LEFT JOIN equipe e ON s.engenheiro_id = e.id
      WHERE 1=1
    `
    const params = []

    if (obra_id) {
      sql += ' AND s.obra_id = ?'
      params.push(obra_id)
    }

    sql += ' ORDER BY s.semana DESC'
    const semanas = await allAsync(sql, params)
    res.json(semanas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET semana por ID
router.get('/:id', async (req, res) => {
  try {
    const semana = await getAsync(`
      SELECT
        s.*,
        o.nome as obra_nome,
        e.nome as engenheiro_nome,
        (SELECT COUNT(*) FROM tarefas WHERE semana_execucao_id = s.id AND status = 'Concluída') as tarefas_concluidas,
        (SELECT COUNT(*) FROM tarefas WHERE semana_execucao_id = s.id) as total_tarefas
      FROM semanas_lean s
      LEFT JOIN obras o ON s.obra_id = o.id
      LEFT JOIN equipe e ON s.engenheiro_id = e.id
      WHERE s.id = ?
    `, [req.params.id])
    res.json(semana)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST criar/atualizar semana lean
router.post('/', async (req, res) => {
  try {
    const { semana, obra_id, engenheiro_id, ppc, irr } = req.body

    // Verificar se já existe
    const existe = await getAsync(
      'SELECT id FROM semanas_lean WHERE semana = ? AND obra_id = ? AND engenheiro_id = ?',
      [semana, obra_id, engenheiro_id]
    )

    if (existe) {
      // Atualizar
      await runAsync(`
        UPDATE semanas_lean
        SET ppc = ?, irr = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `, [ppc, irr, existe.id])
      res.json({ id: existe.id, message: 'Semana atualizada' })
    } else {
      // Criar
      const result = await runAsync(`
        INSERT INTO semanas_lean (semana, obra_id, engenheiro_id, ppc, irr)
        VALUES (?, ?, ?, ?, ?)
      `, [semana, obra_id, engenheiro_id, ppc, irr])
      res.status(201).json({ id: result.id, message: 'Semana criada' })
    }
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT atualizar semana lean (cálculos)
router.put('/:id', async (req, res) => {
  try {
    const {
      ppc,
      irr,
      restricoes_vencidas,
      criticas_atrasadas,
      decisoes_escalonadas,
      pct_decisoes_sem_escalonamento,
      iao_semana,
      faixa
    } = req.body

    const result = await runAsync(`
      UPDATE semanas_lean
      SET ppc = ?, irr = ?, restricoes_vencidas = ?, criticas_atrasadas = ?,
          decisoes_escalonadas = ?, pct_decisoes_sem_escalonamento = ?,
          iao_semana = ?, faixa = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      ppc, irr, restricoes_vencidas, criticas_atrasadas,
      decisoes_escalonadas, pct_decisoes_sem_escalonamento,
      iao_semana, faixa, req.params.id
    ])

    res.json({ message: 'Semana atualizada', changes: result.changes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

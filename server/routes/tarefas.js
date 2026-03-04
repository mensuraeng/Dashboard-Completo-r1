import express from 'express'
import { runAsync, getAsync, allAsync } from '../db.js'
import { gerarLookAhead, gerarSemanaLean } from '../automations.js'

const router = express.Router()

// GET todas as tarefas
router.get('/', async (req, res) => {
  try {
    const { obra_id } = req.query
    let sql = `
      SELECT
        t.*,
        o.nome as obra_nome,
        e.nome as responsavel_nome,
        sl.semana as semana_execucao,
        CASE
          WHEN t.fim_baseline < datetime('now') AND t.status != 'Concluída' THEN 1
          ELSE 0
        END as atrasada
      FROM tarefas t
      LEFT JOIN obras o ON t.obra_id = o.id
      LEFT JOIN equipe e ON t.responsavel_id = e.id
      LEFT JOIN semanas_lean sl ON t.semana_execucao_id = sl.id
      WHERE 1=1
    `
    const params = []

    if (obra_id) {
      sql += ' AND t.obra_id = ?'
      params.push(obra_id)
    }

    sql += ' ORDER BY t.fim_baseline ASC'
    const tarefas = await allAsync(sql, params)
    res.json(tarefas)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// GET tarefa por ID
router.get('/:id', async (req, res) => {
  try {
    const tarefa = await getAsync(`
      SELECT
        t.*,
        o.nome as obra_nome,
        e.nome as responsavel_nome,
        sl.semana as semana_execucao
      FROM tarefas t
      LEFT JOIN obras o ON t.obra_id = o.id
      LEFT JOIN equipe e ON t.responsavel_id = e.id
      LEFT JOIN semanas_lean sl ON t.semana_execucao_id = sl.id
      WHERE t.id = ?
    `, [req.params.id])
    res.json(tarefa)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// POST criar nova tarefa + AUTOMAÇÕES
router.post('/', async (req, res) => {
  try {
    const {
      nome,
      obra_id,
      sistema,
      etapa,
      responsavel_id,
      critica,
      restricao,
      inicio_baseline,
      fim_baseline,
      semana_execucao_id
    } = req.body

    const result = await runAsync(`
      INSERT INTO tarefas
      (nome, obra_id, sistema, etapa, responsavel_id, critica, restricao, inicio_baseline, fim_baseline, semana_execucao_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [nome, obra_id, sistema, etapa, responsavel_id, critica || 0, restricao || 0, inicio_baseline, fim_baseline, semana_execucao_id])

    const tarefa_id = result.id

    // ─── AUTOMAÇÕES ─────────────────────────────────────────────────

    // 1️⃣ Se tem restrição, criar Look Ahead automaticamente
    if (restricao) {
      await gerarLookAhead(tarefa_id, obra_id, semana_execucao_id)
    }

    // 2️⃣ Atualizar/criar Semana Lean baseado na semana de execução
    if (semana_execucao_id) {
      await gerarSemanaLean(semana_execucao_id)
    }

    res.status(201).json({ id: tarefa_id, message: 'Tarefa criada com sucesso. Automações executadas!' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// PUT atualizar tarefa + AUTOMAÇÕES
router.put('/:id', async (req, res) => {
  try {
    const {
      nome,
      sistema,
      etapa,
      responsavel_id,
      status,
      critica,
      restricao,
      inicio_baseline,
      fim_baseline,
      inicio_real,
      fim_real,
      semana_execucao_id,
      percentual_concluido
    } = req.body

    const tarefa_anterior = await getAsync('SELECT * FROM tarefas WHERE id = ?', [req.params.id])

    const result = await runAsync(`
      UPDATE tarefas
      SET nome = ?, sistema = ?, etapa = ?, responsavel_id = ?, status = ?,
          critica = ?, restricao = ?, inicio_baseline = ?, fim_baseline = ?,
          inicio_real = ?, fim_real = ?, semana_execucao_id = ?, percentual_concluido = ?,
          updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      nome, sistema, etapa, responsavel_id, status,
      critica || 0, restricao || 0, inicio_baseline, fim_baseline,
      inicio_real, fim_real, semana_execucao_id, percentual_concluido,
      req.params.id
    ])

    // ─── AUTOMAÇÕES ─────────────────────────────────────────────────

    // 1️⃣ Se restricao mudou de false para true, criar Look Ahead
    if (!tarefa_anterior.restricao && restricao) {
      const tarefa = await getAsync('SELECT obra_id FROM tarefas WHERE id = ?', [req.params.id])
      await gerarLookAhead(req.params.id, tarefa.obra_id, semana_execucao_id)
    }

    // 2️⃣ Atualizar Semana Lean se semana_execucao_id mudou
    if (semana_execucao_id && semana_execucao_id !== tarefa_anterior.semana_execucao_id) {
      await gerarSemanaLean(semana_execucao_id)
    }

    res.json({ message: 'Tarefa atualizada', changes: result.changes })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

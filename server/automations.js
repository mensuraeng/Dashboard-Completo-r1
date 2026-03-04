import { runAsync, getAsync, allAsync } from './db.js'

/**
 * ─── AUTOMAÇÃO 1: Gerar Look Ahead automaticamente ───────────────────────
 * Quando tarefa tem restricao = true, criar uma entrada no Look Ahead
 */
export async function gerarLookAhead(tarefa_id, obra_id, semana_id) {
  try {
    const tarefa = await getAsync('SELECT nome FROM tarefas WHERE id = ?', [tarefa_id])

    if (!tarefa) return

    // Verificar se já existe
    const existe = await getAsync(
      'SELECT id FROM restricoes WHERE tarefa_id = ? AND tipo = ?',
      [tarefa_id, 'Projeto']
    )

    if (!existe) {
      await runAsync(`
        INSERT INTO restricoes
        (nome, obra_id, tarefa_id, semana_id, tipo, status)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [`Restrição de Projeto: ${tarefa.nome}`, obra_id, tarefa_id, semana_id, 'Projeto', 'Aberta'])

      console.log(`✅ Look Ahead criado automaticamente para tarefa ${tarefa_id}`)
    }
  } catch (error) {
    console.error('❌ Erro ao gerar Look Ahead:', error)
  }
}

/**
 * ─── AUTOMAÇÃO 2: Gerar/atualizar Semana Lean e calcular KPIs ─────────────
 * Quando tarefa é adicionada a uma semana, atualizar PPC, IRR, IAO
 */
export async function gerarSemanaLean(semana_id) {
  try {
    // 1️⃣ Buscar dados da semana
    const semana = await getAsync(`
      SELECT
        s.*,
        o.id as obra_id
      FROM semanas_lean s
      JOIN obras o ON s.obra_id = o.id
      WHERE s.id = ?
    `, [semana_id])

    if (!semana) return

    // 2️⃣ CALCULAR PPC (Percent Plan Complete)
    // PPC = (Tarefas Concluídas / Total de Tarefas Planejadas) * 100
    const tarefasRow = await getAsync(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'Concluída' THEN 1 ELSE 0 END) as concluidas
      FROM tarefas
      WHERE semana_execucao_id = ?
    `, [semana_id])

    const total_tarefas = tarefasRow.total || 1
    const tarefas_concluidas = tarefasRow.concluidas || 0
    const ppc = (tarefas_concluidas / total_tarefas) * 100

    // 3️⃣ CALCULAR IRR (Internal Rework Rate / Índice de Remoção de Restrições)
    // IRR = (Restrições Removidas / Total Restrições da Semana) * 100
    const restricoesRow = await getAsync(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN removida = 1 THEN 1 ELSE 0 END) as removidas
      FROM restricoes
      WHERE semana_id = ?
    `, [semana_id])

    const total_restricoes = restricoesRow.total || 1
    const restricoes_removidas = restricoesRow.removidas || 0
    const irr = (restricoes_removidas / total_restricoes) * 100

    // 4️⃣ CONTAR métricas de alerta
    const restricoes_vencidas = await getAsync(`
      SELECT COUNT(*) as count
      FROM restricoes
      WHERE semana_id = ? AND removida = 0 AND data_limite_remocao < datetime('now')
    `, [semana_id])

    const criticas_atrasadas = await getAsync(`
      SELECT COUNT(*) as count
      FROM tarefas
      WHERE semana_execucao_id = ? AND critica = 1 AND status != 'Concluída' AND fim_baseline < datetime('now')
    `, [semana_id])

    const atas_semana = await allAsync(`
      SELECT COUNT(*) as count
      FROM atas
      WHERE obra_id = ? AND DATE(data_reuniao) >= DATE('now', '-7 days')
    `, [semana.obra_id])

    const decisoes_escalonadas = await getAsync(`
      SELECT COUNT(*) as count
      FROM atas
      WHERE obra_id = ? AND escalonada_diretor = 1 AND DATE(data_reuniao) >= DATE('now', '-7 days')
    `, [semana.obra_id])

    const pct_decisoes_sem_escalonamento = atas_semana[0].count > 0
      ? ((atas_semana[0].count - decisoes_escalonadas.count) / atas_semana[0].count) * 100
      : 100

    // 5️⃣ CALCULAR IAO (Índice de Autonomia Operacional)
    // IAO = PPC(0.30) + IRR(0.25) + %DecSemEsc(0.20) + CríticasNoPrazo(0.15) + RiscoTratado(0.10)
    const criticas_no_prazo_score = criticas_atrasadas.count === 0 ? 100 : 60
    const riscos_vencidos = await getAsync(`
      SELECT COUNT(*) as count FROM riscos
      WHERE obra_id = ? AND data_alvo < datetime('now') AND status != 'Encerrado'
    `, [semana.obra_id])

    const riscos_tratados_score = riscos_vencidos.count === 0 ? 100 : 60

    const iao_semana = (
      (ppc / 100) * 0.30 +
      (irr / 100) * 0.25 +
      (pct_decisoes_sem_escalonamento / 100) * 0.20 +
      (criticas_no_prazo_score / 100) * 0.15 +
      (riscos_tratados_score / 100) * 0.10
    ) * 100

    // 6️⃣ Determinar FAIXA
    let faixa = 'Verde'
    if (iao_semana >= 80) faixa = 'Verde'
    else if (iao_semana >= 65) faixa = 'Amarelo'
    else faixa = 'Vermelho'

    // 7️⃣ ATUALIZAR Semana Lean
    await runAsync(`
      UPDATE semanas_lean
      SET ppc = ?, irr = ?, restricoes_vencidas = ?, criticas_atrasadas = ?,
          decisoes_escalonadas = ?, pct_decisoes_sem_escalonamento = ?,
          iao_semana = ?, faixa = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `, [
      ppc.toFixed(2),
      irr.toFixed(2),
      restricoes_vencidas.count,
      criticas_atrasadas.count,
      decisoes_escalonadas.count,
      pct_decisoes_sem_escalonamento.toFixed(2),
      iao_semana.toFixed(2),
      faixa,
      semana_id
    ])

    console.log(`✅ Semana Lean ${semana.semana} atualizada: PPC=${ppc.toFixed(1)}% IRR=${irr.toFixed(1)}% IAO=${iao_semana.toFixed(1)}%`)

    return { ppc, irr, iao_semana, faixa }
  } catch (error) {
    console.error('❌ Erro ao gerar Semana Lean:', error)
  }
}

/**
 * ─── AUTOMAÇÃO 3: Gerar Riscos (futuro) ──────────────────────────────────
 * Quando tarefa é crítica e tem baseline longo, sugerir risco de atraso
 */
export async function gerarRiscos(tarefa_id, obra_id) {
  try {
    const tarefa = await getAsync(`
      SELECT nome, fim_baseline, inicio_baseline FROM tarefas WHERE id = ?
    `, [tarefa_id])

    if (!tarefa || !tarefa.fim_baseline || !tarefa.inicio_baseline) return

    // Verificar se tarefa é crítica ou tem duração > 30 dias
    const duracao = new Date(tarefa.fim_baseline) - new Date(tarefa.inicio_baseline)
    const dias = duracao / (1000 * 60 * 60 * 24)

    if (dias > 30) {
      // Criar risco automático
      const existe = await getAsync(
        'SELECT id FROM riscos WHERE nome LIKE ? AND obra_id = ?',
        [`%${tarefa.nome}%`, obra_id]
      )

      if (!existe) {
        await runAsync(`
          INSERT INTO riscos
          (nome, obra_id, categoria, tipo, descricao, probabilidade, impacto, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          `Risco de atraso: ${tarefa.nome}`,
          obra_id,
          'Projeto',
          'Ameaça',
          `Tarefa com duração longa (${dias.toFixed(0)} dias)`,
          2,
          3,
          'Aberto'
        ])

        console.log(`✅ Risco gerado automaticamente para tarefa ${tarefa_id}`)
      }
    }
  } catch (error) {
    console.error('❌ Erro ao gerar Riscos:', error)
  }
}

/**
 * ─── Recalcular KPIs de Obra ─────────────────────────────────────────────
 * Atualizar percentual físico e KPIs agregados da obra
 */
export async function recalcularObra(obra_id) {
  try {
    // PPC atual da obra = última semana lean da obra
    const semana_atual = await getAsync(`
      SELECT ppc, irr, iao_semana
      FROM semanas_lean
      WHERE obra_id = ?
      ORDER BY created_at DESC
      LIMIT 1
    `, [obra_id])

    if (semana_atual) {
      await runAsync(`
        UPDATE obras
        SET percentual_fisico = ?, updated_at = CURRENT_TIMESTAMP
        WHERE id = ?
      `, [semana_atual.ppc, obra_id])
    }

    console.log(`✅ Obra ${obra_id} recalculada`)
  } catch (error) {
    console.error('❌ Erro ao recalcular Obra:', error)
  }
}

/**
 * ─── Automatização de Alertas ─────────────────────────────────────────────
 * Gatilhos para criar "Intervenção Diretoria"
 */
export async function verificarAlertas(obra_id) {
  try {
    const semana = await getAsync(`
      SELECT * FROM semanas_lean WHERE obra_id = ? ORDER BY created_at DESC LIMIT 1
    `, [obra_id])

    if (!semana) return

    // Gatilho 1: PPC < 80
    // Gatilho 2: IRR < 70
    // Gatilho 3: 3+ críticas atrasadas
    if (semana.ppc < 80 || semana.irr < 70 || semana.criticas_atrasadas >= 3) {
      console.log(`🚨 ALERTA OBRA ${obra_id}: Necessária intervenção da diretoria!`)
      console.log(`   PPC: ${semana.ppc}% | IRR: ${semana.irr}% | Críticas: ${semana.criticas_atrasadas}`)

      // Aqui poderia disparar email, Slack, criar tarefa, etc.
    }

    // Gatilho 4: Risco Global >= 15
    const risco_global = await getAsync(`
      SELECT MAX(score) as max_score FROM riscos
      WHERE obra_id = ? AND status != 'Encerrado'
    `, [obra_id])

    if (risco_global.max_score >= 15) {
      console.log(`🚨 RISCO CRÍTICO OBRA ${obra_id}: Score = ${risco_global.max_score}`)
    }
  } catch (error) {
    console.error('❌ Erro ao verificar alertas:', error)
  }
}

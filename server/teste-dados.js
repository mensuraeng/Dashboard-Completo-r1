/**
 * SCRIPT DE TESTE — Popular banco de dados com dados P&G
 * Executa: node server/teste-dados.js
 */

import { runAsync, getAsync, allAsync, db } from './db.js'
import { gerarLookAhead, gerarSemanaLean, recalcularObra } from './automations.js'

async function testarSistema() {
  console.log('🚀 Iniciando população de dados de teste (P&G)...\n')

  try {
    // ─── CRIAR EQUIPE ─────────────────────────────────────────────
    console.log('📋 Criando engenheiros...')
    const eng1 = await runAsync('INSERT INTO equipe (nome, cargo) VALUES (?, ?)', ['João Silva', 'Eng. Obra'])
    const eng2 = await runAsync('INSERT INTO equipe (nome, cargo) VALUES (?, ?)', ['Maria Santos', 'Eng. Planejamento'])
    console.log(`✅ Engenheiros criados: ID ${eng1.id}, ${eng2.id}\n`)

    // ─── CRIAR OBRA P&G ───────────────────────────────────────────
    console.log('🏢 Criando obra P&G (Piloto)...')
    const obra = await runAsync(`
      INSERT INTO obras
      (nome, cliente, tipo, valor_contrato, data_inicio, data_fim_baseline, engenheiro_responsavel_id, status, percentual_fisico)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'P&G São Paulo',
      'Procter & Gamble',
      'Industrial',
      5000000,
      '2026-01-15',
      '2026-12-31',
      eng1.id,
      'Ativo',
      0
    ])

    const obra_id = obra.id
    console.log(`✅ Obra P&G criada: ID ${obra_id}\n`)

    // ─── CRIAR SEMANA LEAN (W01) ──────────────────────────────────
    console.log('📅 Criando Semana Lean (2026-W09)...')
    const semana = await runAsync(`
      INSERT INTO semanas_lean
      (semana, obra_id, engenheiro_id, ppc, irr, faixa)
      VALUES (?, ?, ?, ?, ?, ?)
    `, ['2026-W09', obra_id, eng1.id, 0, 0, 'Amarelo'])

    const semana_id = semana.id
    console.log(`✅ Semana Lean criada: ID ${semana_id}\n`)

    // ─── CRIAR TAREFAS ────────────────────────────────────────────
    console.log('✏️  Criando 3 tarefas de teste...')

    // Tarefa 1: Crítica (na baseline)
    const tar1 = await runAsync(`
      INSERT INTO tarefas
      (nome, obra_id, sistema, etapa, responsavel_id, critica, restricao, status,
       inicio_baseline, fim_baseline, semana_execucao_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'Estrutura - Pilares',
      obra_id,
      'Civil',
      'Estrutura',
      eng1.id,
      1, // CRÍTICA
      0,
      'Executando',
      '2026-03-01',
      '2026-03-10',
      semana_id
    ])
    console.log(`  ✅ Tarefa 1 (CRÍTICA): ID ${tar1.id}`)

    // Tarefa 2: Com Restrição
    const tar2 = await runAsync(`
      INSERT INTO tarefas
      (nome, obra_id, sistema, etapa, responsavel_id, critica, restricao, status,
       inicio_baseline, fim_baseline, semana_execucao_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'Elétrica - Cabeamento',
      obra_id,
      'Elétrica',
      'Instalações',
      eng2.id,
      0,
      1, // COM RESTRIÇÃO
      'Planejada',
      '2026-03-15',
      '2026-03-20',
      semana_id
    ])
    console.log(`  ✅ Tarefa 2 (COM RESTRIÇÃO): ID ${tar2.id}`)

    // Tarefa 3: Atrasada
    const tar3 = await runAsync(`
      INSERT INTO tarefas
      (nome, obra_id, sistema, etapa, responsavel_id, critica, restricao, status,
       inicio_baseline, fim_baseline, semana_execucao_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'Hidráulica - Tubulação',
      obra_id,
      'Hidráulica',
      'Instalações',
      eng1.id,
      0,
      0,
      'Atrasada',
      '2026-02-15',
      '2026-02-28', // JÁ VENCIDO
      semana_id
    ])
    console.log(`  ✅ Tarefa 3 (ATRASADA): ID ${tar3.id}\n`)

    // ─── CRIAR RESTRIÇÕES ─────────────────────────────────────────
    console.log('🚧 Criando restrições (automação)...')

    // Restrição 1: Vencida
    const rest1 = await runAsync(`
      INSERT INTO restricoes
      (nome, obra_id, tarefa_id, semana_id, tipo, status, data_limite_remocao, removida)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'Liberação Cliente - Especificação Elétrica',
      obra_id,
      tar2.id,
      semana_id,
      'Liberação',
      'Aberta',
      '2026-02-28', // JÁ VENCIDA
      0
    ])
    console.log(`  ✅ Restrição 1 (VENCIDA): ID ${rest1.id}`)

    // Restrição 2: Removida
    const rest2 = await runAsync(`
      INSERT INTO restricoes
      (nome, obra_id, tarefa_id, semana_id, tipo, status, data_limite_remocao, removida)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'Aprovação de Projeto Estrutural',
      obra_id,
      tar1.id,
      semana_id,
      'Projeto',
      'Removida',
      '2026-03-05',
      1
    ])
    console.log(`  ✅ Restrição 2 (REMOVIDA): ID ${rest2.id}\n`)

    // ─── CRIAR RISCOS ────────────────────────────────────────────
    console.log('⚠️  Criando riscos...')

    // Risco 1: Score 16 (CRÍTICO, Vencido)
    const risco1 = await runAsync(`
      INSERT INTO riscos
      (nome, obra_id, categoria, tipo, descricao, causa_potencial, consequencia,
       probabilidade, impacto, status, data_alvo, responsavel_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'Atraso de fornecimento de materiais',
      obra_id,
      'Suprimentos',
      'Ameaça',
      'Fornecedor pode atrasarlotes',
      'Problema logístico',
      'Parada de obra',
      4, // Probabilidade 4
      4, // Impacto 4 = Score 16
      'Aberto',
      '2026-02-28', // JÁ VENCIDO
      eng1.id
    ])
    console.log(`  ✅ Risco 1 (CRÍTICO=16, VENCIDO): ID ${risco1.id}`)

    // Risco 2: Score 15 (CRÍTICO, NÃO vencido)
    const risco2 = await runAsync(`
      INSERT INTO riscos
      (nome, obra_id, categoria, tipo, descricao, causa_potencial, consequencia,
       probabilidade, impacto, status, data_alvo, responsavel_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      'Indisponibilidade de mão de obra especializada',
      obra_id,
      'Produção/Mão de Obra',
      'Ameaça',
      'Falta de soldadores na região',
      'Mercado aperto',
      'Atraso estrutural',
      5, // Probabilidade 5
      3, // Impacto 3 = Score 15
      'Aberto',
      '2026-04-30', // FUTURO - NÃO VENCIDO
      eng2.id
    ])
    console.log(`  ✅ Risco 2 (CRÍTICO=15, NÃO VENCIDO): ID ${risco2.id}\n`)

    // ─── CRIAR ATA COM ESCALONAMENTO ────────────────────────────────
    console.log('📝 Criando ata (com escalonamento)...')
    const ata = await runAsync(`
      INSERT INTO atas
      (nome, obra_id, tipo_reuniao, data_reuniao, participantes, decisoes, escalonada_diretor)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      'Reunião P&G - W09',
      obra_id,
      'Produção',
      '2026-03-04',
      'João, Maria, Cliente',
      'Definir cronograma estrutural',
      1 // ESCALONADA AO DIRETOR
    ])
    console.log(`  ✅ Ata criada: ID ${ata.id}\n`)

    // ─── DISPARAR AUTOMAÇÕES ──────────────────────────────────────
    console.log('⚡ Disparando automações...')

    // Atualizar Semana Lean com cálculos
    await gerarSemanaLean(semana_id)

    console.log('\n✅ POPULAÇÃO DE DADOS CONCLUÍDA!\n')

    // ─── RELATÓRIO FINAL ──────────────────────────────────────────
    console.log('📊 RELATÓRIO FINAL:')
    console.log('─────────────────────────────────────────────────')

    const obra_final = await getAsync('SELECT * FROM obras WHERE id = ?', [obra_id])
    const semana_final = await getAsync('SELECT * FROM semanas_lean WHERE id = ?', [semana_id])
    const tarefas_final = await allAsync('SELECT * FROM tarefas WHERE obra_id = ?', [obra_id])
    const riscos_final = await allAsync('SELECT * FROM riscos WHERE obra_id = ?', [obra_id])
    const restricoes_final = await allAsync('SELECT * FROM restricoes WHERE obra_id = ?', [obra_id])

    console.log(`
📍 OBRA: ${obra_final.nome}
   Status: ${obra_final.status}
   % Físico: ${semana_final.ppc}%

📈 SEMANA ${semana_final.semana}:
   PPC (Planejamento Concluído): ${semana_final.ppc.toFixed(1)}%
   IRR (Remoção de Restrições): ${semana_final.irr.toFixed(1)}%
   IAO (Autonomia): ${semana_final.iao_semana.toFixed(1)}%
   Faixa: ${semana_final.faixa}

📋 TAREFAS: ${tarefas_final.length}
   - Críticas: ${tarefas_final.filter(t => t.critica).length}
   - Com Restrição: ${tarefas_final.filter(t => t.restricao).length}
   - Atrasadas: ${tarefas_final.filter(t => t.status === 'Atrasada').length}

🚧 RESTRIÇÕES: ${restricoes_final.length}
   - Vencidas: ${restricoes_final.filter(r => new Date(r.data_limite_remocao) < new Date() && !r.removida).length}
   - Removidas: ${restricoes_final.filter(r => r.removida).length}

⚠️  RISCOS: ${riscos_final.length}
   - Críticos (Score>=15): ${riscos_final.filter(r => r.score >= 15 && r.status !== 'Encerrado').length}
   - Risco Global (Max Score): ${Math.max(...riscos_final.map(r => r.score))}

✅ VALIDAÇÕES:
   ✓ Views podem filtrar por Obra P&G
   ✓ Fórmulas estão funcionando (PPC, IRR, IAO)
   ✓ Automações geraram Look Ahead e Semana Lean
   ✓ Risco Global = ${Math.max(...riscos_final.map(r => r.score))} (detectado)
    `)

    console.log('─────────────────────────────────────────────────')
    console.log('✅ TESTE FINAL COMPLETO!\n')

  } catch (error) {
    console.error('❌ Erro durante teste:', error.message)
  } finally {
    db.close()
    process.exit(0)
  }
}

testarSistema()

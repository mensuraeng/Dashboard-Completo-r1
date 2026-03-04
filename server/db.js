import sqlite3 from 'sqlite3'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, '../data/mensura.db')

// Criar conexão com banco
export const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) console.error('❌ Erro ao conectar BD:', err)
  else console.log('✅ Banco de dados conectado:', DB_PATH)
})

export function initDatabase() {
  db.serialize(() => {
    // ─── 01 OBRAS (Portfolio) ─────────────────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS obras (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL UNIQUE,
        cliente TEXT,
        tipo TEXT,
        valor_contrato REAL,
        data_inicio DATE,
        data_fim_baseline DATE,
        engenheiro_responsavel_id INTEGER,
        status TEXT DEFAULT 'Ativo' CHECK(status IN ('Ativo', 'Pausado', 'Encerrado')),
        percentual_fisico REAL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(engenheiro_responsavel_id) REFERENCES equipe(id)
      )
    `)

    // ─── 02 TAREFAS (Planejamento) ────────────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS tarefas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        obra_id INTEGER NOT NULL,
        sistema TEXT CHECK(sistema IN ('Civil', 'Elétrica', 'Hidráulica', 'HVAC', 'Automação', 'Segurança', 'Acabamentos', 'Comissionamento')),
        etapa TEXT CHECK(etapa IN ('Estrutura', 'Instalações', 'Acabamentos', 'Comissionamento')),
        responsavel_id INTEGER,
        status TEXT DEFAULT 'Planejada' CHECK(status IN ('Planejada', 'Liberada', 'Executando', 'Concluída', 'Atrasada')),
        critica BOOLEAN DEFAULT 0,
        restricao BOOLEAN DEFAULT 0,
        inicio_baseline DATE,
        fim_baseline DATE,
        inicio_real DATE,
        fim_real DATE,
        semana_execucao_id INTEGER,
        percentual_concluido REAL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(obra_id) REFERENCES obras(id),
        FOREIGN KEY(responsavel_id) REFERENCES equipe(id),
        FOREIGN KEY(semana_execucao_id) REFERENCES semanas_lean(id)
      )
    `)

    // ─── 03 LOOK AHEAD (Restrições) ───────────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS restricoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        obra_id INTEGER NOT NULL,
        tarefa_id INTEGER,
        semana_id INTEGER,
        tipo TEXT CHECK(tipo IN ('Projeto', 'Material', 'Mão de Obra', 'Liberação', 'Cliente')),
        descricao TEXT,
        responsavel_remocao_id INTEGER,
        data_limite_remocao DATE,
        removida BOOLEAN DEFAULT 0,
        status TEXT DEFAULT 'Aberta' CHECK(status IN ('Aberta', 'Em andamento', 'Removida', 'Bloqueada', 'Escalonada')),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(obra_id) REFERENCES obras(id),
        FOREIGN KEY(tarefa_id) REFERENCES tarefas(id),
        FOREIGN KEY(semana_id) REFERENCES semanas_lean(id),
        FOREIGN KEY(responsavel_remocao_id) REFERENCES equipe(id)
      )
    `)

    // ─── 04 RISCOS ────────────────────────────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS riscos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        obra_id INTEGER NOT NULL,
        categoria TEXT CHECK(categoria IN ('Projeto', 'Suprimentos', 'Produção/Mão de Obra', 'Qualidade', 'Segurança', 'Contratual', 'Financeiro', 'Logística', 'Cliente/Interface')),
        tipo TEXT CHECK(tipo IN ('Ameaça', 'Oportunidade')),
        descricao TEXT,
        causa_potencial TEXT,
        consequencia TEXT,
        probabilidade INTEGER CHECK(probabilidade IN (1, 2, 3, 4, 5)),
        impacto INTEGER CHECK(impacto IN (1, 2, 3, 4, 5)),
        score INTEGER GENERATED ALWAYS AS (probabilidade * impacto) STORED,
        status TEXT DEFAULT 'Aberto' CHECK(status IN ('Aberto', 'Em mitigação', 'Monitorando', 'Controlado', 'Encerrado')),
        estrategia_resposta TEXT CHECK(estrategia_resposta IN ('Evitar', 'Mitigar', 'Transferir', 'Aceitar', 'Explorar')),
        responsavel_id INTEGER,
        data_alvo DATE,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(obra_id) REFERENCES obras(id),
        FOREIGN KEY(responsavel_id) REFERENCES equipe(id)
      )
    `)

    // ─── 05 ATAS & REUNIÕES ───────────────────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS atas (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        obra_id INTEGER NOT NULL,
        tipo_reuniao TEXT CHECK(tipo_reuniao IN ('Produção', 'Técnica', 'Cliente')),
        data_reuniao DATE,
        participantes TEXT,
        decisoes TEXT,
        proximos_passos TEXT,
        tipo_decisao TEXT CHECK(tipo_decisao IN ('Técnica', 'Cliente', 'Financeira')),
        escalonada_diretor BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(obra_id) REFERENCES obras(id)
      )
    `)

    // ─── 06 EQUIPE (Engenheiros) ──────────────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS equipe (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cargo TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `)

    // ─── 08 SEMANAS LEAN ──────────────────────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS semanas_lean (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        semana TEXT NOT NULL,
        obra_id INTEGER NOT NULL,
        engenheiro_id INTEGER,
        ppc REAL DEFAULT 0,
        irr REAL DEFAULT 0,
        restricoes_vencidas INTEGER DEFAULT 0,
        criticas_atrasadas INTEGER DEFAULT 0,
        decisoes_escalonadas INTEGER DEFAULT 0,
        pct_decisoes_sem_escalonamento REAL DEFAULT 0,
        iao_semana REAL DEFAULT 0,
        faixa TEXT CHECK(faixa IN ('Verde', 'Amarelo', 'Vermelho')),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY(obra_id) REFERENCES obras(id),
        FOREIGN KEY(engenheiro_id) REFERENCES equipe(id),
        UNIQUE(semana, obra_id, engenheiro_id)
      )
    `)

    // ─── TABELA DE JUNÇÃO: Tarefas → Atas ──────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS atas_tarefas (
        ata_id INTEGER NOT NULL,
        tarefa_id INTEGER NOT NULL,
        PRIMARY KEY(ata_id, tarefa_id),
        FOREIGN KEY(ata_id) REFERENCES atas(id),
        FOREIGN KEY(tarefa_id) REFERENCES tarefas(id)
      )
    `)

    // ─── TABELA DE JUNÇÃO: Equipe → Obras ────────────────────────────
    db.run(`
      CREATE TABLE IF NOT EXISTS equipe_obras (
        equipe_id INTEGER NOT NULL,
        obra_id INTEGER NOT NULL,
        PRIMARY KEY(equipe_id, obra_id),
        FOREIGN KEY(equipe_id) REFERENCES equipe(id),
        FOREIGN KEY(obra_id) REFERENCES obras(id)
      )
    `)

    console.log('✅ Schema do banco de dados criado com sucesso!')
  })
}

// Helper para executar queries com Promise
export function runAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err)
      else resolve({ id: this.lastID, changes: this.changes })
    })
  })
}

export function getAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err)
      else resolve(row)
    })
  })
}

export function allAsync(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err)
      else resolve(rows)
    })
  })
}

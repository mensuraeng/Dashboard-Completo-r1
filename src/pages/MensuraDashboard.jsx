import React, { useState, useEffect } from 'react'
import { AlertTriangle, Zap, TrendingUp, Users } from 'lucide-react'
import { obrasAPI, tarefasAPI, restricoesAPI, riscosAPI, semanasAPI } from '../services/api'

export default function MensuraDashboard() {
  const [obras, setObras] = useState([])
  const [selectedObra, setSelectedObra] = useState(null)
  const [tarefas, setTarefas] = useState([])
  const [semanas, setSemanas] = useState([])
  const [restricoes, setRestricoes] = useState([])
  const [riscos, setRiscos] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')

  // Carregar obras
  useEffect(() => {
    const loadObras = async () => {
      try {
        const data = await obrasAPI.getAll()
        setObras(data)
        if (data.length > 0) {
          setSelectedObra(data[0].id)
        }
      } catch (error) {
        console.error('Erro ao carregar obras:', error)
      }
    }
    loadObras()
  }, [])

  // Carregar dados da obra selecionada
  useEffect(() => {
    if (!selectedObra) return

    const loadObraData = async () => {
      setLoading(true)
      try {
        const [tarefasData, semanasData, restricoesData, riscosData] = await Promise.all([
          tarefasAPI.getAll(selectedObra),
          semanasAPI.getAll(selectedObra),
          restricoesAPI.getAll(selectedObra),
          riscosAPI.getAll(selectedObra),
        ])
        setTarefas(tarefasData)
        setSemanas(semanasData)
        setRestricoes(restricoesData)
        setRiscos(riscosData)
      } catch (error) {
        console.error('Erro ao carregar dados da obra:', error)
      } finally {
        setLoading(false)
      }
    }

    loadObraData()
  }, [selectedObra])

  const obraAtual = obras.find(o => o.id === selectedObra)
  const semanaAtual = semanas[0]

  return (
    <main className="flex-1 overflow-y-auto bg-gray-950 p-6">
      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-4">📊 MENSURA OS 2.1 — Sistema Lean</h1>

        {/* Seletor de Obra */}
        <div className="flex items-center gap-4 mb-6">
          <select
            value={selectedObra || ''}
            onChange={(e) => setSelectedObra(Number(e.target.value))}
            className="px-4 py-2 bg-gray-800 text-white rounded border border-gray-700 focus:outline-none focus:border-blue-500"
          >
            {obras.map(obra => (
              <option key={obra.id} value={obra.id}>
                {obra.nome} ({obra.status})
              </option>
            ))}
          </select>
        </div>

        {/* KPI Cards */}
        {obraAtual && semanaAtual && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <KpiCard
              titulo="PPC"
              valor={semanaAtual.ppc.toFixed(1)}
              unidade="%"
              descricao="Planejamento Concluído"
              icon={TrendingUp}
              cor="blue"
              alerta={semanaAtual.ppc < 85}
            />
            <KpiCard
              titulo="IRR"
              valor={semanaAtual.irr.toFixed(1)}
              unidade="%"
              descricao="Remoção de Restrições"
              icon={Zap}
              cor="green"
              alerta={semanaAtual.irr < 70}
            />
            <KpiCard
              titulo="IAO"
              valor={semanaAtual.iao_semana.toFixed(1)}
              unidade="%"
              descricao="Autonomia Operacional"
              icon={Users}
              cor={semanaAtual.faixa === 'Verde' ? 'green' : semanaAtual.faixa === 'Amarelo' ? 'yellow' : 'red'}
              alerta={semanaAtual.faixa === 'Vermelho'}
            />
            <KpiCard
              titulo="RISCO"
              valor={Math.max(...riscos.map(r => r.score), 0)}
              descricao="Score Máximo"
              icon={AlertTriangle}
              cor="red"
              alerta={Math.max(...riscos.map(r => r.score), 0) >= 15}
            />
          </div>
        )}
      </div>

      {/* TABS */}
      <div className="mb-6 flex gap-2 border-b border-gray-700">
        {[
          { id: 'dashboard', label: '📈 Dashboard' },
          { id: 'tarefas', label: '✏️ Tarefas' },
          { id: 'restricoes', label: '🚧 Look Ahead' },
          { id: 'riscos', label: '⚠️ Riscos' },
          { id: 'semanas', label: '📅 Semanas' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 font-semibold transition ${
              activeTab === tab.id
                ? 'text-blue-400 border-b-2 border-blue-400'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* CONTEÚDO */}
      {loading ? (
        <div className="text-center text-gray-400 py-12">Carregando dados...</div>
      ) : (
        <>
          {activeTab === 'dashboard' && <DashboardTab obra={obraAtual} semana={semanaAtual} riscos={riscos} restricoes={restricoes} tarefas={tarefas} />}
          {activeTab === 'tarefas' && <TarefasTab tarefas={tarefas} />}
          {activeTab === 'restricoes' && <RestricoesFiltradas restricoes={restricoes} />}
          {activeTab === 'riscos' && <RiscosTab riscos={riscos} />}
          {activeTab === 'semanas' && <SemanasTab semanas={semanas} />}
        </>
      )}
    </main>
  )
}

// ─── COMPONENTES ───────────────────────────────────────────────────────────

function KpiCard({ titulo, valor, unidade = '', descricao, icon: Icon, cor, alerta }) {
  const cores = {
    blue: 'border-l-4 border-blue-500 bg-blue-950',
    green: 'border-l-4 border-green-500 bg-green-950',
    yellow: 'border-l-4 border-yellow-500 bg-yellow-950',
    red: 'border-l-4 border-red-500 bg-red-950',
  }

  return (
    <div className={`p-4 rounded-lg ${cores[cor]} ${alerta ? 'ring-2 ring-red-500' : ''}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{titulo}</p>
          <p className="text-3xl font-bold text-white">
            {valor}{unidade}
          </p>
          <p className="text-gray-500 text-xs mt-2">{descricao}</p>
        </div>
        <Icon className="text-gray-500 w-6 h-6" />
      </div>
      {alerta && <p className="text-red-400 text-xs mt-2">⚠️ Atenção necessária</p>}
    </div>
  )
}

function DashboardTab({ obra, semana, riscos, restricoes, tarefas }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Alertas Críticos */}
        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
          <h2 className="text-lg font-semibold text-white mb-4">🚨 Alertas Críticos</h2>
          <ul className="space-y-3">
            {riscos.filter(r => r.score >= 15 && r.status !== 'Encerrado').map(r => (
              <li key={r.id} className="flex items-start gap-3 p-3 bg-red-950 rounded border border-red-800">
                <AlertTriangle className="text-red-400 w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{r.nome}</p>
                  <p className="text-gray-400 text-xs">Score: {r.score} | {r.categoria}</p>
                </div>
              </li>
            ))}
            {restricoes.filter(r => !r.removida && new Date(r.data_limite_remocao) < new Date()).map(r => (
              <li key={`rest-${r.id}`} className="flex items-start gap-3 p-3 bg-yellow-950 rounded border border-yellow-800">
                <AlertTriangle className="text-yellow-400 w-5 h-5 flex-shrink-0 mt-0.5" />
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-sm">{r.nome}</p>
                  <p className="text-gray-400 text-xs">Restrição vencida | {r.tipo}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Resumo de Tarefas */}
        <div className="bg-gray-900 rounded-lg p-6 border border-gray-800">
          <h2 className="text-lg font-semibold text-white mb-4">📋 Resumo de Tarefas</h2>
          <div className="space-y-2">
            <p className="flex justify-between text-gray-300">
              <span>Total de tarefas:</span>
              <span className="font-semibold">{tarefas.length}</span>
            </p>
            <p className="flex justify-between text-gray-300">
              <span>Concluídas:</span>
              <span className="font-semibold text-green-400">{tarefas.filter(t => t.status === 'Concluída').length}</span>
            </p>
            <p className="flex justify-between text-gray-300">
              <span>Em execução:</span>
              <span className="font-semibold text-blue-400">{tarefas.filter(t => t.status === 'Executando').length}</span>
            </p>
            <p className="flex justify-between text-gray-300">
              <span>Atrasadas:</span>
              <span className="font-semibold text-red-400">{tarefas.filter(t => t.status === 'Atrasada').length}</span>
            </p>
            <p className="flex justify-between text-gray-300">
              <span>Críticas:</span>
              <span className="font-semibold text-red-400">{tarefas.filter(t => t.critica).length}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

function TarefasTab({ tarefas }) {
  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-800 border-b border-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-gray-300">Atividade</th>
            <th className="px-6 py-3 text-left text-gray-300">Sistema</th>
            <th className="px-6 py-3 text-left text-gray-300">Status</th>
            <th className="px-6 py-3 text-left text-gray-300">Fim Baseline</th>
            <th className="px-6 py-3 text-left text-gray-300">Crítica?</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {tarefas.map(tarefa => (
            <tr key={tarefa.id} className="hover:bg-gray-800 transition">
              <td className="px-6 py-3 text-gray-200">{tarefa.nome}</td>
              <td className="px-6 py-3 text-gray-400">{tarefa.sistema}</td>
              <td className="px-6 py-3">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  tarefa.status === 'Concluída' ? 'bg-green-900 text-green-300' :
                  tarefa.status === 'Atrasada' ? 'bg-red-900 text-red-300' :
                  'bg-blue-900 text-blue-300'
                }`}>
                  {tarefa.status}
                </span>
              </td>
              <td className="px-6 py-3 text-gray-400">{tarefa.fim_baseline}</td>
              <td className="px-6 py-3">
                {tarefa.critica ? <span className="text-red-400 font-semibold">⭐</span> : '—'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function RestricoesFiltradas({ restricoes }) {
  return (
    <div className="space-y-4">
      <div className="bg-gray-900 rounded-lg border border-gray-800 p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Look Ahead (Próximas 4 semanas)</h2>
        {restricoes.filter(r => !r.removida).length === 0 ? (
          <p className="text-gray-400">✅ Nenhuma restrição aberta</p>
        ) : (
          <div className="space-y-3">
            {restricoes.filter(r => !r.removida).map(r => (
              <div key={r.id} className="p-4 bg-gray-800 rounded border-l-4 border-yellow-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-white font-semibold">{r.nome}</p>
                    <p className="text-gray-400 text-sm">Tipo: {r.tipo}</p>
                    {r.data_limite_remocao && <p className="text-gray-400 text-sm">Limite: {r.data_limite_remocao}</p>}
                  </div>
                  {new Date(r.data_limite_remocao) < new Date() && (
                    <span className="px-2 py-1 bg-red-900 text-red-300 rounded text-xs font-semibold">VENCIDA</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function RiscosTab({ riscos }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {riscos.filter(r => r.status !== 'Encerrado').map(risco => (
          <div key={risco.id} className={`p-4 rounded-lg border ${
            risco.score >= 15 ? 'bg-red-950 border-red-800' :
            risco.score >= 6 ? 'bg-yellow-950 border-yellow-800' :
            'bg-gray-900 border-gray-800'
          }`}>
            <div className="flex items-start justify-between mb-2">
              <h3 className="text-white font-semibold">{risco.nome}</h3>
              <span className="text-2xl font-bold text-white">{risco.score}</span>
            </div>
            <p className="text-gray-400 text-sm mb-2">{risco.categoria} — {risco.tipo}</p>
            <div className="flex gap-2">
              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                risco.status === 'Aberto' ? 'bg-red-900 text-red-300' :
                risco.status === 'Em mitigação' ? 'bg-yellow-900 text-yellow-300' :
                'bg-blue-900 text-blue-300'
              }`}>
                {risco.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SemanasTab({ semanas }) {
  return (
    <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
      <table className="w-full text-sm">
        <thead className="bg-gray-800 border-b border-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-gray-300">Semana</th>
            <th className="px-6 py-3 text-center text-gray-300">PPC</th>
            <th className="px-6 py-3 text-center text-gray-300">IRR</th>
            <th className="px-6 py-3 text-center text-gray-300">IAO</th>
            <th className="px-6 py-3 text-center text-gray-300">Faixa</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-700">
          {semanas.map(semana => (
            <tr key={semana.id} className="hover:bg-gray-800 transition">
              <td className="px-6 py-3 text-gray-200 font-semibold">{semana.semana}</td>
              <td className="px-6 py-3 text-center text-gray-400">{semana.ppc.toFixed(1)}%</td>
              <td className="px-6 py-3 text-center text-gray-400">{semana.irr.toFixed(1)}%</td>
              <td className="px-6 py-3 text-center font-semibold text-blue-400">{semana.iao_semana.toFixed(1)}%</td>
              <td className="px-6 py-3 text-center">
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  semana.faixa === 'Verde' ? 'bg-green-900 text-green-300' :
                  semana.faixa === 'Amarelo' ? 'bg-yellow-900 text-yellow-300' :
                  'bg-red-900 text-red-300'
                }`}>
                  {semana.faixa}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

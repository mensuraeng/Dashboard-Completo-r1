import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import clsx from 'clsx'

// Components
import ExecutiveOverviewBlock from '../components/ExecutiveOverviewBlock'
import ScheduleControlBlock from '../components/ScheduleControlBlock'
import CostControlBlock from '../components/CostControlBlock'
import RiskManagementBlock from '../components/RiskManagementBlock'
import ProductivityPerformanceBlock from '../components/ProductivityPerformanceBlock'
import OwnersPeaceOfMindBlock from '../components/OwnersPeaceOfMindBlock'

// Mock Data
import {
  projects,
  executiveKpis,
  sCurveData,
  ppcData,
  atividadesCriticas,
  lookAhead15Dias,
  evolucaoFinanceira,
  custoPorSistema,
  abcCurveData,
  riskMatrix,
  top10Riscos,
  planoMitigacao,
  produtividadeEquipes,
  desperdicioRetrabalho,
  indiceFluxoLean,
  dimensionamentoEquipes,
  analiseGargalos,
  taxaConversaoDecisao,
  tranquilidadeProprietario,
  alertas,
  filtrosDisponiveis,
} from '../data/mockData'

function FilterButton({ label, options, selected, onChange }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded border border-mia-gold/30 bg-mia-dark/50 px-3 py-2 text-sm text-mia-light/80 hover:bg-mia-dark/70 transition-colors"
      >
        {label}: <span className="font-medium text-mia-gold">{selected}</span>
        <ChevronDown className={clsx('h-4 w-4 transition-transform', isOpen && 'rotate-180')} />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-48 rounded border border-mia-gold/30 bg-mia-dark/95 shadow-lg z-10">
          {options.map((option) => (
            <button
              key={option.id}
              onClick={() => {
                onChange(option.id)
                setIsOpen(false)
              }}
              className={clsx(
                'block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-mia-gold/10',
                selected === option.id
                  ? 'bg-mia-gold/20 text-mia-gold font-medium'
                  : 'text-mia-light/70'
              )}
            >
              {option.nome}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

function AlertsPanel() {
  return (
    <div className="rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4">
      <h3 className="mb-3 text-sm font-medium uppercase tracking-wider text-mia-light">Alertas & Notificações</h3>
      <div className="space-y-2">
        {alertas.map((alerta, idx) => (
          <div key={idx} className={clsx(
            'rounded border px-3 py-2 text-xs',
            alerta.tipo === 'critical'
              ? 'border-mia-red/40 bg-mia-red/10 text-mia-red'
              : alerta.tipo === 'warning'
                ? 'border-status-warning/40 bg-status-warning/10 text-status-warning'
                : alerta.tipo === 'success'
                  ? 'border-status-success/40 bg-status-success/10 text-status-success'
                  : 'border-status-info/40 bg-status-info/10 text-status-info'
          )}>
            {alerta.msg}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [selectedProject, setSelectedProject] = useState(projects[0].id)
  const [selectedPhase, setSelectedPhase] = useState('execucao')
  const [selectedSystem, setSelectedSystem] = useState('geral')
  const [activeTab, setActiveTab] = useState('overview')

  const currentProject = projects.find(p => p.id === selectedProject)
  const projectName = currentProject?.nome || 'Sem projeto selecionado'

  return (
    <main className="flex-1 overflow-y-auto bg-mia-dark p-6">
      {/* Header with Filters */}
      <div className="mb-6 rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-4 sticky top-0 z-40">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-light tracking-tight text-mia-light">
              Dashboard Executivo - {projectName}
            </h1>
            <p className="mt-1 text-xs text-mia-light/60">
              MIA Engenharia - Gerenciamento de Obras de Alto Padrão
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterButton
              label="Obra"
              options={filtrosDisponiveis.obras}
              selected={currentProject?.nome.substring(0, 20)}
              onChange={setSelectedProject}
            />
            <FilterButton
              label="Fase"
              options={filtrosDisponiveis.fases}
              selected={filtrosDisponiveis.fases.find(f => f.id === selectedPhase)?.nome.substring(0, 12)}
              onChange={setSelectedPhase}
            />
            <FilterButton
              label="Sistema"
              options={filtrosDisponiveis.sistemasConstrutivos}
              selected={filtrosDisponiveis.sistemasConstrutivos.find(s => s.id === selectedSystem)?.nome}
              onChange={setSelectedSystem}
            />
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6 flex gap-2 overflow-x-auto rounded-lg border border-mia-dark/30 bg-mia-dark/50 p-1">
        {[
          { id: 'overview', label: '📊 Visão Executiva' },
          { id: 'schedule', label: '📅 Prazo' },
          { id: 'cost', label: '💰 Custo' },
          { id: 'risks', label: '⚠️ Riscos' },
          { id: 'productivity', label: '⚙️ Produtividade' },
          { id: 'owner', label: '✨ Tranquilidade' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={clsx(
              'px-4 py-2 text-sm font-medium rounded transition-colors whitespace-nowrap',
              activeTab === tab.id
                ? 'bg-mia-gold/20 text-mia-gold border border-mia-gold/30'
                : 'text-mia-light/60 hover:text-mia-light'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Sections */}
      <div className="space-y-6">
        {/* Executive Overview */}
        {activeTab === 'overview' && (
          <>
            <ExecutiveOverviewBlock kpis={executiveKpis} projectName={projectName} />
            <AlertsPanel />
          </>
        )}

        {/* Schedule Control */}
        {activeTab === 'schedule' && (
          <ScheduleControlBlock
            sCurveData={sCurveData}
            ppcData={ppcData}
            activities={atividadesCriticas}
            lookAheadData={lookAhead15Dias}
          />
        )}

        {/* Cost Control */}
        {activeTab === 'cost' && (
          <CostControlBlock
            orcamentoBase={currentProject?.orcamentoBase}
            custoReal={currentProject?.custoReal}
            custoComprometido={currentProject?.custoComprometido}
            financialData={evolucaoFinanceira}
            costBySystemData={custoPorSistema}
            abcData={abcCurveData}
            eac={0}
            vac={0}
            economia={0}
          />
        )}

        {/* Risk Management */}
        {activeTab === 'risks' && (
          <RiskManagementBlock
            riskMatrix={riskMatrix}
            top10Risks={top10Riscos}
            mitigationPlan={planoMitigacao}
          />
        )}

        {/* Productivity & Performance */}
        {activeTab === 'productivity' && (
          <ProductivityPerformanceBlock
            produtividadeData={produtividadeEquipes}
            wasteReworkData={desperdicioRetrabalho}
            leanData={indiceFluxoLean}
            teamData={dimensionamentoEquipes}
            bottleneckData={analiseGargalos}
            decisionConversionData={taxaConversaoDecisao}
          />
        )}

        {/* Owner's Peace of Mind */}
        {activeTab === 'owner' && (
          <OwnersPeaceOfMindBlock tranquilidadeData={tranquilidadeProprietario} />
        )}
      </div>

      {/* Footer */}
      <footer className="mt-8 border-t border-mia-dark/30 pt-6 text-center">
        <p className="text-xs text-mia-light/50">
          Dashboard Executivo MIA Engenharia © 2026 | Atualização: Semanal | Próxima: 02/03/2026 às 08:00
        </p>
        <p className="mt-2 text-xs text-mia-gold font-light">
          Precisão. Silêncio. Previsibilidade.
        </p>
      </footer>
    </main>
  )
}

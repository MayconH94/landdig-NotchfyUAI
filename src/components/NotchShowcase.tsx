import { useEffect, useRef, useState } from 'react'
import { Calculator, ChevronUp, Eraser, FolderOpen, MessageSquare, Pause, Pipette, Play, Timer } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { BrandWordmark, NotchMark } from './BrandMark'

type Modo = 'compacta' | 'inicio' | 'musica' | 'tarefas' | 'tools'
type Tarefa = { id: number; texto: string; coluna: number }

const PROXIMO: Record<Modo, Modo> = {
  compacta: 'inicio',
  inicio: 'musica',
  musica: 'tarefas',
  tarefas: 'tools',
  tools: 'compacta',
}

const CONTROLES: { modo: Modo; rotulo: string }[] = [
  { modo: 'compacta', rotulo: 'Recolhida' },
  { modo: 'inicio', rotulo: 'Início' },
  { modo: 'musica', rotulo: 'Música' },
  { modo: 'tarefas', rotulo: 'Tarefas' },
  { modo: 'tools', rotulo: 'Tools ⚡' },
]
const ABAS = CONTROLES.slice(1)

const ESTADOS = ['Planejando seu dia…', 'Organizando suas tarefas…', 'Alt + Espaço para chamar', 'Passe o mouse para abrir']

const LANCAMENTOS: { rotulo: string; icone: LucideIcon }[] = [
  { rotulo: 'Limpar', icone: Eraser },
  { rotulo: 'Foco', icone: Timer },
  { rotulo: 'Calc', icone: Calculator },
  { rotulo: 'Pasta', icone: FolderOpen },
  { rotulo: 'Cores', icone: Pipette },
  { rotulo: 'Chat', icone: MessageSquare },
]

const CHIPS = ['Clima', 'Cores', 'Sons', 'LED', 'Unidades']
const CORES = ['#F5D547', '#0B0B0C', '#FFE066']
const COLUNAS = ['A fazer', 'Em progresso', 'Feito']
const TAREFAS_INICIAIS: Tarefa[] = [
  { id: 1, texto: 'Revisar a proposta', coluna: 0 },
  { id: 2, texto: 'Responder e-mails', coluna: 0 },
  { id: 3, texto: 'Montar o relatório', coluna: 1 },
  { id: 4, texto: 'Enviar o convite', coluna: 2 },
]
const DIAS = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D']
const ALTURAS = [45, 70, 55, 88, 60, 35, 100]
const LARGURAS_JANELA = [62, 48, 78, 40, 70, 55, 30, 66]
const DURACAO = 200

function formatarTempo(s: number) {
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`
}

function useHora() {
  const [agora, setAgora] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setAgora(new Date()), 15000)
    return () => window.clearInterval(t)
  }, [])
  return agora
}

export default function NotchShowcase() {
  const hora = useHora()
  const [modo, setModo] = useState<Modo>('compacta')
  const [auto, setAuto] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [abertaPorHover, setAbertaPorHover] = useState(false)
  const [aviso, setAviso] = useState<string | null>(null)
  const [ponto, setPonto] = useState(0)
  const [tocando, setTocando] = useState(true)
  const [segundos, setSegundos] = useState(64)
  const [tarefas, setTarefas] = useState<Tarefa[]>(TAREFAS_INICIAIS)
  const timerAbrir = useRef<number>(0)
  const timerFechar = useRef<number>(0)

  const aberta = modo !== 'compacta'
  const abaAtiva: Modo = modo === 'compacta' ? 'inicio' : modo

  // Auto-demo: percorre os modos sozinho até o visitante interagir.
  useEffect(() => {
    if (!auto) return
    const t = window.setTimeout(() => setModo((m) => PROXIMO[m]), modo === 'compacta' ? 1200 : 3400)
    return () => window.clearTimeout(t)
  }, [auto, modo])

  // Texto rotativo da ilha recolhida.
  useEffect(() => {
    if (aberta || aviso) return
    const t = window.setInterval(() => setPonto((v) => (v + 1) % ESTADOS.length), 2800)
    return () => window.clearInterval(t)
  }, [aberta, aviso])

  // Mensagem de feedback some sozinha.
  useEffect(() => {
    if (!aviso) return
    const t = window.setTimeout(() => setAviso(null), 1800)
    return () => window.clearTimeout(t)
  }, [aviso])

  // Progresso da música enquanto toca.
  useEffect(() => {
    if (!tocando) return
    const t = window.setInterval(() => setSegundos((s) => (s + 1) % DURACAO), 1000)
    return () => window.clearInterval(t)
  }, [tocando])

  function mostrar(texto: string) {
    setAviso(texto)
  }

  function irPara(novo: Modo) {
    window.clearTimeout(timerAbrir.current)
    setAuto(false)
    setAbertaPorHover(false)
    setModo(novo)
  }

  function recolher() {
    irPara('compacta')
  }

  // Abre após 220 ms de permanência do mouse; fecha 450 ms após sair, se foi aberta pelo hover.
  function entrar() {
    setAuto(false)
    window.clearTimeout(timerFechar.current)
    if (modo !== 'compacta') return
    window.clearTimeout(timerAbrir.current)
    timerAbrir.current = window.setTimeout(() => {
      setAbertaPorHover(true)
      setModo('inicio')
    }, 220)
  }

  function sair() {
    window.clearTimeout(timerAbrir.current)
    if (!abertaPorHover) return
    window.clearTimeout(timerFechar.current)
    timerFechar.current = window.setTimeout(() => {
      setAbertaPorHover(false)
      setModo('compacta')
    }, 450)
  }

  function avancarTarefa(id: number) {
    setAuto(false)
    const alvo = tarefas.find((t) => t.id === id)
    if (!alvo) return
    if (alvo.coluna >= COLUNAS.length - 1) {
      mostrar('Tarefa já concluída')
      return
    }
    const nova = alvo.coluna + 1
    setTarefas((ts) => ts.map((t) => (t.id === id ? { ...t, coluna: nova } : t)))
    mostrar(`Movida para ${COLUNAS[nova]}`)
  }

  function abrirItem(nome: string) {
    setAuto(false)
    mostrar(`Abrindo ${nome}…`)
  }

  function copiarCor(cor: string) {
    setAuto(false)
    mostrar(`Copiado! ${cor}`)
  }

  function alternarMusica() {
    setAuto(false)
    setTocando((t) => !t)
  }

  return (
    <div className="nsc">
      <div className="nsc-monitor">
        <div className="nsc-tela">
          <div className="nsc-fundo" aria-hidden="true" />
          <div className="nsc-janela-fundo" aria-hidden="true">
            <div className="nsc-jf-topo"><span /><span /><span /></div>
            <div className="nsc-jf-corpo">
              {LARGURAS_JANELA.map((w, i) => (
                <i key={i} style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>

          <div className={`nsc-ilha ${aberta ? 'aberta' : ''}`} onMouseEnter={entrar} onMouseLeave={sair}>
            <button type="button" className="nsc-barra" aria-expanded={aberta} inert={aberta} onClick={() => irPara('inicio')}>
              <NotchMark size={16} />
              <span className="nsc-texto" key={aviso ?? ponto}>{aviso ?? ESTADOS[ponto]}</span>
              <Onda parada={!tocando} />
            </button>

            <div className="nsc-painel" inert={!aberta}>
              <div className="nsc-cabecalho" onClick={recolher}>
                <NotchMark size={16} />
                <div className="nsc-titulo">{aviso ? <span className="nsc-texto" key={aviso}>{aviso}</span> : <BrandWordmark />}</div>
                <Onda parada={!tocando} />
                <button type="button" className="nsc-recolher" aria-label="Recolher ilha" onClick={recolher}>
                  <ChevronUp size={14} />
                </button>
              </div>

              <div className="nsc-abas">
                {ABAS.map((a) => (
                  <button
                    key={a.modo}
                    type="button"
                    className="nsc-aba"
                    aria-pressed={modo === a.modo}
                    onClick={() => irPara(a.modo)}
                  >
                    {a.rotulo}
                  </button>
                ))}
              </div>

              <div className="nsc-conteudo">
                {abaAtiva === 'inicio' && <Inicio hora={hora} onAbrir={abrirItem} />}
                {abaAtiva === 'musica' && <Musica tocando={tocando} segundos={segundos} onAlternar={alternarMusica} />}
                {abaAtiva === 'tarefas' && <Tarefas tarefas={tarefas} onAvancar={avancarTarefa} />}
                {abaAtiva === 'tools' && <Ferramentas onAbrir={abrirItem} onCor={copiarCor} />}
              </div>
            </div>
          </div>

          <div className="nsc-barra-tarefas" aria-hidden="true">
            <div className="nsc-icones">
              <span className="nsc-icone"><span className="nsc-win"><i /><i /><i /><i /></span></span>
              <span className="nsc-icone ativo"><NotchMark size={14} /></span>
              <span className="nsc-icone" />
              <span className="nsc-icone" />
            </div>
            <span className="nsc-relogio">{hora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>

      <div className="nsc-controles">
        {CONTROLES.map((c) => (
          <button key={c.modo} type="button" className="nsc-controle" aria-pressed={modo === c.modo} onClick={() => irPara(c.modo)}>
            {c.rotulo}
          </button>
        ))}
        <button type="button" className="nsc-controle" aria-pressed={auto} onClick={() => setAuto((a) => !a)}>
          Auto-demo
        </button>
      </div>
      <p className="nsc-legenda">Demonstração interativa com dados de exemplo. Passe o mouse sobre a ilha ou use os botões.</p>
    </div>
  )
}

function Onda({ parada }: { parada: boolean }) {
  return (
    <span className={`nsc-onda ${parada ? 'parada' : ''}`} aria-hidden="true">
      <i /><i /><i /><i /><i />
    </span>
  )
}

function Inicio({ hora, onAbrir }: { hora: Date; onAbrir: (nome: string) => void }) {
  return (
    <div className="nsc-bento">
      <div className="nsc-card tempo">
        <div className="nsc-tempo-texto">
          <h4>Screen time</h4>
          <strong className="nsc-grande">3h 42m</strong>
          <span className="nsc-sub">hoje</span>
        </div>
        <div className="nsc-barras-wrap">
          <div className="nsc-barras">
            {ALTURAS.map((a, i) => (
              <i key={i} className={i === ALTURAS.length - 1 ? 'hoje' : ''} style={{ height: `${(a / 100) * 40}px` }} />
            ))}
          </div>
          <div className="nsc-dias">
            {DIAS.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="nsc-card">
        <h4>Relógio</h4>
        <strong className="nsc-grande">{hora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}</strong>
        <span className="nsc-sub">{hora.toLocaleDateString('pt-BR', { weekday: 'short', day: 'numeric', month: 'short' })}</span>
      </div>

      <div className="nsc-card">
        <h4>System</h4>
        <div className="nsc-aneis">
          <svg viewBox="0 0 64 64" width="46" height="46" aria-hidden="true">
            <circle cx="32" cy="32" r="26" fill="none" stroke="#26262a" strokeWidth="5" />
            <circle cx="32" cy="32" r="26" fill="none" stroke="#F5D547" strokeWidth="5" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 26 * 0.62} ${2 * Math.PI * 26}`} transform="rotate(-90 32 32)" />
            <circle cx="32" cy="32" r="18" fill="none" stroke="#26262a" strokeWidth="5" />
            <circle cx="32" cy="32" r="18" fill="none" stroke="#FBBF24" strokeWidth="5" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 18 * 0.48} ${2 * Math.PI * 18}`} transform="rotate(-90 32 32)" />
            <circle cx="32" cy="32" r="10" fill="none" stroke="#26262a" strokeWidth="5" />
            <circle cx="32" cy="32" r="10" fill="none" stroke="#FFE169" strokeWidth="5" strokeLinecap="round"
              strokeDasharray={`${2 * Math.PI * 10 * 0.71} ${2 * Math.PI * 10}`} transform="rotate(-90 32 32)" />
          </svg>
          <ul>
            <li>CPU <b>62%</b></li>
            <li>RAM <b>48%</b></li>
            <li>Disco <b>71%</b></li>
          </ul>
        </div>
      </div>

      <div className="nsc-card launch">
        <h4>Launch</h4>
        <div className="nsc-grade-launch">
          {LANCAMENTOS.map((l) => {
            const Icone = l.icone
            return (
              <button key={l.rotulo} type="button" className="nsc-tile" onClick={() => onAbrir(l.rotulo)}>
                <Icone size={12} strokeWidth={1.8} aria-hidden="true" />
                <span>{l.rotulo}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Musica({ tocando, segundos, onAlternar }: { tocando: boolean; segundos: number; onAlternar: () => void }) {
  const Icone = tocando ? Pause : Play
  return (
    <div className="nsc-musica">
      <div className="nsc-capa">
        <NotchMark size={48} />
      </div>
      <div className="nsc-info">
        <span className="nsc-sub">Sons ambientes</span>
        <strong className="nsc-faixa">Foco profundo</strong>
        <div className="nsc-progresso">
          <i style={{ width: `${(segundos / DURACAO) * 100}%` }} />
        </div>
        <div className="nsc-tempos">
          <span>{formatarTempo(segundos)}</span>
          <span>{formatarTempo(DURACAO)}</span>
        </div>
        <button type="button" className="nsc-play" aria-label={tocando ? 'Pausar música' : 'Tocar música'} onClick={onAlternar}>
          <Icone size={16} />
        </button>
      </div>
    </div>
  )
}

function Tarefas({ tarefas, onAvancar }: { tarefas: Tarefa[]; onAvancar: (id: number) => void }) {
  return (
    <div className="nsc-kanban">
      {COLUNAS.map((nome, idx) => {
        const itens = tarefas.filter((t) => t.coluna === idx)
        return (
          <div key={nome} className="nsc-coluna">
            <h4>
              <span>{nome}</span>
              <span>{itens.length}</span>
            </h4>
            {itens.map((t) => (
              <button key={t.id} type="button" className="nsc-tarefa" onClick={() => onAvancar(t.id)}>
                {t.texto}
              </button>
            ))}
          </div>
        )
      })}
    </div>
  )
}

function Ferramentas({ onAbrir, onCor }: { onAbrir: (nome: string) => void; onCor: (cor: string) => void }) {
  return (
    <div className="nsc-tools">
      <div className="nsc-chips">
        {CHIPS.map((c) => (
          <button key={c} type="button" className="nsc-chip" onClick={() => onAbrir(c)}>
            {c}
          </button>
        ))}
      </div>
      <h4 className="nsc-rotulo">Paleta rápida</h4>
      <div className="nsc-paleta">
        {CORES.map((c) => (
          <button key={c} type="button" className="nsc-cor" style={{ background: c }} aria-label={`Copiar ${c}`} onClick={() => onCor(c)} />
        ))}
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Cpu, ClipboardList, Inbox, KanbanSquare, Pipette, Timer } from 'lucide-react'
import { BrandWordmark, NotchMark, WindowsIcon } from './components/BrandMark'
import NotchShowcase from './components/NotchShowcase'

const perguntas = [
  { p: 'O que é o NotchFyuAi?', r: 'Uma ilha no topo da tela para Windows. Ela reúne painel do sistema, área de transferência, tarefas, arquivos e um assistente de IA, sempre a uma tecla de distância.' },
  { p: 'Preciso de chave de API para usar?', r: 'Não. O modo local funciona sem chave. Se quiser respostas de um serviço online, você pode conectar Gemini, Claude ou OpenAI com a sua própria chave.' },
  { p: 'Meus dados ficam comigo?', r: 'Configurações, notas e histórico ficam salvos no seu computador. Um serviço de IA online só recebe o que você enviar a ele, e só depois que você configurar a sua chave.' },
  { p: 'Funciona em outros sistemas?', r: 'Por enquanto o NotchFyuAi é feito só para Windows.' },
  { p: 'Como acompanho o lançamento?', r: 'Deixe seu e-mail no formulário abaixo. Avisamos quando o seu acesso antecipado abrir.' },
]

const recursos = [
  { icone: Cpu, titulo: 'Painel do sistema', texto: 'CPU, memória, disco e rede em tempo real, direto na ilha.' },
  { icone: ClipboardList, titulo: 'Área de transferência', texto: 'Histórico do que você copiou, com busca. Reutilize um trecho sem procurar de novo.' },
  { icone: Inbox, titulo: 'Prateleira de arquivos', texto: 'Arraste arquivos e imagens para a ilha e pegue-os depois, sem poluir a área de trabalho.' },
  { icone: KanbanSquare, titulo: 'Tarefas em Kanban', texto: 'A fazer, em progresso e concluído. Sincroniza com o quadro web de tarefas.' },
  { icone: Pipette, titulo: 'Conta-gotas de cor', texto: 'Capture uma cor da tela e copie o código em HEX, RGB, HSL ou XAML.' },
  { icone: Timer, titulo: 'Foco e pausas', texto: 'Pomodoro, cronômetro e lembretes para levantar e beber água.' },
]

const assistente = [
  { tag: 'Modo local', titulo: 'Pronto sem configurar', texto: 'Funciona sem chave de API. Dá para começar hoje e usar no dia a dia.', cta: 'Quero começar →', amarelo: true },
  { tag: 'IA online', titulo: 'Gemini, Claude ou OpenAI', texto: 'Escolha o serviço e use a sua própria chave quando quiser respostas mais completas.', cta: 'Quero conectar uma IA →' },
  { tag: 'Acessível', titulo: 'Leitura em voz alta', texto: 'Ouça as respostas do assistente quando preferir não ler na tela.', cta: 'Quero acesso →' },
]

const passos = [
  { n: '01', t: 'Abra o NotchFyuAi', d: 'A ilha aparece no topo da tela, discreta, sem ocupar a sua área de trabalho.' },
  { n: '02', t: 'Escolha o que mostrar', d: 'Ligue os widgets que você usa e deixe de fora o que não precisa.' },
  { n: '03', t: 'Passe o mouse ou chame com Alt + Espaço', d: 'A ilha abre na hora e mostra o que você precisa. Peça, veja e siga em frente.' },
]

const estados = ['Planejando seu dia…', 'Organizando suas tarefas…', 'Alt + Espaço para chamar']
const linksIlha = [
  { href: '#recursos', t: 'Recursos' },
  { href: '#como-funciona', t: 'Como funciona' },
  { href: '#duvidas', t: 'Perguntas' },
]

function Ilha() {
  const [aberta, setAberta] = useState(false)
  const [i, setI] = useState(0)

  useEffect(() => {
    if (aberta) return
    const t = setInterval(() => setI((v) => (v + 1) % estados.length), 2800)
    return () => clearInterval(t)
  }, [aberta])

  return (
    <div
      className={`ilha ${aberta ? 'aberta' : ''}`}
      onMouseEnter={() => setAberta(true)}
      onMouseLeave={() => setAberta(false)}
    >
      <button className="ilha-topo" onClick={() => setAberta(!aberta)} aria-expanded={aberta} aria-label="Menu NotchFyuAi">
        <NotchMark size={20} />
        {aberta ? <BrandWordmark /> : <span className="ilha-texto" key={i}>{estados[i]}</span>}
        <span className="ilha-onda" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      </button>
      <nav className="ilha-links" aria-label="Seções da página">
        {linksIlha.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setAberta(false)}>{l.t}</a>
        ))}
      </nav>
    </div>
  )
}

function useRevelar() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('vis'); obs.unobserve(en.target) }
      }),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.rev').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

function Faq() {
  const [aberto, setAberto] = useState<number | null>(null)
  return (
    <div className="faq rev">
      {perguntas.map((q, i) => (
        <div key={q.p} className={`faq-item ${aberto === i ? 'aberto' : ''}`}>
          <button aria-expanded={aberto === i} onClick={() => setAberto(aberto === i ? null : i)}>{q.p}</button>
          <div className="resp"><p>{q.r}</p></div>
        </div>
      ))}
    </div>
  )
}

function FormAcesso() {
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('Sem spam. Só o aviso de lançamento.')
  const [ok, setOk] = useState(false)

  function enviar(e: FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setOk(false)
      setMsg('Digite um e-mail válido para continuar.')
      return
    }
    // TODO: ligar a um backend / serviço de e-mail (hoje o formulário só mostra a confirmação)
    setOk(true)
    setMsg(`Pronto! Vamos avisar você em ${email.trim()}.`)
    setEmail('')
  }

  return (
    <form className="lado" onSubmit={enviar} noValidate>
      <label htmlFor="email-acesso" className="sr-only">Seu e-mail</label>
      <input
        id="email-acesso"
        type="email"
        placeholder="seu@email.com"
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        aria-describedby="acesso-msg"
      />
      <button className="btn btn-escuro" type="submit">Quero acesso antecipado →</button>
      <small id="acesso-msg" role="status" className={ok ? 'ok' : ''}>{msg}</small>
    </form>
  )
}

export default function App() {
  useRevelar()
  return (
    <>
      <Ilha />
      <header className="nav">
        <div className="container">
          <a href="#topo" className="logo"><NotchMark size={28} /><BrandWordmark /></a>
          <a href="#acesso" className="btn btn-primario">Quero acesso</a>
        </div>
      </header>

      <main id="topo">
        <div className="container hero">
          <div className="win-badge"><WindowsIcon size={13} /><span>Disponível para Windows · Acesso antecipado</span></div>
          <h1>Tudo do seu PC<span>a uma tecla de distância.</span></h1>
          <p className="sub">Painel do sistema, área de transferência, tarefas, arquivos e um assistente de IA, numa ilha no topo da tela. Passe o mouse ou chame com Alt + Espaço e volte ao que importa.</p>
          <div className="acoes">
            <a href="#acesso" className="btn btn-primario">Quero acesso antecipado →</a>
            <a href="#recursos" className="btn btn-fantasma">Ver os recursos ↓</a>
          </div>
          <p className="confianca"><WindowsIcon size={12} /><span>Disponível para Windows · Começa sem chave de API · Sem spam</span></p>

          <NotchShowcase />
        </div>

        <section id="recursos">
          <div className="container">
            <div className="titulo-centro rev">
              <div className="eyebrow">Recursos</div>
              <h2>Tudo o que você usa,<br />na ilha.</h2>
              <p className="muted">Seis recursos pensados para o seu dia de trabalho, sem trocar de janela para cada coisa.</p>
            </div>
            <div className="grade3">
              {recursos.map((r) => {
                const Icone = r.icone
                return (
                  <article key={r.titulo} className="cartao recurso rev">
                    <span className="recurso-icone" aria-hidden="true"><Icone size={20} strokeWidth={1.8} /></span>
                    <h3>{r.titulo}</h3>
                    <p>{r.texto}</p>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <section id="como-funciona">
          <div className="container">
            <div className="titulo-centro rev">
              <div className="eyebrow">Como funciona</div>
              <h2>Do primeiro uso ao dia a dia, em três passos.</h2>
            </div>
            <div className="grade3 passos">
              {passos.map((p) => (
                <div className="passo rev" key={p.n}>
                  <span className="num">{p.n}</span><h3>{p.t}</h3><p>{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="titulo-centro rev">
              <div className="eyebrow">Assistente</div>
              <h2>Começa sem chave.<br />Cresce com você.</h2>
              <p className="muted">Use o modo local hoje. Se quiser, conecte um serviço de IA com a sua chave, quando fizer sentido.</p>
            </div>
            <div className="grade3">
              {assistente.map((a) => (
                <article key={a.tag} className={`cartao rev ${a.amarelo ? 'amarelo' : ''}`}>
                  <span className="tag">{a.tag}</span>
                  <h3>{a.titulo}</h3>
                  <p>{a.texto}</p>
                  <a href="#acesso">{a.cta}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="container duas">
            <div className="rev">
              <div className="eyebrow">Foco</div>
              <h2>Mais presença.<br />Menos abas abertas.</h2>
            </div>
            <div className="presenca-lista rev">
              <div><h3><WindowsIcon size={15} className="win-ic" />Nativo no Windows</h3><p>Roda no seu PC, perto de onde você já trabalha. Nada de abrir outro site para conferir o sistema ou pedir ajuda.</p></div>
              <div><h3>Tudo a uma tecla</h3><p>Widgets, tarefas, arquivos e assistente no mesmo lugar, sem trocar de janela.</p></div>
              <div><h3>Do seu jeito</h3><p>Seis temas visuais e widgets que você liga ou desliga. A ilha tem a sua cara.</p></div>
            </div>
          </div>
        </section>

        <section id="duvidas">
          <div className="container duas" style={{ alignItems: 'start' }}>
            <div className="rev">
              <div className="eyebrow">Perguntas</div>
              <h2>Talvez você esteja pensando…</h2>
              <p className="muted">Respostas diretas para as dúvidas mais comuns antes de entrar na lista.</p>
            </div>
            <Faq />
          </div>
        </section>

        <section className="cta-bloco" id="acesso">
          <div className="container">
            <div className="cta duas rev">
              <div>
                <div className="eyebrow">Acesso antecipado</div>
                <h2>Garanta o seu lugar na lista.</h2>
                <p className="cta-sub">Avisamos por e-mail quando o seu acesso abrir. Sem spam.</p>
              </div>
              <FormAcesso />
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <span className="rodape-marca"><NotchMark size={22} /><BrandWordmark /></span>
          <span>© 2026 NotchFyuAi. Todos os direitos reservados.</span>
          <span className="rodape-win"><WindowsIcon size={12} />Disponível para Windows</span>
        </div>
      </footer>
    </>
  )
}

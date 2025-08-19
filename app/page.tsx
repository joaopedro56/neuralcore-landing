// --- file: app/page.tsx ---
'use client'
import { useEffect, useState } from 'react'
import { Shield, Play, ChevronRight, ChevronLeft, Cpu, Eye, Activity, CheckCircle2, Zap, Server, Link as LinkIcon, Lock, Video, Users, FileText, MessageCircle } from 'lucide-react'

export default function Page() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-[#0b0f14] text-[#EAF2F7]">
      {/* Header */}
      <header className={`fixed top-0 inset-x-0 z-50 transition-all ${scrolled ? 'bg-[#0b0f14]/80 backdrop-blur border-b border-white/10 py-2' : 'bg-transparent py-4'}`}>
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-emerald-400"/>
            <span className="font-semibold tracking-wide">NeuralCore</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="#solucoes" className="hover:text-cyan-300">Soluções</a>
            <a href="#diferenciais" className="hover:text-cyan-300">Diferenciais</a>
            <a href="#integracoes" className="hover:text-cyan-300">Integrações</a>
            <a href="#faq" className="hover:text-cyan-300">FAQ</a>
            <a href="#contato" className="hover:text-cyan-300">Contato</a>
          </nav>
          <a href="#contato" className="hidden md:inline-flex items-center gap-2 rounded-2xl px-4 py-2 bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#0b0f14] font-semibold shadow-lg">
            Solicitar demo <ChevronRight size={16} />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-28 md:pt-32 pb-16 overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-3xl md:text-5xl font-semibold leading-tight">
              Segurança inteligente, <span className="text-cyan-400">sem falsos alarmes</span>
            </h1>
            <p className="mt-4 text-slate-300 max-w-xl">
              Confirmamos eventos de sensores com visão computacional e analítica de vídeo de alta performance — no local ou na nuvem.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#contato" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#0b0f14] font-semibold shadow-lg">
                Solicitar demonstração <ChevronRight size={18} />
              </a>
              <a href="#demo" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-white/15 hover:border-white/30 transition">
                <Play size={18}/> Ver em ação
              </a>
            </div>
            <div className="mt-3 inline-flex items-center gap-2 text-xs rounded-full px-3 py-1 border border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
              <CheckCircle2 className="w-4 h-4"/> POC disponível
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-[#0e141b] p-4 shadow-2xl">
            <div className="grid grid-cols-3 gap-2">
              {Array.from({ length: 9 }).map((_, i) => (
                <div key={i} className="aspect-video rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 relative overflow-hidden">
                  {i % 3 === 0 ? (
                    <span className="absolute top-2 right-2 text-[11px] px-2 py-0.5 rounded-full bg-red-500/20 text-red-300 border border-red-500/30">Pessoa detectada</span>
                  ) : (
                    <span className="absolute top-2 right-2 text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">OK</span>
                  )}
                  <div className="absolute bottom-2 left-2 text-[11px] text-white/70">CAM {i+1}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Demo (placeholder) */}
      <section id="demo" className="py-10 md:py-16 bg-[#0e141b] border-y border-white/5">
        <div className="mx-auto max-w-6xl px-4 grid lg:grid-cols-2 gap-8 items-center">
          <div className="aspect-video rounded-3xl border border-white/10 bg-[#0b1118] relative overflow-hidden shadow-xl">
            <div className="absolute inset-0 flex items-center justify-center text-slate-400">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-white/20 mb-4"><Play/></div>
                <div className="text-sm">Preview do vídeo/gravidade do sistema</div>
                <div className="text-xs text-slate-500">(substitua por vídeo real ou animação)</div>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Veja em ação</h2>
            <p className="text-slate-300 mt-3">Demonstração guiada do ConfirmIA, AnalyticSEG e CrowdVision em cenários reais de perímetro e áreas comuns.</p>
            <ul className="mt-5 space-y-2 text-slate-300 text-sm">
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 w-4 h-4 text-emerald-300"/> Integração com câmeras existentes</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 w-4 h-4 text-emerald-300"/> Evidências visuais e exportação</li>
              <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 w-4 h-4 text-emerald-300"/> Operação local ou nuvem</li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a href="#contato" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#0b0f14] font-semibold shadow-lg">
                Agendar demo <ChevronRight size={18} />
              </a>
              <a href="#solucoes" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-white/15 hover:border-white/30 transition">
                Ver soluções <ChevronRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Soluções */}
      <section id="solucoes" className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl md:text-3xl font-semibold mb-10">Soluções</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <ProductCard title="ConfirmIA" subtitle="Confirmação de sensores com visão computacional" bullets={["Reduz falsos alarmes","Foco no que é crítico","Integra com rotinas existentes"]}/>
            <ProductCard title="AnalyticSEG" subtitle="Vídeo analítico personalizável" bullets={["Personalização de alertas","Alta performance","Local ou nuvem","Compatível com DVR/IP","Integra com VMS e REST API"]}/>
            <ProductCard title="CrowdVision" subtitle="Aglomerações sob controle" bullets={["Contagem em tempo real","Relatórios automáticos","Eventos, condomínios e espaços públicos"]}/>
          </div>

          {/* Carrossel */}
          <div className="mt-12">
            <h3 className="text-xl md:text-2xl font-semibold mb-4">Galeria de telas</h3>
            <Carousel slides={[
              { src: "/assets/prints/analyticseg_grid.png", alt: "AnalyticSEG – Grid", title: "AnalyticSEG – Grid", caption: "Detecção em tempo real" },
              { src: "/assets/prints/confirmia_diagrama.png", alt: "ConfirmIA – Diagrama", title: "ConfirmIA – Diagrama", caption: "Sensor → Câmera → Alerta real" },
              { src: "/assets/prints/crowdvision_heatmap.png", alt: "CrowdVision – Heatmap", title: "CrowdVision – Heatmap", caption: "Mapa de calor de aglomeração" }
            ]}/>
          </div>
        </div>
      </section>

      {/* Diferenciais */}
      <section id="diferenciais" className="py-12 md:py-20 bg-[#0e141b] border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-2xl md:text-3xl font-semibold mb-10">Diferenciais</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <DiffCard icon={<Zap/>} title="Resposta rápida" desc="Atenção imediata às ocorrências relevantes."/>
            <DiffCard icon={<CheckCircle2/>} title="Redução de falsos alarmes" desc="Central foca no que é crítico."/>
            <DiffCard icon={<LinkIcon/>} title="Integração simples" desc="APIs e webhooks para seus sistemas."/>
            <DiffCard icon={<Cpu/>} title="Personalização" desc="Regras e telas sob medida."/>
            <DiffCard icon={<Server/>} title="Local ou Nuvem" desc="Implante on‑premise ou em cloud."/>
            <DiffCard icon={<FileText/>} title="Painéis & Evidências" desc="Exportação de imagens e relatórios."/>
          </div>
        </div>
      </section>

      {/* Integrações & Selos de confiança */}
      <section id="integracoes" className="py-12 md:py-20">
        <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-10 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">Integrações & compatibilidade</h2>
            <p className="text-slate-300 mt-3 max-w-xl">
              <strong>Sem trocar seu parque de CFTV.</strong> Compatível com câmeras analógicas (via DVR/encoders) e IP. Integra com VMS, alarmes e REST API.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {["DVR","NVR","VMS","RTSP","HTTP","Webhook"].map(tag => (
                <div key={tag} className="rounded-xl border border-white/10 px-3 py-2 text-sm text-slate-300 bg-[#0e141b]">{tag}</div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xl font-semibold mb-4">Selos de confiança</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <Seal icon={<Lock/>} title="LGPD‑ready" desc="Controles de retenção e acesso."/>
              <Seal icon={<Server/>} title="On‑premise ou Cloud" desc="Flexível ao seu cenário."/>
              <Seal icon={<LinkIcon/>} title="APIs & Webhooks" desc="Integrações rápidas."/>
              <Seal icon={<Video/>} title="Câmeras existentes" desc="Analógicas (via DVR) e IP."/>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-12 md:py-20 bg-[#0e141b] border-y border-white/5">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-2xl md:text-3xl font-semibold mb-8">FAQ</h2>
          <div className="divide-y divide-white/10">
            <Faq q="Preciso trocar minhas câmeras?" a="Não. Suportamos câmeras existentes (analógicas via DVR/encoders) e IP."/>
            <Faq q="Funciona sem internet?" a="Sim. Pode operar localmente; relatórios/alertas podem sincronizar quando houver conexão."/>
            <Faq q="Integra com meu sistema de alarme/VMS?" a="Temos APIs e webhooks; avaliamos no POC para sua realidade."/>
            <Faq q="E privacidade/LGPD?" a="Processamento focado em segurança, com controles de retenção e acesso."/>
            <Faq q="Como é a implantação?" a="Validação rápida (POC), depois expansão por etapas."/>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section id="contato" className="py-12 md:py-20">
        <div className="mx-auto max-w-4xl px-4">
          <div className="rounded-3xl border border-white/10 bg-[#0e141b] p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-semibold">Pronto para ver na prática?</h2>
            <p className="text-slate-300 mt-2">Agende uma demonstração guiada e receba um diagnóstico do seu cenário.</p>
            <div className="mt-3 inline-flex items-center gap-2 text-xs rounded-full px-3 py-1 border border-emerald-400/30 bg-emerald-400/10 text-emerald-200">
              <CheckCircle2 className="w-4 h-4"/> POC disponível
            </div>
            <form className="grid md:grid-cols-2 gap-4 mt-6">
              <Input label="Nome" placeholder="Seu nome"/>
              <Input label="Empresa" placeholder="Nome da empresa"/>
              <Input label="E‑mail" type="email" placeholder="voce@empresa.com"/>
              <Input label="Telefone/WhatsApp" placeholder="(11) 99999‑9999"/>
              <div className="md:col-span-2">
                <label className="text-sm text-slate-300">Mensagem</label>
                <textarea className="mt-2 w-full rounded-xl bg-transparent border border-white/15 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400/50 placeholder:text-slate-500" rows={4} placeholder="Conte rapidamente o seu cenário"/>
              </div>
              <div className="md:col-span-2 flex items-center gap-2 text-sm text-slate-400">
                <input id="lgpd" type="checkbox" className="accent-cyan-400"/>
                <label htmlFor="lgpd">Concordo com a política de privacidade (LGPD).</label>
              </div>
              <div className="md:col-span-2 flex flex-wrap gap-3">
                <button type="button" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#0b0f14] font-semibold shadow-lg">
                  Quero uma demonstração <ChevronRight size={18} />
                </button>
                <button type="button" className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 border border-white/15 hover:border-white/30 transition">
                  Receber catálogo PDF <FileText size={18}/>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t border-white/10 text-sm">
        <div className="mx-auto max-w-7xl px-4 flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-400 to-emerald-400"/>
            <div>
              <div className="font-semibold">NeuralCore</div>
              <div className="text-slate-400">Segurança inteligente em vídeo</div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-slate-400">
            <div>
              <div className="text-slate-200 mb-2">Mapa</div>
              <ul className="space-y-1">
                <li><a href="#solucoes" className="hover:text-cyan-300">Soluções</a></li>
                <li><a href="#diferenciais" className="hover:text-cyan-300">Diferenciais</a></li>
                <li><a href="#integracoes" className="hover:text-cyan-300">Integrações</a></li>
                <li><a href="#faq" className="hover:text-cyan-300">FAQ</a></li>
              </ul>
            </div>
            <div>
              <div className="text-slate-200 mb-2">Contato</div>
              <ul className="space-y-1">
                <li>comercial@neuralcore.ai</li>
                <li>(19) 99598‑5511</li>
              </ul>
            </div>
            <div>
              <div className="text-slate-200 mb-2">Legal</div>
              <ul className="space-y-1">
                <li>Termos de uso</li>
                <li>Política de privacidade</li>
              </ul>
            </div>
            <div>
              <div className="text-slate-200 mb-2">Social</div>
              <ul className="space-y-1">
                <li>LinkedIn</li>
                <li>Instagram</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      {/* Botão WhatsApp flutuante */}
      <a href="#contato" className="fixed bottom-6 right-6 inline-flex items-center gap-2 rounded-full px-4 py-3 bg-[#25D366] text-[#072b12] font-semibold shadow-xl">
        <MessageCircle size={18}/> Fale com a gente
      </a>
    </div>
  )
}

function ProductCard({ title, subtitle, bullets }: any) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#0e141b] p-6 flex flex-col gap-4">
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="text-slate-400 text-sm">{subtitle}</p>
      <ul className="text-sm text-slate-300 space-y-1">
        {bullets.map((b: string, idx: number) => <li key={idx} className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 w-4 h-4 text-emerald-300"/> {b}</li>)}
      </ul>
    </div>
  )
}

function DiffCard({ icon, title, desc }: any) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0e141b] p-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">{icon}</div>
        <div className="font-semibold">{title}</div>
      </div>
      <p className="text-sm text-slate-300 mt-2">{desc}</p>
    </div>
  )
}

function Seal({ icon, title, desc }: any) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0e141b] p-5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-400/20 to-emerald-400/20 flex items-center justify-center text-cyan-300">{icon}</div>
        <div className="font-semibold">{title}</div>
      </div>
      <p className="text-sm text-slate-300 mt-2">{desc}</p>
    </div>
  )
}

function Faq({ q, a }: { q: string; a: string }) {
  return (
    <details className="py-4">
      <summary className="cursor-pointer list-none flex items-start justify-between gap-4">
        <span className="font-medium">{q}</span>
        <ChevronRight className="shrink-0 rotate-90 opacity-60"/>
      </summary>
      <p className="mt-2 text-slate-300">{a}</p>
    </details>
  )
}

function Input({ label, ...props }: any) {
  return (
    <div>
      <label className="text-sm text-slate-300">{label}</label>
      <input {...props} className="mt-2 w-full rounded-xl bg-transparent border border-white/15 px-4 py-3 outline-none focus:ring-2 focus:ring-cyan-400/50 placeholder:text-slate-500"/>
    </div>
  )
}

function Carousel({ slides }: { slides: { src: string; alt: string; title?: string; caption?: string }[] }) {
  const [i, setI] = useState(0)
  const prev = () => setI(v => (v - 1 + slides.length) % slides.length)
  const next = () => setI(v => (v + 1) % slides.length)
  const s = slides[i]

  return (
    <div className="relative">
      <div className="aspect-video rounded-3xl border border-white/10 bg-[#0b1118] overflow-hidden">
        <img src={s.src} alt={s.alt} className="w-full h-full object-cover" />
      </div>
      <button onClick={prev} aria-label="Slide anterior" className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-black/30 backdrop-blur hover:bg-black/50"><ChevronLeft/></button>
      <button onClick={next} aria-label="Próximo slide" className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-black/30 backdrop-blur hover:bg-black/50"><ChevronRight/></button>
      {(s.title || s.caption) && (
        <div className="mt-3 text-sm text-slate-300">
          <span className="font-medium">{s.title}</span>
          {s.caption && <span className="text-slate-400"> — {s.caption}</span>}
        </div>
      )}
      <div className="mt-3 flex items-center gap-2">
        {slides.map((_, idx) => (
          <button key={idx} aria-label={`Ir para slide ${idx + 1}`} onClick={() => setI(idx)} className={`w-2.5 h-2.5 rounded-full ${idx === i ? 'bg-cyan-400' : 'bg-white/20'}`}/>
        ))}
      </div>
    </div>
  )
}

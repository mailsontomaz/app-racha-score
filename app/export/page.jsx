import Link from 'next/link';

export default function Export() {
  return (
    <>
      <header className="app-header">
        <div className="app-header__left">
          <div className="app-header__title">Exportar</div>
          <div className="app-header__sub">Boletim da rodada</div>
        </div>
      </header>

      <main className="app-main">
        <div className="sec-label">Selecionar rodada</div>
        <div className="round-chips">
          <div className="chip">Rod. 01 <span style={{fontFamily:'var(--ff-mono)', fontSize:'9px', color:'var(--text-3)'}}>jan</span></div>
          <div className="chip">Rod. 02 <span style={{fontFamily:'var(--ff-mono)', fontSize:'9px', color:'var(--text-3)'}}>mar</span></div>
          <div className="chip is-on"><i></i>Rod. 03 <span style={{fontFamily:'var(--ff-mono)', fontSize:'9px', color:'var(--racha-ink)'}}>abr</span></div>
        </div>

        <div className="sec-label">Prévia · Rodada 03</div>
        <div className="pdf-preview">
          <div className="pdf-preview__eyebrow">Areias do Polo · Temporada 2026</div>
          <div className="pdf-preview__title">Rodada 03</div>
          <div style={{fontFamily:'var(--ff-mono)', fontSize:'9px', color:'#6C7580', marginTop:'2px'}}>16.abr.2026 · 8 jogadores · 2 jogos</div>
          <div className="pdf-preview__hr"></div>

          <div className="pdf-row" style={{fontSize:'9px', borderBottom:'2px solid #0A0E12', paddingBottom:'6px', marginBottom:'4px'}}>
            <strong>Nome</strong><span>G · A · P · Fr · Pts</span>
          </div>
          <div className="pdf-row"><strong>Robinho</strong><span>4 · 1 · 1 · 0 · 38,00</span></div>
          <div className="pdf-row"><strong>Viana</strong><span>3 · 2 · 1 · 0 · 31,25</span></div>
          <div className="pdf-row"><strong>Araujo</strong><span>2 · 3 · 0 · 1 · 26,50</span></div>
          <div className="pdf-row"><strong>Mauro</strong><span>1 · 4 · 0 · 0 · 21,00</span></div>
          <div className="pdf-row"><strong>Jander</strong><span>2 · 1 · 0 · 1 · 14,50</span></div>
          <div className="pdf-row"><strong>Bibo</strong><span>1 · 2 · 0 · 2 · 9,75</span></div>

          <div className="pdf-preview__meta">A4 · Racha Score · Rod.03 · 16.ABR.26</div>
        </div>

        <a href="#" className="btn btn--whatsapp">
          <svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
          Compartilhar no WhatsApp
        </a>
        <a href="#" className="btn btn--dark">
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          Baixar PDF
        </a>
        <a href="#" className="btn btn--ghost">Ver todas as rodadas</a>

        <div style={{marginTop:'16px', padding:'12px 14px', border:'1.5px solid var(--border-soft)', borderRadius:'var(--r-md)'}}>
          <div style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'11px', textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--text-2)', marginBottom:'6px'}}>O que vai no boletim</div>
          <div style={{fontFamily:'var(--ff-mono)', fontSize:'11px', color:'var(--text-3)', lineHeight:1.6, letterSpacing:'0.02em'}}>
            Tabela da rodada com gols, assistências, putas e frangos de cada jogador. Pontuação final, artilheiro, garçom e maior humilhador. Pronto pra imprimir ou mandar no zap.
          </div>
        </div>
      </main>

      <nav className="app-nav">
        <Link href="/" className="nav-tab">
          <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          Home
        </Link>
        <Link href="/live" className="nav-tab nav-tab--live-dot">
          <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>
          Ao vivo
        </Link>
        <Link href="/ranking" className="nav-tab">
          <svg viewBox="0 0 24 24"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
          Ranking
        </Link>
        <Link href="/export" className="nav-tab is-active">
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          Exportar
        </Link>
      </nav>
    </>
  );
}

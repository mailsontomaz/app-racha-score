import Link from 'next/link';

export default function Home() {
  return (
    <>
      <header className="app-header">
        <div className="app-header__left">
          <div className="app-header__title">Racha<em>.</em></div>
          <div className="app-header__sub">Rod. 03 · 16.abr.26 · Areias do Polo</div>
        </div>
        <div className="app-header__actions">
          <button className="app-header__btn" aria-label="Configurações">
            <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="hero-tile">
          <div className="hero-tile__left">
            <div className="hero-tile__label">Meu score · Rod. 03</div>
            <div className="hero-tile__value">31<small>,25</small></div>
            <div className="hero-tile__sub">Viana · Jumentus</div>
          </div>
          <div className="hero-tile__badge">#2</div>
        </div>

        <div className="sec-label">Esta rodada</div>
        <div className="stat-grid">
          <div className="s-tile is-accent">
            <div className="s-tile__label">Gols</div>
            <div className="s-tile__value">3</div>
            <div className="s-tile__delta up">+2,00 bônus</div>
          </div>
          <div className="s-tile">
            <div className="s-tile__label">Assistências</div>
            <div className="s-tile__value">2</div>
            <div className="s-tile__delta">+4,00 pts</div>
          </div>
          <div className="s-tile">
            <div className="s-tile__label">Putas</div>
            <div className="s-tile__value">1</div>
            <div className="s-tile__delta">+1,00 pt</div>
          </div>
          <div className="s-tile">
            <div className="s-tile__label">Frangos</div>
            <div className="s-tile__value">0</div>
            <div className="s-tile__delta">sem goleiro</div>
          </div>
        </div>

        <div className="sec-label">Último jogo</div>
        <div className="match">
          <div className="match__head">Rod. 03 · 16.abr.26 · encerrado</div>
          <div className="match__body">
            <div className="match__team">
              <div className="match__crest" style={{background:'#F4C430', color:'#0A0E12'}}>JU</div>
              <div>
                <div className="match__team-name">Jumentus</div>
                <div className="match__team-result">vitória</div>
              </div>
            </div>
            <div className="match__score">3 <span>×</span> 1</div>
            <div className="match__team rev">
              <div className="match__crest" style={{background:'#1B4D8C', color:'#fff'}}>HP</div>
              <div>
                <div className="match__team-name">Horriver</div>
                <div className="match__team-result">derrota</div>
              </div>
            </div>
          </div>
        </div>
        <div className="match">
          <div className="match__head">Rod. 03 · 16.abr.26 · encerrado</div>
          <div className="match__body">
            <div className="match__team">
              <div className="match__crest" style={{background:'#E63946', color:'#fff'}}>RM</div>
              <div>
                <div className="match__team-name">Real Mat.</div>
                <div className="match__team-result">derrota</div>
              </div>
            </div>
            <div className="match__score">0 <span>×</span> 2</div>
            <div className="match__team rev">
              <div className="match__crest" style={{background:'#F4C430', color:'#0A0E12'}}>JU</div>
              <div>
                <div className="match__team-name">Jumentus</div>
                <div className="match__team-result">vitória</div>
              </div>
            </div>
          </div>
        </div>

        <div className="sec-label">Top artilheiros <Link href="/ranking">Ver tudo →</Link></div>
        <div className="p-row is-top1">
          <div className="p-row__rank">01</div>
          <div className="p-row__avatar" style={{background:'#F4C430', color:'#0A0E12'}}>RB</div>
          <div>
            <div className="p-row__name">Robinho</div>
            <div className="p-row__sub">JU · 4G 1A</div>
          </div>
          <div className="p-row__score">38,00</div>
        </div>
        <div className="p-row">
          <div className="p-row__rank">02</div>
          <div className="p-row__avatar" style={{background:'#F4C430', color:'#0A0E12'}}>VI</div>
          <div>
            <div className="p-row__name">Viana</div>
            <div className="p-row__sub">JU · 3G 2A</div>
          </div>
          <div className="p-row__score">31,25</div>
        </div>
        <div className="p-row">
          <div className="p-row__rank">03</div>
          <div className="p-row__avatar" style={{background:'#E63946', color:'#fff'}}>AR</div>
          <div>
            <div className="p-row__name">Araujo</div>
            <div className="p-row__sub">RM · 2G 3A</div>
          </div>
          <div className="p-row__score">26,50</div>
        </div>
      </main>

      <nav className="app-nav">
        <Link href="/" className="nav-tab is-active">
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
        <Link href="/export" className="nav-tab">
          <svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
          Exportar
        </Link>
      </nav>
    </>
  );
}

import Link from 'next/link';

export default function Live() {
  return (
    <>
      <header className="app-header">
        <div className="app-header__left">
          <div className="app-header__title">Ao <em>vivo</em></div>
          <div className="app-header__sub">Rod. 03 · Jogo 2 de 2</div>
        </div>
        <div className="app-header__actions">
          <button className="app-header__btn" aria-label="Desfazer último evento">
            <svg viewBox="0 0 24 24"><polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 .49-3.5"/></svg>
          </button>
        </div>
      </header>

      <main className="app-main">
        <div className="scoreboard">
          <div className="scoreboard__head">
            <div className="scoreboard__live"><i></i> Live</div>
            <div className="scoreboard__timer">3º · 18′</div>
          </div>
          <div className="scoreboard__body">
            <div className="scoreboard__team">
              <div className="scoreboard__crest" style={{background:'#E63946', color:'#fff'}}>RM</div>
              <div>
                <div className="scoreboard__team-name">Real Matismo</div>
              </div>
            </div>
            <div className="scoreboard__score">0 <span>×</span> 2</div>
            <div className="scoreboard__team rev">
              <div className="scoreboard__crest" style={{background:'#F4C430', color:'#0A0E12'}}>JU</div>
              <div>
                <div className="scoreboard__team-name">Jumentus</div>
              </div>
            </div>
          </div>
          <div className="scoreboard__periods">
            <div className="scoreboard__dot on"></div>
            <div className="scoreboard__dot on"></div>
            <div className="scoreboard__dot on"></div>
            <div className="scoreboard__dot"></div>
            <div className="scoreboard__dot"></div>
          </div>
        </div>

        <div className="player-select">
          <div className="player-select__label">Selecionar jogador</div>
          <div className="player-chips">
            <div className="chip-player is-on">Viana <span>JU</span></div>
            <div className="chip-player">Robinho <span>JU</span></div>
            <div className="chip-player">Jander <span>JU</span></div>
            <div className="chip-player">Araujo <span>RM</span></div>
            <div className="chip-player">Bibo <span>HP</span></div>
            <div className="chip-player">Mauro <span>RM</span></div>
          </div>
        </div>

        <div className="sec-label">Registrar evento</div>
        <div className="event-grid">
          <button className="event-btn is-primary">
            <div className="event-btn__icon">⚽</div>
            <div className="event-btn__label">+ Gol</div>
          </button>
          <button className="event-btn">
            <div className="event-btn__icon">🎯</div>
            <div className="event-btn__label">+ Assist.</div>
          </button>
          <button className="event-btn">
            <div className="event-btn__icon">🎩</div>
            <div className="event-btn__label">+ Puta</div>
          </button>
          <button className="event-btn is-danger">
            <div className="event-btn__icon">🍗</div>
            <div className="event-btn__label">+ Frango</div>
          </button>
          <button className="event-btn">
            <div className="event-btn__icon">🛡️</div>
            <div className="event-btn__label">+ Desarm.</div>
          </button>
          <button className="event-btn">
            <div className="event-btn__icon">😤</div>
            <div className="event-btn__label">+ SIT</div>
          </button>
        </div>

        <div className="sec-label">Últimos eventos</div>
        <ul className="tl">
          <li className="tl-item">
            <div className="tl-item__time">18′</div>
            <div className="tl-item__dot">⚽</div>
            <div className="tl-item__event">
              Viana
              <em>gol · JU · 2–0</em>
            </div>
          </li>
          <li className="tl-item">
            <div className="tl-item__time">14′</div>
            <div className="tl-item__dot">🎯</div>
            <div className="tl-item__event">
              Robinho
              <em>assistência p/ Viana</em>
            </div>
          </li>
          <li className="tl-item">
            <div className="tl-item__time">09′</div>
            <div className="tl-item__dot">⚽</div>
            <div className="tl-item__event">
              Jander
              <em>gol · JU · 1–0</em>
            </div>
          </li>
          <li className="tl-item">
            <div className="tl-item__time">06′</div>
            <div className="tl-item__dot">🎩</div>
            <div className="tl-item__event">
              Viana
              <em>puta em Mauro · chapéu</em>
            </div>
          </li>
          <li className="tl-item">
            <div className="tl-item__time">02′</div>
            <div className="tl-item__dot">😤</div>
            <div className="tl-item__event">
              Araujo
              <em>SIT desperdiçada</em>
            </div>
          </li>
        </ul>
      </main>

      <nav className="app-nav">
        <Link href="/" className="nav-tab">
          <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          Home
        </Link>
        <Link href="/live" className="nav-tab is-active nav-tab--live-dot">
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

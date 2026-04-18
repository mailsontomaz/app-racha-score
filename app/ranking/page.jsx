import Link from 'next/link';

export default function Ranking() {
  return (
    <>
      <header className="app-header">
        <div className="app-header__left">
          <div className="app-header__title">Ranking</div>
          <div className="app-header__sub">Temporada 2026 · 3 rodadas</div>
        </div>
      </header>

      <main className="app-main">
        <div className="seg">
          <button className="seg-btn is-on">Jogadores</button>
          <button className="seg-btn">Times</button>
          <button className="seg-btn">Estatísticas</button>
        </div>

        <div className="sec-label">Top 3 · Rodada 03</div>
        <div className="podium">
          <div className="podium-step">
            <div className="podium-step__pos">01</div>
            <div className="podium-step__avatar" style={{background:'#F4C430', color:'#0A0E12'}}>RB</div>
            <div className="podium-step__name">Robinho</div>
            <div className="podium-step__score">38,00</div>
            <div className="podium-step__team">JU</div>
          </div>
          <div className="podium-step">
            <div className="podium-step__pos">02</div>
            <div className="podium-step__avatar" style={{background:'#F4C430', color:'#0A0E12'}}>VI</div>
            <div className="podium-step__name">Viana</div>
            <div className="podium-step__score">31,25</div>
            <div className="podium-step__team">JU</div>
          </div>
          <div className="podium-step">
            <div className="podium-step__pos">03</div>
            <div className="podium-step__avatar" style={{background:'#E63946', color:'#fff'}}>AR</div>
            <div className="podium-step__name">Araujo</div>
            <div className="podium-step__score">26,50</div>
            <div className="podium-step__team">RM</div>
          </div>
        </div>

        <div className="sec-label">Tabela geral</div>
        <div className="rk">
          <table>
            <thead>
              <tr>
                <th>#&nbsp;&nbsp;Nome</th>
                <th>G</th>
                <th>A</th>
                <th>P</th>
                <th>Fr</th>
                <th>Pts</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>01</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Robinho</strong></td>
                <td>13</td><td>8</td><td>3</td><td>0</td>
                <td className="col-hi">81,75</td>
              </tr>
              <tr className="is-me">
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>02</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Viana</strong></td>
                <td>10</td><td>9</td><td>4</td><td>0</td>
                <td className="col-hi">75,25</td>
              </tr>
              <tr>
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>03</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Araujo</strong></td>
                <td>8</td><td>11</td><td>2</td><td>1</td>
                <td className="col-hi">49,50</td>
              </tr>
              <tr>
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>04</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Mauro</strong></td>
                <td>5</td><td>14</td><td>1</td><td>0</td>
                <td className="col-hi">47,25</td>
              </tr>
              <tr>
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>05</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Jander</strong></td>
                <td>7</td><td>5</td><td>0</td><td>2</td>
                <td className="col-hi">35,00</td>
              </tr>
              <tr>
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>06</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Bibo</strong></td>
                <td>4</td><td>6</td><td>1</td><td>3</td>
                <td className="col-hi">22,50</td>
              </tr>
              <tr>
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>07</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Fred</strong></td>
                <td>3</td><td>4</td><td>0</td><td>1</td>
                <td className="col-hi">18,75</td>
              </tr>
              <tr>
                <td><span style={{fontFamily:'var(--ff-mono)', color:'var(--text-3)', marginRight:'8px'}}>08</span><strong style={{fontFamily:'var(--ff-cond)', fontWeight:700, fontSize:'13px', textTransform:'uppercase'}}>Gleison</strong></td>
                <td>2</td><td>3</td><td>0</td><td>4</td>
                <td className="col-hi">10,00</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div style={{fontFamily:'var(--ff-mono)', fontSize:'10px', color:'var(--text-3)', textAlign:'center', marginTop:'10px', letterSpacing:'0.1em', textTransform:'uppercase'}}>
          G · Gols &nbsp;·&nbsp; A · Assistências &nbsp;·&nbsp; P · Putas &nbsp;·&nbsp; Fr · Frangos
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
        <Link href="/ranking" className="nav-tab is-active">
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

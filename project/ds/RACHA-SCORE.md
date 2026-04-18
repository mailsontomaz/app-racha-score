# Racha Score — Design System

Design system do app mobile de estatísticas de pelada **Racha Score** (Areias do Polo · Temporada 2026).

O app captura gols, assistências, putas e frangos em tempo real durante o racha, e exporta um PDF bonito pra turma do zap no fim da noite.

---

## Estrutura do projeto

```
project/ds/
├── tokens.css                  — Tokens CSS (fonte única da verdade)
├── 00-index.html               — Hub do design system
├── 01-colors.html              — Paleta de cores
├── 02-type.html                — Tipografia
├── 03-spacing.html             — Espaçamento, raios, elevação e motion
├── 04-brand.html               — Logo, escudos dos times e léxico
├── 05-components-base.html     — Componentes base (botões, chips, inputs…)
└── 06-components-match.html    — Componentes de partida (placar, ranking, PDF…)
```

Abra `00-index.html` no browser para navegar pelo sistema completo.

---

## Tokens

Todos os valores de design ficam em `tokens.css` e são consumidos via CSS custom properties.

### Cores brand

| Token | Valor | Uso |
|---|---|---|
| `--racha-sand` | `#F2E7D3` | Base da marca (areia) |
| `--racha-ink` | `#0A0E12` | Texto e superfícies escuras |
| `--racha-lime` | `#D4FF3A` | Acento primário (neon sport) |
| `--racha-coral` | `#FF5B3A` | Estados ao vivo / ação |

### Cores dos times

| Time | Token | Cor |
|---|---|---|
| Jumentus | `--team-jumentus` | `#F4C430` (ouro) |
| Real Matismo | `--team-real` | `#E63946` (vermelho) |
| Horriver Plate | `--team-horriver` | `#1B4D8C` (azul) |

### Tipografia

| Família | Variável | Uso |
|---|---|---|
| Archivo | `--ff-display` | Títulos, números, corpo |
| Archivo Narrow | `--ff-cond` | Labels, nomes de jogadores |
| JetBrains Mono | `--ff-mono` | Placares, timestamps, tabelas |

### Espaçamento (base 4px)

`--s-1` (4px) → `--s-10` (72px)

### Elevação

| Token | Descrição |
|---|---|
| `--e-sticker` | Sombra dura 2px — estilo figurinha no caderno |
| `--e-1` … `--e-4` | Elevações progressivas |

---

## Componentes

### Base (05)
- **Botão** `.btn` — primary, dark, coral, ghost; tamanhos sm/default/lg/icon/block
- **Chip** `.chip` — default, on (lime), ink, live (coral pulsante)
- **Input** `.input` — texto e numérico
- **Stepper** `.stepper` — incremento/decremento
- **Toggle** `.toggle` — on/off com animação
- **Checkbox** `.check`
- **Segmented control** `.seg`

### Partida (06)
- **Scoreboard** `.scoreboard` — placar ao vivo (fundo ink)
- **Player row** `.p-row` — linha de jogador com rank, avatar, nome e score
- **Stat tile** `.s-tile` — KPI com valor destacado e delta
- **Match card** `.match` — card de confronto (live, futuro, encerrado)
- **Timeline** `.tl` — log de eventos da partida
- **Ranking table** `.rk` — tabela de classificação
- **PDF preview** `.pdf` — prévia do boletim de exportação

---

## Princípios de design

1. **Dedo gordo** — alvos de toque ≥ 44px, zero menu escondido
2. **Número rei** — dados em monospace tabular, big number sempre visível
3. **Linguagem de boteco** — puta, frango, garçom, bet; sem termos corporativos
4. **PDF como troféu** — o boletim imprimível é o output final da noite

---

## Léxico da várzea

| Termo | Significado |
|---|---|
| **Puta** | Humilhação (chapéu, caneta, embaixadinha) — +1 ponto |
| **Frango** | Erro de goleiro |
| **Garçom** | Artilheiro de assistências |
| **Bet** | Jogador que resolveu sozinho (drible + gol + assistência) |
| **Des. Fake** | Desarme que não foi — entrou mas a bola já tinha saído |
| **SIT** | Chance clara desperdiçada |

---

## Dark mode

Adicione `data-theme="dark"` no elemento `<html>` para ativar o tema escuro. Todos os tokens semânticos invertem automaticamente.

```html
<html lang="pt-BR" data-theme="dark">
```

---

*Racha Score · Design System v0.1 · Areias do Polo · Temporada 2026*

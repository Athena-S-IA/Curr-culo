---
name: "Porto & Ferrovia — Editorial Industrial"
description: "Sistema de design editorial e técnico para currículos executivos e portfólios de Engenharia de Produção e Operações Logísticas Multimodais."
---

## Overview

Este sistema traduz precisão operacional, liderança de campo e clareza executiva em uma interface editorial moderna. Inspirado na materialidade de terminais portuários, malhas ferroviárias e papel técnico de arquivo, o visual equilibra autoridade analítica (KPIs, Lean, Six Sigma) com humanização na gestão de equipes. A estética combina superfícies claras em tom de papel quente (`#FAF9F7`), tipografia geométrica expressiva nos títulos (`Syne`), leitura limpa no corpo (`DM Sans`) e dados tabulares em `Space Mono`.

## Colors

A paleta **Crimson Port & Paper** ancora a identidade em um vermelho-vinho profundo (`primary`) que remete ao minério e à sinalização ferroviária, equilibrado por um azul-petróleo marítimo (`secondary` / `accent`) para elementos de dados, logística portuária e tags técnicas.

- **Primary:** Usado em chamadas principais, marcadores de linha do tempo ativa, destaques de impacto e estados selecionados.
- **Secondary / Accent:** Usado em indicadores de infraestrutura, badges de ferramentas (Power BI, SAP, Lean) e métricas secundárias.
- **Surfaces:** Camadas tonais quentes (`surface`, `surface-container-low`, `surface-container`) criam hierarquia sem depender de sombras pesadas.

```yaml
colors:
  accent: "#1E4E5F"
  success: "#005346"
  light:
    primary: "#6C001B"
    on-primary: "#FFFFFF"
    primary-container: "#8C1D2F"
    on-primary-container: "#FFFFFF"
    secondary: "#1E4E5F"
    on-secondary: "#FFFFFF"
    secondary-container: "#D7EEF7"
    on-secondary-container: "#143845"
    tertiary: "#003A30"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#D2F2EA"
    on-tertiary-container: "#00382E"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    background: "#FAF9F7"
    on-background: "#1A1C1B"
    surface: "#FAF9F7"
    surface-dim: "#DADAD8"
    surface-bright: "#FAF9F7"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F4F3F1"
    surface-container: "#EFEEEC"
    surface-container-high: "#E9E8E6"
    surface-container-highest: "#E3E2E0"
    on-surface: "#1A1C1B"
    surface-variant: "#FBDBDB"
    on-surface-variant: "#574142"
    outline: "#8B7171"
    outline-variant: "#DEBFC0"
  dark:
    primary: "#FFB3B6"
    on-primary: "#680019"
    primary-container: "#8C1D2F"
    on-primary-container: "#FFEDEC"
    secondary: "#A0CDE1"
    on-secondary: "#003545"
    secondary-container: "#1F4F60"
    on-secondary-container: "#DEF4FF"
    tertiary: "#90D3C2"
    on-tertiary: "#00382E"
    tertiary-container: "#005346"
    on-tertiary-container: "#BAFEEC"
    error: "#FFB4AB"
    on-error: "#690005"
    background: "#121413"
    on-background: "#E3E2E0"
    surface: "#121413"
    surface-dim: "#121413"
    surface-bright: "#383938"
    surface-container-lowest: "#0D0E0E"
    surface-container-low: "#1A1C1B"
    surface-container: "#1E201F"
    surface-container-high: "#292A29"
    surface-container-highest: "#343534"
    on-surface: "#E3E2E0"
    surface-variant: "#574142"
    on-surface-variant: "#DEBFC0"
    outline: "#A68A8B"
    outline-variant: "#574142"
```

## Typography

A estratégia tipográfica une três papéis distintos: **Syne** para presença editorial em títulos e nomes; **DM Sans** para leitura fluida de descrições operacionais e competências; e **Space Mono** para datas, KPIs numéricos, siglas técnicas e metadados de localização. Todo nível acima de `32px` possui um equivalente `-mobile`.

```yaml
typography:
  display-lg:
    fontFamily: "Syne"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Syne"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Syne"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Syne"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Syne"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 25px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "DM Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  mono-md:
    fontFamily: "Space Mono"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  mono-sm:
    fontFamily: "Space Mono"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.25px
```

## Layout & Spacing

No desktop (`1280px+`), o layout utiliza uma grade assimétrica de 12 colunas (`max-w-[1200px]`): uma coluna lateral fixa (sticky rail de 4 colunas) para identidade, disponibilidade e ações de contato rápido, e uma narrativa principal rolável (8 colunas) para resumo executivo, métricas de impacto, linha do tempo na VLI, formação e matriz de competências. No mobile (`390px`), o layout colapsa para coluna única com cabeçalho compacto, barra de ações rápidas e seções empilhadas com ritmo de `4px`/`8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

## Elevation & Depth

A hierarquia visual é construída por **camadas tonais** (`surface` → `surface-container-low` → `surface-container-lowest`) combinadas com **bordas sutis de 1px** (`outline-variant`). Não utilizamos sombras pesadas nem glassmorphism excessivo; cartões interativos ganham elevação suave e destaque de borda no estado hover.

## Shapes

O sistema adota uma linguagem **híbrida de cartões e pílulas**: contêineres estruturais usam cantos arredondados de `16px` (`lg`), elementos internos e botões secundários usam `12px` (`md`), enquanto pílulas de ação, filtros de categoria e tags de status utilizam arredondamento total (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

As transições são rápidas, mecânicas e precisas — refletindo controle operacional. Mudanças de estado em botões, filtros e accordions ocorrem em `150ms` com desaceleração suave (`ease-out`), animando apenas `transform`, `opacity` e cores. Nada oscila ou pulsa sem propósito.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.4, 0, 1, 1)
```

## Voice & Content Strategy

- **Tom de voz:** Executivo, direto, orientado a resultados mensuráveis e liderança colaborativa. Evita adjetivos vazios; prioriza verbos de ação e escopo real (ferrovias, portos, terminais, KPIs, contratos).
- **Capitalização:** Sentence case em títulos de seções, descrições e botões; siglas técnicas sempre em maiúsculas (`PCP`, `KPIs`, `VLI`, `VBA`, `SAP`, `SSMA`, `Lean`, `Six Sigma`).
- **Ações:** Rótulos orientados a ação concreta (`Copiar e-mail`, `Abrir LinkedIn`, `Ver detalhes`, `Filtrar por área`).
- **Números e datas:** Datas no formato `Mês/Ano` ou `Ano` em fonte monoespaçada com `tabular-nums`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`

---
version: alpha
name: Pedro Luz
description: Página pessoal de um desenvolvedor backend. Mostra o que ele sabe com um sistema que funciona na tela.
colors:
  primary: "#13242E"
  secondary: "#3F5763"
  tertiary: "#B00D62"
  on-tertiary: "#FFFFFF"
  light:
    surface: "#FBFBF2"
    surface-raised: "#FFFFFF"
    water: "#BFE3EE"
    code: "#13242E"
    on-code: "#E8F1F3"
    on-code-muted: "#A9C0CA"
  dark:
    surface: "#0D1C24"
    surface-raised: "#17303B"
    water: "#113240"
    on-surface: "#E8F1F3"
    on-surface-muted: "#A9C0CA"
    tertiary: "#FF9CCB"
    on-tertiary: "#3A0320"
    contact: "#5E0B38"
    code: "#081319"
typography:
  display:
    fontFamily: Overpass
    fontSize: 52px
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: -0.01em
  headline:
    fontFamily: Overpass
    fontSize: 32px
    fontWeight: 800
    lineHeight: 1.2
  title:
    fontFamily: Overpass
    fontSize: 22px
    fontWeight: 800
    lineHeight: 1.25
  body:
    fontFamily: Overpass
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Overpass
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.4
  code:
    fontFamily: Overpass Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.6
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  xxl: 96px
rounded:
  sm: 6px
  md: 10px
  lg: 16px
components:
  page:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.primary}"
  page-muted:
    backgroundColor: "{colors.light.surface}"
    textColor: "{colors.secondary}"
  water:
    backgroundColor: "{colors.light.water}"
    textColor: "{colors.primary}"
  water-muted:
    backgroundColor: "{colors.light.water}"
    textColor: "{colors.secondary}"
  water-accent:
    backgroundColor: "{colors.light.water}"
    textColor: "{colors.tertiary}"
  panel:
    backgroundColor: "{colors.light.surface-raised}"
    textColor: "{colors.primary}"
    rounded: "{rounded.lg}"
  button-primary:
    backgroundColor: "{colors.tertiary}"
    textColor: "{colors.on-tertiary}"
    rounded: "{rounded.md}"
  code:
    backgroundColor: "{colors.light.code}"
    textColor: "{colors.light.on-code}"
  code-muted:
    backgroundColor: "{colors.light.code}"
    textColor: "{colors.light.on-code-muted}"
  page-dark:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface}"
  page-dark-muted:
    backgroundColor: "{colors.dark.surface}"
    textColor: "{colors.dark.on-surface-muted}"
  water-dark:
    backgroundColor: "{colors.dark.water}"
    textColor: "{colors.dark.on-surface}"
  water-dark-muted:
    backgroundColor: "{colors.dark.water}"
    textColor: "{colors.dark.on-surface-muted}"
  water-dark-accent:
    backgroundColor: "{colors.dark.water}"
    textColor: "{colors.dark.tertiary}"
  panel-dark:
    backgroundColor: "{colors.dark.surface-raised}"
    textColor: "{colors.dark.on-surface}"
    rounded: "{rounded.lg}"
  button-primary-dark:
    backgroundColor: "{colors.dark.tertiary}"
    textColor: "{colors.dark.on-tertiary}"
    rounded: "{rounded.md}"
  contact-dark:
    backgroundColor: "{colors.dark.contact}"
    textColor: "{colors.dark.on-surface}"
  code-dark:
    backgroundColor: "{colors.dark.code}"
    textColor: "{colors.dark.on-surface}"
---

# Pedro Luz

<!-- Formato e regras: https://github.com/joaoaluz/confianca-em-agentes (ui-ux.md). -->

## Overview

**O produto:** a página pessoal do Pedro. Quem visita é recrutador, líder técnico ou colega de
profissão, quase sempre com pouco tempo e pelo celular.

**A tarefa:** perceber primeiro que ele é desenvolvedor backend; entender em seguida como ele pensa
um sistema; e, por último, falar com ele.

**Personalidade:** clara, concreta, paraense.
**Não é:** terminal de hacker, startup genérica, currículo colado na web.

**Referências:**
- Carta náutica: rota, ilha, boia e profundidade se leem de relance.
- Os barcos da região de Belém e Ananindeua: levam a carga de um trapiche a outro, cada um no seu
  tempo. É o mesmo que uma mensagem faz entre serviços.
- Placa de estrada: a Overpass nasceu do alfabeto das placas e continua legível em corpo pequeno.

**O lugar ousado:** o mapa do começo. Cada serviço da AWS é uma ilha e cada mensagem é um barco. A
pessoa envia um pedido de açaí, pode derrubar a entrega e vê o resto continuar. Todo o resto da
página é quieto.

## Colors

- **Tinta (primary):** texto e títulos. **Ardósia (secondary):** texto de apoio.
- **Rota (tertiary):** o caminho da mensagem no mapa, a ação principal e o contato. Mais nada.
- **Água:** o fundo do mapa e da trajetória. **Terra (surface):** o fundo de leitura.
- **Contorno (marrom):** só nas curvas de nível do mapa, nunca em texto.
- Sem gradiente de enfeite, sem brilho, sem vidro. No escuro, é o mesmo mapa à noite.

## Typography

Overpass para tudo e Overpass Mono só no código. Seis tamanhos, três pesos: 400 no texto, 600 em
rótulos e 800 nos títulos. As fontes ficam no repositório, sem CDN de terceiros. Tamanhos em `rem`.

## Layout

- Celular primeiro, sem rolagem lateral em 320 px.
- Faixas de cor de ponta a ponta; conteúdo até 75 rem; texto corrido até 65 caracteres.
- No computador, o mapa ocupa quase dois terços da primeira tela.
- Espaços em múltiplos de 4.

## Elevation & Depth

A luz vem de cima. O botão sobe e afunda ao apertar. Só o painel do diagrama de migração tem
superfície elevada. O resto se separa por espaço e por cor de fundo.

## Shapes

`sm` em etiquetas e abas, `md` em botões, `lg` em painéis e na foto.

## Motion & Micro-interaction

| Token | Duração | Curva | Uso |
|---|---|---|---|
| `resposta` | 120 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | Botão, aba, link |
| `troca` | 240 ms | `cubic-bezier(0.23, 1, 0.32, 1)` | Etapas da migração |
| `barco` | 700 a 1100 ms | `ease-in-out` | Um trecho da rota |

O único momento animado é a viagem, e só quando a pessoa pede. Com "reduzir movimento" ligado, o
barco aparece direto em cada parada.

## Voice & Content Strategy

- Primeira pessoa, frases curtas, sem adjetivo que o visitante não possa conferir.
- "Participei" quando foi em equipe, "liderei" só quando liderou.
- Nenhum nome de empresa ou cliente e nenhum termo do negócio delas. O mapa e o código são um
  exemplo inventado: um pedido de açaí.

## Components

HTML, CSS e JavaScript sem dependências e sem etapa de build. Controles nativos: botão, checkbox,
rádio e abas com teclado.

## Do's and Don'ts

- Faça: toda tecnologia citada aparece ligada ao que ela resolve.
- Faça: ícone sempre com texto.
- Não faça: barra de porcentagem de habilidade.
- Não faça: cartão dentro de cartão, emoji como ícone, rótulo em caixa alta.

# 🧭 ARA 3199 · Catálogo da Família 31xx

![ARA 3199](docs/banner.svg)

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

O hub da família ARA 31xx: um catálogo trilíngue dos outros **99 agents** (ara3100–ara3198), com contador 99/99 visível, busca por número, nome ou grupo nos três idiomas, filtros por grupo com contagens e favoritos locais. Cada card linka para a página do agent (`https://allyxzs.github.io/araNNNN/`) e para o repositório dele (`https://github.com/allyxzs/araNNNN`).

## Como a família é composta

A família 31xx cresceu em três blocos, e este catálogo reflete isso exatamente:

- **ara3100–ara3149 — Automação & Fluxos Inteligentes** (50 agents): 10 temas (Gatilhos, Agendamentos, Webhooks, APIs, Integrações, Filas, Pipelines, RPA, Chatbots, Notificações) × 5 papéis (Arquiteto de Fluxos, Engenheiro de Automação, Cronista dos Sistemas, Guia de Integrações, Guardião dos Processos).
- **ara3150–ara3159 — Logística** (10 agents): fila de reposição, separação por validade, conciliação de faturas, agrupador de fretes, transferência entre depósitos, contagem cíclica ABC, rastreador de pedidos parciais, cotador por volume, montagem de kits e janelas de doca.
- **ara3160–ara3198 — plano da EDITH** (39 agents) em oito grupos: Conteúdo (3160–3164), Hábitos e saúde (3165–3169), Viagens (3170–3174), Documentos (3175–3179), Código (3180–3184), Backup e segurança (3185–3189), Acessibilidade (3190–3194) e Rotinas diárias (3195–3198).
- **ara3199** é este hub.

## Como usar

Abra o `index.html` em qualquer navegador moderno (ou o site do GitHub Pages, quando publicado). Escolha o idioma no seletor EN/PT/ES — o inglês é o padrão, e sua escolha fica salva. Digite na busca para filtrar por número, nome ou grupo (acentos são ignorados), toque num grupo para filtrar por ele, favorite agents com a estrela e use "Só favoritos" para ver apenas esses.

## Local-first e privacidade

Tudo roda no seu navegador. Sua preferência de idioma e seus favoritos ficam só no `localStorage`, no namespace `ara3199:`. Sem conta, sem rastreamento, e a página não faz requisições de rede por conta própria — os únicos links de saída são os que você clica.

## Limites honestos

- Isto é um catálogo, não um lançador com status ao vivo: ele não verifica se a página de cada agent está no ar agora; um link pode falhar se aquele agent ainda não foi publicado ou se o deploy do Pages dele ainda está rodando.
- Os nomes dos agents vêm do README de cada um nos três idiomas; se um agent for renomeado depois, este catálogo precisa de atualização para acompanhar.
- Favoritos e idioma vivem num navegador, num aparelho; limpar os dados do site apaga tudo, e nada sincroniza.

## Testes

`node tests/run.mjs` confere os dados trilíngues completos, as 99 entradas únicas ara3100–ara3198, os links de Pages e repositório por entrada, os filtros de grupo com contagens somando 99, o viewport mobile e o namespace de armazenamento local.

## Licença

MIT — veja [LICENSE](LICENSE).

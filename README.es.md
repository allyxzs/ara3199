# 🧭 ARA 3199 · Catálogo de la Familia 31xx

![ARA 3199](docs/banner.svg)

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

El hub de la familia ARA 31xx: un catálogo trilingüe de los otros **99 agentes** (ara3100–ara3198), con contador 99/99 visible, búsqueda por número, nombre o grupo en los tres idiomas, filtros por grupo con conteos y favoritos locales. Cada tarjeta enlaza a la página del agente (`https://allyxzs.github.io/araNNNN/`) y a su repositorio (`https://github.com/allyxzs/araNNNN`).

## Cómo está compuesta la familia

La familia 31xx creció en tres bloques, y este catálogo lo refleja exactamente:

- **ara3100–ara3149 — Automatización y Flujos Inteligentes** (50 agentes): 10 temas (Disparadores, Programación, Webhooks, APIs, Integraciones, Colas, Pipelines, RPA, Chatbots, Notificaciones) × 5 roles (Arquitecto de Flujos, Ingeniero de Automatización, Cronista de los Sistemas, Guía de Integraciones, Guardián de los Procesos).
- **ara3150–ara3159 — Logística** (10 agentes): cola de reposición, preparación por caducidad, conciliación de facturas, consolidador de envíos, transferencia entre depósitos, conteo cíclico ABC, seguimiento de pedidos parciales, selector de ofertas por volumen, planificador de kits y planificador de muelles.
- **ara3160–ara3198 — plan de EDITH** (39 agentes) en ocho grupos: Contenido (3160–3164), Hábitos y salud (3165–3169), Viajes (3170–3174), Documentos (3175–3179), Código (3180–3184), Copias y seguridad (3185–3189), Accesibilidad (3190–3194) y Rutinas diarias (3195–3198).
- **ara3199** es este hub.

## Cómo usar

Abre `index.html` en cualquier navegador moderno (o el sitio de GitHub Pages, cuando esté publicado). Elige el idioma con el selector EN/PT/ES: el inglés es el predeterminado y tu elección queda guardada. Escribe en el buscador para filtrar por número, nombre o grupo (los acentos se ignoran), toca un grupo para filtrar por él, marca agentes como favoritos con la estrella y usa «Solo favoritos» para ver solo esos.

## Local-first y privacidad

Todo funciona en tu navegador. Tu preferencia de idioma y tus favoritos se guardan solo en `localStorage`, en el namespace `ara3199:`. Sin cuenta, sin rastreo, y la página no hace peticiones de red por su cuenta: los únicos enlaces de salida son los que tú pulsas.

## Límites honestos

- Esto es un catálogo, no un lanzador con estado en vivo: no comprueba si la página de cada agente está en línea ahora; un enlace puede fallar si ese agente aún no se publicó o si su despliegue de Pages todavía está en curso.
- Los nombres de los agentes vienen del README de cada uno en los tres idiomas; si un agente se renombra después, este catálogo necesita una actualización para seguirlo.
- Los favoritos y el idioma viven en un navegador y un dispositivo; borrar los datos del sitio los elimina y nada se sincroniza.

## Pruebas

`node tests/run.mjs` comprueba los datos trilingües completos, las 99 entradas únicas ara3100–ara3198, los enlaces de Pages y repositorio por entrada, los filtros de grupo con conteos que suman 99, el viewport móvil y el namespace de almacenamiento local.

## Licencia

MIT — ver [LICENSE](LICENSE).

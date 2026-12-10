# Pet Sitter · Site de Veterinária e Banho e Tosa

[English](README.md) · **Português**

Site responsivo e focado em conversão para uma médica veterinária com atendimento domiciliar. Tem agendamento online finalizado pelo WhatsApp, relógio "aberto agora / plantão" em tempo real, simulador de preços de banho e tosa e cálculo da taxa do Táxi Dog.

**Demonstração:** https://nimble-meerkat-0934dc.netlify.app

> **Projeto demonstrativo.** Feito como proposta para um cliente real. Parte do conteúdo é fictícia (registro profissional, cidade, depoimentos e alguns preços) e está marcada como `DEMONSTRAÇÃO` nos arquivos de configuração.

![Página inicial no computador](docs/home-desktop.jpg)

<p align="center">
  <img src="docs/booking-desktop.jpg" alt="Agendamento com resumo ao lado" width="68%">
  &nbsp;
  <img src="docs/home-mobile.jpg" alt="Página inicial no celular" width="24%">
</p>

## Funcionalidades

- **Agendamento em 4 etapas:** serviço, data e horário, dados do tutor e do pet, revisão. Os campos obrigatórios são validados em cada etapa. O endereço só é pedido na consulta domiciliar ou com Táxi Dog.
- **Finalização pelo WhatsApp:** monta uma mensagem organizada e abre o `wa.me`. O site deixa claro que o horário só é confirmado quando a equipe responde. Nenhum dado é salvo.
- **Calendário configurável:** dias e horários por serviço, intervalo, antecedência mínima, prazo máximo, feriados e datas bloqueadas. Datas passadas ficam bloqueadas no fuso da empresa (`America/Campo_Grande`).
- **Quadro de horários ao vivo:** mostra em tempo real se é horário comercial, plantão ou plantão 24h (domingos e feriados).
- **Banho e tosa:** preços por porte, adicionais, pacotes e estimativa do Táxi Dog pela distância.
- **Responsivo e acessível:** testado em 360, 768 e 1440 px. HTML semântico, foco visível no teclado, avisos com `aria-live` e respeito ao "reduzir movimento".
- **SEO:** metadados por página, imagem de compartilhamento, `sitemap.xml`, `robots.txt` e dados estruturados `VeterinaryCare`.
- **Detalhes:** animações ao rolar e trilha de pegadas que vai sumindo ao passar o mouse nos cards.

## Tecnologias

| Área | Ferramentas |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Estilo | Tailwind CSS 4 (tokens com `@theme`), ícones Lucide, `next/font` |
| Testes | Vitest (unitários), Playwright (ponta a ponta) |
| Qualidade | ESLint, `npm audit` (0 vulnerabilidades) |
| Hospedagem | Site estático no Netlify, com cabeçalhos de segurança |

## Decisões técnicas

- **Exportação estática (`output: "export"`).** O site não precisa de servidor: é rápido, barato de hospedar e tem pouca superfície de ataque. Para ter um backend no futuro, basta remover essa opção.
- **WhatsApp no lugar de um sistema de agendamento.** O cliente já trabalha pelo WhatsApp. O site organiza o pedido e a equipe confirma, sem cadastro nem banco de dados. A interface `AvailabilityProvider` em `src/lib/availability.ts` já está pronta para ligar uma agenda real depois.
- **Dados do negócio em um só lugar.** Telefone, horários, serviços, preços e textos ficam em `src/config/`, então mudar conteúdo não exige mexer nos componentes.
- **Cabeçalhos de segurança** (`public/_headers`): HSTS, Content-Security-Policy restrita (sem scripts de terceiros), `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy` e `Permissions-Policy`.
- **Testes nas regras de negócio:** geração de horários, limites de datas, feriados, validação e o texto exato da mensagem do WhatsApp. O teste ponta a ponta cobre navegação, menu do celular, agendamentos completos e rolagem horizontal em três tamanhos de tela.

## Como rodar

Requer [Node.js 20 ou superior](https://nodejs.org/).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # gera o site estático na pasta out/
npm start          # serve a pasta out/ em http://localhost:3000
```

## Testes

```bash
npm test           # testes unitários (Vitest)
npm run lint
```

Teste ponta a ponta (com o site rodando via `npm start`):

```bash
npm i -D playwright && npx playwright install chromium
BASE_URL=http://localhost:3000 npm run test:e2e
```

No Windows (PowerShell): `$env:BASE_URL="http://localhost:3000"; npm run test:e2e`

## Onde editar

| O que | Arquivo |
| --- | --- |
| Nome, WhatsApp, Instagram, horários, feriados, domínio, crédito do rodapé | `src/config/site.ts` |
| Serviços, horários de agendamento por serviço, datas bloqueadas | `src/config/services.ts` |
| Preços de banho e tosa, adicionais, taxas do Táxi Dog | `src/config/grooming.ts` |
| Perfil da veterinária, dúvidas frequentes, depoimentos | `src/config/content.ts` |
| Cores e fontes | `src/app/globals.css` |

Procure por `DEMONSTRAÇÃO`, `PREENCHER` e `CONFERIR` nesses arquivos para achar o que precisa de dados reais.

## Estrutura

```
src/
  app/          páginas: início, serviços, banho e tosa, sobre, agendar, contato (+ SEO)
  components/   layout, seções, agendamento, componentes de interface
  config/       dados do negócio (edite aqui)
  lib/          regras de horários, validação, preços, mensagem do WhatsApp
tests/          testes unitários e ponta a ponta
public/         imagens, logotipos, _headers
```

## Autor

Desenvolvido por **ValimTech Soluções em Informática** · [@AllanTrautm4nn](https://github.com/AllanTrautm4nn)

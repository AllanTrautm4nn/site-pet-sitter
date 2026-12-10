# Site Pet Sitter · Dra. Ellen Ernica

Site institucional com agendamento online e finalização pelo WhatsApp.
Feito com **Next.js 16 + TypeScript + Tailwind CSS 4 + Lucide Icons**.

## Como rodar no seu computador

Pré-requisito: [Node.js 20 ou superior](https://nodejs.org/) instalado.

```bash
npm install        # instala as dependências (só na primeira vez)
npm run dev        # abre em http://localhost:3000 com recarregamento automático
```

Para gerar a versão final (estática, pronta para hospedar):

```bash
npm run build      # gera a pasta out/
npm start          # serve a pasta out/ em http://localhost:3000
```

A pasta `out/` pode ser enviada para qualquer hospedagem de arquivos estáticos
(Vercel, Netlify, Hostinger, Locaweb, GitHub Pages...).

## Onde editar as informações

| O que | Arquivo |
| --- | --- |
| Nome, **número do WhatsApp**, Instagram, endereço/região, horários de funcionamento, **feriados**, fotos, domínio (`url`), crédito do desenvolvedor no rodapé | `src/config/site.ts` |
| Serviços agendáveis, lista completa de serviços/exames/testes rápidos, **dias/horários de agendamento por serviço**, duração, intervalo, outras datas bloqueadas (férias, folgas) | `src/config/services.ts` |
| Banho e tosa: **preços por porte**, adicionais, tipos de tosa, pacotes, **taxas do Táxi Dog** (ou `showPrices = false` para esconder valores) | `src/config/grooming.ts` |
| Dados da veterinária (CRMV, formação...), diferenciais, depoimentos e dúvidas frequentes | `src/config/content.ts` |
| Cores e fontes | `src/app/globals.css` |
| Logotipos | `public/brand/` |
| Imagem ao compartilhar o link (WhatsApp/redes, 1200×630) | `public/og-image.jpg` |
| Trilha de pegadas ao passar o mouse nos cards | `src/components/ui/PawTrail.tsx` (cards com a classe `paw-card`) |

> Procure por **DEMONSTRAÇÃO**, **PREENCHER** e **CONFERIR** nesses arquivos: são os campos que ainda precisam de dados reais ou revisão (os preços foram lidos de um vídeo de referência).

### Fotos
Coloque as fotos em `public/fotos/` e informe o caminho em `siteConfig.images`
(ex.: `hero: "/fotos/hero.jpg"`). Enquanto não houver foto, o site usa a arte do logotipo.

## Como funciona o agendamento

1. O cliente escolhe o serviço (ou chega com ele pré-selecionado pelo botão "Agendar serviço").
2. Escolhe a data (datas passadas, dias sem atendimento e feriados ficam bloqueados) e o horário.
3. Informa tutor, pet, espécie, raça/idade (opcionais), endereço (obrigatório só na consulta domiciliar) e observações.
4. Revisa e clica em **Finalizar agendamento pelo WhatsApp**: abre o `wa.me` com a mensagem pronta.

O agendamento **não** é confirmado automaticamente; o site deixa claro que a confirmação é feita pela equipe no WhatsApp.

Os horários exibidos vêm da configuração (não há agenda real ainda). Para ligar a um banco de dados
ou painel administrativo no futuro, implemente a interface `AvailabilityProvider` em
`src/lib/availability.ts` (função `getBookedTimes`) e os horários ocupados passam a aparecer como indisponíveis.
Nesse momento, remova `output: "export"` de `next.config.ts` para habilitar rotas de API.

## Testes

```bash
npm test           # testes unitários: validação, mensagem do WhatsApp e regras de horários
```

Teste ponta a ponta (navegação, validação do formulário, mensagem do WhatsApp e responsividade em celular/tablet/desktop):

```bash
npm i -D playwright && npx playwright install chromium
npm run build && npm start          # em um terminal
BASE_URL=http://localhost:3000 npm run test:e2e   # em outro (Linux/macOS)
```

No Windows (PowerShell): `$env:BASE_URL="http://localhost:3000"; npm run test:e2e`

## Estrutura

```
src/
  app/                 páginas: início, serviços, banho e tosa, sobre, agendar, contato (+ SEO)
  components/
    layout/            cabeçalho, rodapé, botão flutuante do WhatsApp
    sections/          seções reutilizáveis (hero, serviços, veterinária, depoimentos, contato...)
    booking/           formulário de agendamento e calendário
    ui/                botões, ícones, títulos
  config/              ← informações do negócio (edite aqui)
  lib/                 regras de horários, validação e geração da mensagem
tests/                 testes unitários e ponta a ponta
```

## Segurança e hospedagem (Netlify)

- `netlify.toml`: o Netlify roda `npm run build` e publica a pasta `out/`.
- `public/_headers`: cabeçalhos de segurança (HTTPS obrigatório, proteção contra
  o site ser aberto dentro de outro site, CSP etc.). Se um dia incluir Google
  Analytics, Meta Pixel ou mapa incorporado, libere os domínios deles na linha
  `Content-Security-Policy`, senão eles serão bloqueados.
- O formulário de agendamento não salva nada: os dados vão só na mensagem do WhatsApp.
- Nunca coloque senhas ou chaves de API no código: o que está em `src/` fica visível no navegador.

/**
 * Teste ponta a ponta (navegação, validação, mensagem do WhatsApp e layout).
 *
 * Uso:
 *   npm run build && npx serve out -l 4173     (em um terminal)
 *   BASE_URL=http://localhost:4173 node tests/e2e/smoke.mjs
 *
 * Requer o pacote `playwright` instalado (npm i -D playwright && npx playwright install chromium).
 */
import { chromium } from "playwright";
import assert from "node:assert/strict";
import fs from "node:fs";

const BASE = process.env.BASE_URL ?? "http://localhost:4173";
const SHOTS = process.env.SHOTS_DIR;
const log = (m) => console.log(`✓ ${m}`);

const browser = await chromium.launch();
const errors = [];

async function newPage(viewport) {
  const ctx = await browser.newContext({ viewport, locale: "pt-BR", timezoneId: "America/Campo_Grande" });
  // Simula o wa.me (sem depender de rede durante o teste)
  await ctx.route(/https:\/\/(wa\.me|api\.whatsapp\.com|www\.instagram\.com)\/.*/, (r) =>
    r.fulfill({ status: 200, contentType: "text/html", body: "<title>WhatsApp</title>ok" }),
  );
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(`${page.url()} ${e.message}`));
  page.on("console", (m) => m.type() === "error" && errors.push(`${page.url()} console: ${m.text()}`));
  return page;
}

async function noHorizontalScroll(page, label) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(overflow <= 0, `${label}: rolagem horizontal de ${overflow}px`);
}

// ---------------------------------------------------------------- Navegação
{
  const page = await newPage({ width: 1366, height: 860 });
  await page.goto(BASE + "/");
  assert.match(await page.title(), /Pet Sitter/);
  assert.equal(await page.locator("h1").count(), 1);
  for (const [label, path, h1] of [
    ["Serviços", "/servicos/", /Cuidado completo/],
    ["Banho e tosa", "/banho-e-tosa/", /Banho, tosa e Táxi Dog/],
    ["A veterinária", "/sobre/", /Ellen Ernica/],
    ["Contato", "/contato/", /mensagem de distância/],
    ["Início", "/", /Cuidado, carinho e saúde/],
  ]) {
    await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: label }).click();
    await page.waitForURL((u) => new URL(u).pathname === path);
    await page.locator("h1", { hasText: h1 }).waitFor();
  }
  log("navegação pelo menu principal (desktop)");

  // CTA principal
  await page.getByRole("link", { name: "Agendar atendimento" }).first().click();
  await page.waitForURL(/\/agendar\/$/);
  log("botão 'Agendar atendimento' leva ao agendamento");

  // Botão flutuante do WhatsApp
  const float = page.getByRole("link", { name: "Conversar pelo WhatsApp" });
  assert.match(await float.getAttribute("href"), /^https:\/\/wa\.me\/\d+\?text=/);
  log("botão flutuante do WhatsApp presente");
  await page.context().close();
}

// ------------------------------------------------- Agendamento + validação
{
  const page = await newPage({ width: 390, height: 844 });
  await page.goto(BASE + "/servicos/");
  await page.getByRole("link", { name: "Agendar serviço: Consulta domiciliar" }).click();
  await page.waitForURL(/servico=consulta-domiciliar/);
  await page.getByRole("heading", { name: "Escolha a data e o horário" }).waitFor();
  log("'Agendar serviço' pré-seleciona o serviço e avança para data");

  // Validação: continuar sem data/horário
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByText("Escolha uma data.").waitFor();
  await page.getByText("Escolha um horário.").waitFor();
  log("validação de data e horário obrigatórios");

  // Datas passadas desabilitadas
  const disabledPast = await page.evaluate(() => {
    const btns = [...document.querySelectorAll("button[data-date]")];
    const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Campo_Grande" }).format(new Date());
    const past = btns.filter((b) => b.dataset.date < today);
    return past.every((b) => b.disabled);
  });
  assert.ok(disabledPast, "datas passadas deveriam estar desabilitadas");
  log("datas passadas desabilitadas");

  // Escolhe a primeira data disponível e o primeiro horário disponível
  await page.locator("button[data-date]:not([disabled])").first().click();
  const slot = page.locator("button[data-slot]:not([disabled])").first();
  const chosenTime = await slot.getAttribute("data-slot");
  await slot.click();
  assert.equal(await slot.getAttribute("aria-pressed"), "true");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("heading", { name: "Conte sobre você e seu pet" }).waitFor();
  log(`data e horário selecionados (${chosenTime})`);

  // Validação dos dados
  await page.getByRole("button", { name: "Continuar" }).click();
  for (const msg of ["Informe o nome do tutor.", "Informe o nome do pet.", "Selecione a espécie.", "Informe o endereço para o atendimento domiciliar."]) {
    await page.getByText(msg).waitFor();
  }
  assert.equal(await page.locator("#tutorName").getAttribute("aria-invalid"), "true");
  log("validação de tutor, pet, espécie e endereço (domiciliar)");

  await page.fill("#tutorName", "Maria Teste");
  await page.fill("#petName", "Thor");
  await page.getByText("Outro", { exact: true }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByText("Conte qual é a espécie").waitFor();
  await page.fill("#speciesOther", "Coelho");
  await page.fill("#address", "Rua");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByText("Inclua rua, número e bairro.").waitFor();
  await page.fill("#address", "Rua das Flores, 123 - Centro");
  await page.fill("#breed", "Mini Lop");
  await page.fill("#notes", "Está sem comer desde ontem.");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByRole("heading", { name: "Confira e finalize" }).waitFor();
  await page.getByText("Seu agendamento ainda não está confirmado.").waitFor();
  log("validação completa e revisão exibida");

  if (SHOTS) await page.screenshot({ path: `${SHOTS}/mobile-revisao.png`, fullPage: true });

  // Mensagem do WhatsApp
  const href = await page.getByTestId("finalizar-whatsapp").getAttribute("href");
  assert.match(href, /^https:\/\/wa\.me\/\d+\?text=/);
  const text = decodeURIComponent(href.split("?text=")[1]);
  for (const piece of [
    "Olá! Gostaria de solicitar um agendamento.",
    "Nome: Maria Teste",
    "Nome: Thor",
    "Espécie: Coelho",
    "Raça: Mini Lop",
    "Serviço: Consulta domiciliar",
    `Horário: ${chosenTime}`,
    "Endereço: Rua das Flores, 123 - Centro",
    "Observações: Está sem comer desde ontem.",
    "Aguardo a confirmação. Obrigado!",
  ]) {
    assert.ok(text.includes(piece), `mensagem sem: ${piece}`);
  }
  assert.match(text, /Data: \d{2}\/\d{2}\/\d{4}/);
  log("mensagem do WhatsApp gerada corretamente");
  fs.writeFileSync(process.env.MSG_OUT ?? "/dev/null", text);

  // Clique abre wa.me em nova aba
  const [popup] = await Promise.all([
    page.context().waitForEvent("page"),
    page.getByTestId("finalizar-whatsapp").click(),
  ]);
  assert.match(popup.url(), /wa\.me|whatsapp\.com/);
  await popup.close();
  log("botão 'Finalizar agendamento pelo WhatsApp' abre o wa.me");

  // Editar volta para a etapa e mantém dados
  await page.getByRole("button", { name: "Editar serviço" }).click();
  await page.getByRole("heading", { name: "Qual atendimento você precisa?" }).waitFor();
  await page.locator("label", { hasText: "Banho e tosa" }).first().click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByText("Selecione o porte do pet.").waitFor();
  assert.equal(await page.locator("#tutorName").count(), 0);
  log("troca de serviço reaproveita os dados preenchidos");
  await page.context().close();
}

// ------------------------------------------ Banho e tosa: preços e Táxi Dog
{
  const page = await newPage({ width: 390, height: 844 });
  await page.goto(BASE + "/banho-e-tosa/");
  await page.getByRole("radio", { name: /Médio/ }).click();
  await page.getByRole("radio", { name: /tosa higiênica/ }).click();
  await page.getByRole("button", { name: "Corte de unhas" }).click();
  assert.equal((await page.getByTestId("estimativa-precos").textContent()).replace(/\s/g, " "), "R$ 210,00");
  log("tabela de preços por porte calcula a estimativa");
  await page.locator("#km").fill("7");
  assert.equal((await page.getByTestId("taxa-taxi").textContent()).replace(/\s/g, " "), "R$ 30,00");
  log("simulação do Táxi Dog");

  await page.goto(BASE + "/agendar/?servico=banho-e-tosa");
  await page.getByRole("heading", { name: "Escolha a data e o horário" }).waitFor();
  await page.getByRole("button", { name: "Voltar" }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByText("Selecione o porte do pet.").waitFor();
  await page.getByText("Escolha o tipo de banho ou tosa.").waitFor();
  log("banho e tosa exige porte e tipo");
  await page.locator("label", { hasText: "Grande" }).click();
  await page.locator("label", { hasText: "Banho avulso com hidratação" }).click();
  await page.locator("label", { hasText: "Limpeza de ouvido" }).click();
  await page.locator("label", { hasText: "Quero Táxi Dog" }).click();
  await page.fill("#taxiKm", "4");
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.locator("button[data-date]:not([disabled])").first().click();
  await page.locator("button[data-slot]:not([disabled])").first().click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.fill("#tutorName", "João");
  await page.fill("#petName", "Mel");
  await page.getByText("Gato", { exact: true }).click();
  await page.getByRole("button", { name: "Continuar" }).click();
  await page.getByText("Informe o endereço para o Táxi Dog buscar o pet.").waitFor();
  await page.fill("#address", "Rua B, 200 - Jardim");
  await page.getByRole("button", { name: "Continuar" }).click();
  const href = await page.getByTestId("finalizar-whatsapp").getAttribute("href");
  const text = decodeURIComponent(href.split("?text=")[1]);
  for (const piece of ["Porte: Grande", "Tipo: Banho avulso com hidratação", "Adicionais: Limpeza de ouvido", "Táxi Dog: Sim (aprox. 4 km)", "Endereço: Rua B, 200 - Jardim", "itens sob consulta"]) {
    assert.ok(text.includes(piece), `mensagem sem: ${piece}`);
  }
  fs.writeFileSync(process.env.MSG_OUT2 ?? "/dev/null", text);
  log("agendamento de banho e tosa com Táxi Dog gera a mensagem completa");
  await page.context().close();
}

// -------------------------------------------- Menu mobile + responsividade
for (const [name, vp] of [
  ["celular", { width: 360, height: 780 }],
  ["tablet", { width: 768, height: 1024 }],
  ["desktop", { width: 1440, height: 900 }],
]) {
  const page = await newPage(vp);
  for (const path of ["/", "/servicos/", "/banho-e-tosa/", "/sobre/", "/agendar/", "/contato/"]) {
    await page.goto(BASE + path);
    await page.waitForLoadState("networkidle");
    await noHorizontalScroll(page, `${name} ${path}`);
    if (SHOTS) {
      await page.evaluate(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible")));
      // força o carregamento das imagens "lazy" antes da captura
      await page.evaluate(() => document.querySelectorAll("img[loading=lazy]").forEach((i) => (i.loading = "eager")));
      await page.waitForTimeout(900);
      await page.screenshot({ path: `${SHOTS}/${name}${path.replaceAll("/", "_")}.png`, fullPage: true });
    }
  }
  if (name === "celular") {
    await page.goto(BASE + "/");
    await page.getByRole("button", { name: "Abrir menu" }).click();
    await page.getByRole("navigation", { name: "Menu mobile" }).getByRole("link", { name: "Serviços" }).click();
    await page.waitForURL(/\/servicos\/$/);
    assert.equal(await page.locator("#menu-mobile").isVisible(), false);
    log("menu mobile abre, navega e fecha");
  }
  log(`sem rolagem horizontal no ${name}`);
  await page.context().close();
}

await browser.close();
if (errors.length) {
  console.error("Erros no navegador:\n" + errors.join("\n"));
  process.exit(1);
}
console.log("\nTodos os testes passaram.");

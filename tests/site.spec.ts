import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("contratação por categoria e mensagens oficiais", async ({ page }) => {
  await page.goto("/");
  for (const [label, expected, message] of [
    ["Moto", "39,90", "motos"],
    ["Carro", "49,90", "carros"],
    ["Caminhão", "89,90", "telemetria avançada"],
    ["Frota empresarial", "Proposta personalizada", "frota empresarial"],
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    await expect(page.locator(".finder-result")).toContainText(expected);
    const href = await page.locator(".finder-result a").getAttribute("href");
    const url = new URL(href!);
    expect(url.origin + url.pathname).toBe("https://wa.me/5592981283802");
    expect(url.searchParams.get("text")).toContain(message);
  }
  for (const [id, price] of [
    ["moto", "39,90"],
    ["carro", "49,90"],
    ["caminhao", "89,90"],
  ]) {
    const href = await page.locator(`#plano-${id} a`).getAttribute("href");
    expect(new URL(href!).searchParams.get("text")).toContain(price);
  }
  await expect(page.locator(".reviews-section")).toHaveCount(0);
  await expect(
    page.locator('a[href="#"], a[href=""], a:not([href])'),
  ).toHaveCount(0);
});

test("recursos da demonstração, bloqueio e navegação por teclado", async ({
  page,
}) => {
  await page.goto("/#tecnologia");
  const blockTab = page.getByRole("tab", { name: /Bloqueio e desbloqueio/ });
  await blockTab.click();
  await page
    .getByRole("button", { name: "Simular bloqueio", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Simular desbloqueio", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".lock-demo")).toContainText(
    "Nenhum veículo real foi bloqueado",
  );
  await page
    .getByRole("button", { name: "Simular desbloqueio", exact: true })
    .click();
  for (const name of [
    "Monitoramento 24 horas",
    "Telemetria avançada",
    "Monitoramento de velocidade",
    "Consumo de combustível",
    "Identificação de motorista",
  ]) {
    await page.getByRole("tab", { name: new RegExp(name) }).click();
    await expect(
      page.getByRole("tab", { name: new RegExp(name) }),
    ).toHaveAttribute("aria-selected", "true");
  }
  await page.getByRole("tab", { name: /Rastreamento em tempo real/ }).click();
  await page.keyboard.press("ArrowDown");
  await expect(blockTab).toBeFocused();
  await expect(blockTab).toHaveAttribute("aria-selected", "true");
  await page
    .getByRole("button", { name: "Pausar demonstração", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Retomar demonstração", exact: true }),
  ).toBeVisible();
  await expect(page.locator(".simulation-note")).toContainText(
    "Dados fictícios",
  );
});

test("tema persistente, FAQ e navegação mobile", async ({ page }, testInfo) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Ativar tema claro", exact: true })
    .click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page
    .getByRole("button", { name: "Ativar tema escuro", exact: true })
    .click();
  if (testInfo.project.name === "mobile") {
    await page.getByRole("button", { name: "Abrir menu", exact: true }).click();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("button", { name: "Abrir menu", exact: true }),
    ).toBeFocused();
    await page.getByRole("button", { name: "Abrir menu", exact: true }).click();
    await page
      .locator(".main-nav")
      .getByRole("link", { name: "Planos", exact: true })
      .click();
    await expect(
      page.getByRole("button", { name: "Abrir menu", exact: true }),
    ).toHaveAttribute("aria-expanded", "false");
  }
  const question = page.getByRole("button", {
    name: "A instalação é gratuita?",
    exact: true,
  });
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(
    page.getByRole("button", {
      name: "Quanto custa o rastreamento veicular?",
      exact: true,
    }),
  ).toHaveAttribute("aria-expanded", "false");
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "false");
  await page.goto("/privacidade");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Política de privacidade",
  );
});

test("acessibilidade nos dois temas", async ({ page }) => {
  await page.goto("/");
  for (const theme of ["dark", "light"]) {
    if (theme === "light")
      await page
        .getByRole("button", { name: "Ativar tema claro", exact: true })
        .click();
    const report = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "best-practice"])
      .analyze();
    expect(
      report.violations.map((item) => ({
        id: item.id,
        nodes: item.nodes.map((node) => ({
          target: node.target,
          summary: node.failureSummary,
        })),
      })),
    ).toEqual([]);
  }
});

test("sem overflow, imagens válidas e conteúdo rastreável", async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === "mobile",
    "As larguras são verificadas nesta mesma execução desktop.",
  );
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  for (const width of [320, 375, 390, 768, 1024, 1440, 1536, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      `Largura ${width}`,
    ).toBeTruthy();
  }
  for (const id of ["planos", "frotas", "aplicativo", "contato"])
    await page.locator(`#${id}`).scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    Array.from(document.images).every(
      (img) => img.complete && img.naturalWidth > 0,
    ),
  );
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /39,90/,
  );
  const data = JSON.parse(
    await page.locator('script[type="application/ld+json"]').innerText(),
  );
  expect(
    data["@graph"].filter(
      (item: { "@type": string }) => item["@type"] === "Service",
    ),
  ).toHaveLength(3);
  expect(errors).toEqual([]);
});

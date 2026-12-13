import { expect, test, type Page } from "@playwright/test";

test.use({ reducedMotion: "no-preference" });

function demo(page: Page) {
  const phone = page.getByRole("region", {
    name: /FAO LIVE • Demonstração interativa/,
  });
  const button = (name: string) =>
    phone.getByRole("button", { name, exact: true });
  const map = phone.getByRole("img", { name: /Mapa ilustrativo/ });
  const marker = map.locator("g:has(> svg)");
  const position = () => marker.getAttribute("transform");
  const velocity = phone.getByText(/^\d+ km\/h$/);
  return { phone, button, map, marker, position, velocity };
}

test("FAO LIVE preserva cada veículo, acompanha o mapa e registra os comandos", async ({
  page,
}) => {
  const { phone, button, position, marker, velocity } = demo(page);
  await page.goto("/#fao-live");
  await expect(button("Retomar movimento")).toHaveCount(0);
  await expect(button("Pausar movimento")).toHaveCount(0);
  await expect(button("Moto no FAO Live")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(phone.getByRole("status")).toHaveText("Em movimento");
  await expect(velocity).not.toHaveText("0 km/h");
  const start = await position();
  await expect.poll(position).not.toBe(start);
  await button("Bloquear moto na simulação").click();
  await expect(phone.getByRole("status")).toHaveText("Veículo bloqueado");
  await expect(
    phone.getByText("Bloqueio realizado na simulação"),
  ).toBeVisible();
  await expect(velocity).toHaveText("0 km/h");
  const locked = await position();
  await page.waitForTimeout(700);
  expect(await position()).toBe(locked);

  await button("Centralizar mapa no veículo").click();
  await expect(button("Mostrar trajeto completo")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect
    .poll(() =>
      marker.evaluate((element) => {
        const pin = element as SVGGElement;
        const point = new DOMPoint()
          .matrixTransform(pin.getCTM()!)
          .matrixTransform(pin.ownerSVGElement!.getCTM()!.inverse());
        return [Math.round(point.x), Math.round(point.y)];
      }),
    )
    .toEqual([160, 139]);
  await button("Mostrar trajeto completo").click();
  for (const name of ["Carro", "Caminhão"]) {
    await button(name + " no FAO Live").click();
    await expect(button(name + " no FAO Live")).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(phone.getByRole("status")).toHaveText("Em movimento");
    await expect.poll(position).not.toBe(locked);
  }
  await button("Moto no FAO Live").click();
  await expect.poll(position).toBe(locked);
  await expect(phone.getByRole("status")).toHaveText("Veículo bloqueado");
  await button("Desbloquear moto na simulação").click();
  await expect(phone.getByRole("status")).toHaveText("Em movimento");
  await expect.poll(position).not.toBe(locked);
  await button("Bloquear moto na simulação").click();
  await expect(velocity).toHaveText("0 km/h");
  const stopped = await position();
  await button("Histórico").click();
  const log = phone.getByRole("region", { name: "Histórico do trajeto" });
  await expect(log).toContainText("Veículo bloqueado");
  await expect(log).toContainText("Veículo desbloqueado");
  await expect(log).toContainText("Posição registrada");
  await expect(log.locator("time").first()).toHaveText(/\d\d:\d\d:\d\d/);
  await page.keyboard.press("Escape");
  await expect(button("Histórico")).toBeFocused();
  expect(await position()).toBe(stopped);
});

test("movimento reduzido mantém o trajeto ativo e o bloqueio para o veículo", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/#fao-live");
  const { phone, button, position, velocity } = demo(page);
  await expect(phone.getByRole("status")).toHaveText("Em movimento");
  await expect(velocity).not.toHaveText("0 km/h");
  const initial = await position();
  await expect.poll(position).not.toBe(initial);
  await button("Bloquear moto na simulação").click();
  await expect(phone.getByRole("status")).toHaveText("Veículo bloqueado");
  await expect(velocity).toHaveText("0 km/h");
  const locked = await position();
  await page.waitForTimeout(700);
  expect(await position()).toBe(locked);
  await button("Desbloquear moto na simulação").click();
  await expect(phone.getByRole("status")).toHaveText("Em movimento");
  await expect.poll(position).not.toBe(locked);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const beforePreferenceChange = await position();
  await expect.poll(position).not.toBe(beforePreferenceChange);
});

test("movimento padrão, velocidade variável, pausa do site e interação por toque", async ({
  browser,
  baseURL,
}, testInfo) => {
  const mobile = testInfo.project.name === "mobile";
  const page = await browser.newPage({
    baseURL,
    reducedMotion: "no-preference",
    hasTouch: mobile,
    isMobile: mobile,
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1366, height: 768 },
  });
  const { phone, button, position, velocity } = demo(page);
  try {
    await page.goto("/");
    if (mobile)
      await page.getByRole("link", { name: "Testar o FAO LIVE" }).tap();
    await expect(phone.locator("time")).toHaveText(/\d\d:\d\d:\d\d/);
    const initial = await position();
    const firstSpeed = await velocity.innerText();
    await expect.poll(position).not.toBe(initial);
    await expect.poll(() => velocity.innerText()).not.toBe(firstSpeed);
    await page
      .getByRole("button", { name: "Pausar animações do site" })
      .click();
    await expect(velocity).toHaveText("0 km/h");
    const frozen = await position();
    await expect(phone.getByRole("status")).toHaveText("Veículo parado");
    expect(await position()).toBe(frozen);
    await page
      .getByRole("button", { name: "Retomar animações do site" })
      .click();
    await expect.poll(position).not.toBe(frozen);
    const press = async (label: string) =>
      mobile ? button(label).tap() : button(label).click();
    await press("Bloquear moto na simulação");
    await expect(velocity).toHaveText("0 km/h");
    await press("Desbloquear moto na simulação");
    await expect(phone.getByRole("status")).toHaveText("Em movimento");
    await press("Histórico");
    await expect(button("Fechar histórico")).toBeVisible();
    await press("Voltar");
    await expect(phone.getByRole("status")).toHaveText("Em movimento");
  } finally {
    await page.close();
  }
});

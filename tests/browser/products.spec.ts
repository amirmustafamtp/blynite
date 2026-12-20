import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { publicProducts } from "../../src/data/catalog";

test("catalogue groups apps and games and links to their detail pages", async ({
  page,
  request,
}) => {
  await page.goto("/products");
  await expect(page.locator("#apps .app-card")).toHaveCount(3);
  await expect(page.locator("#games .app-card")).toHaveCount(4);
  for (const p of publicProducts) {
    const section = page.locator(`#${p.group.toLowerCase()}`);
    await expect(
      section.getByRole("link", { name: p.name, exact: true }),
    ).toHaveAttribute("href", `/products/${p.slug}`);
    await expect(
      section.getByRole("link", {
        name: `Get ${p.name} on Google Play`,
        exact: true,
      }),
    ).toHaveAttribute("href", p.url);
  }
  await page
    .getByRole("link", { name: "View details", exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/\/products\/women-fitness$/);
  await page.getByRole("link", { name: "All Apps", exact: true }).click();
  await expect(page).toHaveURL(/\/products#apps$/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const p of publicProducts)
    expect(sitemap).toContain(`/products/${p.slug}`);
  expect((await request.get("/products/not-a-product")).status()).toBe(404);
  await page.goto("/");
  await expect(page.locator(".products-section .app-card")).toHaveCount(2);
  await expect(page.locator(".hero h1")).toHaveText(
    "IntelligenceBeyond Boundaries.",
  );
});

for (const width of [1440, 900, 390, 360])
  test(`products remain usable and accessible at ${width}px`, async ({
    page,
  }) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width, height: 950 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const route of [
      "/products",
      ...publicProducts.map((p) => `/products/${p.slug}`),
    ]) {
      expect((await page.goto(route))?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://blynite.com${route}`,
      );
      for (const img of await page.locator("main img").all()) {
        await img.scrollIntoViewIfNeeded();
        await expect(img).toBeVisible();
        await expect
          .poll(() =>
            img.evaluate(
              (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
            ),
          )
          .toBe(true);
      }
      if (route !== "/products") {
        const p = publicProducts.find((p) => route.endsWith(p.slug))!;
        await expect(page.locator(".product-gallery figure")).toHaveCount(4);
        await page.locator(".product-faq summary").first().click();
        await expect(
          page.locator(".product-faq details").first(),
        ).toHaveAttribute("open", "");
        await expect(page.locator(".product-support a").last()).toHaveAttribute(
          "href",
          p.privacyPath,
        );
        await expect(
          page
            .getByRole("link", {
              name: `Get ${p.name} on Google Play`,
              exact: true,
            })
            .first(),
        ).toHaveAttribute("href", p.url);
      }
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze()
        ).violations,
        route,
      ).toEqual([]);
    }
    expect(errors).toEqual([]);
    await page.goto("/products");
    await page.screenshot({
      path: `test-results/products-${width}.png`,
      fullPage: true,
    });
    await page.goto("/products/rickshaw-rush");
    await page.screenshot({
      path: `test-results/product-rickshaw-${width}.png`,
      fullPage: true,
    });
    await page.screenshot({
      path: `test-results/product-rickshaw-hero-${width}.png`,
    });
    await page.goto("/products/hearth-and-hue");
    await page.screenshot({
      path: `test-results/product-hearth-${width}.png`,
      fullPage: true,
    });
  });

test("Rickshaw Rush has a dedicated game page, safe depth effects, and data controls", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/products");
  await expect(page.locator(".showcase-meta")).toContainText(
    "4 games to discover",
  );
  const card = page
    .locator("#games .app-card")
    .filter({ hasText: "Rickshaw Rush: Rawalpindi" });
  await card.getByRole("link", { name: "View details", exact: true }).click();
  await expect(page).toHaveURL("/products/rickshaw-rush");
  await expect(page.locator("h1")).toHaveText("Small ride.Big Pindi energy.");
  const scene = page.locator("[data-rickshaw-scene]");
  const inner = scene.locator("[data-scene-tilt]");
  await scene.hover({ position: { x: 40, y: 50 } });
  await expect
    .poll(() => inner.evaluate((el) => el.style.getPropertyValue("--scene-x")))
    .not.toBe("");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect
    .poll(() => inner.evaluate((el) => getComputedStyle(el).transform))
    .toBe("none");
  await expect(
    page
      .locator(".product-support")
      .getByRole("link", { name: "Account deletion" }),
  ).toHaveAttribute("href", "/apps/rickshaw-rush/delete-account");
  await page.getByRole("link", { name: "See the gameplay" }).click();
  await expect(page).toHaveURL(/#gameplay$/);
  await expect(page.locator(".product-gallery figure")).toHaveCount(4);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const width of [1440, 900, 390, 360]) {
    await page.setViewportSize({ width, height: 950 });
    await page.goto("/products/rickshaw-rush");
    const hero = page.locator("section:has([data-rickshaw-scene])");
    const bounds = await hero.boundingBox();
    expect(bounds?.width).toBe(width);
    for (const layer of [
      hero.locator("[data-streetscape]"),
      hero.locator("canvas"),
    ]) {
      expect(await layer.boundingBox()).toEqual(bounds);
      await expect(layer).toHaveCSS("clip-path", "none");
      await expect(layer).toHaveCSS("border-radius", "0px");
    }
    await page.screenshot({
      path: `test-results/product-rickshaw-hero-${width}.png`,
    });
  }
});

test("Rickshaw Rush keeps the sky clear when an old skyline is cached", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  // The old public SVG included an opaque sky and another moon.
  await page.route("**/products/rickshaw-rush/skyline.svg", (route) =>
    route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%"/></svg>',
    }),
  );
  await page.goto("/products/rickshaw-rush");
  const rooftops = page.locator("[data-streetscape] [data-loop-metres]").nth(1);
  const skyIsClear = await rooftops.evaluate(async (element) => {
    const image = new Image();
    image.src = getComputedStyle(element).backgroundImage.slice(5, -2);
    await image.decode();
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
    const sky = ctx.getImageData(0, 0, canvas.width, 15);
    return sky.data.every((value) => value === 0);
  });
  expect(skyIsClear).toBe(true);
});

test("Rickshaw Rush drives, pauses and resumes on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/products/rickshaw-rush");
  const scene = page.locator("[data-rickshaw-scene]");
  await scene.scrollIntoViewIfNeeded();
  const canvas = scene.locator("canvas");
  await expect(scene).toHaveAttribute("data-driving", "ready", {
    timeout: 15000,
  });
  const pause = scene.getByRole("button", { name: "Pause driving animation" });
  await pause.click();
  const resume = scene.getByRole("button", {
    name: "Resume driving animation",
  });
  await expect(resume).toBeVisible();
  const layers = scene.locator("[data-loop-metres]");
  const offsets = () =>
    layers.evaluateAll((elements) =>
      elements.map((el) => new DOMMatrix(getComputedStyle(el).transform).m41),
    );
  await expect(layers).toHaveCount(4);
  const stopped = await offsets();
  const still = await canvas.screenshot();
  expect(await canvas.screenshot()).toEqual(still);
  expect(await offsets()).toEqual(stopped);
  await resume.click();
  await expect(pause).toBeVisible();
  await expect
    .poll(async () => still.equals(await canvas.screenshot()))
    .toBe(false);
  await expect
    .poll(async () => {
      const moving = await offsets();
      return moving.every((x, i) => x !== stopped[i]);
    })
    .toBe(true);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(pause).toBeHidden();
  await page.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(resolve)),
      ),
  );
  const reduced = await offsets();
  await canvas.screenshot();
  expect(await offsets()).toEqual(reduced);
});

test("Rickshaw Rush skips the model when reduced motion is requested", async ({
  page,
}) => {
  let requests = 0;
  page.on("request", (req) => {
    if (req.url().endsWith("/ride.glb")) requests++;
  });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/products/rickshaw-rush");
  const scene = page.locator("[data-rickshaw-scene]");
  await scene.scrollIntoViewIfNeeded();
  await expect(scene.locator("img")).toBeVisible();
  await expect(scene.getByRole("button")).toHaveCount(0);
  expect(requests).toBe(0);
});

test("Rickshaw Rush retains its poster if the 3D model is unavailable", async ({
  page,
}) => {
  await page.route("**/ride.glb", (route) => route.abort());
  const failed = page.waitForEvent("requestfailed", (request) =>
    request.url().endsWith("/ride.glb"),
  );
  await page.goto("/products/rickshaw-rush");
  await failed;
  const scene = page.locator("[data-rickshaw-scene]");
  await expect(scene.locator("img")).toHaveCSS("opacity", "1");
  await expect(scene.getByRole("button")).toHaveCount(0);
});

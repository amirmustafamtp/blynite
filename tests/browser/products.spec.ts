import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { publicProducts } from "../../src/data/catalog";

test("catalogue groups the six products and links to their detail pages", async ({
  page,
  request,
}) => {
  await page.goto("/products");
  await expect(page.locator("#apps .app-card")).toHaveCount(3);
  await expect(page.locator("#games .app-card")).toHaveCount(3);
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

for (const width of [1440, 390, 360])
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
    await page.goto("/products/hearth-and-hue");
    await page.screenshot({
      path: `test-results/product-hearth-${width}.png`,
      fullPage: true,
    });
  });

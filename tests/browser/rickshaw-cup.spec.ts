import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const base = "/apps/rickshaw-rush";
for (const width of [1440, 390]) {
  test(`Rickshaw Rush privacy and account deletion work at ${width}px`, async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width, height: 950 });
    const response = await page.goto(`${base}/privacy`);
    expect(response?.status()).toBe(200);
    const competition = page.locator("#optional-pindi-cup-competition");
    await expect(competition).toContainText(
      "Firebase Authentication assigns a guest account ID",
    );
    await expect(competition).toContainText(
      "Online profile deletion leaves your offline progress on your device",
    );
    await competition
      .getByRole("link", { name: "request deletion on Blynite’s website" })
      .click();
    await expect(page).toHaveURL(`${base}/delete-account`);
    await expect(page.locator("h1")).toHaveText(
      "Delete your Rickshaw Rush Pindi Cup profile",
    );
    await expect(
      page.getByRole("link", {
        name: "email Blynite Support to request deletion",
      }),
    ).toHaveAttribute(
      "href",
      "mailto:support@blynite.com?subject=Rickshaw%20Rush%20Pindi%20Cup%20deletion%20request",
    );
    await expect(page.locator("main")).toContainText(
      "Your offline game progress stays on your phone",
    );
    await expect(page.locator("main")).toContainText(
      "Keep your private recovery key, passwords and sign-in tokens private",
    );
    await expect(page.locator("main form")).toHaveCount(0);
    await page
      .getByRole("link", { name: "Rickshaw Rush Privacy Policy", exact: true })
      .click();
    await expect(page).toHaveURL(`${base}/privacy`);
    for (const path of [`${base}/privacy`, `${base}/delete-account`]) {
      await page.goto(path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://blynite.com${path}`,
      );
      await expect(page.locator('time[datetime="2026-12-14"]')).toHaveText(
        "December 14, 2026",
      );
      await expect(
        page.locator('meta[name="robots"][content*="noindex"]'),
      ).toHaveCount(0);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
            .analyze()
        ).violations,
      ).toEqual([]);
    }
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain(`https://blynite.com${base}/delete-account`);
    expect(sitemap).toContain(`https://blynite.com${base}/privacy`);
  });
}

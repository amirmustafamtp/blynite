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
    await expect(page.locator("#optional-account-recovery")).toContainText(
      "We also store your posting preference and a verification digest of your recovery key",
    );
    await expect(
      page.locator("#online-profile-scores-and-invitations"),
    ).toContainText(
      "New named profiles start with automatic score posting enabled",
    );
    await expect(
      page.locator("#optional-gameplay-analytics-and-crash-reports"),
    ).toContainText("Both options start off");
    await page
      .locator("#deletion-and-support")
      .getByRole("link", { name: "account deletion instructions" })
      .click();
    await expect(page).toHaveURL(`${base}/delete-account`);
    await expect(page.locator("h1")).toHaveText(
      "Delete your Rickshaw Rush online profile",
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
    await expect(
      page.getByRole("heading", { name: "Remove only your recovery backup" }),
    ).toBeVisible();
    await expect(page.locator("main")).toContainText(
      "does not delete an online profile, free a nickname or cancel purchases",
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
      await expect(page.locator('time[datetime="2026-12-18"]')).toHaveText(
        "December 18, 2026",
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

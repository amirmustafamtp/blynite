import { expect, test } from "@playwright/test";

test("app-ads.txt serves the Google and Meta sellers once without redirects", async ({
  request,
}) => {
  const response = await request.get("/app-ads.txt", { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toMatch(/^text\/plain\b/i);
  const entries = (await response.text()).split(/\r?\n/).map((line) =>
    line
      .split("#")[0]
      .split(",")
      .map((field) => field.trim())
      .join(", "),
  );
  for (const seller of [
    "google.com, pub-7413150806875102, DIRECT, f08c47fec0942fa0",
    "facebook.com, 2354102728165077, RESELLER, c3e20eee3f780d68",
  ]) {
    expect(entries.filter((entry) => entry === seller)).toHaveLength(1);
  }
});

test("Women Fitness explains conditional Meta bidding, privacy choices and ad suppression", async ({
  page,
}) => {
  const response = await page.goto("/apps/women-fitness/privacy");
  expect(response?.status()).toBe(200);
  const advertising = page.locator("#advertising-and-consent");
  const sharing = page.locator("#sharing-and-purposes");
  for (const section of [advertising, sharing]) {
    await expect(section).toContainText(
      "When Meta Audience Network bidding is enabled",
    );
    await expect(section).not.toContainText(/bidding (?:is paused|resumes)/i);
  }
  await expect(advertising).toContainText(
    "even if it does not win the auction",
  );
  await expect(advertising).toContainText(
    "Premium or ad-free access do not see ads",
  );
  await expect(advertising).toContainText("Limited Data Use");
  await expect(advertising).toContainText(
    "Settings → Advertising privacy choices",
  );
  await expect(
    advertising.getByRole("link", { name: "Meta Privacy Policy" }),
  ).toHaveAttribute("href", "https://www.facebook.com/privacy/policy/");
  await expect(sharing).toContainText(
    "Google AdMob Mediation may share ad request information with Meta",
  );
  await expect(
    page.locator("#information-stored-on-your-device"),
  ).toContainText("Fitness records are not sent to advertising providers.");
  for (const width of [360, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.locator('a[href="#advertising-and-consent"]').click();
    await expect(advertising).toBeInViewport();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
});

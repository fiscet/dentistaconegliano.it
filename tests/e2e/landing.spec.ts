import { test, expect } from "@playwright/test";

const PATH = "/impianti-dentali-conegliano";

test.describe("Landing impianti", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(PATH);
  });

  test("carica la landing senza header e footer del sito, con titolo e canonical", async ({ page }) => {
    await expect(page).toHaveTitle(/Denti fissi a Conegliano/i);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/carico immediato/i);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/impianti-dentali-conegliano$/);
    // La landing ha la sua testata: niente navigazione del sito
    await expect(page.getByRole("navigation")).toHaveCount(0);
  });

  test("mostra la tabella orari con sette giorni e il giorno corrente evidenziato", async ({ page }) => {
    const rows = page.locator("table tr");
    await expect(rows).toHaveCount(7);
    await expect(page.locator("table tr.oggi")).toHaveCount(1);
    await expect(page.locator("header .stato")).not.toBeEmpty();
  });

  test("il prima/dopo cambia caso dalle schede", async ({ page }) => {
    const box = page.locator(".cmpbox");
    await box.scrollIntoViewIfNeeded();
    await box.getByRole("button", { name: "Denti persi" }).click();
    await expect(box.locator(".cap")).toContainText("Denti persi.");
  });

  test("un solo video alla volta: l'avvio di uno mette in pausa l'altro", async ({ page }) => {
    const cards = page.locator(".stories .vcard");
    await cards.nth(0).scrollIntoViewIfNeeded();
    await cards.nth(0).locator("button.play").click();
    await expect(cards.nth(0).locator("video")).toHaveJSProperty("paused", false);
    await cards.nth(1).locator("button.play").click();
    await expect(cards.nth(0).locator("video")).toHaveJSProperty("paused", true);
    await expect(cards.nth(1).locator("video")).toHaveJSProperty("paused", false);
  });

  test("il modulo richiede i campi obbligatori e l'informativa privacy", async ({ page }) => {
    const form = page.locator("form#modulo");
    await form.scrollIntoViewIfNeeded();
    for (const name of ["nome", "cognome", "telefono", "situazione", "privacy"]) {
      await expect(form.locator(`[name="${name}"]`)).toHaveAttribute("required", "");
    }
    await expect(form.locator('[name="email"]')).not.toHaveAttribute("required", "");
  });
});

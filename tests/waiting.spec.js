// A pressed control waits for the fryer and always comes to an end.
const { test, expect } = require("card-tests");
const { RECIPES, RECIPE_VALUES, basket, hass, id } = require("./fryer");

const CONTROLS = [
  ["button", { mode: "control" }, `[data-entity='${id("basket_start", 1)}']`, basket(1, "cooking")],
  ["button in the row", { mode: "row" }, "[data-act='press']", basket(2, "paused")],
  ["recipe", { mode: "recipes" }, "[data-entity='script.fries']", basket(1, "cooking")],
];
for (const [name, config, selector, done] of CONTROLS) {
  const fryer = () => hass("empty", "cooking", RECIPES);

  test(`${name}: spins until the fryer reports it`, async ({ card }) => {
    await card.answer(RECIPE_VALUES);
    await card.mount("vesync-airfryer-card", config, fryer());
    await card.get(selector).click();
    await expect(card.get(".spin")).toHaveCount(1);
    await card.get(selector).click({ force: true });
    expect(await card.calls()).toHaveLength(1);
    await card.set(done);
    await card.expectRest();
  });

  test(`${name}: free again after an error or without an answer`, async ({ card, page }) => {
    await page.clock.install();
    await card.mount("vesync-airfryer-card", config, fryer());
    await card.answer({ error: "Not now" });
    await card.get(selector).click();
    const message = card.get(".msg, .row-state").getByText("Not now");
    await expect(message).toBeVisible();
    await expect(card.get(selector)).toBeEnabled();
    await card.expectRest();
    await page.clock.runFor(8000);
    await expect(message).toHaveCount(0);

    await card.answer({});
    await card.calls();
    await card.get(selector).click();
    await expect(card.get(".spin")).toHaveCount(1);
    await page.clock.runFor(8000);
    await card.expectRest();
    await card.get(selector).click();
    expect(await card.calls()).toHaveLength(2);
  });
}

const VALUES = [
  ["program", `select[data-entity='${id("basket_program", 1)}']`, (field) => field.selectOption("bake"), "air_fry"],
  ["temperature", `select[data-entity='${id("basket_temperature", 1)}']`, (field) => field.selectOption("200"), "180"],
  ["time", `input[data-entity='${id("basket_time", 1)}']`, async (field) => {
    await field.fill("30");
    await field.press("Enter");
  }, "15"],
];
for (const [name, selector, change, old] of VALUES) {
  test(`${name}: shows the old value again after an error or without an answer`, async ({ card, page }) => {
    await page.clock.install();
    await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
    const field = card.get(selector);
    await card.answer({ error: "Not now" });
    await change(field);
    await expect(card.get(".msg")).toHaveText("Not now");
    await expect(field).toHaveValue(old);

    await card.answer({});
    await change(field);
    await expect(field).not.toHaveValue(old);
    await page.clock.runFor(8000);
    await expect(field).toHaveValue(old);
  });
}

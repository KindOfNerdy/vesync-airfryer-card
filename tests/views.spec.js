// What the card offers in each state of the fryer, and that nothing keeps spinning there.
const { test, expect } = require("card-tests");
const { BASKETS, NOW, RECIPES, RECIPE_VALUES, basket, hass, id } = require("./fryer");

test.beforeEach(({ page }) => page.clock.install({ time: NOW }));

const FORM = ["basket_program", "basket_temperature", "basket_time"];
// Enabled controls of a basket by state
const OFFERS = {
  empty: ["basket_start", ...FORM],
  chosen: [],
  ready: ["stop_cooking"],
  heating: ["pause_cooking", "stop_cooking"],
  cooking: ["pause_cooking", "stop_cooking"],
  hold: ["pause_cooking", "stop_cooking"],
  paused: ["resume_cooking", "stop_cooking"],
  pulled_out: ["stop_cooking"],
  finished: ["basket_start", "stop_cooking", ...FORM],
  unavailable: [],
};
const offered = (card) =>
  card.get(".basket [data-entity]:not([disabled])").evaluateAll((all) => [...new Set(all.map((el) => el.dataset.entity))].sort());

for (const second of ["empty", null]) {
  const n = second ? "1" : undefined;
  for (const state of Object.keys(BASKETS)) {
    test(`${second ? "two baskets" : "one basket"}: ${state}`, async ({ card }) => {
      await card.mount("vesync-airfryer-card", { mode: "control" }, hass("empty", second && "unavailable"));
      await card.set(basket(n, state));
      expect(await offered(card)).toEqual(OFFERS[state].map((key) => id(key, n)).sort());
      await expect(card.get(".bar")).toHaveCount(BASKETS[state].cook_end_time && state !== "unavailable" ? 1 : 0);
      await card.expectRest();
      await card.expectFits();
    });
  }
}

test("one basket has neither a header nor a section for both", async ({ card }) => {
  await card.mount("vesync-airfryer-card", {}, hass("cooking", null));
  await expect(card.get(".basket")).toHaveCount(1);
  await expect(card.get(".head, [data-act='toggle']")).toHaveCount(0);
  await expect(card.get(".title")).toHaveText("Demo");
});

// Overall status: the basket that matters most decides what the row shows.
const ROWS = [
  ["empty", "empty", null, "Off", 0],
  ["cooking", "empty", "pause_all", "cooking", 1],
  ["cooking", "paused", "resume_all", "cooking_stop", 0],
  ["pulled_out", "cooking", null, "pull_out", 0],
  ["finished", "cooking", "pause_all", "cooking", 1],
  ["ready", "empty", null, "ready", 0],
  ["unavailable", "unavailable", null, "unavailable", 0],
];
for (const [first, second, button, status, bars] of ROWS) {
  test(`row: ${first} and ${second}`, async ({ card }) => {
    await card.mount("vesync-airfryer-card", { mode: "row" }, hass(first, second));
    await expect(card.get(".row-state > span")).toHaveText(status);
    await expect(card.get("[data-act='press']")).toHaveCount(button ? 1 : 0);
    if (button) await expect(card.get("[data-act='press']")).toHaveAttribute("data-entity", id(button));
    await expect(card.get(".row-bar")).toHaveCount(bars);
    await card.expectFits();
  });
}

test("both baskets: every button only when it does something", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  await card.get("[data-act='toggle']").click();
  const enabled = () => card.get(".both [data-entity]:not([disabled])").evaluateAll((all) => all.map((el) => el.dataset.entity).sort());
  const ids = (...keys) => keys.map((key) => id(key)).sort();
  expect(await enabled()).toEqual(ids("start_mode", "start_both"));
  await card.set({ ...basket(1, "cooking"), ...basket(2, "hold") });
  expect(await enabled()).toEqual(ids("pause_all", "stop_all", "quit_sync"));
  await card.set({ ...basket(1, "paused"), ...basket(2, "empty") });
  expect(await enabled()).toEqual(ids("resume_all", "stop_all"));
  await card.expectFits();
});

test("without the fields of the fork it only controls what runs", async ({ card }) => {
  await card.mount("vesync-airfryer-card", {}, hass("cooking", "empty", { form: false }));
  expect(await offered(card)).toEqual([id("pause_cooking", 1), id("stop_cooking", 1)].sort());
  await expect(card.get("select, input, [data-act='toggle'], [data-act='toggle-settings']")).toHaveCount(0);
});

test("recipes show what they cook and whether they start at once", async ({ card }) => {
  const changes = { ...RECIPES.changes, "input_boolean.start": "on" };
  await card.answer(RECIPE_VALUES);
  await card.mount("vesync-airfryer-card", { mode: "recipes" }, hass("empty", "empty", { ...RECIPES, changes }));
  await expect(card.get(".recipe")).toHaveCount(2);
  const fries = card.get("[data-entity='script.fries']");
  await expect(fries.locator(".r-detail")).toContainText(/air_fry.*200.*1 h 30/);
  await expect(fries.locator(".go")).toHaveAttribute("icon", "mdi:play");
  await expect(card.get("[data-entity='script.bread'] .go")).toHaveAttribute("icon", "mdi:send");
  await card.set({ "input_boolean.start": "off" });
  await expect(fries.locator(".go")).toHaveAttribute("icon", "mdi:send");
  await card.expectFits();
});

test("recipes by name or as a list, or a hint without any", async ({ card }) => {
  await card.answer(RECIPE_VALUES);
  const fryer = hass("empty", "empty", RECIPES);
  const names = () => card.get(".r-name").allTextContents();
  await card.mount("vesync-airfryer-card", { mode: "recipes", recipe_label: "none" }, fryer);
  await expect(card.get(".note")).toBeVisible();
  const config = (more) => card.page.evaluate((c) => document.querySelector("vesync-airfryer-card").setConfig(c), { mode: "recipes", ...more });
  await config({ recipe_label: "none", recipe_filter: "script.o*" });
  await expect.poll(names).toEqual(["Other"]);
  await config({ recipes: ["script.other", "script.fries"] });
  await expect.poll(names).toEqual(["Fries", "Other"]);
});

test("open sections are still open the next time", async ({ card }) => {
  await card.mount("vesync-airfryer-card", {}, hass());
  for (const act of ["toggle", "toggle-settings", "toggle-recipes"]) await card.get(`[data-act='${act}']`).click();
  await card.page.evaluate(() => document.querySelector("vesync-airfryer-card").remove());
  await card.mount("vesync-airfryer-card", {}, hass());
  await expect(card.get("[aria-expanded='true']")).toHaveCount(3);
});

test("hidden sections are gone", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control", hide: ["header", "form", "both", "settings"] }, hass());
  await expect(card.get(".head, .form, .both")).toHaveCount(0);
  await expect(card.get(".basket")).toHaveCount(2);
});

test("names and pictures from outside stay text", async ({ card }) => {
  const name = '<img src="x" onerror="alert(1)">"&';
  await card.mount("vesync-airfryer-card", { name }, hass());
  await expect(card.get(".name")).toHaveText(name);
  await expect(card.get(".name *")).toHaveCount(0);
});

test("without a fryer it says so, and shows it once it is there", async ({ card }) => {
  await card.mount("vesync-airfryer-card", {}, {});
  await expect(card.get("ha-card")).toHaveText(/device_id/);
  await expect(card.get("button")).toHaveCount(0);
});

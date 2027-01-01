// The card stays calm while the states change.
const { test, expect } = require("card-tests");
const { NOW, RECIPES, RECIPE_VALUES, basket, hass, id } = require("./fryer");

test.beforeEach(({ page }) => page.clock.install({ time: NOW }));

const open = async (card, ...sections) => {
  for (const act of sections) await card.get(`[data-act='${act}']`).click();
};

for (const second of ["empty", null]) {
  const n = second ? 1 : undefined;
  test(`cooking updates the elements instead of building them anew (${second ? "two baskets" : "one basket"})`, async ({ card }) => {
    await card.mount("vesync-airfryer-card", { mode: "control" }, hass("empty", second));
    await card.expectKept(".visual *, .text > *, .form, .form *:not(option)", basket(n, "heating"));
    await card.expectKept(".basket *:not(option)", { ...basket(n, "heating"), [id("cook_end_time", n)]: "2026-01-01T12:09:00Z" });
    await card.expectKept(".visual *, .title, .status, .form, .form *:not(option)", basket(n, "finished"));
  });
}

test("open sections and recipes keep their elements", async ({ card }) => {
  await card.answer(RECIPE_VALUES);
  await card.mount("vesync-airfryer-card", {}, hass("empty", "empty", RECIPES));
  await open(card, "toggle", "toggle-recipes", "toggle-settings");
  await card.expectKept(".head *, .both, .both *:not(option), .recipes *", basket(1, "ready"));
  await card.expectKept(".recipe[data-entity='script.bread'] *", { "script.fries": "on" });
});

test("the row keeps its elements", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "row" }, hass());
  await card.expectKept(".row, .row-icon *, .row-info > *", basket(1, "cooking"));
  await card.expectKept(".row, .row *, .row-bar *", { [id("cook_end_time", 1)]: "2026-01-01T12:09:00Z" });
});

test("pause and stop do not turn into each other", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("finished"));
  const stop = await card.get(`[data-entity='${id("stop_cooking", 1)}']`).elementHandle();
  await card.set(basket(1, "cooking"));
  expect(await stop.evaluate((el) => el.dataset.entity)).toBe(id("stop_cooking", 1));
  const pause = await card.get(`[data-entity='${id("pause_cooking", 1)}']`).elementHandle();
  await card.set(basket(1, "paused"));
  expect(await pause.evaluate((el) => el.dataset.entity)).toBe(id("pause_cooking", 1));
});

test("nothing moves while a basket cooks", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("cooking", "cooking"));
  const still = [basket(1, "hold"), basket(1, "heating"), basket(1, "cooking")];
  await card.expectStill(`[data-entity='${id("pause_cooking", 1)}']`, ...still);
  await card.expectStill("[data-act='toggle']", ...still);
});

for (const mode of ["full", "control", "recipes", "row"]) {
  test(`${mode}: other devices do not matter`, async ({ card }) => {
    await card.answer(RECIPE_VALUES);
    await card.mount("vesync-airfryer-card", { mode }, hass("cooking", "empty", RECIPES));
    await card.expectUntouched({ "light.other": "on" });
  });
}

test("the time left goes on without news from the fryer", async ({ card, page }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("cooking"));
  await expect(card.get(".details")).toContainText("10");
  await page.clock.runFor(5 * 60000);
  await expect(card.get(".details")).toContainText("5");
});

test("new limits show although the value stays", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  const field = card.get(`select[data-entity='${id("basket_temperature", 1)}']`);
  await card.set({ [id("basket_temperature", 1)]: { attributes: { max: 190 } } });
  await expect(field.locator("option").last()).toHaveText(/190/);
});

test("typing goes on while the states change, and so does the rest of the card", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  const field = card.get(`input[data-entity='${id("basket_time", 1)}']`);
  await field.fill("30");
  await card.set({ ...basket(2, "cooking"), [id("basket_time", 1)]: 20 });
  await expect(field).toHaveValue("30");
  await expect(card.get(`[data-entity='${id("pause_cooking", 2)}']`)).toBeVisible();
  await field.press("Enter");
  expect(await card.calls()).toEqual([{ service: "number.set_value", data: { entity_id: id("basket_time", 1), value: 30 } }]);
  await expect(field).toHaveValue("30");
});

test("what is no number brings the old value back", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  const field = card.get(`input[data-entity='${id("basket_time", 1)}']`);
  for (const text of ["soon", ""]) {
    await field.fill(text);
    await field.press("Enter");
    await expect(field).toHaveValue("15");
  }
  expect(await card.calls()).toEqual([]);
});

test("a finger that scrolls past a field does not hold it", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  const field = card.get(`select[data-entity='${id("basket_temperature", 1)}']`);
  await field.dispatchEvent("pointerdown");
  await card.set({ [id("basket_temperature", 1)]: 200 });
  await expect(field).toHaveValue("200");
});

test("the icon of a recipe is the same again after it ran", async ({ card }) => {
  await card.answer(RECIPE_VALUES);
  await card.mount("vesync-airfryer-card", { mode: "recipes" }, hass("empty", "empty", RECIPES));
  const fries = card.get("[data-entity='script.fries']");
  const before = await fries.innerHTML();
  await card.set({ "script.fries": "on" });
  await expect(fries.locator(".spin")).toHaveCount(1);
  await card.set({ "script.fries": "off" });
  expect(await fries.innerHTML()).toBe(before);
});

test("the row fills its cell", async ({ card, page }) => {
  await card.mount("vesync-airfryer-card", { mode: "row" }, hass("cooking"));
  await page.addStyleTag({ content: "vesync-airfryer-card { height: 120px; }" });
  expect((await card.get("ha-card").boundingBox()).height).toBeGreaterThanOrEqual(120);
});

test("a button that was just enabled appears", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("empty", "empty", { form: false }));
  await expect(card.get("[data-act='press']")).toHaveCount(0);
  const { entities, states } = hass();
  const start = id("basket_start", 2);
  const name = states[start].attributes.friendly_name;
  await card.page.evaluate(([entity, reg, state]) => {
    const el = document.querySelector("vesync-airfryer-card");
    // first the registry, then the state
    el.hass = { ...el._hass, entities: { ...el._hass.entities, [entity]: reg } };
    el.hass = { ...el._hass, states: { ...el._hass.states, [entity]: state } };
  }, [start, { ...entities[start], name }, { entity_id: start, ...states[start] }]);
  await expect(card.get(`[data-entity='${start}']`)).toBeVisible();
});

test("an open drop-down stays as it is, a pick shows at once", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  const program = card.get(`[data-entity='${id("basket_program", 1)}']`);
  await program.focus();
  await card.expectKept("option", { [id("basket_program", 1)]: { attributes: { options: ["air_fry", "bake"] } } });
  await program.selectOption("bake");
  // still focused: the card goes on all the same
  await card.set(basket(2, "cooking"));
  await expect(program).toHaveValue("bake");
  await expect(card.get(`[data-entity='${id("pause_cooking", 2)}']`)).toBeVisible();
  await card.set({ [id("basket_program", 1)]: "bake" });
  await card.set({ [id("basket_program", 1)]: "air_fry" });
  await expect(program).toHaveValue("air_fry");
});

test("what card-mod adds to the card stays", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  await card.get("ha-card").evaluate((el) => el.append(document.createElement("card-mod")));
  await card.expectKept("card-mod", basket(1, "cooking"));
});

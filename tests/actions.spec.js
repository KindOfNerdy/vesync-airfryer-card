// Every control sends exactly the right command.
const { test, expect } = require("card-tests");
const { RECIPES, RECIPE_VALUES, basket, hass, id } = require("./fryer");

const press = (key, n) => (card) => card.get(`[data-act='press'][data-entity='${id(key, n)}']`).click();
const open = async (card, act) => card.get(`[data-act='${act}']`).click();
const all = (act, key) => async (card) => {
  await open(card, "toggle");
  await act(card, key);
};
const pressed = (...entities) => ({ entity_id: entities });

// [what, states of the baskets, what the user does, the one action that follows]
const CASES = [
  ["start", ["empty", "empty"], press("basket_start", 2), "button.press", pressed(id("basket_start", 2))],
  ["pause", ["cooking", "empty"], press("pause_cooking", 1), "button.press", pressed(id("pause_cooking", 1))],
  ["resume", ["empty", "paused"], press("resume_cooking", 2), "button.press", pressed(id("resume_cooking", 2))],
  ["pick a program", ["empty", "empty"], (card) => card.get(`[data-entity='${id("basket_program", 2)}']`).selectOption("bake"),
    "select.select_option", { entity_id: id("basket_program", 2), option: "bake" }],
  ["pick a temperature", ["empty", "empty"], (card) => card.get(`select[data-entity='${id("basket_temperature", 1)}']`).selectOption("200"),
    "number.set_value", { entity_id: id("basket_temperature", 1), value: 200 }],
  ["type a time, kept within the limits", ["empty", "empty"], async (card) => {
    const field = card.get(`input[data-entity='${id("basket_time", 1)}']`);
    await field.fill("9999");
    await field.press("Enter");
  }, "number.set_value", { entity_id: id("basket_time", 1), value: 1440 }],
  ["pick what both baskets do", ["empty", "empty"], all((card) => card.get(`[data-entity='${id("start_mode")}']`).selectOption("sync")),
    "select.select_option", { entity_id: id("start_mode"), option: "sync" }],
  ["start both", ["empty", "empty"], all(press("start_both")), "button.press", pressed(id("start_both"))],
  ["pause all", ["cooking", "hold"], all(press("pause_all")), "button.press", pressed(id("pause_all"))],
  ["resume all", ["paused", "paused"], all(press("resume_all")), "button.press", pressed(id("resume_all"))],
  ["leave sync", ["cooking", "hold"], all(press("quit_sync")), "button.press", pressed(id("quit_sync"))],
];
for (const [name, baskets, act, service, data] of CASES) {
  test(name, async ({ card }) => {
    await card.mount("vesync-airfryer-card", { mode: "control" }, hass(...baskets));
    await act(card);
    expect(await card.calls()).toEqual([{ service, data }]);
  });
}

test("one basket: its buttons and fields", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("empty", null));
  await press("basket_start")(card);
  await card.get(`[data-entity='${id("basket_program")}']`).selectOption("roast");
  expect(await card.calls()).toEqual([
    { service: "button.press", data: pressed(id("basket_start")) },
    { service: "select.select_option", data: { entity_id: id("basket_program"), option: "roast" } },
  ]);
});

test("quick steps are sent as one change, within the limits", async ({ card, page }) => {
  await page.clock.install();
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("empty", "empty", { changes: { [id("basket_temperature", 1)]: 220 } }));
  const more = card.get(`[data-act='step'][data-dir='1'][data-entity='${id("basket_temperature", 1)}']`);
  for (let i = 0; i < 4; i++) await more.click();
  await page.clock.runFor(1000);
  expect(await card.calls()).toEqual([{ service: "number.set_value", data: { entity_id: id("basket_temperature", 1), value: 230 } }]);
});

test("start waits for the steps just made", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  const temperature = id("basket_temperature", 1);
  // in one go, as two quick taps
  const tap = () =>
    card.page.evaluate(([step, start]) => {
      const root = document.querySelector("vesync-airfryer-card").shadowRoot;
      root.querySelector(step).click();
      root.querySelector(start).click();
    }, [`[data-act='step'][data-dir='1'][data-entity='${temperature}']`, `[data-entity='${id("basket_start", 1)}']`]);
  await tap();
  await expect.poll(() => card.calls()).toEqual([
    { service: "number.set_value", data: { entity_id: temperature, value: 185 } },
    { service: "button.press", data: pressed(id("basket_start", 1)) },
  ]);
  await card.set({ [temperature]: 185 });

  // and does not start with values the fryer did not take
  await card.answer({ error: "Not now" });
  await tap();
  await expect(card.get(".msg")).toHaveText("Not now");
  expect((await card.calls()).map(({ service }) => service)).toEqual(["number.set_value"]);
  await card.expectRest();
});

test("there and back again sends the value it shows", async ({ card, page }) => {
  await page.clock.install();
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  for (const dir of [1, -1]) await card.get(`[data-act='step'][data-dir='${dir}'][data-entity='${id("basket_temperature", 1)}']`).click();
  await page.clock.runFor(1000);
  expect(await card.calls()).toEqual([{ service: "number.set_value", data: { entity_id: id("basket_temperature", 1), value: 180 } }]);
});

test("a step without a value begins at the smallest one", async ({ card, page }) => {
  await page.clock.install();
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("empty", "empty", { changes: { [id("basket_time", 1)]: "unknown" } }));
  await card.get(`[data-act='step'][data-dir='1'][data-entity='${id("basket_time", 1)}']`).click();
  await page.clock.runFor(1000);
  expect(await card.calls()).toEqual([{ service: "number.set_value", data: { entity_id: id("basket_time", 1), value: 1 } }]);
});

for (const [name, baskets, key, n, section] of [
  ["stop", ["cooking", "empty"], "stop_cooking", 1],
  ["stop all", ["cooking", "cooking"], "stop_all", undefined, "toggle"],
]) {
  test(`${name} needs a second tap within three seconds`, async ({ card, page }) => {
    await page.clock.install();
    await card.mount("vesync-airfryer-card", { mode: "control" }, hass(...baskets));
    if (section) await open(card, section);
    const stop = card.get(`[data-entity='${id(key, n)}']`);
    const before = await stop.textContent();
    await stop.click();
    await expect(stop).not.toHaveText(before);
    await page.clock.runFor(3000);
    await expect(stop).toHaveText(before);
    await stop.click();
    expect(await card.calls()).toEqual([]);
    await stop.click();
    expect(await card.calls()).toEqual([{ service: "button.press", data: pressed(id(key, n)) }]);
  });
}

test("a key held down asks, but does not stop", async ({ card, page }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("cooking"));
  const stop = card.get(`[data-entity='${id("stop_cooking", 1)}']`);
  await stop.focus();
  for (let i = 0; i < 3; i++) await page.keyboard.down("Enter"); // all but the first are repeats
  await page.keyboard.up("Enter");
  await expect(stop).toHaveClass(/ask/);
  expect(await card.calls()).toEqual([]);
  await page.keyboard.press("Enter");
  expect(await card.calls()).toEqual([{ service: "button.press", data: pressed(id("stop_cooking", 1)) }]);
});

test("a tap never sends the opposite when the button changes under the finger", async ({ card, page }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass("cooking"));
  await card.get(`[data-entity='${id("pause_cooking", 1)}']`).hover();
  await page.mouse.down();
  await card.set(basket(1, "paused"));
  await page.mouse.up();
  expect(await card.calls()).toEqual([]);
});

test("stop without asking", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control", confirm_stop: false }, hass("cooking"));
  await press("stop_cooking", 1)(card);
  expect(await card.calls()).toEqual([{ service: "button.press", data: pressed(id("stop_cooking", 1)) }]);
});

test("the switch in the settings decides between start and send", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  await open(card, "toggle-settings");
  await open(card, "toggle");
  await card.get("[data-act='mode'][data-value='send']").click();
  await press("basket_send", 1)(card);
  await press("send_both")(card);
  expect((await card.calls()).map(({ data }) => data)).toEqual([pressed(id("basket_send", 1)), pressed(id("send_both"))]);
  await card.get("[data-act='mode'][data-value='start']").click();
  await expect(card.get(`[data-entity='${id("basket_start", 1)}']`)).toBeVisible();
});

test("the switch also counts for the other cards on the page", async ({ card }) => {
  await card.mount("vesync-airfryer-card", { mode: "control" }, hass());
  await card.page.evaluate(() => {
    const first = document.querySelector("vesync-airfryer-card");
    const other = document.createElement("vesync-airfryer-card");
    other.setConfig({ mode: "control" });
    other.hass = first._hass;
    document.body.append(other);
    other.shadowRoot.querySelector("[data-act='toggle-settings']").click();
    other.shadowRoot.querySelector("[data-value='send']").click();
    other.remove();
  });
  await card.set({ "light.other": "on" });
  await expect(card.get(`[data-entity='${id("basket_send", 1)}']`)).toBeVisible();
});

test("with a helper the switch changes the helper and follows it", async ({ card }) => {
  const changes = { "input_boolean.start": "off" };
  await card.mount("vesync-airfryer-card", { mode: "control", direct_start_entity: "input_boolean.start" }, hass("empty", "empty", { changes }));
  await expect(card.get(`[data-entity='${id("basket_send", 1)}']`)).toBeVisible();
  await open(card, "toggle-settings");
  await card.get("[data-act='mode'][data-value='start']").click();
  expect(await card.calls()).toEqual([{ service: "homeassistant.turn_on", data: { entity_id: "input_boolean.start" } }]);
  await card.set({ "input_boolean.start": "on" });
  await expect(card.get(`[data-entity='${id("basket_start", 1)}']`)).toBeVisible();
  await card.get("[data-act='mode'][data-value='send']").click();
  expect(await card.calls()).toEqual([{ service: "homeassistant.turn_off", data: { entity_id: "input_boolean.start" } }]);
});

test("recipes: run one, choose the basket in the helper", async ({ card }) => {
  const changes = { ...RECIPES.changes, "input_select.basket": { state: "Top", attributes: { options: ["Top", "Bottom"] } } };
  await card.answer(RECIPE_VALUES);
  await card.mount("vesync-airfryer-card", { mode: "recipes", basket_entity: "input_select.basket" }, hass("empty", "empty", { ...RECIPES, changes }));
  await card.get("[data-act='recipe'][data-entity='script.bread']").click();
  await card.get("[data-act='basket-opt'][data-value='Bottom']").click();
  expect(await card.calls()).toEqual([
    { service: "script.turn_on", data: { entity_id: "script.bread" } },
    { service: "input_select.select_option", data: { entity_id: "input_select.basket", option: "Bottom" } },
  ]);
});

test.describe("row", () => {
  test("tap and hold run their actions, the button only its own", async ({ card, page }) => {
    await page.clock.install();
    const hold_action = { action: "perform-action", perform_action: "light.toggle", data: { entity_id: "light.demo" } };
    await card.mount("vesync-airfryer-card", { mode: "row", hold_action }, hass("empty", "cooking"));
    const spot = { position: { x: 60, y: 10 } };
    await card.get("[data-act='row']").click(spot);
    expect(await card.events()).toEqual([{ type: "hass-more-info", detail: { entityId: id("cook_status", 2) } }]);

    await card.get("[data-act='row']").hover(spot);
    await page.mouse.down();
    await page.clock.runFor(600);
    await page.mouse.up();
    expect(await card.calls()).toEqual([{ service: "light.toggle", data: { entity_id: "light.demo" } }]);

    await card.get("[data-act='press']").click();
    expect(await card.calls()).toEqual([{ service: "button.press", data: pressed(id("pause_all")) }]);
    expect(await card.events()).toEqual([]);
  });

  test("the keyboard opens it too", async ({ card }) => {
    await card.mount("vesync-airfryer-card", { mode: "row" }, hass("cooking"));
    await card.get("[data-act='row']").press("Enter");
    expect(await card.events()).toEqual([{ type: "hass-more-info", detail: { entityId: id("cook_status", 1) } }]);
  });

  test("without a button for all it presses both", async ({ card }) => {
    await card.mount("vesync-airfryer-card", { mode: "row" }, hass("paused", "paused", { form: false }));
    await card.get("[data-act='press']").click();
    expect(await card.calls()).toEqual([{ service: "button.press", data: pressed(id("resume_cooking", 1), id("resume_cooking", 2)) }]);
  });
});

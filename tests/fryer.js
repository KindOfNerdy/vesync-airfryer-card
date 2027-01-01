// A made-up air fryer with two baskets, switched on and empty, as the integration describes it.
const DEVICE = "demo-fryer";
const PROGRAMS = ["air_fry", "bake", "roast"];
const number = (state, min, max, step, unit_of_measurement) => ({ state, attributes: { min, max, step, unit_of_measurement } });

// Entities of a basket by translation key; the integration adds "_basket" to some of them.
const BASKET = {
  cook_status: "standby",
  cook_end_time: "unknown",
  cook_set_time: { state: "unknown", attributes: { unit_of_measurement: "s" } },
  basket_program: { state: "air_fry", attributes: { options: PROGRAMS } },
  basket_temperature: number(180, 40, 230, 5, "°C"),
  basket_time: number(15, 1, 1440, 1, "min"), // too many values for a drop-down: a typed field
  basket_start: "unknown",
  basket_send: "unknown",
  pause_cooking: "unknown",
  resume_cooking: "unknown",
  stop_cooking: "unknown",
};
const SHARED = {
  start_mode: { state: "single", attributes: { options: ["single", "match", "sync"] } },
  start_both: "unknown",
  send_both: "unknown",
  pause_all: "unknown",
  resume_all: "unknown",
  stop_all: "unknown",
  quit_sync: "unknown",
};
const SUFFIXED = ["cook_status", "cook_end_time", "cook_set_time", "pause_cooking", "resume_cooking", "stop_cooking"];
const FORM = ["basket_program", "basket_temperature", "basket_time", "basket_start", "basket_send"];

const domain = (key) =>
  ({ basket_program: "select", start_mode: "select", basket_temperature: "number", basket_time: "number" })[key] ||
  (/^cook_/.test(key) ? "sensor" : "button");
// Entity id by translation key, with the basket if it belongs to one
const id = (key, basket) => `${domain(key)}.demo_${key}${basket ? `_${basket}` : ""}`;

// What a basket reports in each state. The end is counted from the clock of the page (see `at`).
const NOW = new Date("2026-01-01T12:00:00Z");
const at = (minutes) => new Date(NOW.getTime() + minutes * 60000).toISOString();
const BASKETS = {
  empty: {},
  chosen: { cook_set_time: 900 },
  ready: { cook_status: "ready", cook_set_time: 900 },
  heating: { cook_status: "heating", cook_set_time: 900, cook_end_time: at(14) },
  cooking: { cook_status: "cooking", cook_set_time: 900, cook_end_time: at(10) },
  hold: { cook_status: "hold", cook_set_time: 900, cook_end_time: at(10) },
  paused: { cook_status: "cooking_stop", cook_set_time: 900 },
  pulled_out: { cook_status: "pull_out", cook_set_time: 900 },
  finished: { cook_status: "cooking_end", cook_set_time: 900 },
  unavailable: Object.fromEntries(Object.keys(BASKET).map((key) => [key, "unavailable"])),
};

// A basket in one of the states above as a change for card.set()
const basket = (n, state) =>
  Object.fromEntries(Object.entries({ ...plain(BASKET), ...BASKETS[state] }).map(([key, value]) => [id(key, n), value]));
const plain = (all) => Object.fromEntries(Object.entries(all).map(([key, value]) => [key, value.state ?? value]));

// `first` and `second`: state of the baskets, without a second one the fryer has one basket.
// `form: false` leaves out what the integration of Home Assistant itself does not have yet.
function hass(first = "empty", second = "empty", { form = true, changes = {}, ...more } = {}) {
  const states = {};
  const entities = {};
  const add = (key, value, n) => {
    const entity = id(key, second ? n : undefined);
    const full = typeof value === "object" ? value : { state: value };
    const name = second && n ? `Demo Basket ${n} ${key}` : `Demo ${key}`;
    states[entity] = { ...full, attributes: { friendly_name: name, ...full.attributes } };
    const translation_key = second && SUFFIXED.includes(key) ? `${key}_basket` : key;
    entities[entity] = { platform: "vesync", device_id: DEVICE, translation_key };
  };
  for (const [n, state] of [["1", first], ["2", second]]) {
    if (!state) continue;
    for (const [key, value] of Object.entries(BASKET)) {
      if (!form && FORM.includes(key)) continue;
      const now = BASKETS[state][key];
      add(key, now === undefined ? value : { ...(typeof value === "object" ? value : {}), state: now }, n);
    }
  }
  if (second && form) {
    const gone = first === "unavailable" && second === "unavailable";
    for (const [key, value] of Object.entries(SHARED))
      add(key, gone ? { ...(typeof value === "object" ? value : {}), state: "unavailable" } : value);
  }
  for (const [entity, value] of Object.entries(changes)) {
    const full = typeof value === "object" ? value : { state: value };
    states[entity] = { ...states[entity], ...full, attributes: { ...states[entity]?.attributes, ...full.attributes } };
  }
  return {
    states,
    devices: { [DEVICE]: { name: "Demo" } },
    ...more,
    entities: { ...entities, ...more.entities },
  };
}

// Recipe scripts carry a label; what they cook is in their configuration, see RECIPE_VALUES.
const script = (name, icon) => ({ state: "off", attributes: { friendly_name: name, icon } });
const RECIPES = {
  entities: {
    "script.fries": { labels: ["airfryer_rezept"] },
    "script.bread": { labels: ["airfryer_rezept"] },
    "script.other": { labels: [] },
  },
  changes: {
    "script.fries": script("Fries", "mdi:french-fries"),
    "script.bread": script("Bread"),
    "script.other": script("Other"),
  },
};
// for card.answer()
const RECIPE_VALUES = {
  api: {
    "config/script/config/fries": {
      use_blueprint: { input: { program: "air_fry", temperature: 200, duration: 90, basket: "both", start_now_helper: "input_boolean.start" } },
    },
    "config/script/config/bread": {
      sequence: [{ action: "vesync.start_cook", data: { program: "bake", temperature: 180, duration: 20, basket: "1" } }],
    },
  },
};

module.exports = { BASKETS, NOW, RECIPES, RECIPE_VALUES, basket, hass, id };

/*
 * VeSync Air Fryer Card
 * Control card for VeSync air fryers with one or two baskets (entities of the vesync integration).
 * Colors and fonts come only from the Home Assistant theme.
 */

const CARD_VERSION = "0.7.0-beta.3";

const TEXT = {
  en: {
    ready_hint: "Press the start key on the appliance",
    panel_hint: "Chosen on the appliance – start or cancel it there",
    basket: "Basket {n}",
    top: "top",
    bottom: "bottom",
    done_at: "done at",
    left: "{time} left",
    start: "Start",
    send: "Send",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    confirm_stop: "Stop?",
    both: "Both baskets",
    start_both: "Start both",
    send_both: "Send both",
    pause_all: "Pause all",
    resume_all: "Resume all",
    stop_all: "Stop all",
    leave_sync: "Leave Sync",
    settings: "Settings",
    action_button: "Action button",
    action_hint: "Start cooking right away or only send the values to the appliance",
    recipes: "Recipes",
    no_recipes: "No recipes found. Give your recipe scripts the label “Airfryer-Rezept” (ID airfryer_rezept).",
    ed_mode: "Variant",
    ed_mode_full: "Full (controls and recipes)",
    ed_mode_control: "Controls only",
    ed_mode_recipes: "Recipes only",
    ed_mode_row: "Row (one line, like a tile)",
    ed_tap_action: "Tap action",
    ed_hold_action: "Hold action",
    off: "Off",
    ed_hide: "Hide sections",
    ed_hide_header: "Header",
    ed_hide_both: "Both baskets",
    ed_hide_settings: "Settings",
    ed_hide_form: "Program, temperature and time",
    ed_name: "Title",
    ed_h_name: "Replaces the device name in the header",
    ed_device_id: "Air fryer",
    ed_h_device_id: "Leave empty if you have only one VeSync air fryer",
    ed_direct_start_entity: "Start-now helper",
    ed_h_direct_start_entity: "Optional input_boolean that recipe scripts share; without it the browser remembers the choice",
    ed_confirm_stop: "Ask before stopping",
    ed_h_confirm_stop: "Tap Stop twice: the first tap asks, the second stops",
    ed_basket_entity: "Recipe basket helper",
    ed_h_basket_entity: "input_select for recipes whose basket is “from helper”",
    ed_recipe_label: "Recipe label",
    ed_h_recipe_label: "Scripts with one of these labels are shown as recipes (default: airfryer_rezept)",
    ed_recipe_filter: "Extra name filter",
    ed_h_recipe_filter: "Optional, for example script.turbo_tower_*",
    ed_images: "Pictures (optional)",
    ed_device: "Device picture",
    ed_basket: "Basket picture ({n} = 1 or 2)",
    ed_basket_out: "Picture with the basket pulled out",
    recipes_soon: "Recipes are not part of this version yet.",
    no_device: "No VeSync air fryer found. Set device_id in the card configuration.",
  },
  de: {
    ready_hint: "Start-Taste am Gerät drücken",
    panel_hint: "Am Gerät gewählt – dort starten oder abbrechen",
    basket: "Korb {n}",
    top: "oben",
    bottom: "unten",
    done_at: "fertig um",
    left: "noch {time}",
    start: "Starten",
    send: "Senden",
    pause: "Pausieren",
    resume: "Fortsetzen",
    stop: "Stoppen",
    confirm_stop: "Stoppen?",
    both: "Beide Körbe",
    start_both: "Beide starten",
    send_both: "Beide senden",
    pause_all: "Alle pausieren",
    resume_all: "Alle fortsetzen",
    stop_all: "Alle stoppen",
    leave_sync: "Sync beenden",
    settings: "Einstellungen",
    action_button: "Aktionsknopf",
    action_hint: "Sofort starten oder die Werte nur an das Gerät senden",
    recipes: "Rezepte",
    no_recipes: "Keine Rezepte gefunden. Rezept-Skripten das Label „Airfryer-Rezept“ geben (ID airfryer_rezept).",
    ed_mode: "Variante",
    ed_mode_full: "Komplett (Steuerung und Rezepte)",
    ed_mode_control: "Nur Steuerung",
    ed_mode_recipes: "Nur Rezepte",
    ed_mode_row: "Zeile (einzeilig, wie eine Kachel)",
    ed_tap_action: "Aktion beim Antippen",
    ed_hold_action: "Aktion beim Halten",
    off: "Aus",
    ed_hide: "Abschnitte ausblenden",
    ed_hide_header: "Kopf",
    ed_hide_both: "Beide Körbe",
    ed_hide_settings: "Einstellungen",
    ed_hide_form: "Programm, Temperatur und Zeit",
    ed_name: "Titel",
    ed_h_name: "Ersetzt den Gerätenamen im Kopf",
    ed_device_id: "Airfryer",
    ed_h_device_id: "Leer lassen, wenn du nur einen VeSync-Airfryer hast",
    ed_direct_start_entity: "Helfer „Sofort starten“",
    ed_h_direct_start_entity: "Optionaler input_boolean, den auch die Rezept-Skripte nutzen; ohne Helfer merkt sich der Browser die Wahl",
    ed_confirm_stop: "Vor dem Stoppen nachfragen",
    ed_h_confirm_stop: "Zweimal tippen: der erste Tipp fragt nach, der zweite stoppt",
    ed_basket_entity: "Helfer Rezept-Korb",
    ed_h_basket_entity: "input_select für Rezepte, deren Korb „aus Helfer“ kommt",
    ed_recipe_label: "Rezept-Label",
    ed_h_recipe_label: "Skripte mit einem dieser Labels erscheinen als Rezepte (Standard: airfryer_rezept)",
    ed_recipe_filter: "Zusätzlicher Namensfilter",
    ed_h_recipe_filter: "Optional, zum Beispiel script.turbo_tower_*",
    ed_images: "Bilder (optional)",
    ed_device: "Bild des Geräts",
    ed_basket: "Bild eines Korbs ({n} = 1 oder 2)",
    ed_basket_out: "Bild mit herausgezogenem Korb",
    recipes_soon: "Rezepte sind in dieser Version noch nicht enthalten.",
    no_device: "Kein VeSync-Airfryer gefunden. device_id in der Kartenkonfiguration setzen.",
  },
};

// Editor texts: the form is described before the card knows the user's language, so the
// language of the page is used (Home Assistant sets it on <html>).
function uiText(key) {
  const lang = (document.documentElement.lang || "en").split("-")[0];
  return (TEXT[lang] || TEXT.en)[key] || TEXT.en[key] || key;
}

const EMPTY = ["unknown", "unavailable", "none", "", "0"];

// Shown in a drop-down while its entity has no value, e.g. while it is unavailable
const NO_VALUE = '<option value="" selected disabled>–</option>';

// Cook status -> theme color variable
const STATUS_COLOR = {
  cooking: "var(--state-climate-heat-color, var(--orange-color))",
  heating: "var(--state-climate-heat-color, var(--orange-color))",
  cooking_stop: "var(--warning-color)",
  preheat_stop: "var(--warning-color)",
  pull_out: "var(--warning-color)",
  hold: "var(--info-color)",
  ready: "var(--success-color)",
  cooking_end: "var(--success-color)",
};

const ACTIVE = ["cooking", "heating", "hold"];
const PAUSED = ["cooking_stop", "preheat_stop"];
const STOPPABLE = ["ready", "cooking_end", ...ACTIVE, ...PAUSED];
// Overall status in which the appliance does nothing
const RESTING = ["off", "standby", "unavailable"];
const MODES = ["full", "control", "recipes", "row"];

// Entities of the Home Assistant Core integration (from 2026.12) under the names of the
// integration fork; per-basket entities carry the suffix "_basket" there.
const KEY_ALIAS = {
  pause_cooking: "basket_pause",
  resume_cooking: "basket_resume",
  stop_cooking: "basket_stop",
};

// Everything from entities, the device registry and the card config goes through this
// before it lands in the card's HTML.
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function normalizeKey(tk) {
  const key = tk.endsWith("_basket") ? tk.slice(0, -"_basket".length) : tk;
  return KEY_ALIAS[key] || key;
}

// Overall status of the appliance from its baskets: the first rule a basket matches wins.
// An empty drawer slot also reports "pull_out" while the appliance is on, so only a
// drawer with a program counts as pulled out.
const DEVICE_RULES = [
  ["pull_out", (f) => f.s === "pull_out" && f.hasValues],
  ["paused", (f) => PAUSED.includes(f.s)],
  ["cooking", (f) => ACTIVE.includes(f.s) || f.s === "preheat_end"],
  ["finished", (f) => f.s === "cooking_end"],
  ["ready", (f) => f.s === "ready" || f.s === "appointing"],
  ["standby", (f) => f.s === "standby" && f.hasValues],
];

// baskets: results of _flags (null for a missing basket). Returns the status and the
// baskets that decided it.
function deviceStatus(baskets) {
  const known = baskets.filter((f) => f && !["unknown", "unavailable"].includes(f.s));
  if (!known.length) return { key: "unavailable", baskets: [] };
  for (const [key, test] of DEVICE_RULES) {
    const hit = known.filter(test);
    if (hit.length) return { key, baskets: hit };
  }
  return { key: "off", baskets: [] };
}

const STYLE = `
  :host { display: block; }
  ha-card { padding: 12px 14px; }
  .head { display: grid; grid-template-columns: 56px minmax(0, 1fr); column-gap: 14px; align-items: center; margin-bottom: 8px; }
  .head .visual { grid-row: span 2; }
  .mode { display: flex; flex: none; overflow: hidden;
    border: 1px solid var(--divider-color); border-radius: var(--ha-card-border-radius, 12px); }
  .mode button { all: unset; box-sizing: border-box; padding: 0 12px; min-height: 36px; display: flex;
    align-items: center; justify-content: center; gap: 6px; cursor: pointer; font-size: 14px;
    color: var(--secondary-text-color); }
  .mode button ha-icon { --mdc-icon-size: 18px; }
  .mode button.on { background: var(--primary-color); color: var(--text-primary-color); }
  .mode button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
  .name { font-size: 18px; font-weight: 600; align-self: end; }
  .sub { font-size: 13px; color: var(--secondary-text-color); align-self: start; }
  .baskets { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 12px; }
  .basket { display: grid; grid-template-columns: 48px minmax(0, 1fr) auto; column-gap: 12px; align-items: center; align-content: start;
    padding: 10px 12px; border-radius: var(--ha-card-border-radius, 12px);
    background: var(--secondary-background-color); }
  .text { display: flex; flex-direction: column; gap: 0; justify-content: center; min-height: 48px; }
  .title { font-size: 14px; line-height: 1.2; color: var(--secondary-text-color); }
  .status { font-size: 22px; line-height: 1.2; font-weight: 600; }
  .details { font-size: 13px; line-height: 1.45; }
  .form { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(auto-fit, minmax(104px, 1fr)); gap: 6px; margin-top: 8px; }
  .wide { grid-column: 1 / -1; }
  .actions { display: flex; gap: 6px; }
  .bar { grid-column: 1 / -1; margin-top: 8px; height: 6px; border-radius: 3px; background: var(--divider-color); overflow: hidden; }
  .bar div { height: 100%; border-radius: 3px; background: var(--accent-color); }
  .pic { width: 100%; display: block; }
  .icon { --mdc-icon-size: 40px; color: var(--accent-color); display: flex; justify-content: center; }
  .icon.resting { color: var(--state-inactive-color, var(--disabled-color)); }
  .head .icon { --mdc-icon-size: 40px; }
  .dim { opacity: .55; filter: grayscale(.5); }

  select, .btn, .stepper { box-sizing: border-box; min-height: 38px; border-radius: var(--ha-card-border-radius, 12px);
    border: 1px solid var(--divider-color); background: var(--card-background-color);
    color: var(--primary-text-color); font: inherit; }
  select { width: 100%; padding: 0 8px; min-width: 0; text-overflow: ellipsis; }
  .stepper { display: flex; align-items: center; justify-content: space-between; overflow: hidden; }
  .stepper button { all: unset; box-sizing: border-box; width: 28px; align-self: stretch; display: flex;
    align-items: center; justify-content: center; cursor: pointer; color: var(--primary-text-color); }
  .stepper .val { display: flex; align-items: baseline; justify-content: center; gap: 2px; min-width: 0;
    font-weight: 500; white-space: nowrap; }
  .stepper select.pick { appearance: none; -webkit-appearance: none; border: 0; background: transparent;
    min-height: 0; padding: 0; width: auto; flex: 1; min-width: 0; text-align: center; text-align-last: center;
    font-size: 15px; font-weight: 500; color: var(--primary-text-color); }
  .stepper input { all: unset; box-sizing: content-box; width: 4ch; text-align: right; font-size: 15px;
    color: var(--primary-text-color); user-select: text; -webkit-user-select: text; }
  .stepper input:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; border-radius: 4px; }
  .stepper input:disabled { opacity: .4; }
  .unit { font-size: 12px; color: var(--secondary-text-color); }
  .btn { display: flex; align-items: center; justify-content: center; gap: 6px; padding: 0 12px; cursor: pointer; }
  .btn.icon-only { width: 38px; padding: 0; }
  .btn ha-icon { --mdc-icon-size: 20px; }
  .stepper ha-icon { --mdc-icon-size: 18px; }
  .btn.primary { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color); }
  .btn.ask { background: var(--error-color); border-color: var(--error-color); color: var(--text-primary-color); }
  button[disabled], select[disabled] { opacity: .4; cursor: default; pointer-events: none; }
  button:focus-visible, select:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .spin { animation: spin 1s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }
  @media (prefers-reduced-motion: reduce) { .spin { animation: none; } }

  .both { margin-top: 12px; padding: 4px 12px; border-radius: var(--ha-card-border-radius, 12px);
    background: var(--secondary-background-color); }
  .both-toggle { all: unset; box-sizing: border-box; width: 100%; min-height: 40px; display: flex; align-items: center;
    justify-content: space-between; cursor: pointer; font-size: 14px; color: var(--secondary-text-color); }
  .both-toggle:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .setting { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 4px 0 10px; }
  .setting-text { min-width: 0; font-size: 14px; }
  .hint { font-size: 12px; color: var(--secondary-text-color); }
  .both-row { display: grid; grid-template-columns: 1fr auto; gap: 8px; margin-top: 4px; }
  .footer { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin: 8px 0 8px; }
  .recipes { margin-top: 12px; }
  .recipes-head { display: flex; align-items: center; justify-content: space-between; gap: 12px;
    min-height: 40px; font-size: 14px; color: var(--secondary-text-color); }
  .recipes-pick { display: flex; justify-content: flex-end; margin: 8px 0; }
  .recipes-pick .mode button { min-height: 32px; font-size: 13px; padding: 0 10px; }
  .recipes-head .mode button { min-height: 32px; font-size: 13px; padding: 0 10px; }
  .tiles { display: grid; grid-template-columns: 1fr; gap: 6px; margin-top: 4px; }
  .recipe { all: unset; box-sizing: border-box; display: flex; align-items: center; gap: 10px; padding: 10px 12px;
    min-height: 56px; cursor: pointer; border-radius: var(--ha-card-border-radius, 12px);
    background: var(--secondary-background-color); color: var(--primary-text-color); }
  .recipe:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  .recipe ha-icon { --mdc-icon-size: 24px; flex: none; color: var(--accent-color); }
  .r-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .recipe .go { --mdc-icon-size: 20px; color: var(--secondary-text-color); }
  .r-name { font-size: 14px; font-weight: 500; overflow: hidden; overflow-wrap: anywhere;
    display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; }
  .r-detail { font-size: 12px; color: var(--secondary-text-color); }
  .note { margin-top: 12px; color: var(--secondary-text-color); font-size: 13px; }
  .msg { min-height: 1.2em; margin-top: 8px; font-size: 13px; color: var(--error-color); }

  ha-card.row-card { padding: 0; position: relative; overflow: hidden; height: 100%; }
  .row { box-sizing: border-box; display: flex; align-items: center; gap: 10px; height: 100%; min-height: 56px;
    padding: 0 10px; cursor: pointer; border-radius: var(--ha-card-border-radius, 12px); }
  .row:hover { background: color-mix(in srgb, var(--primary-text-color) 4%, transparent); }
  .row:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
  /* like the tiles around it: the icon stands free, the button is a rounded square */
  .row-icon { flex: none; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; }
  .row-icon .icon { --mdc-icon-size: 24px; }
  .row-icon img.pic { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; }
  .row-info { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .row-name { font-size: 14px; font-weight: 500; line-height: 20px; color: var(--primary-text-color);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row-state { font-size: 12px; line-height: 16px; color: var(--secondary-text-color);
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .row-error { color: var(--error-color); }
  .row .btn { flex: none; width: 48px; min-height: 36px; height: 36px; border: 0; border-radius: 12px;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent); }
  .row .btn.primary { color: var(--primary-color); background: color-mix(in srgb, var(--primary-color) 20%, transparent); }
  .row-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; }
  .row-bar div { height: 100%; background: var(--accent-color); }
`;

// ---- redrawing ------------------------------------------------------------

const alike = (a, b) => a.nodeName === b.nodeName && a.getAttribute?.("key") === b.getAttribute?.("key");

// card-mod puts its own element into the card
const drop = (el) => el.localName !== "card-mod" && el.remove();

// Makes the content of `box` the same as that of `next` and keeps every element that stays.
// A card built anew on every change flickers, loses taps and restarts its animations. An
// element that may come or go tells with `key` which one it is. `inUse` is the field the
// user is busy with; it is left alone.
function morph(box, next, inUse) {
  let old = box.firstChild;
  for (const el of [...next.childNodes]) {
    let hit = old;
    // text only counts right here: the spaces behind a button must not skip that button
    while (hit && !alike(hit, el)) hit = el.nodeType === Node.ELEMENT_NODE ? hit.nextSibling : null;
    if (!hit) {
      box.insertBefore(el, old);
      continue;
    }
    while (old !== hit) {
      const gone = old;
      old = old.nextSibling;
      drop(gone);
    }
    old = hit.nextSibling;
    if (hit === inUse) continue;
    if (hit.nodeType !== Node.ELEMENT_NODE) {
      if (hit.nodeValue !== el.nodeValue) hit.nodeValue = el.nodeValue;
      continue;
    }
    // elements of Home Assistant may have added something of their own
    const foreign = el.localName.includes("-");
    if (!foreign) for (const { name } of [...hit.attributes]) if (!el.hasAttribute(name)) hit.removeAttribute(name);
    for (const { name, value } of el.attributes) if (hit.getAttribute(name) !== value) hit.setAttribute(name, value);
    if (!foreign || el.firstChild) morph(hit, el, inUse);
    // what was typed or picked does not follow the attributes
    if (hit.localName === "input" && hit.value !== el.value) hit.value = el.value;
    if (hit.localName === "select" && hit.selectedIndex !== el.selectedIndex) hit.selectedIndex = el.selectedIndex;
  }
  while (old) {
    const gone = old;
    old = old.nextSibling;
    drop(gone);
  }
}

class VesyncAirfryerCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._lastStates = null;
    this._busy = new Set();
    this._pending = {}; // values on their way to Home Assistant, by entity
    this._steps = new Map(); // values set with + and - that are not sent yet, by entity
    this._inUse = null; // drop-down or field the user is busy with
    this._timers = {};
    this._confirm = null;
    this._message = "";
    // Folded sections are remembered per browser (default: all closed).
    const open = this._loadOpen();
    this._bothOpen = open.both === true;
    this._settingsOpen = open.settings === true;
    this._recipesOpen = open.recipes === true;
    this._recipeCfg = {};
    this._recipeList = [];
    this._recipeSrc = null;

    this.shadowRoot.addEventListener("click", (e) => {
      const el = e.target.closest("[data-act]");
      if (!el || el.disabled) return;
      const entity = el.dataset.entity;
      if (el.dataset.act === "press") this._press(entity, el.dataset.confirm === "1");
      if (el.dataset.act === "step") this._step(entity, Number(el.dataset.dir));
      if (el.dataset.act === "toggle") {
        this._bothOpen = !this._bothOpen;
        this._saveOpen();
        this._refresh();
      }
      if (el.dataset.act === "recipe") this._runRecipe(entity);
      if (el.dataset.act === "basket-opt") {
        this._hass
          .callService("input_select", "select_option", {
            entity_id: this._config.basket_entity,
            option: el.dataset.value,
          })
          .catch((err) => this._error(err));
      }
      if (el.dataset.act === "toggle-recipes") {
        this._recipesOpen = !this._recipesOpen;
        this._saveOpen();
        this._refresh();
      }
      if (el.dataset.act === "toggle-settings") {
        this._settingsOpen = !this._settingsOpen;
        this._saveOpen();
        this._refresh();
      }
      if (el.dataset.act === "mode") this._setDirect(el.dataset.value === "start");
      if (el.dataset.act === "row") {
        if (this._held) this._held = false;
        else this._action("tap");
      }
    });
    // row view: hold_action after half a second
    this.shadowRoot.addEventListener("pointerdown", (e) => {
      if (!this._config?.hold_action || e.target.closest("[data-act]")?.dataset.act !== "row") return;
      this._held = false;
      clearTimeout(this._timers.hold);
      this._timers.hold = setTimeout(() => {
        this._held = true;
        this._action("hold");
      }, 500);
    });
    for (const type of ["pointerup", "pointercancel", "pointerleave"]) {
      this.shadowRoot.addEventListener(type, () => clearTimeout(this._timers.hold));
    }
    this.shadowRoot.addEventListener("change", (e) => {
      const el = e.target;
      const act = el.dataset.act;
      this._inUse = null;
      if (act === "type" || act === "value") this._type(el.dataset.entity, el.value);
      if (act === "select") {
        this._pending[el.dataset.entity] = el.value;
        this._send(el.dataset.entity, "select", "select_option", { option: el.value });
        this._refresh();
      }
    });
    // An open drop-down and a field being typed in stay as they are until the choice is made.
    for (const type of ["focusin", "pointerdown", "keydown"]) {
      this.shadowRoot.addEventListener(type, (e) => {
        if (e.target.matches?.("select, input")) this._inUse = e.target;
      });
    }
    this.shadowRoot.addEventListener("focusout", () => {
      this._inUse = null;
      setTimeout(() => this._refresh(), 0);
    });
    this.shadowRoot.addEventListener("focusin", (e) => {
      if (e.target.matches?.("input[data-act='type']")) e.target.select();
    });
    this.shadowRoot.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && e.target.matches?.("input[data-act='type']")) e.target.blur();
      // a key held down counts once, or it would answer the question before stopping by itself
      if (e.repeat && e.key === "Enter" && e.target.matches?.("button")) e.preventDefault();
      if ((e.key === "Enter" || e.key === " ") && e.target.matches?.("[data-act='row']")) {
        e.preventDefault();
        if (!e.repeat) this._action("tap");
      }
    });
  }

  // Visual editor: Home Assistant builds the form from this description.
  static getConfigForm() {
    const modeIn = (...modes) => ({ field: "mode", operator: "in", value: modes });
    const notRecipes = modeIn("full", "control", "row");
    const withControls = modeIn("full", "control");
    const withRecipes = modeIn("full", "recipes");
    const options = (keys, prefix) => keys.map((v) => ({ value: v, label: uiText(`${prefix}${v}`) }));
    return {
      schema: [
        {
          name: "mode",
          default: "full",
          required: true,
          selector: { select: { mode: "dropdown", options: options(MODES, "ed_mode_") } },
        },
        {
          name: "hide",
          selector: { select: { multiple: true, mode: "list", options: options(["header", "form", "both", "settings"], "ed_hide_") } },
          visible: modeIn("full", "control", "recipes"),
        },
        { name: "name", selector: { text: {} }, visible: notRecipes },
        { name: "device_id", selector: { device: { filter: { integration: "vesync" } } } },
        { name: "tap_action", selector: { ui_action: {} }, visible: modeIn("row") },
        { name: "hold_action", selector: { ui_action: {} }, visible: modeIn("row") },
        { name: "direct_start_entity", selector: { entity: { filter: { domain: "input_boolean" } } }, visible: modeIn("full", "control", "recipes") },
        { name: "confirm_stop", default: true, selector: { boolean: {} }, visible: withControls },
        { name: "basket_entity", selector: { entity: { filter: { domain: "input_select" } } }, visible: withRecipes },
        { name: "recipe_label", selector: { label: { multiple: true } }, visible: withRecipes },
        { name: "recipe_filter", selector: { text: {} }, visible: withRecipes },
        {
          type: "expandable",
          name: "images",
          title: uiText("ed_images"),
          visible: notRecipes,
          schema: [
            { name: "device", selector: { text: {} } },
            { name: "basket", selector: { text: {} } },
            { name: "basket_out", selector: { text: {} } },
          ],
        },
      ],
      computeLabel: (schema) => uiText(`ed_${schema.name}`),
      computeHelper: (schema) => {
        const key = `ed_h_${schema.name}`;
        const text = uiText(key);
        return text === key ? undefined : text;
      },
      // Options the form cannot show keep the visual editor off until they are removed in YAML.
      assertConfig: (config) => {
        if (config.mode && !MODES.includes(config.mode)) throw new Error(`mode must be ${MODES.join(", ")}`);
        if (config.recipes) throw new Error("recipes can only be set in YAML");
      },
    };
  }

  static getStubConfig() {
    return { mode: "full" };
  }

  getCardSize() {
    return { recipes: 3, row: 1 }[this._config?.mode] || 9;
  }

  getGridOptions() {
    if (this._config?.mode === "row") return { rows: 1, columns: 12, min_columns: 6 };
    return { columns: 12, min_columns: 6 };
  }

  setConfig(config) {
    const mode = config.mode || "full";
    if (!MODES.includes(mode)) throw new Error(`mode must be ${MODES.join(", ")}`);
    this._config = { ...config, mode };
    this._recipeSrc = null;
    this._found = null;
    this._refresh();
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (old && old.entities !== hass.entities) this._found = null; // e.g. a button was enabled
    // most changes in Home Assistant are about other devices
    if (
      old &&
      this._found &&
      this._drawnDirect === this._direct && // another card may have changed it
      ["language", "localize", "formatEntityState"].every((k) => old[k] === hass[k]) &&
      this._watched().every((id) => old.states[id] === hass.states[id])
    )
      return;
    this._refresh();
  }

  // Every entity the card shows something of.
  _watched() {
    const ids = [...this._ownIds(), this._config.direct_start_entity];
    if (this._showsRecipes) {
      const recipes = this._recipeIds();
      const helpers = recipes.map((id) => this._recipeCfg[id]?.use_blueprint?.input?.start_now_helper);
      ids.push(this._config.basket_entity, ...recipes, ...helpers);
    }
    return ids.filter(Boolean);
  }

  _ownIds() {
    return Object.values(this._found.entities).flatMap((slot) => Object.values(slot));
  }

  get _showsRecipes() {
    return ["full", "recipes"].includes(this._config.mode);
  }

  connectedCallback() {
    // keeps "x min left" and the progress bar current between state changes
    this._ticker = setInterval(() => this._refresh(), 30000);
  }

  disconnectedCallback() {
    clearInterval(this._ticker);
  }

  _t(key, vars = {}) {
    const lang = (this._hass?.language || "en").split("-")[0];
    const table = TEXT[lang] || TEXT.en;
    return (table[key] || TEXT.en[key] || key).replace(/\{(\w+)\}/g, (_, k) => vars[k]);
  }

  // ---- entity discovery -------------------------------------------------

  // Finds the device's entities by translation key; the basket number is read
  // from the entity's name (placeholder "Basket {basket} ...").
  _discover() {
    const hass = this._hass;
    let deviceId = this._config.device_id;
    if (!deviceId) {
      const first = Object.values(hass.entities).find(
        (e) => e.platform === "vesync" && e.translation_key && normalizeKey(e.translation_key) === "cook_status"
      );
      deviceId = first?.device_id;
    }
    if (!deviceId) return null;

    const deviceName = hass.devices?.[deviceId]?.name || "";
    const found = { deviceId, deviceName, entities: {} };
    for (const [id, reg] of Object.entries(hass.entities)) {
      if (reg.device_id !== deviceId || !reg.translation_key) continue;
      const tk = normalizeKey(reg.translation_key);
      const name = (hass.states[id]?.attributes?.friendly_name || reg.name || "").replace(deviceName, "");
      const m = name.match(/(?:^|\D)([12])(?:\D|$)/);
      const slot = (found.entities[tk] ||= {});
      if (m) slot[m[1]] = id;
      else slot.device = id;
    }
    return found;
  }

  _ent(tk, basket) {
    const slot = this._found?.entities?.[tk];
    return slot ? slot[basket] || slot.device : undefined;
  }

  // Basket numbers of the appliance. A fryer with one basket has entities without a
  // number; it counts as basket "1" (_ent falls back to the unnumbered entity).
  _baskets() {
    const slot = this._found?.entities?.cook_status || {};
    const numbered = ["1", "2"].filter((n) => slot[n]);
    return numbered.length ? numbered : ["1"];
  }

  get _single() {
    return this._baskets().length === 1;
  }

  _state(tk, basket) {
    const id = this._ent(tk, basket);
    return id ? this._hass.states[id] : undefined;
  }

  // What can be done with a basket right now.
  _flags(n) {
    const st = this._state("cook_status", n);
    if (!st) return null;
    const s = st.state;
    const set = this._state("cook_set_time", n);
    const hasValues = Boolean(set) && !EMPTY.includes(set.state);
    return {
      n,
      s,
      hasValues,
      idle: s === "cooking_end" || (s === "standby" && !hasValues),
      pausable: ACTIVE.includes(s),
      resumable: PAUSED.includes(s),
      stoppable: STOPPABLE.includes(s) || (s === "pull_out" && hasValues),
    };
  }

  // ---- actions -----------------------------------------------------------

  _press(entity, needsConfirm) {
    if (!entity || this._busy.has(entity)) return;
    if (needsConfirm && this._confirmStop && this._confirm !== entity) {
      this._confirm = entity;
      clearTimeout(this._timers.confirm);
      this._timers.confirm = setTimeout(() => {
        this._confirm = null;
        this._refresh();
      }, 3000);
      this._refresh();
      return;
    }
    this._confirm = null;
    this._message = "";
    this._busy.add(entity);
    clearTimeout(this._timers.busy);
    this._timers.busy = setTimeout(() => {
      this._busy.clear();
      this._refresh();
    }, 6000);
    // several buttons (comma-separated) are pressed together, e.g. both baskets' Pause
    const press = () =>
      this._hass.callService("button", "press", { entity_id: entity.split(",") }).catch((err) => {
        this._busy.delete(entity);
        this._error(err);
      });
    if (!this._steps.size) press();
    else {
      // what was just set with + and - goes first, or the fryer would start with the old values
      Promise.all([...this._steps.keys()].map((id) => this._sendSteps(id))).then((sent) => {
        if (sent.every(Boolean)) press();
        else {
          this._busy.delete(entity);
          this._refresh();
        }
      });
    }
    this._refresh();
  }

  _step(entity, dir) {
    const st = this._hass.states[entity];
    if (!st) return;
    const a = st.attributes;
    const step = Number(a.step) || 1;
    const now = this._pending[entity] ?? Number(st.state);
    // without a value the first tap shows the smallest one
    const next = Number.isFinite(now) ? Math.min(Number(a.max), Math.max(Number(a.min), now + dir * step)) : Number(a.min);
    this._pending[entity] = next;
    clearTimeout(this._timers[entity]);
    this._steps.set(entity, next);
    this._timers[entity] = setTimeout(() => this._sendSteps(entity), 400);
    this._refresh();
  }

  _sendSteps(entity) {
    return this._send(entity, "number", "set_value", { value: this._steps.get(entity) });
  }

  // Sends a new value that is already shown. After an error or without an answer the card
  // shows the old one again. Resolves to whether it worked.
  _send(entity, domain, service, data) {
    this._steps.delete(entity);
    const value = this._pending[entity];
    const drop = () => {
      if (this._pending[entity] === value) delete this._pending[entity];
    };
    clearTimeout(this._timers[entity]);
    this._timers[entity] = setTimeout(() => {
      drop();
      this._refresh();
    }, 6000);
    return this._hass.callService(domain, service, { entity_id: entity, ...data }).then(
      () => true,
      (err) => {
        drop();
        this._error(err);
        return false;
      }
    );
  }

  // Typed value: snapped to the entity's range and step.
  _type(entity, raw) {
    const st = this._hass.states[entity];
    if (!st) return;
    const a = st.attributes;
    const n = Math.round(Number(String(raw).replace(",", ".")));
    if (!String(raw).trim() || !Number.isFinite(n)) {
      this._refresh();
      return;
    }
    const step = Number(a.step) || 1;
    const min = Number(a.min);
    const snapped = min + Math.round((n - min) / step) * step;
    const value = Math.min(Number(a.max), Math.max(min, snapped));
    this._pending[entity] = value;
    this._send(entity, "number", "set_value", { value });
    this._refresh();
  }

  // Switch "start now" / "only send to the appliance". Kept in an optional helper
  // (direct_start_entity, an input_boolean) so scripts can use the same value.
  get _direct() {
    const id = this._config.direct_start_entity;
    if (id) return this._hass.states[id]?.state !== "off";
    try {
      return localStorage.getItem("vesync-airfryer-card-direct") !== "0";
    } catch (e) {
      return true;
    }
  }

  _loadOpen() {
    try {
      return JSON.parse(localStorage.getItem("vesync-airfryer-card-open") || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  _saveOpen() {
    try {
      localStorage.setItem(
        "vesync-airfryer-card-open",
        JSON.stringify({ both: this._bothOpen, settings: this._settingsOpen, recipes: this._recipesOpen })
      );
    } catch (e) {
      /* storage not available */
    }
  }

  _setDirect(on) {
    const id = this._config.direct_start_entity;
    if (id) {
      this._hass
        .callService("homeassistant", on ? "turn_on" : "turn_off", { entity_id: id })
        .catch((err) => this._error(err));
      return;
    }
    try {
      localStorage.setItem("vesync-airfryer-card-direct", on ? "1" : "0");
    } catch (e) {
      /* storage not available */
    }
    this._refresh();
  }

  // Ask before stopping (option confirm_stop, on by default).
  get _confirmStop() {
    return this._config.confirm_stop !== false;
  }

  // tap_action / hold_action of the row view (default for tapping: more-info).
  _action(kind) {
    const cfg = this._config[`${kind}_action`] || (kind === "tap" ? { action: "more-info" } : null);
    if (!cfg) return;
    const fire = (type, detail, target = this) =>
      target.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
    switch (cfg.action) {
      case "more-info": {
        const entityId = cfg.entity || this._mainEntity();
        if (entityId) fire("hass-more-info", { entityId });
        break;
      }
      case "navigate":
        if (!cfg.navigation_path) break;
        if (cfg.navigation_replace) history.replaceState(null, "", cfg.navigation_path);
        else history.pushState(null, "", cfg.navigation_path);
        fire("location-changed", { replace: !!cfg.navigation_replace }, window);
        break;
      case "url":
        if (cfg.url_path) window.open(cfg.url_path);
        break;
      case "perform-action":
      case "call-service": {
        const [domain, service] = String(cfg.perform_action || cfg.service || "").split(".");
        if (!service) break;
        this._hass
          .callService(domain, service, cfg.data || cfg.service_data || {}, cfg.target)
          .catch((err) => this._error(err));
        break;
      }
      default:
        break;
    }
  }

  // ---- overall status ------------------------------------------------------

  _device() {
    return deviceStatus(this._baskets().map((n) => this._flags(n)));
  }

  // The basket status entity that stands for the appliance (more-info, text).
  _mainEntity(dev = this._device()) {
    return this._ent("cook_status", dev.baskets[0]?.n || "1");
  }

  // Overall status as text from the integration's translations.
  _deviceText(dev) {
    const hass = this._hass;
    if (dev.key === "off") {
      const off = hass.localize?.("state.default.off");
      return off && off !== "state.default.off" ? off : this._t("off");
    }
    const st = this._state("cook_status", dev.baskets[0]?.n || "1");
    return st ? hass.formatEntityState(st) : "";
  }

  // Theme status color of a basket status
  _color(f) {
    if (!f) return "var(--secondary-text-color)";
    return STATUS_COLOR[f.s] || (f.s === "standby" && f.hasValues ? "var(--info-color)" : "var(--secondary-text-color)");
  }

  // Remaining time and progress of a running basket, or null.
  _timing(n) {
    const end = this._state("cook_end_time", n);
    if (!end || EMPTY.includes(end.state)) return null;
    const endDate = new Date(end.state);
    if (Number.isNaN(endDate.getTime())) return null;
    // "End time" is rounded to whole minutes by the integration, so round (not ceil) the minutes left.
    const rem = Math.max(0, endDate - Date.now());
    const total = this._totalMs(n);
    return {
      clock: endDate.toLocaleTimeString(this._hass.language, { hour: "2-digit", minute: "2-digit" }),
      mins: Math.max(1, Math.round(rem / 60000)),
      pct: total ? Math.min(100, Math.max(0, 100 - (rem / total) * 100)) : 0,
    };
  }

  // Cooking time of a basket in ms: the fork's time field (minutes) or the "set time" sensor.
  _totalMs(n) {
    const time = this._state("basket_time", n);
    if (time && !EMPTY.includes(time.state)) return Number(time.state) * 60000;
    const set = this._state("cook_set_time", n);
    if (!set || EMPTY.includes(set.state)) return 0;
    const unit = { s: 1000, min: 60000, h: 3600000, d: 86400000 }[set.attributes.unit_of_measurement] || 1000;
    return Number(set.state) * unit || 0;
  }

  _error(err) {
    this._message = err?.message || String(err);
    clearTimeout(this._timers.message);
    this._timers.message = setTimeout(() => {
      this._message = "";
      this._refresh();
    }, 8000);
    this._refresh();
  }

  // ---- rendering ---------------------------------------------------------

  // Draws the card; only what is different changes on the page.
  _refresh() {
    const hass = this._hass;
    if (!hass || !this._config) return;
    if (!this._found) this._found = this._discover();
    if (!this._found) {
      this._draw(`<ha-card class=""><div key="none" style="padding:16px">${this._t("no_device")}</div></ha-card>`);
      return;
    }
    const states = this._ownIds().map((id) => hass.states[id]?.state).join("|");
    if (states !== this._lastStates) {
      // a state changed: commands that were waiting have gone through
      this._busy.clear();
      this._lastStates = states;
    }
    for (const [entity, value] of Object.entries(this._pending)) {
      const state = hass.states[entity]?.state;
      if (state === value || Number(state) === value) delete this._pending[entity];
    }
    this._drawnDirect = this._direct;
    this._draw(`<ha-card class="${this._config.mode === "row" ? "row-card" : ""}">${this._body()}</ha-card>`);
  }

  // Style and container are made once.
  _draw(html) {
    if (!this._box) {
      const style = document.createElement("style");
      style.textContent = STYLE;
      this._box = document.createElement("div");
      this._box.style.display = "contents"; // the row fills the height of its grid cell
      this.shadowRoot.append(style, this._box);
    }
    const next = document.createElement("template");
    next.innerHTML = html;
    // a finger that only scrolls past a field does not focus it
    const active = this.shadowRoot.activeElement;
    morph(this._box, next.content, active === this._inUse ? active : null);
  }

  _img(pattern, n) {
    return pattern ? String(pattern).replace("{n}", n) : null;
  }

  // An icon, or the loading circle in its place.
  _icon(icon, loading) {
    return loading
      ? '<ha-icon key="spin" icon="mdi:loading" class="spin"></ha-icon>'
      : `<ha-icon key="icon" icon="${esc(icon)}"></ha-icon>`;
  }

  // `text` is the key of the label; it also tells the buttons apart when the card redraws, so
  // that a tap on one never ends up on another.
  _btn({ text, icon, entity, enabled, primary = false, confirm = false, iconOnly = false }) {
    const label = this._t(text);
    const busy = this._busy.has(entity);
    const asking = confirm && this._confirm === entity;
    const compact = iconOnly && !asking;
    return `<button key="${text}" class="btn ${primary ? "primary" : ""} ${asking ? "ask" : ""} ${compact ? "icon-only" : ""}"
      data-act="press" data-entity="${esc(entity)}" title="${esc(label)}" aria-label="${esc(label)}"
      ${confirm ? 'data-confirm="1"' : ""} ${enabled && entity && !busy ? "" : "disabled"}>
      ${this._icon(icon, busy)}
      ${compact ? "" : `<span>${asking ? this._t("confirm_stop") : esc(label)}</span>`}</button>`;
  }

  // ---- recipes -------------------------------------------------------------

  // Recipe scripts: an explicit list (recipes), or every script with one of the labels in
  // recipe_label (default airfryer_rezept) plus, optionally, every script matching recipe_filter.
  _recipeIds() {
    const hass = this._hass;
    if (this._recipeSrc !== hass.entities) {
      this._recipeSrc = hass.entities;
      let ids;
      if (Array.isArray(this._config.recipes)) {
        ids = [...this._config.recipes];
      } else {
        const labels = [].concat(this._config.recipe_label || "airfryer_rezept");
        const pattern = this._config.recipe_filter;
        const re = pattern
          ? new RegExp("^" + pattern.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$")
          : null;
        ids = Object.entries(hass.entities)
          .filter(([id, e]) => id.startsWith("script.") && (labels.some((l) => (e.labels || []).includes(l)) || (re && re.test(id))))
          .map(([id]) => id);
      }
      const name = (id) => hass.states[id]?.attributes?.friendly_name || id;
      this._recipeList = ids.sort((a, b) => name(a).localeCompare(name(b)));
      this._loadRecipeConfigs();
    }
    return this._recipeList;
  }

  // The values of a recipe are read from the script's configuration (admin users only).
  _loadRecipeConfigs() {
    for (const id of this._recipeList) {
      if (id in this._recipeCfg) continue;
      this._recipeCfg[id] = null;
      this._hass
        .callApi("GET", `config/script/config/${id.split(".")[1]}`)
        .then((cfg) => {
          this._recipeCfg[id] = cfg;
        })
        .catch(() => {
          this._recipeCfg[id] = false;
        })
        .finally(() => this._refresh());
    }
  }

  // Program, temperature, time and basket of a recipe (blueprint inputs or a direct start_cook call).
  _recipeValues(id) {
    const cfg = this._recipeCfg[id];
    if (!cfg) return null;
    let d = cfg.use_blueprint?.input;
    if (!d) {
      const step = (cfg.sequence || []).find((x) => (x.action || x.service) === "vesync.start_cook");
      d = step?.data;
    }
    if (!d) return null;
    const num = (v) => (v !== "" && v !== null && v !== undefined && Number.isFinite(Number(v)) ? Number(v) : null);
    const text = (v) => (typeof v === "string" && !v.includes("{") ? v : null);
    return {
      program: text(d.program),
      temperature: num(d.temperature),
      duration: num(d.duration),
      basket: text(d.basket),
      startNow: this._recipeStartNow(cfg, d),
    };
  }

  // Whether a recipe starts at once (true), only sends (false) or can't be told (null).
  _recipeStartNow(cfg, d) {
    if (cfg.use_blueprint) {
      if (d.start_now_helper) {
        const st = this._hass.states[d.start_now_helper]?.state;
        return st === undefined ? null : st !== "off";
      }
      return d.start_now === true; // the blueprint's default is off (only send)
    }
    if (d.send_only === undefined) return false; // start_cook only sends by default
    return typeof d.send_only === "boolean" ? !d.send_only : null;
  }

  _recipeDetail(id) {
    const v = this._recipeValues(id);
    if (!v) return "";
    const parts = [];
    if (v.program) {
      const st = this._state("basket_program", "1");
      parts.push(
        st && (st.attributes.options || []).includes(v.program)
          ? this._hass.formatEntityState(st, v.program)
          : v.program
      );
    }
    const unit = this._state("basket_temperature", "1")?.attributes?.unit_of_measurement || "°C";
    if (v.temperature !== null) parts.push(`${v.temperature} ${unit}`);
    if (v.duration !== null) parts.push(this._fmt(v.duration, "min"));
    if (v.basket === "1" || v.basket === "2") parts.push(this._t("basket", { n: v.basket }));
    if (v.basket === "both") parts.push(this._t("both"));
    return parts.join(" · ");
  }

  _runRecipe(id) {
    if (!id || this._busy.has(id)) return;
    this._message = "";
    this._busy.add(id);
    clearTimeout(this._timers.busy);
    this._timers.busy = setTimeout(() => {
      this._busy.clear();
      this._refresh();
    }, 6000);
    this._hass.callService("script", "turn_on", { entity_id: id }).catch((err) => {
      this._busy.delete(id);
      this._error(err);
    });
    this._refresh();
  }

  _recipes() {
    const hass = this._hass;
    const helper = this._config.basket_entity ? hass.states[this._config.basket_entity] : null;
    const picker = helper
      ? `<div class="mode" role="group">${(helper.attributes.options || [])
          .map(
            (o) => `<button key="${esc(o)}" data-act="basket-opt" data-value="${esc(o)}" class="${o === helper.state ? "on" : ""}"
              aria-pressed="${o === helper.state}"><span>${esc(o)}</span></button>`
          )
          .join("")}</div>`
      : "";
    const tiles = this._recipeIds()
      .map((id) => {
        const st = hass.states[id];
        if (!st) return "";
        const running = st.state === "on" || this._busy.has(id);
        return `<button key="${esc(id)}" class="recipe" data-act="recipe" data-entity="${esc(id)}">
          ${this._icon(st.attributes.icon || "mdi:chef-hat", running)}
          <span class="r-text"><span class="r-name">${esc(st.attributes.friendly_name || id)}</span>
          <span class="r-detail">${esc(this._recipeDetail(id))}</span></span>
          <ha-icon key="go" class="go" icon="${(this._recipeValues(id)?.startNow ?? this._direct) ? "mdi:play" : "mdi:send"}"></ha-icon></button>`;
      })
      .join("");
    const body = tiles ? `<div class="tiles" key="tiles">${tiles}</div>` : `<div class="note" key="note">${this._t("no_recipes")}</div>`;
    // The recipes-only variant always shows the list; otherwise it folds like the other sections.
    if (this._config.mode === "recipes") {
      return `<div class="recipes" key="recipe-list">
      <div class="recipes-head"><span>${this._t("recipes")}</span>${picker}</div>
      ${body}
    </div>`;
    }
    const open = this._recipesOpen;
    const toggle = `<button class="both-toggle" data-act="toggle-recipes" aria-expanded="${open}">
        <span>${this._t("recipes")}</span><ha-icon icon="${open ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon></button>`;
    const head = `<div class="both" key="recipes">${toggle}</div>`;
    if (!open) return head;
    return `${head}
    <div class="recipes" key="recipe-list">
      ${picker ? `<div class="recipes-pick" key="pick">${picker}</div>` : ""}
      ${body}
    </div>`;
  }

  // Minutes from 60 on are shown as hours ("1 h 30 min"); the value itself stays in minutes.
  _fmt(v, unit) {
    if (unit !== "min" || v < 60) return `${v} ${unit}`;
    const h = Math.floor(v / 60);
    const m = v % 60;
    return m ? `${h} h ${m} min` : `${h} h`;
  }

  // "1 h 30 min left"; no-break spaces keep the time on one line.
  _left(mins) {
    return this._t("left", { time: this._fmt(mins, "min").replace(/ /g, "\u00a0") });
  }

  // Value in the middle of a stepper: a native picker (a wheel on iOS) when the list of
  // allowed values is short enough, otherwise a typed field.
  _valueField(entity, st, value, unit, off) {
    const a = st.attributes;
    const min = Number(a.min);
    const max = Number(a.max);
    const step = Number(a.step) || 1;
    const label = a.friendly_name || "";
    const count = Math.floor((max - min) / step) + 1;
    if (Number.isFinite(count) && count > 0 && count <= 300) {
      const values = [];
      for (let v = min; v <= max; v += step) values.push(v);
      if (value !== null && !values.includes(value)) {
        values.push(value);
        values.sort((x, y) => x - y);
      }
      const options =
        (value === null ? NO_VALUE : "") +
        values
          .map((v) => `<option value="${esc(v)}" ${v === value ? "selected" : ""}>${esc(this._fmt(v, unit))}</option>`)
          .join("");
      return `<select class="pick" key="value" data-act="value" data-entity="${esc(entity)}" aria-label="${esc(label)}" ${off}>${options}</select>`;
    }
    return `<label class="val"><input data-act="type" data-entity="${esc(entity)}" type="text" inputmode="numeric" pattern="[0-9]*"
        value="${esc(value ?? "–")}" aria-label="${esc(label)}" ${off}><span class="unit">${esc(unit)}</span></label>`;
  }

  _stepper(entity, enabled) {
    const st = this._hass.states[entity];
    if (!st) return "";
    const pending = this._pending[entity];
    const value = pending ?? (Number.isFinite(Number(st.state)) ? Number(st.state) : null);
    const unit = st.attributes.unit_of_measurement || "";
    const off = enabled ? "" : "disabled";
    return `<div class="stepper" key="${esc(entity)}">
      <button data-act="step" data-entity="${esc(entity)}" data-dir="-1" ${off} aria-label="-"><ha-icon icon="mdi:minus"></ha-icon></button>
      ${this._valueField(entity, st, value, unit, off)}
      <button data-act="step" data-entity="${esc(entity)}" data-dir="1" ${off} aria-label="+"><ha-icon icon="mdi:plus"></ha-icon></button>
    </div>`;
  }

  _select(entity, enabled) {
    const st = this._hass.states[entity];
    if (!st) return "";
    const value = this._pending[entity] ?? st.state;
    const known = st.attributes.options || [];
    const options =
      (known.includes(value) ? "" : NO_VALUE) +
      known
        .map(
          (o) =>
            `<option value="${esc(o)}" ${o === value ? "selected" : ""}>${esc(this._hass.formatEntityState(st, o))}</option>`
        )
        .join("");
    return `<select key="${esc(entity)}" data-act="select" data-entity="${esc(entity)}" ${enabled ? "" : "disabled"}>${options}</select>`;
  }

  _basket(n) {
    const hass = this._hass;
    const img = this._config.images || {};
    const f = this._flags(n);
    if (!f) return "";
    const status = this._state("cook_status", n);
    const color = this._color(f);

    const lines = [];
    const timing = this._timing(n);
    if (timing) lines.push(`${this._t("done_at")} ${timing.clock} · ${this._left(timing.mins)}`);
    if (f.s === "ready") lines.push(this._t("ready_hint"));
    if (f.s === "standby" && f.hasValues) lines.push(this._t("panel_hint"));

    const picture = this._img(f.s === "pull_out" ? img.basket_out : img.basket, n);
    const dim = (f.s === "standby" && !f.hasValues) || EMPTY.includes(f.s) ? "dim" : "";
    // With one basket the block shows the appliance, unless there are only basket pictures.
    const visual = this._single && (img.device || !picture)
      ? this._deviceVisual(this._device(), dim)
      : picture
        ? `<img class="pic ${dim}" src="${esc(picture)}" alt="">`
        : `<ha-icon class="pic icon ${dim}" icon="mdi:tray-full"></ha-icon>`;

    // fixed slots: A = Start or Send (per switch) / Pause / Resume, B = Stop
    const direct = this._direct && !!this._ent("basket_start", n);
    const slotA = f.pausable
      ? { text: "pause", icon: "mdi:pause", entity: this._ent("basket_pause", n), enabled: true }
      : f.resumable
        ? { text: "resume", icon: "mdi:play", entity: this._ent("basket_resume", n), enabled: true }
        : direct
          ? { text: "start", icon: "mdi:play", entity: this._ent("basket_start", n), enabled: f.idle }
          : { text: "send", icon: "mdi:send", entity: this._ent("basket_send", n), enabled: f.idle };
    const slotB = { text: "stop", icon: "mdi:stop", entity: this._ent("basket_stop", n), enabled: f.stoppable, confirm: true };
    // The form needs the integration's program, temperature and time entities.
    const form = ["basket_program", "basket_temperature", "basket_time"].map((tk) => this._ent(tk, n));
    // With one basket this block stands for the appliance and carries its name.
    const title = this._single
      ? esc(this._name)
      : `${this._t("basket", { n })} · ${this._t(n === "1" ? "top" : "bottom")}`;

    return `
      <div class="basket" key="${n}">
        <div class="visual">${visual}</div>
        <div class="text">
          <div class="title">${title}</div>
          <div class="status" style="color:${color}">${esc(hass.formatEntityState(status))}</div>
          ${lines.length ? `<div class="details" key="details">${lines.join("<br>")}</div>` : ""}
        </div>
        <div class="actions">
          ${slotB.enabled ? this._btn({ ...slotB, iconOnly: true }) : ""}
          ${slotA.entity ? this._btn({ ...slotA, primary: true, iconOnly: true }) : ""}
        </div>
        ${this._hide.includes("form") || !form.some(Boolean) ? "" : `<div class="form" key="form">
          ${this._select(form[0], f.idle)}
          ${this._stepper(form[1], f.idle)}
          ${this._stepper(form[2], f.idle)}
        </div>`}
        ${timing ? `<div class="bar" key="bar"><div style="width:${timing.pct}%"></div></div>` : ""}
      </div>`;
  }

  get _name() {
    return this._config.name || this._found.deviceName || "Air fryer";
  }

  // The icon is grey while the appliance rests, like a tile that is off.
  _deviceVisual(dev, cls = "") {
    const pic = this._config.images?.device;
    return pic
      ? `<img class="pic ${cls}" src="${esc(pic)}" alt="">`
      : `<ha-icon class="pic icon ${RESTING.includes(dev.key) ? "resting" : ""}" icon="mdi:french-fries"></ha-icon>`;
  }

  _header() {
    const dev = this._device();
    return `
      <div class="head" key="head">
        <div class="visual">${this._deviceVisual(dev)}</div>
        <div class="name">${esc(this._name)}</div>
        <div class="sub" style="color:${this._color(dev.baskets[0])}">${esc(this._deviceText(dev))}</div>
      </div>`;
  }

  // Row view: one line like a tile – appliance, overall status, time left, one button.
  _row() {
    const hass = this._hass;
    const dev = this._device();
    const running = ["cooking", "paused"].includes(dev.key);
    const parts = [];
    const timed = dev.baskets.map((f) => ({ n: f.n, t: this._timing(f.n) }));
    if (dev.baskets.length === 1) {
      const n = dev.baskets[0].n;
      const program = this._state("basket_program", n);
      if (running && program && !EMPTY.includes(program.state)) parts.push(hass.formatEntityState(program));
      if (timed[0].t) parts.push(this._left(timed[0].t.mins));
      if (dev.key === "ready") parts.push(this._t("ready_hint"));
    } else if (timed.length === 2 && timed.every((x) => x.t) && timed[0].t.mins === timed[1].t.mins) {
      parts.push(this._left(timed[0].t.mins));
    } else {
      for (const { n, t } of timed) {
        if (t) parts.push(`${this._t("basket", { n })} ${this._left(t.mins)}`);
      }
    }
    // progress of the basket that finishes first
    const first = timed.filter((x) => x.t).sort((a, b) => a.t.mins - b.t.mins)[0];

    // one button: pause or resume (both baskets at once where the integration offers it)
    let btn = "";
    const entities = (all, own) =>
      this._ent(all) || dev.baskets.map((f) => this._ent(own, f.n)).filter(Boolean).join(",");
    if (dev.key === "cooking") {
      btn = this._btn({ text: "pause", icon: "mdi:pause", entity: entities("pause_all", "basket_pause"), enabled: true, primary: true, iconOnly: true });
    } else if (dev.key === "paused") {
      btn = this._btn({ text: "resume", icon: "mdi:play", entity: entities("resume_all", "basket_resume"), enabled: true, iconOnly: true });
    }
    return `
      <div class="row" key="row" data-act="row" role="button" tabindex="0" aria-label="${esc(this._name)}">
        <div class="row-icon">${this._deviceVisual(dev)}</div>
        <div class="row-info">
          <div class="row-name">${esc(this._name)}</div>
          <div class="row-state">${this._message
            ? `<span class="row-error">${esc(this._message)}</span>`
            : `<span style="color:${this._color(dev.baskets[0])}">${esc(this._deviceText(dev))}</span>${
              parts.length ? ` · ${esc(parts.join(" · "))}` : ""}`}</div>
        </div>
        ${btn}
      </div>
      ${first ? `<div class="row-bar" key="row-bar"><div style="width:${first.t.pct}%"></div></div>` : ""}`;
  }

  _both() {
    // needs two baskets and the integration's entities for both of them
    const keys = ["start_mode", "start_both", "send_both", "pause_all", "resume_all", "stop_all", "quit_sync"];
    if (this._single || !keys.some((tk) => this._ent(tk))) return "";
    const f1 = this._flags("1");
    const f2 = this._flags("2");
    if (!f1 || !f2) return "";
    const both = f1.idle && f2.idle;
    const any = (k) => f1[k] || f2[k];
    const open = this._bothOpen;
    const toggle = `<button class="both-toggle" data-act="toggle" aria-expanded="${open}">
        <span>${this._t("both")}</span><ha-icon icon="${open ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon></button>`;
    if (!open) return `<div class="both" key="both">${toggle}</div>`;
    return `
      <div class="both" key="both">
        ${toggle}
        <div class="both-row" key="start">
          ${this._select(this._ent("start_mode"), both)}
          ${this._direct && this._ent("start_both")
            ? this._btn({ text: "start_both", icon: "mdi:play", entity: this._ent("start_both"), enabled: both, primary: true })
            : this._btn({ text: "send_both", icon: "mdi:send", entity: this._ent("send_both"), enabled: both, primary: true })}
        </div>
        <div class="footer" key="footer">
          ${this._btn({ text: "pause_all", icon: "mdi:pause", entity: this._ent("pause_all"), enabled: any("pausable") })}
          ${this._btn({ text: "resume_all", icon: "mdi:play", entity: this._ent("resume_all"), enabled: any("resumable") })}
          ${any("stoppable") ? this._btn({ text: "stop_all", icon: "mdi:stop", entity: this._ent("stop_all"), enabled: true, confirm: true }) : ""}
          ${this._btn({ text: "leave_sync", icon: "mdi:link-off", entity: this._ent("quit_sync"), enabled: f1.s === "hold" || f2.s === "hold" })}
        </div>
      </div>`;
  }

  _settings() {
    const direct = this._direct;
    const open = this._settingsOpen;
    const toggle = `<button class="both-toggle" data-act="toggle-settings" aria-expanded="${open}">
        <span>${this._t("settings")}</span><ha-icon icon="${open ? "mdi:chevron-up" : "mdi:chevron-down"}"></ha-icon></button>`;
    if (!open) return `<div class="both" key="settings">${toggle}</div>`;
    return `
      <div class="both" key="settings">
        ${toggle}
        <div class="setting" key="setting">
          <div class="setting-text">
            <div>${this._t("action_button")}</div>
            <div class="hint">${this._t("action_hint")}</div>
          </div>
          <div class="mode" role="group">
            <button data-act="mode" data-value="start" class="${direct ? "on" : ""}" aria-pressed="${direct}">
              <ha-icon icon="mdi:play"></ha-icon><span>${this._t("start")}</span></button>
            <button data-act="mode" data-value="send" class="${direct ? "" : "on"}" aria-pressed="${!direct}">
              <ha-icon icon="mdi:send"></ha-icon><span>${this._t("send")}</span></button>
          </div>
        </div>
      </div>`;
  }

  get _hide() {
    return Array.isArray(this._config.hide) ? this._config.hide : [];
  }

  _body() {
    const mode = this._config.mode;
    if (mode === "row") return this._row();
    const hide = this._hide;
    let body = "";
    if (mode !== "recipes") {
      // one basket: its block carries the name and status, so there is no separate header
      if (!hide.includes("header") && !this._single) body += this._header();
      body += `<div class="baskets" key="baskets">${this._baskets().map((n) => this._basket(n)).join("")}</div>`;
      if (!hide.includes("both")) body += this._both();
    }
    if (this._showsRecipes) body += this._recipes();
    // The Start/Send switch only matters when the integration's Start buttons are enabled.
    const canStart = !!(this._ent("basket_start", 1) || this._ent("start_both"));
    if (!hide.includes("settings") && canStart) body += this._settings();
    return body + `<div class="msg" key="msg">${esc(this._message)}</div>`;
  }
}

customElements.define("vesync-airfryer-card", VesyncAirfryerCard);
window.customCards = window.customCards || [];
window.customCards.push({
  type: "vesync-airfryer-card",
  name: "VeSync Air Fryer Card",
  description: "Control card for VeSync air fryers with one or two baskets (full, control only, recipes only or one row).",
  preview: false,
  documentationURL: "https://github.com/KindOfNerdy/vesync-airfryer-card",
});
console.info(`%c VESYNC-AIRFRYER-CARD %c ${CARD_VERSION} `, "color:white;background:#555", "color:#555");

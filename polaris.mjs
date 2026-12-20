const MODULE = "polaris-calendaria";
const CALENDAR = "custom-polaris";
const { DialogV2 } = foundry.applications.api;
let busy = false;

async function readJSON(path) {
  const response = await fetch(new URL(path, import.meta.url), { cache: "no-cache" });
  if (!response.ok) throw new Error("Lecture impossible de " + path);
  return response.json();
}

function escapeHTML(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

async function installCalendar() {
  const { api, managers } = globalThis.CALENDARIA;
  if (api.getCalendar(CALENDAR)) return "Calendrier déjà présent. Aucune modification.";
  const manager = managers?.CalendarManager;
  if (!manager?.createCustomCalendar) throw new Error("Vérifiez la version de Calendaria.");
  const calendar = await manager.createCustomCalendar(CALENDAR, await readJSON("calendars/polaris.json"));
  if (calendar?.metadata?.id !== CALENDAR) throw new Error("Vérifiez les calendriers personnalisés dans Calendaria avant de réessayer.");
  return "Calendrier ajouté. Sélectionnez Polaris — Alliance Azure dans Calendaria puis rechargez le monde.";
}

function sameNote(note, event) {
  const d = note.flagData?.startDate;
  const date = event.date ?? event.annual;
  return note.calendarId === CALENDAR && note.name === event.title &&
    d?.month === date.month && d.day === date.day &&
    (event.annual ? !!note.flagData.conditionTree : d.year === date.year);
}

function noteConfig(e, startYear) {
  const annual = e.annual;
  const startDate = annual ? { ...annual, year: startYear } : { ...e.date };
  // Calendaria 1.4.13 uses one-based dates for both the public API and rule values.
  const conditionTree = annual ? {
    type: "group", mode: "and",
    children: ["month", "day"].map(field => ({ type: "condition", field, op: "==", value: annual[field] }))
  } : null;
  return {
    name: e.title, startDate, conditionTree, allDay: true,
    visibility: "secret", reminderType: "none", openSheet: false,
    color: annual ? "#ba8732" : "#138796",
    icon: annual ? "fas fa-calendar-days" : "fas fa-anchor",
    content: "<p>" + escapeHTML(e.summary) + "</p><p><em>Polaris 3.1 · " + escapeHTML(e.source) + "</em></p>"
  };
}

async function addNotes(events, status, stopped = () => false) {
  const api = globalThis.CALENDARIA.api;
  const check = () => {
    if (!game.user.isGM || api.getActiveCalendar()?.metadata?.id !== CALENDAR)
      throw new Error("Sélectionnez Polaris — Alliance Azure dans Calendaria avec un compte MJ.");
  };
  check();
  const year = api.getCurrentDateTime().year;
  const old = api.getAllNotes();
  let added = 0, skipped = 0;
  for (const e of events) {
    if (stopped()) break;
    check();
    if (!e.annual && !e.date) continue;
    if (old.some(n => sameNote(n, e))) { skipped++; continue; }
    status.textContent = "Import " + (added + skipped + 1) + "/" + events.length + " · " + e.title;
    const created = await api.createNote(noteConfig(e, year));
    if (!created) throw new Error("Interruption sur « " + e.title + " ». Vérifiez les permissions avant de relancer.");
    added++;
  }
  return added + " ajout(s), " + skipped + " déjà présent(s), " + (events.length - added - skipped) + " restant(s).";
}

function selectEvents(events, query, kind, nation) {
  const q = normalize(query.trim());
  return events.filter(e => {
    if (kind === "day" && !e.date) return false;
    if (kind === "other" && (e.date || e.annual)) return false;
    if (kind === "annual" && (!e.annual || (nation && e.nation !== nation))) return false;
    if (kind === "optional" && !e.optional) return false;
    if (kind !== "optional" && kind !== "all" && e.optional) return false;
    if (kind === "history" && e.annual) return false;
    return normalize([e.when,e.title,e.summary,e.source].join(" ")).includes(q);
  });
}

class Timeline extends DialogV2 {
  constructor() {
    const content = document.createElement("div");
    content.innerHTML = `<section class="polaris-timeline">
      <div class="flexrow" style="gap:8px;margin-bottom:8px">
        <button type="button" data-polaris="calendar">Ajouter le calendrier</button>
        <button type="button" data-polaris="import" disabled>Importer la sélection</button>
      </div>
      <p>Les notes sont réservées au MJ. Les fêtes se répètent dès l’année active. Fermer cette fenêtre interrompt l’import après la note en cours.</p>
      <div class="flexrow" style="gap:8px">
        <input type="search" aria-label="Rechercher" placeholder="Année, lieu, source…" style="flex:1.5">
        <select aria-label="Type" class="kind">
          <option value="history">Histoire</option><option value="day">Dates précises</option>
          <option value="annual">Fêtes annuelles</option><option value="other">Autres repères</option>
          <option value="optional">Scénario et campagne</option><option value="all">Tout consulter</option>
        </select>
        <select aria-label="Nation des fêtes" class="nation" hidden><option value="">Toutes les nations</option></select>
      </div>
      <p role="status">Chargement…</p>
      <div class="polaris-results" style="overflow:auto;height:44vh;padding-right:10px"></div>
    </section>`;
    super({
      window: { title: "Polaris • Chronologie des profondeurs", resizable: true },
      position: { width: 790 }, content,
      buttons: [{ action: "close", label: "Fermer", default: true }]
    });
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const root = this.element.querySelector(".polaris-timeline");
    const status = root.querySelector('[role="status"]');
    const input = root.querySelector("input");
    const kind = root.querySelector(".kind");
    const nation = root.querySelector(".nation");
    const list = root.querySelector(".polaris-results");
    const calendar = root.querySelector('[data-polaris="calendar"]');
    const send = root.querySelector('[data-polaris="import"]');
    try {
      const events = await readJSON("chronologie.json");
      for (const n of new Set(events.filter(e => e.annual).map(e => e.nation))) nation.add(new Option(n,n));
      let selection = [];
      function refresh() {
        nation.hidden = kind.value !== "annual";
        const results = selectEvents(events, input.value, kind.value, nation.value);
        selection = results.filter(e => e.date || (kind.value === "annual" && e.annual));
        send.disabled = !selection.length || busy || kind.value === "all";
        send.textContent = kind.value === "all" ? "Consultation" : "Importer " + selection.length + " note(s)";
        status.textContent = results.length + " / " + events.length + " repères · " + (kind.value === "annual" ? "Récurrence annuelle" : "Seules les dates précises sont importables ici");
        list.innerHTML = results.map(e => `
          <article style="border-top:1px solid #69899866;padding:10px 0">
            <small>${escapeHTML(e.when)} · ${escapeHTML(e.source)}</small>
            <div style="font-size:1.1em;margin:4px 0"><strong>${escapeHTML(e.title)}</strong></div>
            <div>${escapeHTML(e.summary)}</div>
          </article>`).join("") || "<p>Aucun résultat pour cette sélection.</p>";
        list.scrollTop = 0;
      }
      input.oninput = kind.onchange = nation.onchange = refresh;
      input.onkeydown = event => { if (event.key === "Enter") event.preventDefault(); };
      refresh();
      async function perform(install) {
        if (!game.user.isGM || busy) return;
        busy = true;
        const controls = [calendar,send,input,kind,nation];
        controls.forEach(c => c.disabled = true);
        let message;
        try {
          if (!globalThis.CALENDARIA?.api) throw new Error("Calendaria indisponible.");
          message = install ? await installCalendar() : await addNotes(selection, status, () => !root.isConnected);
          ui.notifications.info(message);
        } catch (error) {
          message = error.message;
          ui.notifications.error(message);
        } finally {
          busy = false;
          controls.forEach(c => c.disabled = false);
          refresh();
          status.textContent = message;
        }
      }
      calendar.onclick = () => perform(true);
      send.onclick = () => perform(false);
    } catch (error) { status.textContent = error.message; }
  }
}

Hooks.once("init", () => {
  game.settings.registerMenu(MODULE, "timeline", {
    name: "Calendrier et chronologie de Polaris",
    label: "Ouvrir la chronologie",
    hint: "Consultez les repères historiques ou installez le calendrier et les notes du MJ.",
    icon: "fas fa-anchor", type: Timeline, restricted: true
  });
});

export { installCalendar, addNotes, selectEvents };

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

async function addNotes(events) {
  const api = globalThis.CALENDARIA.api;
  const dated = events.filter(e => e.date);
  let count = 0;
  for (const e of dated) {
    if (api.getActiveCalendar()?.metadata?.id !== CALENDAR)
      throw new Error("Sélectionnez d’abord Polaris — Alliance Azure dans Calendaria.");
    const exists = api.getAllNotes().some(note => {
      const d = note.flagData?.startDate;
      return note.calendarId === CALENDAR && note.name === e.title &&
        d?.year === e.date.year && d.month === e.date.month && d.day === e.date.day;
    });
    if (exists) continue;
    const created = await api.createNote({
      name: e.title,
      startDate: { ...e.date },
      allDay: true,
      visibility: "secret",
      reminderType: "none",
      openSheet: false,
      color: "#138796",
      icon: "fas fa-anchor",
      content: "<p>" + escapeHTML(e.summary) + "</p><p><em>Polaris 3.1 · " + escapeHTML(e.source) + "</em></p>"
    });
    if (!created) throw new Error("Import interrompu sur « " + e.title + " ». Vérifiez les permissions et relancez.");
    count++;
  }
  return count + " ajout(s), " + (dated.length - count) + " note(s) déjà présente(s).";
}

class Timeline extends DialogV2 {
  constructor() {
    super({
      window: { title: "Polaris • Chronologie des profondeurs", resizable: true },
      position: { width: 750 },
      content: `<section class="polaris-timeline">
        <p>Les six notes datées sont réservées au MJ. L’ajout du calendrier ne l’active pas.</p>
        <div class="flexrow" style="gap:8px;margin-bottom:12px">
          <button type="button" data-polaris="calendar">Ajouter le calendrier</button>
          <button type="button" data-polaris="notes">Importer les six notes</button>
        </div>
        <div class="flexrow" style="gap:8px">
          <input type="search" aria-label="Rechercher" placeholder="Année, lieu, personnage…" style="flex:2">
          <select aria-label="Précision"><option value="">Tous les repères</option>
            <option value="day">Dates exactes</option><option value="other">Autres repères</option>
          </select>
        </div>
        <p role="status">Chargement…</p>
        <div class="polaris-results" style="overflow:auto;height:45vh;padding-right:10px"></div>
      </section>`,
      buttons: [{ action: "close", label: "Fermer", default: true }]
    });
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    const root = this.element.querySelector(".polaris-timeline");
    const status = root.querySelector('[role="status"]');
    const input = root.querySelector("input");
    const select = root.querySelector("select");
    const list = root.querySelector(".polaris-results");
    try {
      const events = await readJSON("chronologie.json");
      function refresh() {
        const q = normalize(input.value.trim());
        const results = events.filter(e =>
          (!select.value || Boolean(e.date) === (select.value === "day")) &&
          normalize([e.when,e.title,e.summary,e.source].join(" ")).includes(q));
        status.textContent = results.length + " / " + events.length + " repères";
        list.innerHTML = results.map(e => `
          <article style="border-top:1px solid #69899866;padding:10px 0">
            <small>${escapeHTML(e.when)} · ${escapeHTML(e.source)}</small>
            <div style="font-size:1.1em;margin:4px 0"><strong>${escapeHTML(e.title)}</strong></div>
            <div>${escapeHTML(e.summary)}</div>
          </article>`).join("") || "<p>Aucun résultat. Essayez un autre mot ou changez le filtre.</p>";
        list.scrollTop = 0;
      }
      input.oninput = select.onchange = refresh;
      input.onkeydown = event => { if (event.key === "Enter") event.preventDefault(); };
      refresh();
      for (const button of root.querySelectorAll("[data-polaris]")) {
        button.onclick = async event => {
          event.preventDefault();
          if (!game.user.isGM || busy) return;
          busy = true;
          try {
            status.textContent = "Opération en cours…";
            status.textContent = button.dataset.polaris === "calendar" ? await installCalendar() : await addNotes(events);
            ui.notifications.info(status.textContent);
          } catch (error) {
            status.textContent = error.message;
            ui.notifications.error(error.message);
          } finally { busy = false; }
        };
      }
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

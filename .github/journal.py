"""Vérifie le journal du README. Seul --sync met à jour le texte de la publication."""
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys

REPO = "lbuisson/Polaris-Calendaria-Bubu"
URL = "https://github.com/" + REPO
START = "<!-- polaris-journal -->"
END = "<!-- /polaris-journal -->"


def check(ok, message):
    if not ok:
        raise ValueError(message)


def local(version):
    return version.startswith("2.99.") or version in ("3.8.90", "3.8.91")


def notes(md, module):
    v = module["version"]
    check(re.fullmatch(r"\d+\.\d+\.\d+", v), "Version attendue au format X.Y.Z")
    tag = "v" + v
    check(module["id"] == "polaris-calendaria", "Identifiant du module modifié")
    check(module["manifest"] == URL + "/releases/latest/download/module.json", "Manifeste instable")
    if local(v):
        check("download" not in module and "changelog" not in module, "Préversion locale uniquement")
        check(md.startswith(f"# {module['title']} {v}\n"), "Version de test incohérente")
    else:
        check(module["changelog"] == URL + "/releases/tag/" + tag, "Lien changelog incorrect")
        check(module["download"] == f"{URL}/releases/download/{tag}/polaris-calendaria-{v}.zip",
          "Adresse du ZIP incorrecte")
        check(md.startswith(f"# {module['title']} {v}\n") and module["changelog"] in md,
          "Mettre à jour la version et le lien des notes dans le README")
    journal = md.split("\n## Journal des modifications\n", 1)[1].split("\n## ", 1)[0]
    entries = re.split(r"(?m)^### ", journal)[1:]
    versions = [s.split(" · ", 1)[0] for s in entries]
    check(versions and versions[0] == v and len(set(versions)) == len(versions),
          "Entrée manquante, dupliquée ou mal placée")
    heading, text = entries[0].strip().split("\n", 1)
    check(heading.startswith(v + " · ") and heading.endswith(tuple("0123456789")), "Date manquante")
    check(all(f"**{key}**" in text for key in ("Pour le MJ", "Migration", "Compatibilité")),
          "Préciser les actions du MJ, la migration et la compatibilité")
    check(any(f"**{key}**" in text for key in ("Nouveautés", "Corrections", "Améliorations")),
          "Décrire les changements livrés")
    check(START not in text and END not in text, "Marqueur réservé")
    return f"## {heading}\n\n{text.strip()}\n\n[Historique complet]({URL}#journal-des-modifications)"


def embedded(md, module):
    """Le texte affiché en jeu et le journal GitHub ont la même source."""
    notes(md, module)
    section = md.split("\n## Journal des modifications\n", 1)[1].split("\n## ", 1)[0]
    entries = []
    for block in re.split(r"(?m)^### ", section)[1:]:
        heading, body = block.strip().split("\n", 1)
        version, date = heading.split(" · ", 1)
        check(re.fullmatch(r"\d+\.\d+\.\d+", version) and body.strip(), "Entrée du journal invalide")
        entries.append(dict(version=version, date=date, paragraphs=body.strip().split("\n\n")))
    return ("// Généré depuis le README par .github/journal.py --export.\n"
            "export const versions = " + json.dumps(entries, ensure_ascii=False, indent=2) + ";\n")


def merge(existing, entry):
    old = (existing or "").replace("\r\n", "\n")
    block = f"{START}\n{entry}\n{END}"
    if START in old or END in old:
        check(old.count(START) == old.count(END) == 1 and old.index(START) < old.index(END),
              "Marqueurs de publication ambigus")
        return old.split(START)[0] + block + old.split(END)[1]
    # Conserver les consignes manuelles. Éviter de répéter une introduction déjà reprise.
    first, sep, rest = old.partition("\n\n")
    if sep and first and "**Nouveautés** — " + first + "\n" in entry:
        old = rest
    return block + ("\n\n" + old if old else "")


def api(path, body=None):
    cmd = ["gh", "api", f"repos/{REPO}/releases/{path}"]
    data = None
    if body is not None:
        cmd.extend(["--method", "PATCH", "--input", "-"])
        data = json.dumps({"body": body})
    return json.loads(subprocess.check_output(cmd, input=data, text=True))


def sync(module, entry, raw):
    check(not local(module["version"]), "Préversion locale, synchronisation interdite")
    tag = "v" + module["version"]
    check(os.environ["GITHUB_REPOSITORY"] == REPO, "Dépôt inattendu")
    event = os.environ["GITHUB_EVENT_NAME"]
    if event == "release" and os.environ["GITHUB_REF_NAME"] != tag:
        print("Publication distincte de la version principale, ignorée.")
        return
    release = api("latest")
    if event == "push" and release["tag_name"] != tag:
        print("Journal vérifié. Synchronisation en attente de la publication stable.")
        return
    check(release["tag_name"] == tag and release["html_url"] == module["changelog"]
          and not release["draft"] and not release["prerelease"], "Version stable incohérente")
    assets = {a["name"]: a for a in release["assets"] if a["state"] == "uploaded"}
    check(assets["module.json"]["digest"] == "sha256:" + hashlib.sha256(raw).hexdigest(),
          "Le manifeste publié diffère du fichier contrôlé")
    check(assets[module["download"].split("/")[-1]]["browser_download_url"] == module["download"],
          "ZIP absent ou incorrect")
    rid = str(release["id"])
    current = release["body"] or ""
    updated = merge(current, entry)
    if updated != current.replace("\r\n", "\n"):
        check(api(rid)["body"] == release["body"], "Notes modifiées en parallèle")
        api(rid, updated)
    saved = api(rid)
    check(saved["body"].replace("\r\n", "\n").strip() == updated.strip(), "Échec de relecture")
    print("Notes vérifiées", module["changelog"])


if __name__ == "__main__":
    raw = Path("module.json").read_bytes()
    module = json.loads(raw)
    entry = notes(Path("README.md").read_text(encoding="utf-8"), module)
    if sys.argv[1:] == ["--export"]:
        Path("historique.mjs").write_text(embedded(Path("README.md").read_text(encoding="utf-8"), module), encoding="utf-8")
    print(entry)
    if sys.argv[1:] == ["--sync"]:
        sync(module, entry, raw)

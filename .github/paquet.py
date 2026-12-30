from pathlib import Path
import hashlib, json, shutil, sys, zipfile
import journal

root=Path(__file__).resolve().parents[1]
target=Path(sys.argv[1]).resolve()
target.mkdir(parents=True,exist_ok=True)
manifest=root/"module.json"
m=json.loads(manifest.read_text())
readme=(root/"README.md").read_text(encoding="utf-8")
entry=journal.notes(readme,m)
journal.check((root/"historique.mjs").read_text(encoding="utf-8")==journal.embedded(readme,m),
              "Régénérer historique.mjs avec python3 -B .github/journal.py --export")
files=sorted([*root.glob("*.mjs"),*root.glob("*.md"),*(f for f in root.glob("docs/*") if f.suffix in {".jpg",".svg"} if f"docs/{f.name}" in readme),manifest,root/"chronologie.json",
             root/"polaris.css",root/"calendars/polaris.json"],key=lambda f:f.name)
dest=target/(m["download"].split("/")[-1] if "download" in m else f"polaris-calendaria-{m['version']}.zip")
with zipfile.ZipFile(dest,"w") as archive:
    for source in files:
        name=source.relative_to(root).as_posix()
        info=zipfile.ZipInfo(name,(2026,1,1,0,0,0))
        info.external_attr=0o100644<<16
        archive.writestr(info,source.read_bytes(),compress_type=zipfile.ZIP_DEFLATED,compresslevel=9)
shutil.copyfile(manifest,target/manifest.name)
with zipfile.ZipFile(dest) as z:
    assert not z.testzip() and len(z.namelist())==len(files)
    for source in files:
        assert z.read(source.relative_to(root).as_posix())==source.read_bytes()
    assert z.read("module.json")==(target/"module.json").read_bytes()
print(dest.name,hashlib.sha256(dest.read_bytes()).hexdigest())
if "--notes" in sys.argv:
    (target/"notes.md").write_text(journal.merge("",entry))


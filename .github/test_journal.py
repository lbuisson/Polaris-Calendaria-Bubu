import json
from pathlib import Path
import unittest
from unittest.mock import patch
import journal


class Journal(unittest.TestCase):
    def setUp(self):
        self.md = Path("README.md").read_text(encoding="utf-8")
        self.raw = Path("module.json").read_bytes()
        self.m = json.loads(self.raw)
        self.entry = journal.notes(self.md, self.m)

    def test_embedded(self):
        packaged = Path("historique.mjs").read_text(encoding="utf-8")
        self.assertEqual(journal.embedded(self.md, self.m), packaged)
        self.assertIn("Douze modèles", packaged)
        self.assertNotIn("Github-Stats-Bubu/main/badges", packaged)

    def test_historique(self):
        heading = "### " + self.m["version"] + " · "
        for invalid in [self.md.replace(heading, "### 0.0.0 · ", 1),
                        self.md.replace(heading, heading+"27 décembre 2026\n\nDoublon\n\n"+heading, 1)]:
            with self.assertRaises(ValueError):
                journal.notes(invalid, self.m)

    def test_conservation(self):
        instructions = "## Installation\n\nConserver ces instructions.\n\n## Crédits\n"
        once = journal.merge(instructions, self.entry)
        self.assertTrue(once.endswith(instructions))
        self.assertEqual(journal.merge(once, self.entry), once)
        changed = journal.merge(once, "Autre texte")
        self.assertTrue(changed.endswith(instructions))
        self.assertNotIn(self.entry, changed)
        with self.assertRaises(ValueError):
            journal.merge(journal.START, self.entry)

    def test_version(self):
        for key in ["download", "changelog", "manifest"]:
            with self.assertRaises(ValueError):
                journal.notes(self.md, {**self.m, key: "https://example.com"})
        with self.assertRaises(ValueError):
            journal.notes(self.md.replace("**Migration**", ""), self.m)

    @patch.dict("os.environ", GITHUB_REPOSITORY=journal.REPO, GITHUB_EVENT_NAME="workflow_dispatch")
    def test_aucune_ecriture_sur_manifeste_incorrect(self):
        if self.m["version"].startswith("2.99."):
            with patch.object(journal,"api") as request:
                with self.assertRaises(ValueError):
                    journal.sync(self.m,self.entry,self.raw)
                request.assert_not_called()
            self.m.update(version="3.0.0",changelog=journal.URL+"/releases/tag/v3.0.0",download=journal.URL+"/releases/download/v3.0.0/polaris-calendaria-3.0.0.zip")
        release = dict(id=1, tag_name="v"+self.m["version"], html_url=self.m["changelog"],
                       draft=False, prerelease=False, body="Notes",
                       assets=[dict(name="module.json", state="uploaded", digest="incorrect")])
        with patch.object(journal, "api", return_value=release) as request:
            with self.assertRaises(ValueError):
                journal.sync(self.m, self.entry, self.raw)
            request.assert_called_once_with("latest")


if __name__ == "__main__":
    unittest.main()

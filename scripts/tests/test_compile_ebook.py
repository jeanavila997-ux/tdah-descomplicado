import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path


class CompileEbookTest(unittest.TestCase):
    def test_only_numbered_chapters_are_compiled_idempotently(self):
        source = Path(__file__).resolve().parents[1] / "compile_ebook.py"
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            scripts = root / "scripts"
            content = root / "content"
            scripts.mkdir()
            content.mkdir()
            shutil.copyfile(source, scripts / source.name)
            (content / "02_second.md").write_text("Segundo capítulo", encoding="utf-8")
            (content / "01_first.md").write_text("Primeiro capítulo", encoding="utf-8")
            (content / "notes.md").write_text("Não incluir", encoding="utf-8")

            command = [sys.executable, str(scripts / source.name)]
            subprocess.run(command, check=True, capture_output=True)
            output = content / "sistema-atrito-zero.md"
            first = output.read_text(encoding="utf-8")
            subprocess.run(command, check=True, capture_output=True)

            self.assertEqual(first, "Primeiro capítulo\n\n---\n\nSegundo capítulo")
            self.assertEqual(output.read_text(encoding="utf-8"), first)


if __name__ == "__main__":
    unittest.main()

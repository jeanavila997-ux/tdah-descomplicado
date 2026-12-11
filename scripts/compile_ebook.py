import os
import re

def compile_ebook():
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    chapters_dir = os.path.join(base_dir, "content")
    output_file = os.path.join(base_dir, "content", "sistema-atrito-zero.md")

    if not os.path.exists(chapters_dir):
        print(f"Diretório {chapters_dir} não existe.")
        return

    files = [f for f in os.listdir(chapters_dir) if re.match(r"^\d+.*\.md$", f)]

    def extract_number(filename):
        match = re.match(r"^(\d+)", filename)
        return int(match.group(1)) if match else 999

    files = sorted(files, key=lambda filename: (extract_number(filename), filename))

    parts = []
    for file in files:
        filepath = os.path.join(chapters_dir, file)
        print(f"Compilando: {file}")
        with open(filepath, "r", encoding="utf-8") as f:
            text = f.read().strip()
            if text.startswith("# Sistema Atrito Zero") and extract_number(file) == 0:
                # Capa do PDF vem do template; o 00_intro vira a abertura após a capa.
                pass
            if text and file != "00_intro.md":
                parts.append(text)
            elif text and file == "00_intro.md":
                # Remove o título duplicado (a capa do PDF já traz o nome do produto)
                text = re.sub(r"^#\s*Sistema Atrito Zero\s*\n+", "", text)
                parts.append(text)

    compiled = "\n\n---\n\n".join(parts)

    with open(output_file, "w", encoding="utf-8") as f:
        f.write(compiled)
    print(f"Ebook compilado com sucesso em: {output_file}")


if __name__ == "__main__":
    compile_ebook()

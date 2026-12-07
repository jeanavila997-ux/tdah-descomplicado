import os
import shutil
import markdown
from playwright.sync_api import sync_playwright

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
INPUT = os.path.join(BASE_DIR, "content", "sistema-atrito-zero.md")
OUTPUT = os.path.join(BASE_DIR, "content", "sistema-atrito-zero.pdf")
PUBLIC = os.path.join(BASE_DIR, "public", "sistema-atrito-zero.pdf")


def build_html(md_content: str) -> str:
    body = markdown.markdown(md_content, extensions=["extra"])
    return HTML_TEMPLATE.format(css=CSS, content=body)


CSS = """
@page {
    size: A4;
    margin: 24mm 18mm 28mm 18mm;
    @bottom-center {
        content: counter(page);
        font-family: system-ui, sans-serif;
        font-size: 10px;
        color: #64748B;
    }
}

* { box-sizing: border-box; }

body {
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    font-size: 11pt;
    line-height: 1.7;
    color: #1E293B;
    background: #fff;
}

h1 {
    font-family: "Segoe UI", system-ui, sans-serif;
    font-size: 24pt;
    font-weight: 800;
    color: #1E293B;
    letter-spacing: -0.02em;
    margin: 0 0 14pt 0;
    page-break-after: avoid;
    padding-bottom: 8pt;
    border-bottom: 3px solid #4F46E5;
    padding-bottom: 8pt;
}

h2 {
    font-size: 14pt;
    font-weight: 700;
    color: #4F46E5;
    margin-top: 20pt;
    margin-bottom: 8pt;
    page-break-after: avoid;
}

h3 {
    font-size: 12pt;
    font-weight: 700;
    color: #0EA5E9;
    margin-top: 14pt;
    margin-bottom: 6pt;
    page-break-after: avoid;
}

p {
    margin: 0 0 10pt 0;
    text-align: justify;
    orphans: 3;
    widows: 3;
}

ul, ol {
    margin: 8pt 0 12pt 0;
    padding-left: 20pt;
}

li { margin-bottom: 4pt; }

blockquote {
    margin: 14pt 0;
    padding: 12pt 16pt;
    border-left: 4px solid #0EA5E9;
    background: #EFF6FF;
    color: #334155;
    font-style: italic;
    page-break-inside: avoid;
}

hr {
    border: 0;
    border-top: 1px solid #E2E8F0;
    margin: 22pt 0;
    page-break-after: always;
}

strong {
    font-weight: 700;
    color: #1E293B;
}

.cover {
    page-break-after: always;
    height: 257mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    color: white;
    background: linear-gradient(160deg, #0B0F19 0%, #1E1F4B 55%, #312E81 100%);
    padding: 44px 40px;
    margin: -24mm -18mm 0 -18mm;
}

.cover .badge {
    align-self: flex-start;
    border: 1px solid rgba(250, 204, 21, 0.4);
    background: rgba(250, 204, 21, 0.1);
    color: #FACC15;
    padding: 6pt 12pt;
    border-radius: 20pt;
    font-size: 9pt;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
}

.cover h1 {
    font-size: 44pt;
    font-weight: 900;
    color: white;
    border: 0;
    padding: 0;
    margin: 12pt 0 0 0;
    letter-spacing: -0.02em;
}

.cover .hand {
    display: block;
    color: #FACC15;
    font-size: 46pt;
    font-weight: 800;
    transform: rotate(-1.5deg);
    letter-spacing: 0;
    margin-top: 4pt;
}

.cover .subtitle {
    margin-top: 20pt;
    font-size: 14pt;
    color: #C7D2FE;
    font-weight: 500;
    max-width: 240mm;
}

.cover .chips {
    margin-top: 36pt;
    display: flex;
    gap: 10pt;
    flex-wrap: wrap;
}

.cover .chip {
    border: 1px solid rgba(148, 163, 184, 0.35);
    background: rgba(255, 255, 255, 0.05);
    border-radius: 10pt;
    padding: 8pt 11pt;
    font-size: 10pt;
    color: #94A3B8;
}

.cover .chip b { color: #E2E8F0; font-weight: 600; }

.cover .footer {
    border-top: 1px solid rgba(148, 163, 184, 0.25);
    padding-top: 16pt;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 10pt;
    color: #94A3B8;
}

.cover .footer .tag {
    border: 1px solid rgba(250, 204, 21, 0.3);
    background: rgba(250, 204, 21, 0.08);
    color: #FACC15;
    padding: 6pt 10pt;
    border-radius: 8pt;
    font-weight: 700;
    letter-spacing: 0.12em;
    font-size: 8.5pt;
    text-transform: uppercase;
}
"""

HTML_TEMPLATE = """
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>Sistema Atrito Zero — Guia Prático</title>
  <style>{css}</style>
</head>
<body>
  <div class="cover">
    <div>
      <span class="badge">Guia Pr&aacute;tico</span>
      <h1>SISTEMA<span class="hand">Atrito Zero</span></h1>
      <p class="subtitle">Produtividade neuro-compat&iacute;vel para mentes aceleradas<br>com ou sem laudo de TDAH</p>
      <div class="chips">
        <span class="chip"><b>Foco</b> &middot; Come&ccedil;o em 1 clique</span>
        <span class="chip"><b>Rotina</b> &middot; Gavetas de Energia</span>
        <span class="chip"><b>Mente</b> &middot; Sem culpa, sem ansiedade</span>
      </div>
    </div>
    <div class="footer">
      <span><b>Kit completo</b> &middot; Leitura r&aacute;pida &middot; Templates &middot; 6 &aacute;udios</span>
      <span class="tag">PDF + Notion + &Aacute;udios</span>
    </div>
  </div>
  {content}
</body>
</html>
"""


def export_pdf():
    with open(INPUT, "r", encoding="utf-8") as f:
        md_content = f.read()

    html = build_html(md_content)

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.set_content(html)
        page.pdf(
            path=OUTPUT,
            format="A4",
            print_background=True,
            margin={"top": "24mm", "right": "18mm", "bottom": "28mm", "left": "18mm"},
        )
        browser.close()

    # O PDF é entregue localmente: public/ servido pelo vite no build/dev.
    shutil.copyfile(OUTPUT, PUBLIC)

    size_kb = os.path.getsize(OUTPUT) / 1024
    print(f"PDF gerado: {OUTPUT} ({size_kb:.1f} KB)")
    print(f"Publicado para o site: {PUBLIC}")


if __name__ == "__main__":
    export_pdf()

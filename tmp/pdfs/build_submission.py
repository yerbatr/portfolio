from __future__ import annotations

import re
import shutil
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import LETTER
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    PageBreak,
    Paragraph,
    Preformatted,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parents[2]
SUBMISSION = ROOT / "Submission"
SOURCE = SUBMISSION / "02_Source"
PDF = ROOT / "tmp" / "pdfs"
PAGE_W, PAGE_H = LETTER
MARGIN = 0.65 * inch
CONTENT_W = PAGE_W - 2 * MARGIN

pdfmetrics.registerFont(TTFont("Arial", r"C:\Windows\Fonts\arial.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Bold", r"C:\Windows\Fonts\arialbd.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Italic", r"C:\Windows\Fonts\ariali.ttf"))

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="BodyPortfolio", parent=styles["BodyText"], fontName="Arial", fontSize=9.2, leading=13.2, spaceAfter=6, textColor=colors.HexColor("#20242a")))
styles.add(ParagraphStyle(name="SmallPortfolio", parent=styles["BodyText"], fontName="Arial", fontSize=7.8, leading=10.4, textColor=colors.HexColor("#3f4650")))
styles.add(ParagraphStyle(name="TitlePortfolio", parent=styles["Title"], fontName="Arial-Bold", fontSize=24, leading=30, textColor=colors.HexColor("#101820"), spaceAfter=12))
styles.add(ParagraphStyle(name="SubTitlePortfolio", parent=styles["Normal"], fontName="Arial", fontSize=12, leading=16, textColor=colors.HexColor("#52606d"), spaceAfter=12))
styles.add(ParagraphStyle(name="H1Portfolio", parent=styles["Heading1"], fontName="Arial-Bold", fontSize=16, leading=20, textColor=colors.HexColor("#112b3c"), spaceBefore=9, spaceAfter=8, keepWithNext=True))
styles.add(ParagraphStyle(name="H2Portfolio", parent=styles["Heading2"], fontName="Arial-Bold", fontSize=11.5, leading=15, textColor=colors.HexColor("#15566b"), spaceBefore=8, spaceAfter=5, keepWithNext=True))
styles.add(ParagraphStyle(name="QuotePortfolio", parent=styles["BodyPortfolio"], leftIndent=14, rightIndent=10, borderColor=colors.HexColor("#d6e3e9"), borderWidth=0.5, borderPadding=6, backColor=colors.HexColor("#f4f8fa"), spaceBefore=2, spaceAfter=5))
styles.add(ParagraphStyle(name="TableHeadPortfolio", parent=styles["SmallPortfolio"], fontName="Arial-Bold", textColor=colors.white, leading=9.4))
styles.add(ParagraphStyle(name="CellPortfolio", parent=styles["SmallPortfolio"], fontSize=7.4, leading=9.6))
styles.add(ParagraphStyle(name="BulletPortfolio", parent=styles["BodyPortfolio"], leftIndent=12, firstLineIndent=-8, bulletIndent=0, spaceAfter=3))
styles.add(ParagraphStyle(name="CodePortfolio", parent=styles["Code"], fontName="Courier", fontSize=7.5, leading=9.3, backColor=colors.HexColor("#f1f4f6"), borderPadding=5))


def page_frame(label: str):
    def draw(canvas, doc):
        canvas.saveState()
        canvas.setStrokeColor(colors.HexColor("#d5dde2"))
        canvas.setLineWidth(0.5)
        canvas.line(MARGIN, PAGE_H - 0.42 * inch, PAGE_W - MARGIN, PAGE_H - 0.42 * inch)
        canvas.setFont("Arial", 7.5)
        canvas.setFillColor(colors.HexColor("#52606d"))
        canvas.drawString(MARGIN, PAGE_H - 0.31 * inch, "Yerbatyr Nursultan | Personal Developer Portfolio")
        canvas.drawRightString(PAGE_W - MARGIN, PAGE_H - 0.31 * inch, label)
        canvas.line(MARGIN, 0.42 * inch, PAGE_W - MARGIN, 0.42 * inch)
        canvas.drawString(MARGIN, 0.27 * inch, "Submission snapshot - deployment evidence limited")
        canvas.drawRightString(PAGE_W - MARGIN, 0.27 * inch, f"Page {doc.page}")
        canvas.restoreState()
    return draw


def P(text: str, style="BodyPortfolio"):
    return Paragraph(text, styles[style])


def para(text: str):
    return P(escape(text))


def table(data, widths, repeat=1):
    formatted = []
    for row_index, row in enumerate(data):
        cell_style = "TableHeadPortfolio" if row_index == 0 else "CellPortfolio"
        formatted.append([Paragraph(escape(str(cell)), styles[cell_style]) for cell in row])
    t = Table(formatted, colWidths=widths, repeatRows=repeat, hAlign="LEFT", splitByRow=1)
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#17384b")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("GRID", (0, 0), (-1, -1), 0.35, colors.HexColor("#c7d0d6")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 5),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [colors.white, colors.HexColor("#f5f8fa")]),
    ]))
    return t


def add_bullets(story, items):
    for item in items:
        story.append(Paragraph(f"&#8226; {escape(item)}", styles["BulletPortfolio"]))


REFLECTION = """The portfolio began with an approved brief for a dark, multilingual developer portfolio. The initial implementation used React, Vite, TypeScript, BrowserRouter, four locales, and an Apache fallback. Later decisions changed the structure into a single scrolling page with hash navigation, removed the Hero ASCII illustration, and kept the terminal simulated. Repository inspection narrowed the public project list to two entries. These decisions helped keep the published claims tied to available code and owner-supplied facts rather than adding unsupported achievements or project results.

The current site has nine sections, sticky navigation, an active-section indicator, a scroll-progress bar, four language resources, local fonts and technology icons, a simulated command allowlist, contact links, and a copy-email action. Portfolio content is kept apart from the section components. Locale preference is stored as a language code. The site is deployed to InfinityFree at https://yerbatyr.ct.ws/, and the owner confirms that it opens over HTTPS. The owner also reports that Home and section-hash URLs open and that Projects and Contact render.

The verification record has different levels of coverage. During this finalization, the automated suite passed 72 of 72 tests across 10 files, TypeScript typecheck passed, the production build passed, and git diff --check passed. Earlier records report an npm audit with zero vulnerabilities. The owner reports local desktop and mobile checks, all four languages, terminal behavior, contact links, focus visibility, and reduced-motion checks. The independent reviewer previously gave an overall pass for REV-01 through REV-05 without detailed test notes. A separate reviewer-confirmed mobile visual review covered Home, Skills, Projects, and Contact at an iPhone 16 emulation viewport of 393 by 852 pixels. The supplied screenshots show readable content within the cards and no obvious horizontal overflow.

The hosted evidence remains limited. Screenshots show Russian, Kazakh, and Chinese navigation/content, but not every locale interaction or persistence behavior on the public host. No evidence establishes every asset, every external destination, each hash after refresh, other browser/device combinations, or screen-reader behavior. The full launch date and final release commit ID were not supplied. T7 also remains partial: the six historical prompt records have result summaries but not full assistant-response transcripts, and the original corrected suggestion is unavailable. Some assignment content, including completed subjects, future plans, extracurricular details, and verified achievements, remains absent because no evidence was supplied. The next steps are to complete the remaining hosted checks, preserve the actual outcomes and release identifier, and provide missing AI records if they can be recovered. The portfolio is deployed, but the available evidence does not justify claiming that every assignment requirement is complete."""


def build_main_report():
    out = SUBMISSION / "01_Report.pdf"
    doc = SimpleDocTemplate(str(out), pagesize=LETTER, rightMargin=MARGIN, leftMargin=MARGIN, topMargin=0.62 * inch, bottomMargin=0.58 * inch, title="Personal Portfolio - Engineering Report", author="Yerbatyr Nursultan")
    s = []
    s += [Spacer(1, 0.75 * inch), P("Personal Developer Portfolio", "TitlePortfolio"), P("Engineering report and submission status", "SubTitlePortfolio"), P("Yerbatyr Nursultan", "H2Portfolio"), Spacer(1, 10)]
    s.append(table([
        ["Release status", "DEPLOYED - owner-confirmed; live verification partial"],
        ["Target host", "InfinityFree, domain-root deployment into htdocs"],
        ["Public URL", "https://yerbatyr.ct.ws/ (owner confirms HTTPS access)"],
        ["Current Git base", "main at 62bc1eb; local changes are uncommitted, so this is not a final release commit"],
    ], [1.45 * inch, CONTENT_W - 1.45 * inch]))
    s += [Spacer(1, 16), P("Executive summary", "H1Portfolio"), para("This report summarizes the current local portfolio and the available engineering evidence. The application builds as a static Vite site and targets the root of an InfinityFree domain. The latest build passed, including TypeScript checking. The owner reports deployment at https://yerbatyr.ct.ws/ and confirms that HTTPS opens. Supplied evidence covers selected section hashes, Projects/Contact, three translated locale screenshots, and a limited mobile visual review. The package records these limits along with remaining AI-evidence, content, and release-identifier gaps.")]
    s.append(P("Deployment notices: full license notices are present in dist/licenses/ and listed in dist/third-party-notices.txt; preserve them in the hosted copy.", "QuotePortfolio"))

    s.append(P("1. Project overview and objectives", "H1Portfolio"))
    s.append(para("The portfolio presents the owner's profile, education, experience, selected skills and projects, interests, and contact links in a responsive single-page interface. Its objectives are to make relevant information easy to find, support English, Russian, Kazakh, and Simplified Chinese, and demonstrate a maintainable frontend implementation without exposing unnecessary private information."))
    s.append(para("The application is client-rendered; it has no application server, database, authentication, or message-sending form. The interactive terminal is simulated and dispatches only predefined commands."))

    s.append(P("2. Requirements and user stories", "H1Portfolio"))
    s.append(para("The requirements baseline contains 10 functional requirements (FR-01 to FR-10), 9 non-functional requirements (NFR-01 to NFR-09), and 8 user stories with stable Given/When/Then acceptance-criteria IDs. The two-iteration backlog records priorities and current status without inventing sprint dates. Teacher checkpoint approvals or feedback were not found."))
    s.append(table([
        ["Requirement area", "Current evidence and status"],
        ["FR-01/02: sections and navigation", "Nine one-page sections; hash tabs, active-section state, progress indicator; owner reports desktop checks passed."],
        ["FR-03/08/09: profile content", "Supplied profile, education, experience, interests and audited projects. Completed subjects, plans, extracurricular details and verified awards remain missing."],
        ["FR-04: languages", "EN/RU/KK/ZH-CN resources and persistence; owner reports all four work locally; hosted screenshots supplied for RU/KK/ZH only."],
        ["FR-05/06/07: terminal, contact, projects", "Simulated allowlist terminal, copy-email interaction, two audited project cards and safe external links."],
        ["NFR-01/02/03/06/08", "Responsive styles, keyboard focus and reduced-motion behavior exist; manual owner/reviewer reports recorded, full assistive technology audit absent."],
        ["NFR-04/05/07/09", "Privacy/security controls and maintainable source structure exist; deployment and HTTPS access are owner-confirmed; exhaustive public-host and accessibility checks remain incomplete."],
    ], [1.55 * inch, CONTENT_W - 1.55 * inch]))

    s.append(P("3. Content inventory, privacy, and ethics", "H1Portfolio"))
    s.append(para("The content inventory covers English, Russian, and Kazakh as required, and records the additional Simplified Chinese resources. Portfolio facts are owner-supplied or repository-audited. Two projects are shown: the Smart Campus Room Availability Checker and a PostgreSQL API coursework project. The room checker uses fictional schedules; the API is not claimed as successfully deployed or as having a successful pipeline run."))
    s.append(para("The public interface intentionally includes the owner's name, education/employer details, two email addresses, and professional profile URLs. It omits GPA, phone, home address, student identifiers, private coursework PDFs, and unverified achievements. The owner should reconfirm that the displayed contact and profile information remains suitable for public release. No third-party personal photos are listed."))
    s.append(para("A current scan found no .env/private-key files or common key/token patterns outside dependencies and build output. This scoped pattern scan is not a guarantee against every secret. The tracked repository audit contains internal notes about held repositories and a security concern; it is not copied into the deployed dist, but the public source repository exposes tracked files and should be reviewed before further source publication."))

    s.append(P("4. Sitemap, wireframes, architecture, and design", "H1Portfolio"))
    s.append(para("The sitemap is a single scrolling page: Home, About, Education, Experience, Skills, Projects, Achievements, Beyond Coding, and Contact. Low-fidelity desktop and mobile wireframes document the header, language selector, sticky tabs, hero, content sections, and footer. Editable PlantUML files provide use-case, component, and language-selection sequence diagrams."))
    s.append(para("The application uses React 19, TypeScript 7, Vite 8, Tailwind CSS 4, React Router, i18next, and Lucide React. src/main.tsx mounts the app; App.tsx configures BrowserRouter; SiteLayout supplies shared header/navigation/footer; PortfolioPage composes the nine sections. Portfolio facts are centralized in src/data/portfolio.ts and language-independent taglines in src/data/siteCopy.ts. Locale selection persists a locale code in localStorage. Vite creates static output in dist; public/.htaccess preserves existing files/directories and falls back to index.html at the domain root."))
    s.append(para("Key trade-offs: a one-page narrative uses shareable hash anchors but depends on correct scroll/hash synchronization; static hosting avoids a backend but requires server fallback behavior; locale JSON keeps text separate but key parity cannot prove translation quality; and a simulated command allowlist provides a terminal interaction without operating-system access."))

    s.append(P("5. AI-assisted development process", "H1Portfolio"))
    s.append(para("Preserved logs identify Codex, and GPT-6 where visible. Prompts specify source documents, stack, factuality constraints, language support, privacy, tests, and limits on deployment or Git actions. The interaction register has six historical records with prompt text and implementation/result summaries, linked to source and test evidence. It does not contain complete assistant-response transcripts. The original AI suggestion later corrected to one-page navigation is unavailable. T7 remains incomplete; see the separate AI evidence PDF for the exact record and gaps."))

    s.append(P("6. Implementation, responsive design, and localization", "H1Portfolio"))
    s.append(para("The one-page composition includes sticky tab navigation, URL hash synchronization, an active-section indicator, a scroll-progress bar, a reduced-motion-aware Letter Glitch hero background, ambient ASCII behind post-hero sections, project cards, a simulated terminal, copy-email feedback, and responsive layouts. Local font subsets and technology SVGs are bundled; runtime CDN dependencies are not used."))
    s.append(para("The four locales share matching resource structures. The owner reports correct local rendering for English, Russian, Kazakh-specific Cyrillic, and Simplified Chinese, with language persistence after refresh. Supplied live screenshots show translated Russian, Kazakh, and Simplified Chinese navigation/content. Hosted English switching, persistence, and broad glyph coverage were not evidenced. The earlier reviewer gave an overall pass but no locale-specific notes."))

    s.append(P("7. Testing and traceability", "H1Portfolio"))
    s.append(table([
        ["Check", "Observed result and evidence limit"],
        ["npm run build", "Passed in this preparation; TypeScript check passed, Vite 8.4.1 transformed 2,348 modules and emitted dist."],
        ["Automated suite", "Finalization run: 72/72 tests passed across 10 files."],
        ["Hosting-rule test", "One targeted static-hosting test passed in the pre-deployment audit; no live Apache test."],
        ["npm audit", "Full audit found 0 vulnerabilities in the pre-deployment audit."],
        ["Owner testing", "OWN-01 to OWN-07 are recorded Pass. OWN-08 is PARTIAL: owner reports HTTPS, selected hashes, Projects/Contact, and RU/KK/ZH screenshots. Evidence is from owner confirmation/conversation screenshots, not repository files."],
        ["Independent review", "REV-01 to REV-05 are Pass based on Garifolla Mukhammed's overall 'all passes' message. REV-07 is a separate PASS for visual review of Home, Skills, Projects, and Contact at 393 x 852; detailed interaction/accessibility notes were not supplied."],
        ["Hosted testing", "Deployment is owner-reported. OWN-08 and REV-06 are PARTIAL; REV-07 passes for the limited mobile visual scope. Exhaustive live-host checks remain incomplete."],
    ], [1.45 * inch, CONTENT_W - 1.45 * inch]))
    s.append(para("The traceability matrix maps FR/NFR requirements, stories, acceptance criteria, automated checks, and manual test IDs. The command experience is not listed in the terminal allowlist; it returns 'Command not recognized' and is not an assignment-required command. No build, test, or deployment result is inferred from the UI screenshots."))

    s.append(P("8. Deployment configuration and exact owner checklist", "H1Portfolio"))
    s.append(para("The Vite build is configured for a domain-root site: no subdirectory base override is set, so assets resolve from /. The build output contains index.html, assets/, tech-icons/, .htaccess, and third-party license notices. Hash fragments are client-side and are not sent to Apache; legacy clean paths rely on the fallback rule. InfinityFree documents htdocs as the website root and supports .htaccess/mod_rewrite. The owner reports that the deployed HTTPS root and section-hash URLs open, but this does not establish every hash refresh or asset path."))
    s.append(para("Deployment and HTTPS access are reported by the owner at https://yerbatyr.ct.ws/. Supplied evidence covers Home and section-hash URLs opening, Projects/Contact rendering, translated navigation/content screenshots in Russian, Kazakh, and Chinese, and a reviewer-confirmed mobile visual review of four sections. No deployment date or final release ID was supplied. The site uses the current Vite root build and Apache .htaccess; platform compatibility does not prove every route or asset works on this exact host. An independent read-only fetch attempted during this audit did not return page content: the web tool could not access the domain and curl reported a TLS close-notify error. This was inconclusive and is not treated as a site failure or independent verification; this report relies on the owner confirmation and supplied screenshots."))
    add_bullets(s, [
        "Remaining checks: test direct refresh for each section hash and confirm all asset paths, including fonts, icons, and license notices.",
        "Check English plus all other locales on the live host, language persistence, terminal commands, contact links, and each external destination.",
        "Repeat at additional viewport/browser combinations and record any keyboard, reduced-motion, and assistive-technology review separately.",
        "Record the actual launch date and final release commit/archive identifier when supplied; do not infer either from this documentation pass.",
    ])

    s.append(P("9. T1-T8 completion snapshot", "H1Portfolio"))
    s.append(table([
        ["Task", "Status", "Remaining evidence/action"],
        ["T1 Requirements and Agile plan", "Documented; teacher checkpoints unavailable", "Do not invent checkpoint approvals or historical iteration dates."],
        ["T2 Content, privacy and ethics", "Documented; owner permissions/reconfirmation pending", "Confirm public details and keep unsupported claims omitted."],
        ["T3 Design and UML", "Editable design and PlantUML sources present", "Diagram render verification is not recorded."],
        ["T4 AI-assisted implementation", "Implemented; evidence incomplete", "Exact initial prompt and first usable AI output are not preserved as a complete artifact."],
        ["T5 Multilingual/accessibility", "Implemented with owner checks; partial", "Hosted RU/KK/ZH screenshots are supplied; native-language review, hosted English, complete glyph coverage, and detailed assistive-technology evidence remain missing."],
        ["T6 Testing/security/quality", "Automated results pass; owner/reviewer manual checks reported; hosted checks partial", "Full host, external-link, and screen-reader details remain unavailable."],
        ["T7 AI workflow/review", "PARTIAL", "Six interaction records are summary-level; corrected recommendation source and complete AI responses remain missing."],
        ["T8 Deployment/launch/reflection", "PARTIAL - deployed; limited live verification", "Owner confirms HTTPS and selected host behavior. Launch date/release ID and exhaustive host evidence remain outstanding."],
    ], [1.52 * inch, 1.45 * inch, CONTENT_W - 2.97 * inch]))

    s.append(P("10. Submission files and limitations", "H1Portfolio"))
    s.append(para("The package contains the required report, source README/archive, AI evidence PDF, and demo file. The AI evidence PDF is candidly incomplete for the assignment's requirement for complete responses; it includes preserved prompts and summaries only. The demo lists the deployed public URL and the limited verified observations. No hosting credential is included. The source archive is an uncommitted local snapshot and has no final Git release ID."))
    s.append(P("Reflection (word count shown below)", "H1Portfolio"))
    reflection_count = len(re.findall(r"\b[\w'-]+\b", REFLECTION))
    s.append(para(REFLECTION.replace("\n\n", " ")))
    s.append(P(f"Word count: {reflection_count}. This reflection records the reported deployment and its evidence limits.", "SmallPortfolio"))
    doc.build(s, onFirstPage=page_frame("Engineering report"), onLaterPages=page_frame("Engineering report"))
    return out, reflection_count


def md_inline(text: str) -> str:
    text = escape(text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", text)
    text = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<i>\1</i>", text)
    text = re.sub(r"`([^`]+)`", r"<font name='Courier'>\1</font>", text)
    text = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1 (\2)", text)
    return text


def parse_md(path: Path, title_as_cover=False):
    lines = path.read_text(encoding="utf-8").splitlines()
    story = []
    if title_as_cover:
        title = next((line.lstrip("# ") for line in lines if line.startswith("# ")), path.stem)
        story.extend([Spacer(1, 0.2 * inch), P(md_inline(title), "TitlePortfolio"), P("Evidence source: repository records and preserved conversation messages. Transcript gaps are identified rather than reconstructed.", "SubTitlePortfolio")])
    i = 0
    in_code = False
    code_lines = []
    quote_lines = []
    while i < len(lines):
        line = lines[i]
        if line.strip().startswith("```"):
            if in_code:
                story.append(Preformatted("\n".join(code_lines), styles["CodePortfolio"]))
                story.append(Spacer(1, 4))
                code_lines = []
                in_code = False
            else:
                in_code = True
            i += 1
            continue
        if in_code:
            code_lines.append(line)
            i += 1
            continue
        if line.startswith("> ") or line == ">":
            quote_lines.append(line[2:] if line.startswith("> ") else "")
            i += 1
            continue
        if quote_lines:
            story.append(Paragraph("<br/>".join(md_inline(q) for q in quote_lines), styles["QuotePortfolio"]))
            quote_lines = []
        if not line.strip() or line.strip() in ("---", "***"):
            i += 1
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                raw = [cell.strip() for cell in lines[i].strip().strip("|").split("|")]
                if not all(re.fullmatch(r":?-{2,}:?", cell.replace(" ", "")) for cell in raw):
                    rows.append(raw)
                i += 1
            if rows:
                headers = rows[0]
                for row in rows[1:]:
                    story.append(P("<b>" + md_inline(headers[0]) + ":</b> " + md_inline(row[0]), "H2Portfolio"))
                    for label, value in zip(headers[1:], row[1:]):
                        story.append(P("<b>" + md_inline(label) + ":</b> " + md_inline(value), "SmallPortfolio"))
                    story.append(Spacer(1, 6))
            continue
        if line.startswith("# "):
            story.append(P(md_inline(line[2:]), "H1Portfolio"))
        elif line.startswith("## "):
            story.append(P(md_inline(line[3:]), "H2Portfolio"))
        elif line.startswith("### "):
            story.append(P("<b>" + md_inline(line[4:]) + "</b>", "BodyPortfolio"))
        elif line.startswith("- "):
            story.append(Paragraph(f"&#8226; {md_inline(line[2:])}", styles["BulletPortfolio"]))
        else:
            para_lines = [line.strip()]
            i += 1
            while i < len(lines) and lines[i].strip() and not lines[i].startswith(("#", "- ", ">", "|")) and not lines[i].strip().startswith("```"):
                para_lines.append(lines[i].strip())
                i += 1
            story.append(P(md_inline(" ".join(para_lines))))
            continue
        i += 1
    if quote_lines:
        story.append(Paragraph("<br/>".join(md_inline(q) for q in quote_lines), styles["QuotePortfolio"]))
    return story


def build_ai_pdf():
    out = SUBMISSION / "03_AI_Evidence.pdf"
    doc = SimpleDocTemplate(str(out), pagesize=LETTER, rightMargin=MARGIN, leftMargin=MARGIN, topMargin=0.62 * inch, bottomMargin=0.58 * inch, title="AI Evidence and Review", author="Yerbatyr Nursultan")
    story = [Spacer(1, 0.55 * inch), P("AI-Assisted Development Evidence", "TitlePortfolio"), P("Prompts, implementation records, review decisions, and evidence limits", "SubTitlePortfolio"), P("Important limitation", "H1Portfolio"), para("The assignment asks for exact prompts and complete AI responses for at least six exchanges. This package preserves six prompts and source-supported outcome summaries, but complete assistant-response transcripts were not available. This PDF does not claim full compliance with that transcript requirement."), PageBreak()]
    files = [
        (ROOT / "docs/ai-evidence/ai-evidence-report.md", False),
        (ROOT / "docs/ai-evidence/ai-interaction-register.md", True),
        (ROOT / "docs/ai-evidence/agentic-code-review.md", True),
    ]
    for n, (path, cover) in enumerate(files):
        if n:
            story.append(PageBreak())
        story.extend(parse_md(path, title_as_cover=cover))
    doc.build(story, onFirstPage=page_frame("AI evidence"), onLaterPages=page_frame("AI evidence"))
    return out


def make_source_zip():
    out = SOURCE / "portfolio-source.zip"
    include_files = ["README.md", "package.json", "package-lock.json", "tsconfig.json", "vite.config.ts", "index.html", ".gitignore"]
    include_dirs = ["src", "public", "tests", "docs"]
    excluded_parts = {"visual-review", ".git", "node_modules", "dist", "Submission", "tmp"}
    with zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=7) as zf:
        for name in include_files:
            path = ROOT / name
            if path.is_file():
                zf.write(path, arcname=name)
        for dirname in include_dirs:
            base = ROOT / dirname
            for path in base.rglob("*"):
                if not path.is_file() or any(part in excluded_parts for part in path.relative_to(ROOT).parts):
                    continue
                zf.write(path, arcname=path.relative_to(ROOT).as_posix())
    return out


if __name__ == "__main__":
    report, words = build_main_report()
    evidence = build_ai_pdf()
    archive = make_source_zip()
    print(f"Report: {report} ({report.stat().st_size} bytes)")
    print(f"Reflection words: {words}")
    print(f"AI evidence: {evidence} ({evidence.stat().st_size} bytes)")
    print(f"Source archive: {archive} ({archive.stat().st_size} bytes)")

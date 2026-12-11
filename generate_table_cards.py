
from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4, A6, landscape
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white

# ==============================
# CONFIGURATION
# ==============================

RESTAURANT_NAME = "THE OAK CAFE"
TAGLINE = "GOOD FOOD. GREAT MOMENTS."
TOTAL_TABLES = 10

GREEN = HexColor("#233D32")
CREAM = HexColor("#FAF7EE")
GOLD = HexColor("#B58B55")
TEXT = HexColor("#665E50")

ROOT = Path(__file__).resolve().parent
QR_FOLDER = ROOT / "qr_codes"
OUTPUT_FOLDER = ROOT / "printable_cards"

OUTPUT_FOLDER.mkdir(exist_ok=True)

CARD_WIDTH = 105 * mm
CARD_HEIGHT = 148 * mm


# ==============================
# DRAW A SINGLE TABLE CARD
# ==============================

def draw_card(pdf, table, x=0, y=0):

    pdf.saveState()
    pdf.translate(x, y)

    center = CARD_WIDTH / 2

    # Cream background
    pdf.setFillColor(CREAM)
    pdf.rect(0, 0, CARD_WIDTH, CARD_HEIGHT,
             fill=1, stroke=0)

    # Decorative border
    pdf.setStrokeColor(GREEN)
    pdf.setLineWidth(1.5)
    pdf.roundRect(
        4 * mm, 4 * mm,
        CARD_WIDTH - 8 * mm,
        CARD_HEIGHT - 8 * mm,
        3 * mm, fill=0, stroke=1
    )

    # Restaurant name
    pdf.setFillColor(GREEN)
    pdf.setFont("Times-Bold", 23)
    pdf.drawCentredString(
        center, 132 * mm, RESTAURANT_NAME
    )

    # Tagline
    pdf.setFillColor(TEXT)
    pdf.setFont("Helvetica", 8)
    pdf.drawCentredString(
        center, 125 * mm, TAGLINE
    )

    # Gold divider
    pdf.setStrokeColor(GOLD)
    pdf.setLineWidth(0.8)
    pdf.line(14 * mm, 120 * mm,
             CARD_WIDTH - 14 * mm, 120 * mm)

    # Table number
    pdf.setFillColor(GREEN)
    pdf.setFont("Helvetica-Bold", 22)
    pdf.drawCentredString(
        center, 108 * mm, f"TABLE {table:02d}"
    )

    # QR code
    qr_path = QR_FOLDER / f"table_{table:02d}.png"

    qr_size = 50 * mm
    qr_x = (CARD_WIDTH - qr_size) / 2
    qr_y = 51 * mm

    pdf.setFillColor(white)
    pdf.rect(
        qr_x - 2 * mm, qr_y - 2 * mm,
        qr_size + 4 * mm, qr_size + 4 * mm,
        fill=1, stroke=0
    )

    pdf.drawImage(
        str(qr_path),
        qr_x, qr_y,
        width=qr_size,
        height=qr_size
    )

    # Main call to action
    pdf.setFillColor(GREEN)
    pdf.setFont("Helvetica-Bold", 19)
    pdf.drawCentredString(
        center, 40 * mm, "SCAN TO ORDER"
    )

    # Instructions
    pdf.setFillColor(TEXT)
    pdf.setFont("Helvetica", 9)

    pdf.drawCentredString(
        center, 32 * mm,
        "Open your phone camera and scan."
    )

    pdf.drawCentredString(
        center, 27 * mm,
        "Explore our menu and place your order."
    )

    # Bottom divider
    pdf.setStrokeColor(GOLD)
    pdf.line(14 * mm, 21 * mm,
             CARD_WIDTH - 14 * mm, 21 * mm)

    # Footer
    pdf.setFillColor(GREEN)
    pdf.setFont("Helvetica-Bold", 8)

    pdf.drawCentredString(
        center, 15 * mm,
        "SCAN  |  CHOOSE  |  ORDER  |  ENJOY"
    )

    pdf.setFillColor(TEXT)
    pdf.setFont("Times-Italic", 9)

    pdf.drawCentredString(
        center, 9 * mm,
        "Thank you for dining with us."
    )

    pdf.restoreState()


# ==============================
# CHECK QR CODE FILES
# ==============================

for table in range(1, TOTAL_TABLES + 1):

    qr_path = QR_FOLDER / f"table_{table:02d}.png"

    if not qr_path.exists():
        raise FileNotFoundError(
            f"Missing QR code: {qr_path}"
        )


# ==============================
# GENERATE INDIVIDUAL A6 CARDS
# ==============================

for table in range(1, TOTAL_TABLES + 1):

    filename = OUTPUT_FOLDER / f"table_{table:02d}.pdf"

    pdf = canvas.Canvas(
        str(filename),
        pagesize=(CARD_WIDTH, CARD_HEIGHT)
    )

    pdf.setTitle(f"{RESTAURANT_NAME} - Table {table:02d}")

    draw_card(pdf, table)

    pdf.showPage()
    pdf.save()

    print(f"Table {table:02d}: Printable card created")


# ==============================
# GENERATE COMBINED A4 PDF
# ==============================

combined_file = OUTPUT_FOLDER / "all_table_cards_A4.pdf"

page_width, page_height = landscape(A4)

pdf = canvas.Canvas(
    str(combined_file),
    pagesize=landscape(A4)
)

pdf.setTitle(f"{RESTAURANT_NAME} - Printable Table Cards")

gap = 10 * mm

start_x = (
    page_width - (2 * CARD_WIDTH + gap)
) / 2

start_y = (page_height - CARD_HEIGHT) / 2

for table in range(1, TOTAL_TABLES + 1, 2):

    draw_card(pdf, table, start_x, start_y)

    if table + 1 <= TOTAL_TABLES:

        draw_card(
            pdf,
            table + 1,
            start_x + CARD_WIDTH + gap,
            start_y
        )

    pdf.showPage()

pdf.save()

print("-" * 50)
print(f"Individual cards generated: {TOTAL_TABLES}")
print("Combined A4 PDF generated successfully")
print(f"Output folder: {OUTPUT_FOLDER}")
print("All printable table cards are ready!")

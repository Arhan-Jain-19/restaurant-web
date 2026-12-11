
import qrcode
from pathlib import Path

# Configuration
BASE_URL = "https://arhan-jain-19.github.io/restaurant-web/menu.html"
TOTAL_TABLES = 10

# Create output folder
output_folder = Path(__file__).resolve().parent / "qr_codes"
output_folder.mkdir(exist_ok=True)

# Generate QR codes for each table
for table in range(1, TOTAL_TABLES + 1):

    table_url = f"{BASE_URL}?table={table}"

    qr = qrcode.QRCode(
        version=None,
        error_correction=qrcode.constants.ERROR_CORRECT_H,
        box_size=15,
        border=4
    )

    qr.add_data(table_url)
    qr.make(fit=True)

    image = qr.make_image(
        fill_color="black",
        back_color="white"
    )

    filename = output_folder / f"table_{table:02d}.png"

    image.save(filename)

    print(f"Table {table:02d}: QR code generated successfully")

print("-" * 45)
print(f"Total QR codes generated: {TOTAL_TABLES}")
print(f"Saved in: {output_folder}")
print("QR code generation completed!")

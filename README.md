
# Restaurant Web Solutions

A responsive, QR-enabled digital menu and restaurant
ordering system built using vanilla JavaScript and Python.

The project aims to help restaurants and cafes digitise
their menus, simplify table ordering and improve the
customer experience.

## Live Demonstration

- [Restaurant Homepage](https://arhan-jain-19.github.io/restaurant-web/)
- [Digital Menu](https://arhan-jain-19.github.io/restaurant-web/menu.html)
- [Table 5 Ordering Demo](https://arhan-jain-19.github.io/restaurant-web/menu.html?table=5)
- [Printable QR Table Cards](printable_cards/all_table_cards_A4.pdf)

> The Oak Cafe is a fictional restaurant created for
> demonstration, development and testing purposes.

## Features


## Project Screenshots

### Restaurant Homepage

![Restaurant Homepage](assets/screenshots/homepage.png)

### Interactive Digital Menu

![Digital Menu](assets/screenshots/digital-menu.png)

### Shopping Cart

![Shopping Cart](assets/screenshots/shopping-cart.png)

### Checkout and Order Confirmation

![Checkout Confirmation](assets/screenshots/checkout.png)

### Responsive Mobile Interface

<p align="center">
  <img src="assets/screenshots/mobile-view.png" width="280" alt="Mobile Digital Menu">
  <img src="assets/screenshots/mobile-cart.png" width="280" alt="Mobile Shopping Cart">
</p>

### Automated Printable QR Table Cards

![Printable QR Table Cards](assets/screenshots/qr-table-cards.png)

[Download Printable Table Cards (PDF)](https://arhan-jain-19.github.io/restaurant-web/printable_cards/all_table_cards_A4.pdf)

---


### Restaurant Website

- Responsive desktop and mobile interface
- Restaurant branding and homepage
- Optimised WebP images
- Interactive digital menu
- Real-time menu search
- Category-based menu filtering

### Shopping Cart

- Add and remove menu items
- Increase and decrease quantities
- Automatic price calculation
- Persistent cart using browser localStorage
- Table-specific cart isolation within the browser
- Clear cart functionality

### QR-Based Ordering

- Unique QR code for each restaurant table
- Automatic table identification through URL parameters
- Support for 10 demonstration tables
- Table-specific ordering
- Guest checkout restrictions

### Checkout and WhatsApp Integration

- Order review and confirmation dialog
- Unique client-generated order references
- Special order instructions
- Automatically formatted WhatsApp order messages
- Restaurant table identification in order messages

### Automated Restaurant Materials

- Python-based QR code generation
- High error-correction QR codes
- Automated PDF table card generation
- Individual A6 printable cards
- Combined five-page A4 landscape PDF
- Customisable restaurant branding and colours

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application logic |
| Web Storage API | Cart persistence |
| Web Crypto API | Order reference generation |
| Python | Automation scripts |
| Pillow | Image processing |
| qrcode | QR code generation |
| ReportLab | PDF generation |
| Git | Version control |
| GitHub | Source code management |
| GitHub Pages | Static website deployment |
| WhatsApp | Customer order communication |

## System Architecture

```mermaid
flowchart TD
    A[Customer scans table QR code] --> B[GitHub Pages]
    B --> C[Restaurant Website]
    C --> D[Table Identification]
    D --> E[Interactive Digital Menu]
    E --> F[Shopping Cart]
    F <--> G[Browser localStorage]
    F --> H[Checkout Dialog]
    H --> I[Generate Order Reference]
    I --> J[WhatsApp Order Message]
    J --> K[Customer Sends Message]
    K --> L[Restaurant Staff]
```

## Repository Structure

```text
restaurant-web/
|
|-- index.html
|-- menu.html
|-- style.css
|-- script.js
|
|-- assets/
|   |-- images/
|       |-- Cafe-interior.jpg
|       |-- cafe-interior.webp
|
|-- optimize_images.py
|-- generate_qr_codes.py
|-- generate_table_cards.py
|
|-- qr_codes/
|   |-- table_01.png
|   |-- ...
|   |-- table_10.png
|
|-- printable_cards/
|   |-- all_table_cards_A4.pdf
|   |-- table_01.pdf
|   |-- ...
|   |-- table_10.pdf
|
|-- .gitignore
|-- README.md
```

## Getting Started

### Prerequisites

- Python 3
- Git
- A modern web browser
- A code editor such as VS Code

### Clone the Repository

```bash
git clone https://github.com/Arhan-Jain-19/restaurant-web.git
cd restaurant-web
```

### Run the Website Locally

```bash
python -m http.server 8000
```

Open the following URL in your browser:

```text
http://localhost:8000
```

To test table-specific ordering:

```text
http://localhost:8000/menu.html?table=5
```

The frontend does not require a JavaScript framework
or a separate build process.

## Python Automation

Install the required Python libraries:

```bash
python -m pip install pillow qrcode reportlab
```

### Image Optimisation

```bash
python optimize_images.py
```

### Generate QR Codes

```bash
python generate_qr_codes.py
```

The generated QR codes are saved in:

```text
qr_codes/
```

The base website URL and number of restaurant tables
can be configured inside the generator script.

### Generate Printable Table Cards

```bash
python generate_table_cards.py
```

The generated PDF files are saved in:

```text
printable_cards/
```

Generate the QR codes before running the PDF generator.

## Performance Optimisation

The original restaurant hero image was converted
from JPEG to WebP using Python and Pillow.

| Metric | Result |
|---|---:|
| Original image size | 3187.25 KB |
| Optimised image size | 405.66 KB |
| File size reduction | 87.27% |

The optimisation reduces image transfer size while
maintaining suitable visual quality for the website.

## Testing and Validation

The following functionality has been manually tested:

- [x] Desktop website functionality
- [x] Mobile website functionality
- [x] Menu category filtering
- [x] Real-time menu search
- [x] Cart quantity management
- [x] Cart persistence
- [x] Table-specific cart isolation
- [x] Checkout confirmation
- [x] WhatsApp message generation
- [x] Order reference generation
- [x] GitHub Pages deployment
- [x] HTTPS functionality
- [x] Optimised image loading
- [x] All 10 digital QR codes
- [x] Printable PDF generation
- [x] Physical QR code scanning

Testing currently relies primarily on manual
functional validation.

## Deployment

The demonstration website is deployed using GitHub Pages.

Deployment configuration:

- Branch: main
- Source directory: repository root
- HTTPS enabled

Updates pushed to the main branch trigger
GitHub Pages deployment.

GitHub Pages is used for portfolio and demonstration
purposes, not as the intended commercial hosting platform.

## Current Limitations

This project is a functional Minimum Viable Product (MVP).

- No dedicated backend server
- No central database
- No restaurant administration dashboard
- No integrated online payments
- Cart data is stored locally in the customer's browser
- Cart data is not synchronised across devices
- Table identifiers can be modified through URL parameters
- Menu prices and order data are generated client-side
- Order references are not registered in a central database
- Customers must manually send their WhatsApp order
- No automated order acceptance or delivery confirmation
- No automated testing framework

The current system is intended for demonstration
and initial product validation.

## Future Development Roadmap

### Phase 1 - Backend Development

- REST API
- Database integration
- Server-side order validation
- Centralised order management
- Duplicate order prevention

### Phase 2 - Restaurant Administration

- Secure authentication
- Restaurant management dashboard
- Menu management
- Real-time order tracking
- Kitchen order display
- Table management

### Phase 3 - Business Expansion

- Multiple restaurant support
- Online payment integration
- Sales analytics
- Inventory management
- Customer feedback system

### Phase 4 - AI Integration

- AI-powered restaurant assistant
- Personalised menu recommendations
- Intelligent sales analytics
- Demand forecasting
- Automated customer support

## Project Status

Functional MVP completed and deployed.

Physical QR ordering has been tested successfully.

Further development will focus on restaurant pilot
testing, backend engineering and commercial readiness.

## Developer

**Arhan Jain**

B.Tech - Artificial Intelligence

Aspiring AI/ML Engineer

[GitHub Profile](https://github.com/Arhan-Jain-19)

## Project Purpose

This project is being developed as a practical software
engineering and entrepreneurial initiative to explore
digital solutions for restaurants and cafes.


from PIL import Image, ImageOps
from pathlib import Path

# Image file paths
source = Path("assets/images/Cafe-interior.jpg")
destination = Path("assets/images/cafe-interior.webp")

# Open and optimise the image
with Image.open(source) as image:
    image = ImageOps.exif_transpose(image)
    image = image.convert("RGB")

    # Resize while maintaining aspect ratio
    image.thumbnail((1920, 1920))

    # Save in WebP format
    image.save(destination, "WEBP", quality=80, method=6)

# Calculate file sizes
original_size = source.stat().st_size
optimized_size = destination.stat().st_size

reduction = (1 - optimized_size / original_size) * 100

# Display results
print("\nImage optimisation successful!")
print("-" * 40)
print(f"Original size: {original_size / 1024:.2f} KB")
print(f"Optimised size: {optimized_size / 1024:.2f} KB")
print(f"Size reduction: {reduction:.2f}%")
print(f"Saved to: {destination}")

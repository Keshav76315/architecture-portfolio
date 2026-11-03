"""
Portfolio Asset Processing Pipeline
====================================
Rasterizes architectural PDF drawings from source folders into optimized WebP
images for the portfolio website.

Output structure:
  client/public/projects/<slug>/
    cover.webp          – Card thumbnail (cropped center, 1200×1500 or 1600×1000)
    drawings/<name>.webp       – Full-resolution inspection sheet
    drawings/<name>_thumb.webp – Fast-loading gallery preview

Requirements: pypdfium2, Pillow
"""

import os
import sys
import shutil
from pathlib import Path

try:
    import pypdfium2 as pdfium
except ImportError:
    print("ERROR: pypdfium2 not installed. Run: pip install pypdfium2")
    sys.exit(1)

try:
    from PIL import Image
except ImportError:
    print("ERROR: Pillow not installed. Run: pip install Pillow")
    sys.exit(1)


# ─── Configuration ───────────────────────────────────────────────────

PROJECT_ROOT = Path(__file__).resolve().parent.parent
OUTPUT_BASE  = PROJECT_ROOT / "client" / "public" / "projects"

# Source asset mapping: slug → list of (source_folder, pdf_filenames)
# Each project lists the PDFs to extract and the page indices to use
PROJECTS = {
    "zirakpur-luxury-residence": {
        "source_dir": r"Z:\Interior Designing\STUDIO ECLECEA\zirakpur",
        "auto_extract": True,
        "cover_page": 0,
    },
    "gobindgarh-estate": {
        "source_dir": r"Z:\Interior Designing\STUDIO ECLECEA\varun (Gobindgarh)",
        "auto_extract": True,
        "cover_page": 0,
    },
    "sonu-lehenga-house": {
        "source_dir": r"Z:\Interior Designing\STUDIO ECLECEA\Sonu Lehenga House",
        "auto_extract": True,
        "cover_page": 0,
    },
    "200-gaj-villa": {
        "source_dir": r"Z:\Interior Designing\STUDIO ECLECEA\Vinay 200 gaj",
        "auto_extract": True,
        "cover_page": 0,
    },
    "anurag-kitchen": {
        "source_dir": r"Z:\Interior Designing\SAHIL BHATEJA\anurag jaipur",
        "auto_extract": True,
        "cover_page": 0,
    },
    "chanan-city-h2": {
        "source_dir": r"Z:\Interior Designing\SAHIL BHATEJA\CHANAN CITY H-2",
        "auto_extract": True,
        "cover_page": 0,
    },
    "sachin-nagpal-residence": {
        "source_dir": r"Z:\Interior Designing\SAHIL BHATEJA\SACHIN NAGPAL",
        "auto_extract": True,
        "cover_page": 0,
    },
    "banquet-hall-commercial": {
        "source_dir": r"Z:\Interior Designing\STUDIO ECLECEA\Banquet Hall",
        "auto_extract": True,
        "cover_page": 0,
    },
}

# Rendering settings
RENDER_SCALE    = 2.5    # ~250 DPI for A3/A2 sheets — crisp on 4K
THUMB_MAX_DIM   = 800    # Max dimension for gallery thumbnails
COVER_WIDTH     = 1200   # Cover image width
COVER_QUALITY   = 82     # WebP quality for covers
DRAWING_QUALITY = 85     # WebP quality for full drawings
THUMB_QUALITY   = 72     # WebP quality for thumbnails


def find_pdfs(source_dir: str) -> list[Path]:
    """Recursively find all PDF files in a directory."""
    source = Path(source_dir)
    if not source.exists():
        print(f"  [!] Source directory not found: {source_dir}")
        return []
    pdfs = sorted(source.rglob("*.pdf"))
    # Filter out temp/backup files
    pdfs = [p for p in pdfs if not p.name.startswith("~") and not p.name.startswith(".")]
    return pdfs


def render_page(pdf_path: Path, page_index: int, scale: float = RENDER_SCALE) -> Image.Image:
    """Render a single PDF page to a PIL Image."""
    doc = pdfium.PdfDocument(str(pdf_path))
    page = doc[page_index]
    bitmap = page.render(scale=scale)
    pil_image = bitmap.to_pil()
    doc.close()
    return pil_image


def save_webp(image: Image.Image, output_path: Path, quality: int = 85):
    """Save a PIL image as WebP with optimization."""
    output_path.parent.mkdir(parents=True, exist_ok=True)
    # Convert to RGB if RGBA (WebP supports both but RGB is smaller)
    if image.mode == 'RGBA':
        bg = Image.new('RGB', image.size, (255, 255, 255))
        bg.paste(image, mask=image.split()[3])
        image = bg
    elif image.mode != 'RGB':
        image = image.convert('RGB')
    image.save(str(output_path), 'WEBP', quality=quality, method=4)


def create_thumbnail(image: Image.Image, max_dim: int = THUMB_MAX_DIM) -> Image.Image:
    """Create a thumbnail that fits within max_dim on its longest side."""
    ratio = min(max_dim / image.width, max_dim / image.height)
    if ratio >= 1:
        return image.copy()
    new_size = (int(image.width * ratio), int(image.height * ratio))
    return image.resize(new_size, Image.LANCZOS)


def create_cover(image: Image.Image, width: int = COVER_WIDTH) -> Image.Image:
    """Create a cover image by scaling to width and center-cropping if needed."""
    ratio = width / image.width
    new_height = int(image.height * ratio)
    resized = image.resize((width, new_height), Image.LANCZOS)
    
    # If the image is very tall (portrait), crop to a 4:5 aspect
    max_height = int(width * 1.25)  # 4:5
    if resized.height > max_height:
        top = (resized.height - max_height) // 2
        resized = resized.crop((0, top, width, top + max_height))
    
    return resized


def sanitize_name(filename: str) -> str:
    """Create a clean, URL-safe name from a PDF filename."""
    name = Path(filename).stem
    # Replace spaces and special chars
    name = name.lower().strip()
    name = name.replace(' ', '-').replace('_', '-')
    # Remove consecutive dashes
    while '--' in name:
        name = name.replace('--', '-')
    # Remove leading/trailing dashes
    name = name.strip('-')
    return name


def process_project(slug: str, config: dict):
    """Process all PDFs for a single project."""
    print(f"\n{'='*60}")
    print(f"  Processing: {slug}")
    print(f"{'='*60}")
    
    source_dir = config["source_dir"]
    output_dir = OUTPUT_BASE / slug
    drawings_dir = output_dir / "drawings"
    
    # Clean output directory
    if output_dir.exists():
        shutil.rmtree(output_dir)
    drawings_dir.mkdir(parents=True, exist_ok=True)
    
    pdfs = find_pdfs(source_dir)
    if not pdfs:
        print(f"  [!] No PDFs found in {source_dir}")
        return
    
    print(f"  Found {len(pdfs)} PDF(s)")
    
    all_images = []  # (name, pil_image) tuples
    
    for pdf_path in pdfs:
        try:
            doc = pdfium.PdfDocument(str(pdf_path))
            num_pages = len(doc)
            doc.close()
            
            print(f"  [PDF] {pdf_path.name} ({num_pages} page{'s' if num_pages > 1 else ''})")
            
            for page_idx in range(num_pages):
                # Generate a unique name
                base_name = sanitize_name(pdf_path.name)
                if num_pages > 1:
                    sheet_name = f"{base_name}-p{page_idx + 1}"
                else:
                    sheet_name = base_name
                
                print(f"    -> Rendering page {page_idx + 1}/{num_pages}: {sheet_name}")
                
                try:
                    image = render_page(pdf_path, page_idx)
                    all_images.append((sheet_name, image))
                    
                    # Save full-resolution drawing
                    drawing_path = drawings_dir / f"{sheet_name}.webp"
                    save_webp(image, drawing_path, DRAWING_QUALITY)
                    size_kb = drawing_path.stat().st_size / 1024
                    print(f"      [OK] Drawing: {size_kb:.0f}KB")
                    
                    # Save thumbnail
                    thumb = create_thumbnail(image)
                    thumb_path = drawings_dir / f"{sheet_name}_thumb.webp"
                    save_webp(thumb, thumb_path, THUMB_QUALITY)
                    thumb_kb = thumb_path.stat().st_size / 1024
                    print(f"      [OK] Thumb:   {thumb_kb:.0f}KB")
                    
                except Exception as e:
                    print(f"      [ERR] Error rendering page {page_idx}: {e}")
                    
        except Exception as e:
            print(f"  [ERR] Error opening {pdf_path.name}: {e}")
    
    # Create cover from the designated page
    if all_images:
        cover_idx = config.get("cover_page", 0)
        cover_idx = min(cover_idx, len(all_images) - 1)
        cover_name, cover_img = all_images[cover_idx]
        
        cover = create_cover(cover_img)
        cover_path = output_dir / "cover.webp"
        save_webp(cover, cover_path, COVER_QUALITY)
        cover_kb = cover_path.stat().st_size / 1024
        print(f"\n  [COVER] Cover ({cover_name}): {cover_kb:.0f}KB")
    
    # Summary
    total_drawings = len(list(drawings_dir.glob("*.webp"))) // 2  # Each has a thumb
    total_size = sum(f.stat().st_size for f in output_dir.rglob("*.webp")) / 1024
    print(f"\n  [DONE] {slug}: {total_drawings} drawings, {total_size:.0f}KB total")
    
    # Output the manifest for projects.js reference
    print(f"\n  Sheet names for projects.js:")
    for name, _ in all_images:
        print(f"    {{ title: '{name}', url: '/projects/{slug}/drawings/{name}.webp', thumb: '/projects/{slug}/drawings/{name}_thumb.webp' }}")


def main():
    print("=" * 60)
    print("  Portfolio Asset Processing Pipeline")
    print("  Rasterizing architectural drawings -> WebP")
    print("=" * 60)
    print(f"\nOutput directory: {OUTPUT_BASE}")
    
    # Create output base
    OUTPUT_BASE.mkdir(parents=True, exist_ok=True)
    
    processed = 0
    errors = 0
    
    for slug, config in PROJECTS.items():
        try:
            process_project(slug, config)
            processed += 1
        except Exception as e:
            print(f"\n  [FATAL] Error processing {slug}: {e}")
            errors += 1
    
    print(f"\n{'='*60}")
    print(f"  Complete: {processed} projects processed, {errors} errors")
    print(f"{'='*60}")


if __name__ == "__main__":
    main()

import os
import glob
from PIL import Image, ImageOps

target_dir = 'client/public/home-carousel'
os.makedirs(target_dir, exist_ok=True)

files = glob.glob('images/*.png')

def make_mask(val):
    inverted = 255 - val
    # If inverted is very small (it was background), clamp to 0. 
    # Because background vary, let's use a dynamic threshold based on the top-left pixel.
    return val # We'll do point operation based on actual image dynamic range inside the loop.

for filepath in files:
    filename = os.path.basename(filepath)
    print(f"Processing {filename}...")
    
    img_color = Image.open(filepath)
    # Resize to max height 800px to avoid 10MB payloads
    aspect = img_color.width / img_color.height
    new_h = min(800, img_color.height)
    new_w = int(new_h * aspect)
    img_color = img_color.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    img = img_color.convert("L")
    
    bg_val = img.getpixel((0, 0))
    # Safety: some images might have a dark background. We assume it's light (like logo).
    def dynamic_mask(val):
        inverted = 255 - val
        threshold = 255 - bg_val + 15
        if inverted < threshold:
            return 0
        else:
            return min(255, int(inverted * 1.5))
            
    alpha = img.point(dynamic_mask)
    
    # Target color: #31332c
    new_img = Image.new("RGBA", img.size, (49, 51, 44, 255))
    new_img.putalpha(alpha)
    
    outpath = os.path.join(target_dir, filename.replace('.png', '.webp'))
    new_img.save(outpath, format="WEBP", quality=90)

print("All carousel images processed successfully.")

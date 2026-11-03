import os
import glob
from PIL import Image, ImageOps

target_dir = 'client/public/home-carousel'
os.makedirs(target_dir, exist_ok=True)

files = glob.glob('images/*.png')

for filepath in files:
    filename = os.path.basename(filepath)
    print(f"Processing {filename}...")
    
    img_color = Image.open(filepath)
    
    # Crop the watermark specifically for 5.png
    if filename == '5.png':
        # Crop off the bottom 8% of the image to securely remove the watermark
        cutoff = int(img_color.height * 0.08)
        img_color = img_color.crop((0, 0, img_color.width, img_color.height - cutoff))
        
    # We want uniform scale. Scale the longest edge to exactly 1000px.
    max_dim = max(img_color.width, img_color.height)
    scale_factor = 1000.0 / max_dim
    new_w = int(img_color.width * scale_factor)
    new_h = int(img_color.height * scale_factor)
    
    img_color = img_color.resize((new_w, new_h), Image.Resampling.LANCZOS)
    
    # Create a perfectly uniform 1000x1000 transparent canvas
    canvas = Image.new("RGBA", (1000, 1000), (0,0,0,0))
    
    # Calculate offset to paste it right in the dead center
    offset_x = (1000 - new_w) // 2
    offset_y = (1000 - new_h) // 2
    
    # Convert to grayscale for masking
    img_gray = img_color.convert("L")
    
    bg_val = img_gray.getpixel((0, 0))
    def dynamic_mask(val):
        inverted = 255 - val
        threshold = 255 - bg_val + 15
        if inverted < threshold:
            return 0
        else:
            return min(255, int(inverted * 1.5))
            
    alpha_layer = img_gray.point(dynamic_mask)
    
    # Construct the final colored plate for this image
    colored_plate = Image.new("RGBA", (new_w, new_h), (49, 51, 44, 255))
    colored_plate.putalpha(alpha_layer)
    
    # Paste the transparent colored plate into the center of the uniform square canvas
    canvas.paste(colored_plate, (offset_x, offset_y))
    
    outpath = os.path.join(target_dir, filename.replace('.png', '.webp'))
    canvas.save(outpath, format="WEBP", quality=90)

print("All carousel images processed successfully with normalized dimensions and cropped watermarks.")

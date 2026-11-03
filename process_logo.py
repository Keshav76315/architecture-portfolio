from PIL import Image, ImageOps

# Open image and convert to grayscale
img = Image.open('client/public/Logo.png').convert("L")

# Invert grayscale for the alpha mask:
# Dark pixels (logo) become bright (high alpha/opaque)
# Bright pixels (background) become dark (low alpha/transparent)

# We can increase the contrast slightly to ensure background is 100% transparent.
# Top-left pixel value is the background. Let's find it in grayscale:
bg_val = img.getpixel((0, 0))

def contrast_map(val):
    # Map everything near bg_val to 255 (white background), and everything dark to 0 (black logo)
    # Background should map to 255 (so after invert it's 0)
    # The logo is dark, say < 100, maps to 0. 
    # But a smooth transition for anti-aliasing is better. 
    # Let's just linearly stretch the range [min_val, bg_val-10] to [0, 255]
    pass

# Alternatively, just use point operation.
# We want to ensure the background is completely transparent.
def make_mask(val):
    # Invert and boost contrast.
    inverted = 255 - val
    # If inverted is very small (it was background), clamp to 0. 
    # If inverted is large (logo), bump it up.
    threshold = 255 - bg_val + 5 # Tolerance
    if inverted < threshold:
        return 0
    else:
        # Scale to 255
        return min(255, int(inverted * 1.5))

alpha = img.point(make_mask)

# Target color is var(--on-surface) -> #31332c -> RGB(49, 51, 44)
new_img = Image.new("RGBA", img.size, (49, 51, 44, 255))
new_img.putalpha(alpha)

new_img.save('client/public/Logo.png')
print("Logo processed successfully with perfect transparency and theme matching.")

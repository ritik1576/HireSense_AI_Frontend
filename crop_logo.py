from PIL import Image
import sys

def crop_transparent(image_path, output_path):
    try:
        img = Image.open(image_path)
        img = img.convert("RGBA")
        
        # Get the alpha channel
        alpha = img.split()[-1]
        
        # Get the bounding box of the non-zero alpha pixels
        bbox = alpha.getbbox()
        
        if bbox:
            cropped = img.crop(bbox)
            cropped.save(output_path, "PNG")
            print(f"Success: Cropped from {img.size} to {cropped.size}")
        else:
            print("Error: Image is completely transparent.")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    crop_transparent("src/assets/logo.png", "src/assets/logo_cropped.png")

#!/usr/bin/env python3
"""
PNG Icon Generator for LLM Prompt Generator PWA

This script converts the SVG icon to PNG format for the PWA manifest.
Requirements: pip install cairosvg
"""

import subprocess
import sys
import os

def install_cairosvg():
    """Install cairosvg if not already installed"""
    try:
        import cairosvg
        return True
    except ImportError:
        print("Installing cairosvg...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "cairosvg"])
        return True

def generate_icon(svg_path, output_path, size):
    """Generate PNG icon from SVG"""
    try:
        import cairosvg
        
        # Convert SVG to PNG
        cairosvg.svg2png(
            url=svg_path,
            write_to=output_path,
            output_width=size,
            output_height=size
        )
        print(f"✅ Generated {output_path} ({size}x{size})")
        return True
        
    except Exception as e:
        print(f"❌ Failed to generate {output_path}: {e}")
        return False

def main():
    """Main function to generate all required PNG icons"""
    print("🚀 Generating PNG icons for LLM Prompt Generator PWA...")
    
    # Install dependencies
    if not install_cairosvg():
        print("❌ Failed to install required dependencies")
        return False
    
    # Define paths
    svg_path = "icon.svg"
    
    if not os.path.exists(svg_path):
        print(f"❌ SVG file not found: {svg_path}")
        return False
    
    # Generate required icons
    icons = [
        ("icon-192.png", 192),
        ("icon-512.png", 512)
    ]
    
    success_count = 0
    for filename, size in icons:
        if generate_icon(svg_path, filename, size):
            success_count += 1
    
    # Summary
    if success_count == len(icons):
        print(f"\n🎉 Successfully generated {success_count}/{len(icons)} PNG icons!")
        print("\n📋 Next steps:")
        print("1. Verify the generated PNG files look correct")
        print("2. Test the PWA installation in your browser")
        print("3. Deploy to a web server or hosting platform")
        print("\n✨ Your PWA is ready to use!")
        return True
    else:
        print(f"\n⚠️  Generated {success_count}/{len(icons)} PNG icons")
        print("Some icons may be missing - check the errors above")
        return False

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
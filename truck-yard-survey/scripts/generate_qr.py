#!/usr/bin/env python3
"""
Generate QR code PNGs for tracked survey campaign URLs.

Usage:
    python scripts/generate_qr.py flyer-001 --location gateA --medium print --batch 2026-02
    python scripts/generate_qr.py open-house-spring

Output: docs/qr-codes/<campaign>.png

Requirements:
    pip install qrcode[pil]
"""
import argparse
import os
from urllib.parse import urlencode

try:
    import qrcode
except ImportError:
    print("Error: qrcode library not installed. Run: pip install 'qrcode[pil]'")
    raise SystemExit(1)

BASE_URL = "https://10-4truckyard.com"
OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "docs", "qr-codes")


def generate(campaign: str, location=None, medium=None, batch=None):
    params = {}
    if location:
        params["location"] = location
    if medium:
        params["medium"] = medium
    if batch:
        params["batch"] = batch

    url = f"{BASE_URL}/r/{campaign}"
    if params:
        url += "?" + urlencode(params)

    os.makedirs(OUTPUT_DIR, exist_ok=True)

    qr = qrcode.QRCode(
        version=1,
        error_correction=qrcode.constants.ERROR_CORRECT_M,
        box_size=10,
        border=4,
    )
    qr.add_data(url)
    qr.make(fit=True)
    img = qr.make_image(fill_color="black", back_color="white")

    filepath = os.path.join(OUTPUT_DIR, f"{campaign}.png")
    img.save(filepath)
    print(f"QR code saved: {filepath}")
    print(f"Encoded URL:   {url}")


def main():
    parser = argparse.ArgumentParser(
        description="Generate a tracked QR code for the Truck Yard Survey"
    )
    parser.add_argument("campaign", help="Campaign identifier (e.g., flyer-001)")
    parser.add_argument("--location", help="Location tag (e.g., gateA)")
    parser.add_argument("--medium", help="Distribution medium (e.g., print, sticker)")
    parser.add_argument("--batch", help="Batch identifier (e.g., 2026-02)")
    args = parser.parse_args()
    generate(args.campaign, args.location, args.medium, args.batch)


if __name__ == "__main__":
    main()

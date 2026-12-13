#!/usr/bin/env python3
"""
Perceptual OKLab art harmonization pipeline for starlight-checkin.
Removes diffusion-model amber/yellow cast (AI yellow tint) and mid-tone muddiness
while preserving natural warmth, alpha channels, and cold-press watercolor clarity.
"""
import argparse, glob, os, shutil
import numpy as np
from PIL import Image

def srgb_to_linear(c):
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)

def linear_to_srgb(c):
    c = np.clip(c, 0.0, 1.0)
    return np.where(c <= 0.0031308, 12.92 * c, 1.055 * (c ** (1.0 / 2.4)) - 0.055)

def linear_srgb_to_oklab(rgb):
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l_ = np.cbrt(np.maximum(l, 0.0))
    m_ = np.cbrt(np.maximum(m, 0.0))
    s_ = np.cbrt(np.maximum(s, 0.0))
    L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_
    a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_
    b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_
    return np.stack([L, a, b_], axis=-1)

def oklab_to_linear_srgb(lab):
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l = l_ ** 3
    m = m_ ** 3
    s = s_ ** 3
    r = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    b_ = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return np.stack([r, g, b_], axis=-1)

def compute_params(rgb_u8, alpha=None):
    arr = rgb_u8.astype(np.float32) / 255.0
    lab = linear_srgb_to_oklab(srgb_to_linear(arr))
    if alpha is not None:
        mask = alpha > 128
        sample = lab[mask] if mask.sum() > 100 else lab.reshape(-1, 3)
    else:
        sample = lab.reshape(-1, 3)

    L, a, b = sample[:, 0], sample[:, 1], sample[:, 2]
    hi_mask = L >= np.percentile(L, 75)
    hi_b = float(np.median(b[hi_mask]))
    hi_a = float(np.median(a[hi_mask]))
    med_b = float(np.median(b))

    # Only neutralize true whole-image AI yellow cast (both highlights and midtones shifted warm),
    # so night scenes with a blue sky and a bright golden moon (e.g. window-silk_moon) stay balanced.
    joint_b = min(hi_b, med_b + 0.015)
    excess_b = max(0.0, joint_b - 0.022)
    b_shift = min(0.048, excess_b * 0.78 + max(0.0, med_b - 0.050) * 0.25)
    a_shift = min(0.018, max(0.0, hi_a - 0.004) * 0.55 + b_shift * 0.14) if b_shift > 0.004 else 0.0

    p3 = float(np.percentile(L, 3))
    p98 = float(np.percentile(L, 98))
    return {"b_shift": b_shift, "a_shift": a_shift, "p3": p3, "p98": p98}

def apply_harmonize(im, params=None, paper_grain=True):
    has_alpha = im.mode == "RGBA"
    rgba = im.convert("RGBA") if has_alpha else None
    arr_u8 = np.array(im.convert("RGB"))
    alpha = np.array(rgba)[..., 3] if has_alpha else None

    if params is None:
        params = compute_params(arr_u8, alpha)

    lab = linear_srgb_to_oklab(srgb_to_linear(arr_u8.astype(np.float32) / 255.0))
    L, a, b = lab[..., 0], lab[..., 1], lab[..., 2]

    w_hi = np.clip((L - 0.25) / 0.65, 0.35, 1.0)
    b_new = b - params["b_shift"] * w_hi
    a_new = a - params["a_shift"] * w_hi

    yellow_mask = np.clip((b_new - 0.03) / 0.09, 0.0, 1.0) * np.clip(1.0 - np.abs(a_new - 0.02) / 0.14, 0.0, 1.0)
    b_new = b_new * (1.0 - 0.13 * yellow_mask)

    p3, p98 = params["p3"], params["p98"]
    lo_in = max(0.0, min(p3, 0.42))
    hi_in = max(lo_in + 0.25, min(1.0, p98))
    lo_out = max(0.18, p3 - 0.075) if p3 > 0.30 else p3
    hi_out = min(0.965, max(p98, 0.94))
    t = np.clip((L - lo_in) / (hi_in - lo_in), 0.0, 1.0)
    L_new = lo_out + (hi_out - lo_out) * t
    L_new = np.clip(L_new + 0.020 * np.sin((L_new - 0.5) * np.pi * 2.0) * -0.5, 0.0, 1.0)

    if paper_grain:
        rng = np.random.default_rng(42)
        h, w = L_new.shape
        gh, gw = max(2, h // 2), max(2, w // 2)
        grain_small = rng.normal(0.0, 0.007, (gh, gw)).astype(np.float32)
        grain = np.array(Image.fromarray(grain_small).resize((w, h), Image.BILINEAR))
        L_new = np.clip(L_new + grain * (0.4 + 0.6 * L_new), 0.0, 1.0)

    out_lin = oklab_to_linear_srgb(np.stack([L_new, a_new, b_new], axis=-1))
    out_u8 = np.clip(np.round(linear_to_srgb(out_lin) * 255.0), 0, 255).astype(np.uint8)
    if has_alpha:
        return Image.fromarray(np.dstack([out_u8, alpha]), "RGBA"), params
    return Image.fromarray(out_u8, "RGB"), params

def yellow_cast(im):
    a = np.array(im.convert("RGB"), dtype=float)
    r, g, b = a.mean(axis=(0, 1))
    lum = 0.299 * a[:, :, 0] + 0.587 * a[:, :, 1] + 0.114 * a[:, :, 2]
    return (r + g) / 2.0 - b, float(np.percentile(lum, 5))

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=".")
    ap.add_argument("--backup-dir", default="")
    ap.add_argument("--compare-dir", default="")
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()

    postcards = sorted(glob.glob(os.path.join(args.root, "public", "postcards", "*.webp")))
    win_bg = os.path.join(args.root, "public", "pets", "window-cottage.webp")
    win_fg = os.path.join(args.root, "public", "pets", "window-cottage-fg.webp")
    win_views = sorted(glob.glob(os.path.join(args.root, "public", "pets", "window-*.webp")))
    all_targets = postcards + win_views

    if args.backup_dir:
        os.makedirs(args.backup_dir, exist_ok=True)
        for fp in all_targets:
            rel = os.path.relpath(fp, os.path.join(args.root, "public"))
            dst = os.path.join(args.backup_dir, rel)
            if not os.path.exists(dst):
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.copy2(fp, dst)

    if args.compare_dir:
        os.makedirs(args.compare_dir, exist_ok=True)

    cottage_params = None
    if os.path.exists(win_bg):
        im_bg = Image.open(win_bg)
        out_bg, cottage_params = apply_harmonize(im_bg)
        yc0, d0 = yellow_cast(im_bg)
        yc1, d1 = yellow_cast(out_bg)
        print(f"window-cottage.webp: yellow {yc0:.1f}->{yc1:.1f}, dark5 {d0:.1f}->{d1:.1f}")
        if args.compare_dir:
            w, h = im_bg.size
            cmp = Image.new("RGB", (w * 2 + 12, h), (246, 247, 242))
            cmp.paste(im_bg.convert("RGB"), (0, 0))
            cmp.paste(out_bg.convert("RGB"), (w + 12, 0))
            cmp.save(os.path.join(args.compare_dir, "cmp-cottage.png"))
        if args.apply:
            out_bg.save(win_bg, "WEBP", quality=86, method=5)

    # Apply exact same parameters to window-cottage-fg.webp so mullions seamlessly match!
    if os.path.exists(win_fg) and cottage_params is not None:
        im_fg = Image.open(win_fg)
        out_fg, _ = apply_harmonize(im_fg, params=cottage_params, paper_grain=False)
        if args.apply:
            out_fg.save(win_fg, "WEBP", quality=90, method=5)
        print("window-cottage-fg.webp: harmonized with shared cottage params (alpha preserved)")

    for wp in win_views:
        if wp in (win_bg, win_fg):
            continue
        im = Image.open(wp)
        out, _ = apply_harmonize(im)
        yc0, d0 = yellow_cast(im)
        yc1, d1 = yellow_cast(out)
        print(f"{os.path.basename(wp):26s}: yellow {yc0:.1f}->{yc1:.1f}, dark5 {d0:.1f}->{d1:.1f}")
        if args.apply:
            out.save(wp, "WEBP", quality=86, method=5)

    y0s, y1s, d0s, d1s = [], [], [], []
    cmp_names = {"kyoto.webp", "great-wall.webp", "scroll-garden.webp"}
    for fp in postcards:
        im = Image.open(fp)
        out, _ = apply_harmonize(im)
        yc0, d0 = yellow_cast(im)
        yc1, d1 = yellow_cast(out)
        y0s.append(yc0); y1s.append(yc1); d0s.append(d0); d1s.append(d1)
        bn = os.path.basename(fp)
        if args.compare_dir and bn in cmp_names:
            w, h = im.size
            cmp = Image.new("RGB", (w * 2 + 12, h), (246, 247, 242))
            cmp.paste(im.convert("RGB"), (0, 0))
            cmp.paste(out.convert("RGB"), (w + 12, 0))
            cmp.save(os.path.join(args.compare_dir, f"cmp-{bn.replace('.webp','')}.png"))
        if args.apply:
            out.save(fp, "WEBP", quality=84, method=5)

    print(f"Postcards ({len(postcards)}): avg yellow {np.mean(y0s):.1f} -> {np.mean(y1s):.1f}, median {np.median(y0s):.1f} -> {np.median(y1s):.1f}, avg dark5 {np.mean(d0s):.1f} -> {np.mean(d1s):.1f}")

if __name__ == "__main__":
    main()

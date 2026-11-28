"""Generate original sound effects into assets/audio/sfx/ (all synthesised, nothing downloaded).

Run from the repo root:  python3 src/audio/gen_sfx.py
Every effect is peak-normalised to SFX_PEAK_DB so the video mix puts effects at about -8 dB.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from dsp import SR, fft_filter, fm_tone, midi_hz, noise, pan, peak_normalize, t_axis, write_wav  # noqa: E402

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "assets" / "audio" / "sfx"
SFX_PEAK_DB = -8.0


def whoosh(rng, dur=0.6, f_start=400.0, f_end=4000.0, direction=1) -> np.ndarray:
    """Noise through a sweeping band-pass, panned across the stereo field."""
    n = int(dur * SR)
    x = noise(n, rng)
    hop, win = 256, 1024
    out = np.zeros(n + win)
    w = np.hanning(win)
    f = np.fft.rfftfreq(win, 1 / SR)
    for i in range(0, n, hop):
        prog = i / n
        fc = f_start * (f_end / f_start) ** prog
        g = np.exp(-0.5 * (np.log(np.maximum(f, 1) / fc) / 0.45) ** 2)
        seg = x[i : i + win]
        if len(seg) < win:
            seg = np.pad(seg, (0, win - len(seg)))
        out[i : i + win] += np.fft.irfft(np.fft.rfft(seg * w) * g, n=win) * w
    out = out[:n]
    t = t_axis(dur)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.5
    mono = out * env
    p = np.linspace(-0.7, 0.7, n) * direction
    a = (p + 1) * np.pi / 4
    return np.stack([mono * np.cos(a), mono * np.sin(a)], axis=1)


def pop(rng, f_hi=900.0, f_lo=260.0, dur=0.09) -> np.ndarray:
    t = t_axis(dur)
    f = f_lo + (f_hi - f_lo) * np.exp(-t * 55)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 45)
    click = fft_filter(noise(len(t), rng), lo=2000) * np.exp(-t * 900) * 0.3
    return body + click


def tick(rng, f=2600.0, dur=0.03) -> np.ndarray:
    t = t_axis(dur)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t * 260) + 0.2 * fft_filter(noise(len(t), rng), lo=3000) * np.exp(-t * 600))


def rise(dur=1.2, f0=280.0, f1=1100.0) -> np.ndarray:
    t = t_axis(dur)
    f = f0 * (f1 / f0) ** (t / dur)
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.12 * np.sin(3 * ph)
    env = (t / dur) ** 1.4 * np.minimum(1, (dur - t) / 0.06)
    return tone * env * (1 + 0.15 * np.sin(2 * np.pi * 7 * t))


def key_click(rng, variant=0) -> np.ndarray:
    dur = 0.045
    t = t_axis(dur)
    lo, hi = [(1800, 6500), (2200, 7500), (1500, 5500), (2500, 8000)][variant % 4]
    clack = fft_filter(noise(len(t), rng), lo=lo, hi=hi) * np.exp(-t * 180)
    thump = np.sin(2 * np.pi * (140 + 25 * variant) * t) * np.exp(-t * 90) * 0.5
    return clack + thump


def bell(f: float, dur: float) -> np.ndarray:
    return fm_tone(f, dur, ratio=3.5, index=1.8, index_decay=6, amp_decay=5) + 0.4 * fm_tone(2 * f, dur, ratio=1.0, index=0.5, index_decay=8, amp_decay=8)


def ding() -> np.ndarray:
    a = bell(midi_hz(88), 0.7)
    b = bell(midi_hz(93), 0.6)
    out = np.zeros(int(0.8 * SR))
    out[: len(a)] += a
    st = int(0.09 * SR)
    out[st : st + len(b)] += 0.9 * b[: len(out) - st]
    return out


def success() -> np.ndarray:
    notes = [72, 76, 79, 84]
    out = np.zeros(int(1.3 * SR))
    for i, n in enumerate(notes):
        tone = bell(midi_hz(n), 1.0)
        st = int(i * 0.08 * SR)
        out[st : st + len(tone)] += tone[: len(out) - st] * (0.8 + 0.1 * i)
    return out


def main():
    rng = np.random.default_rng(2026)
    fx = {
        "whoosh-1": whoosh(rng, 0.55, 300, 5000, 1),
        "whoosh-2": whoosh(rng, 0.7, 5000, 400, -1),
        "whoosh-3": whoosh(rng, 0.45, 600, 7000, 1),
        "pop-1": pop(rng, 900, 260),
        "pop-2": pop(rng, 1200, 380),
        "pop-3": pop(rng, 700, 200),
        "tick": tick(rng),
        "rise-short": rise(0.8),
        "rise": rise(1.2),
        "rise-long": rise(1.8, 220, 1000),
        "key-1": key_click(rng, 0),
        "key-2": key_click(rng, 1),
        "key-3": key_click(rng, 2),
        "key-4": key_click(rng, 3),
        "ding": ding(),
        "success": success(),
    }
    meta = {}
    for name, x in fx.items():
        if x.ndim == 1:
            x = pan(x, 0.0)
        x = peak_normalize(x, SFX_PEAK_DB)
        write_wav(OUT / f"{name}.wav", x)
        meta[name] = {"file": f"audio/sfx/{name}.wav", "durationSec": round(len(x) / SR, 4)}
        print(f"{name:<11} {len(x)/SR:5.2f}s")
    (ROOT / "src" / "audio" / "sfx.json").write_text(json.dumps(meta, indent=2) + "\n")


if __name__ == "__main__":
    main()

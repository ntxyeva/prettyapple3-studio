"""Generate the 8 original music loops (4 digital, 4 property) into assets/audio/music/.

Run from the repo root:  python3 src/audio/gen_tracks.py
Also writes src/audio/tracks.json (metadata used by src/audio/tracks.ts).

Each loop is a whole number of bars as close to 20 s as the tempo allows, so the
loop point always lands on a downbeat. Notes and reverb tails that run past the
end are folded back to the start, so the loop is seamless.
Fades (0.5 s in, 1 s out) are applied per video in Remotion, not baked in here.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).parent))
from dsp import (SR, additive, circular_reverb, env_adsr, fft_filter, fm_tone, hat, karplus, kick,  # noqa: E402
                 measure_lufs, midi_hz, noise, pan, peak_normalize, place, saw_amps, snare_like,
                 soft_clip, square_amps, t_axis, write_wav)

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "assets" / "audio" / "music"
MUSIC_LUFS = -16.0  # music file loudness; videos mix it under the effects

# Chord = (root midi, intervals). Voicings are built from these.
MAJ7, MIN7, DOM7, MAJ, MIN, MIN9, SUS = (0, 4, 7, 11), (0, 3, 7, 10), (0, 4, 7, 10), (0, 4, 7), (0, 3, 7), (0, 3, 7, 10, 14), (0, 5, 7, 10)

TRACKS = [
    # ---------------- Theme B: digital (upbeat electronic) ----------------
    dict(id="d1-neon-run", theme="digital", name="Neon Run", bpm=120, bars=10, key="A minor", lead="saw pluck",
         prog=[(57, MIN), (53, MAJ), (48, MAJ), (55, MAJ)], arp="up", bass="offbeat", seed=11),
    dict(id="d2-pixel-rush", theme="digital", name="Pixel Rush", bpm=122, bars=10, key="F minor", lead="square pluck",
         prog=[(53, MIN), (58, MIN), (49, MAJ), (48, MAJ)], arp="updown", bass="rolling", seed=22),
    dict(id="d3-bright-loop", theme="digital", name="Bright Loop", bpm=124, bars=10, key="D major", lead="FM bell",
         prog=[(50, MAJ), (57, MAJ), (59, MIN), (55, MAJ)], arp="broken", bass="octave", seed=33),
    dict(id="d4-click-clack", theme="digital", name="Click Clack", bpm=128, bars=11, key="G major", lead="string pluck",
         prog=[(52, MIN), (48, MAJ), (55, MAJ), (50, MAJ)], arp="down", bass="synco", seed=44),
    # ---------------- Theme A: property (calm lo-fi / ambient) ----------------
    dict(id="p1-morning-keys", theme="property", name="Morning Keys", bpm=84, bars=7, key="Eb major", lead="electric piano",
         prog=[(51, MAJ7), (48, MIN7), (53, MIN7), (46, DOM7), (55, MIN7), (48, MIN7), (56, MAJ7)], seed=55),
    dict(id="p2-sunday-window", theme="property", name="Sunday Window", bpm=87, bars=7, key="E major", lead="felt piano",
         prog=[(52, MAJ7), (56, MIN7), (49, MIN7), (57, MAJ7), (54, MIN7), (47, DOM7), (57, MAJ7)], seed=66),
    dict(id="p3-quiet-street", theme="property", name="Quiet Street", bpm=90, bars=7, key="A minor", lead="vibraphone",
         prog=[(57, MIN9), (53, MAJ7), (48, MAJ7), (55, SUS), (50, MIN7), (52, MIN7), (53, MAJ7)], seed=77),
    dict(id="p4-soft-commute", theme="property", name="Soft Commute", bpm=94, bars=8, key="Bb major", lead="nylon pluck",
         prog=[(46, MAJ7), (50, MIN7), (51, MAJ7), (53, SUS)], seed=88),
]


def voicing(root: int, ivs, low=60, high=76):
    """Spread chord tones into a comfortable mid register."""
    notes = []
    for iv in ivs:
        n = root + iv
        while n < low:
            n += 12
        while n > high:
            n -= 12
        notes.append(n)
    return sorted(set(notes))


# ------------------------------------------------------------------ leads
def lead_note(kind: str, f: float, dur: float, rng) -> np.ndarray:
    if kind == "saw pluck":
        return additive(f, dur, saw_amps(20, 1.2), decay_per_harm=1.4, base_decay=6)
    if kind == "square pluck":
        return additive(f, dur, square_amps(19, 1.0), decay_per_harm=1.0, base_decay=7)
    if kind == "FM bell":
        return 0.8 * fm_tone(f, dur, ratio=3.0, index=2.5, index_decay=10, amp_decay=5)
    if kind == "string pluck":
        return 1.2 * karplus(f, dur, rng, damp=0.995, bright=0.9)
    if kind == "electric piano":
        t = t_axis(dur)
        return (fm_tone(f, dur, ratio=1.0, index=1.6, index_decay=3.5, amp_decay=1.6)
                + 0.25 * np.sin(2 * np.pi * 2 * f * t) * np.exp(-t * 4)) * (1 + 0.12 * np.sin(2 * np.pi * 4.5 * t))
    if kind == "felt piano":
        amps = [1 / k**1.5 for k in range(1, 9)]
        tone = additive(f, dur, amps, decay_per_harm=0.55, base_decay=1.1, phase_rng=rng)
        tone += 0.03 * fft_filter(noise(len(tone), rng), hi=1500) * np.exp(-t_axis(dur) * 40)
        return tone
    if kind == "vibraphone":
        t = t_axis(dur)
        tone = sum(a * np.sin(2 * np.pi * f * r * t) * np.exp(-t * d) for r, a, d in [(1, 1, 1.4), (3.98, 0.22, 4), (9.0, 0.06, 9)])
        return tone * (1 + 0.25 * np.sin(2 * np.pi * 5.2 * t))
    if kind == "nylon pluck":
        return fft_filter(1.1 * karplus(f, dur, rng, damp=0.993, bright=0.2), hi=3500)
    raise ValueError(kind)


# ------------------------------------------------------------------ digital
ALL_D = {"kick", "clap", "hat", "pad", "bass", "arp"}
ALL_P = {"drums", "keys", "bass", "melody"}


def layers(spec, bar, full):
    arr = spec.get("arrangement")
    return arr[bar] if arr else full


def render_digital(spec, rng) -> np.ndarray:
    bpm, bars = spec["bpm"], spec["bars"]
    beat = 60 / bpm
    L = int(round(bars * 4 * beat * SR))
    tail = int(3 * SR)
    buf = np.zeros((L + tail, 2))
    prog = spec["prog"]

    k = kick(rng)
    clap = snare_like(rng, dur=0.3, lo=1000, hi=5000, decay=16, bursts=3)
    ch = hat(rng, 0.05, 70)
    oh = hat(rng, 0.25, 14, lo=6000)

    kick_times = []
    for b in range(bars * 4):
        tb = b * beat
        ly = layers(spec, b // 4, ALL_D)
        if "kick" in ly:
            place(buf, tb, k, 0.9)
            kick_times.append(tb)
        if b % 4 in (1, 3) and "clap" in ly:
            place(buf, tb, pan(clap, 0.05), 0.45)
        if "hat" not in ly:
            continue
        place(buf, tb + beat / 2, pan(ch, 0.25), 0.22)
        if spec["id"].startswith(("d2-pixel-rush", "d4-click-clack")):
            place(buf, tb + beat / 4, pan(ch, -0.3), 0.08)
            place(buf, tb + 3 * beat / 4, pan(ch, -0.3), 0.1)
        if b % 4 == 3 and not spec["id"].startswith("d3-bright-loop"):
            place(buf, tb + beat / 2, pan(oh, 0.3), 0.12)

    # sidechain envelope (ducks pad and bass on every kick)
    t_all = np.arange(len(buf)) / SR
    duck = np.ones(len(buf))
    for tk in kick_times + [bars * 4 * beat]:
        m = t_all >= tk
        duck[m] = np.minimum(duck[m], 1 - 0.75 * np.exp(-(t_all[m] - tk) * 7))

    pad = np.zeros((len(buf), 2))
    bass = np.zeros((len(buf), 2))
    arp = np.zeros((len(buf), 2))
    for bar in range(bars):
        root, ivs = prog[bar % len(prog)]
        t0 = bar * 4 * beat
        ly = layers(spec, bar, ALL_D)
        notes = voicing(root, ivs, 57, 72)
        # pad: detuned saws, slow attack
        for n in (notes if "pad" in ly else []):
            for det, p in ((-9, -0.6), (9, 0.6)):
                tone = additive(midi_hz(n), 4 * beat + 0.4, saw_amps(14, 0.6), detune=det, phase_rng=rng)
                tone *= env_adsr(len(tone), a=0.25, d=0.3, s=0.8, r=0.35)
                place(pad, t0, pan(fft_filter(tone, hi=3500), p), 0.05)
        # bass
        bf = midi_hz(root - 24 if root >= 48 else root - 12)
        style = spec["bass"]
        hits = {"offbeat": [i + 0.5 for i in range(4)], "rolling": [i / 4 for i in range(16) if i % 4 != 0],
                "octave": [i / 2 for i in range(8)], "synco": [0, 0.75, 1.5, 2.5, 3.25]}[style]
        for i, h in enumerate(hits if "bass" in ly else []):
            f = bf * (2 if style == "octave" and i % 2 else 1)
            ln = beat * (0.22 if style == "rolling" else 0.4)
            tone = additive(f, ln, saw_amps(10, 0.5), base_decay=3) + 0.6 * np.sin(2 * np.pi * f * t_axis(ln))
            tone *= env_adsr(len(tone), a=0.003, d=0.08, s=0.7, r=0.04)
            place(bass, t0 + h * beat, tone, 0.32)
        # arpeggio, 16ths over two octaves
        tones = voicing(root, ivs, 64, 79)
        tones = tones + [n + 12 for n in tones]
        pat = {"up": tones, "down": tones[::-1], "updown": tones + tones[-2:0:-1],
               "broken": [tones[i] for i in (0, 2, 1, 3, 2, 4, 3, 5) if i < len(tones)]}[spec["arp"]]
        for s in range(16 if "arp" in ly else 0):
            n = pat[s % len(pat)]
            note = lead_note(spec["lead"], midi_hz(n), beat * 0.6, rng)
            note *= env_adsr(len(note), a=0.002, d=0.05, s=0.9, r=0.03)
            place(arp, t0 + s * beat / 4, pan(note, 0.35 if s % 2 else -0.35), 0.11)
    pad *= duck[:, None]
    bass *= (0.4 + 0.6 * duck)[:, None]
    buf += pad + bass + arp
    return fold(buf, L), rng


# ------------------------------------------------------------------ property
def render_property(spec, rng) -> np.ndarray:
    bpm, bars = spec["bpm"], spec["bars"]
    beat = 60 / bpm
    swing = 0.58  # swung 8ths
    L = int(round(bars * 4 * beat * SR))
    tail = int(4 * SR)
    buf = np.zeros((L + tail, 2))
    prog = spec["prog"]

    k = kick(rng, dur=0.4, f_hi=110, f_lo=45, pitch_decay=22, amp_decay=7, click=0.05)
    sn = snare_like(rng, dur=0.3, lo=700, hi=4500, decay=14, tone_hz=190)
    hh = hat(rng, 0.04, 80, lo=6500)
    for bar in range(bars):
        t0 = bar * 4 * beat
        if "drums" not in layers(spec, bar, ALL_P):
            continue
        for kb in (0, 2.5) if bar % 2 == 0 else (0, 1.75, 2.5):
            place(buf, t0 + kb * beat, fft_filter(k, hi=2500), 0.55)
        for sb in (1, 3):
            place(buf, t0 + sb * beat + 0.012, pan(fft_filter(sn, hi=4000), 0.1), 0.22)
        for e in range(8):
            off = (e // 2) * beat + (swing * beat if e % 2 else 0)
            place(buf, t0 + off, pan(hh, -0.25), 0.09 if e % 2 else 0.13)

    keys = np.zeros((len(buf), 2))
    bass = np.zeros((len(buf), 2))
    for bar in range(bars):
        root, ivs = prog[bar % len(prog)]
        t0 = bar * 4 * beat
        notes = voicing(root, ivs, 55, 74)
        ly = layers(spec, bar, ALL_P)
        # rolled chord on 1, softer re-hit on the "and" of 2
        for hit, vel in ((0.0, 1.0), (1.0 + swing, 0.55)) if "keys" in ly else ():
            for i, n in enumerate(notes):
                ln = 4 * beat - hit * beat + 0.6
                tone = lead_note(spec["lead"], midi_hz(n), ln, rng)
                tone *= env_adsr(len(tone), a=0.004, d=0.2, s=0.85, r=0.4)
                place(keys, t0 + hit * beat + i * 0.018, pan(tone, -0.4 + 0.8 * i / max(1, len(notes) - 1)), 0.075 * vel)
        # a small top-line melody note on beat 3 every other bar
        if bar % 2 == 1 and "melody" in ly:
            top = notes[-1] + 12 if notes[-1] + 12 <= 86 else notes[-1]
            tone = lead_note(spec["lead"], midi_hz(top), 2 * beat, rng)
            tone *= env_adsr(len(tone), a=0.004, d=0.2, s=0.8, r=0.4)
            place(keys, t0 + 2 * beat, pan(tone, 0.2), 0.06)
        # gentle sine bass: root on 1, fifth on 3
        bf = midi_hz(root - 12 if root < 48 else root - 24)
        for bb, mult in ((0, 1.0), (2, 1.5)) if "bass" in ly else ():
            ln = 1.8 * beat
            tone = np.sin(2 * np.pi * bf * mult * t_axis(ln)) + 0.15 * np.sin(2 * np.pi * 2 * bf * mult * t_axis(ln))
            tone *= env_adsr(len(tone), a=0.01, d=0.3, s=0.7, r=0.15)
            place(bass, t0 + bb * beat, tone, 0.3)
    buf += keys + bass
    # vinyl crackle: sparse soft clicks
    crackle = np.zeros(len(buf))
    idx = rng.integers(0, len(buf), size=int(len(buf) / SR * 14))
    crackle[idx] = rng.uniform(-1, 1, size=len(idx))
    crackle = fft_filter(crackle, lo=1500, hi=7000) * 0.35
    buf += np.stack([crackle, np.roll(crackle, 37)], axis=1) * 0.03
    out = fold(buf, L)
    return fft_filter(out, hi=7500, slope=1.0), rng  # warm lo-fi top end


def long_version(spec):
    """~40 s arrangement of a track: intro, build, full, breakdown, full. Still loops on a downbeat."""
    beat = 60 / spec["bpm"]
    bars = round(40 / (4 * beat))
    if spec["theme"] == "digital":
        intro, build, brk = {"pad", "arp", "hat"}, {"kick", "hat", "pad", "arp", "bass"}, {"pad", "arp"}
        half = bars // 2
        arr = [intro] + [build] + [ALL_D] * (half - 2) + [brk, brk] + [ALL_D] * (bars - half - 2)
    else:
        intro, brk = {"keys", "melody"}, {"keys", "bass", "melody"}
        half = bars // 2
        arr = [intro] + [ALL_P] * (half - 1) + [brk] + [ALL_P] * (bars - half - 1)
    return {**spec, "id": spec["id"] + "-long", "name": spec["name"] + " (long)", "bars": bars, "arrangement": arr}


def fold(buf: np.ndarray, L: int) -> np.ndarray:
    """Fold anything past the loop end back onto the start (seamless loop)."""
    out = buf[:L].copy()
    tail = buf[L:]
    while len(tail):
        n = min(L, len(tail))
        out[:n] += tail[:n]
        tail = tail[n:]
    return out


def main():
    meta = []
    for spec in TRACKS + [long_version(t) for t in TRACKS]:
        rng = np.random.default_rng(spec["seed"])
        render = render_digital if spec["theme"] == "digital" else render_property
        x, rng = render(spec, rng)
        x = circular_reverb(x, rng, seconds=1.2 if spec["theme"] == "digital" else 2.2,
                            mix=0.12 if spec["theme"] == "digital" else 0.22)
        x -= x.mean(axis=0)
        x = soft_clip(peak_normalize(x, -3), 1.2)
        path = OUT / f"{spec['id']}.wav"
        x = peak_normalize(x, -1)
        write_wav(path, x)
        # set loudness to MUSIC_LUFS; if that pushes peaks past -1 dBFS, soft-limit them
        x = x * 10 ** ((MUSIC_LUFS - measure_lufs(path)) / 20)
        ceil = 10 ** (-1 / 20)
        if np.max(np.abs(x)) > ceil:
            x = ceil * np.tanh(x / ceil)
        write_wav(path, x)
        dur = len(x) / SR
        final = measure_lufs(path)
        meta.append({k: spec[k] for k in ("id", "theme", "name", "bpm", "bars", "key", "lead")}
                    | {"durationSec": round(dur, 4), "file": f"audio/music/{spec['id']}.wav", "lufs": round(final, 1)})
        print(f"{spec['id']:<20} {spec['bpm']} BPM  {spec['bars']} bars  {dur:6.2f}s  {final:6.1f} LUFS  peak {20*np.log10(np.max(np.abs(x))):5.1f} dBFS")
    (ROOT / "src" / "audio" / "tracks.json").write_text(json.dumps(meta, indent=2) + "\n")


if __name__ == "__main__":
    main()

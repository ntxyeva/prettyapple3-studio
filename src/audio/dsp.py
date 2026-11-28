"""Small numpy DSP toolkit for generating original music and sound effects.

Everything here is synthesised from scratch (oscillators, noise, envelopes),
so no downloaded audio is involved. Sample rate is 44.1 kHz.
"""
from __future__ import annotations

import json
import re
import subprocess
import wave
from pathlib import Path

import numpy as np

SR = 44100


def midi_hz(m: float) -> float:
    return 440.0 * 2 ** ((m - 69) / 12)


def t_axis(dur: float) -> np.ndarray:
    return np.arange(int(dur * SR)) / SR


def env_adsr(n: int, a=0.005, d=0.1, s=0.6, r=0.1, hold: float | None = None) -> np.ndarray:
    """Attack/decay/sustain/release envelope over n samples."""
    out = np.zeros(n)
    A, D, R = int(a * SR), int(d * SR), int(r * SR)
    H = n - A - D - R if hold is None else int(hold * SR)
    H = max(H, 0)
    i = 0
    seg = min(A, n - i)
    out[i : i + seg] = np.linspace(0, 1, A, endpoint=False)[:seg] if A else 1
    i += seg
    seg = min(D, n - i)
    out[i : i + seg] = np.linspace(1, s, D, endpoint=False)[:seg] if D else s
    i += seg
    seg = min(H, n - i)
    out[i : i + seg] = s
    i += seg
    seg = min(R, n - i)
    out[i : i + seg] = np.linspace(s, 0, R)[:seg] if R else 0
    return out


def fft_filter(x: np.ndarray, lo: float | None = None, hi: float | None = None, slope=2.0) -> np.ndarray:
    """Zero-phase band filter in the frequency domain (smooth Butterworth-like edges)."""
    n = len(x)
    X = np.fft.rfft(x, axis=0)
    f = np.fft.rfftfreq(n, 1 / SR)
    g = np.ones_like(f)
    if lo:
        g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1e-3)) ** (2 * slope))
    if hi:
        g *= 1 / np.sqrt(1 + (f / hi) ** (2 * slope))
    if X.ndim == 2:
        g = g[:, None]
    return np.fft.irfft(X * g, n=n, axis=0)


def noise(n: int, rng: np.random.Generator) -> np.ndarray:
    return rng.uniform(-1, 1, n)


def additive(freq: float, dur: float, amps, decay_per_harm=0.0, base_decay=0.0, detune=0.0,
             phase_rng: np.random.Generator | None = None, max_hz=12000.0) -> np.ndarray:
    """Band-limited additive tone. amps[k] is the level of harmonic k+1."""
    t = t_axis(dur)
    out = np.zeros_like(t)
    f0 = freq * 2 ** (detune / 1200)
    for k, a in enumerate(amps, start=1):
        fk = f0 * k
        if fk > max_hz or a == 0:
            continue
        ph = phase_rng.uniform(0, 2 * np.pi) if phase_rng is not None else 0.0
        e = np.exp(-t * (base_decay + decay_per_harm * k)) if (base_decay or decay_per_harm) else 1.0
        out += a * e * np.sin(2 * np.pi * fk * t + ph)
    return out


def saw_amps(n=24, bright=1.0):
    return [(1 / k) * np.exp(-(k - 1) * (0.08 / max(bright, 1e-3))) for k in range(1, n + 1)]


def square_amps(n=24, bright=1.0):
    return [((1 / k) if k % 2 else 0.0) * np.exp(-(k - 1) * (0.06 / max(bright, 1e-3))) for k in range(1, n + 1)]


def fm_tone(freq: float, dur: float, ratio=2.0, index=3.0, index_decay=6.0, amp_decay=4.0) -> np.ndarray:
    t = t_axis(dur)
    idx = index * np.exp(-t * index_decay)
    mod = np.sin(2 * np.pi * freq * ratio * t)
    return np.sin(2 * np.pi * freq * t + idx * mod) * np.exp(-t * amp_decay)


def karplus(freq: float, dur: float, rng: np.random.Generator, damp=0.996, bright=0.5) -> np.ndarray:
    """Karplus-Strong plucked string, vectorised one period at a time."""
    n = int(dur * SR)
    N = max(2, int(round(SR / freq)))
    out = np.zeros(n + N + 1)
    burst = rng.uniform(-1, 1, N)
    # soften the excitation for a warmer pluck
    for _ in range(int(3 * (1 - bright)) + 1):
        burst = 0.5 * (burst + np.roll(burst, 1))
    out[:N] = burst
    i = N
    while i < n:
        j = min(i + N, n)
        prev = out[i - N : j - N + 1]
        out[i:j] = damp * 0.5 * (prev[:-1] + prev[1:])[: j - i]
        i = j
    return out[:n]


def kick(rng, dur=0.35, f_hi=150.0, f_lo=48.0, pitch_decay=30.0, amp_decay=9.0, click=0.25) -> np.ndarray:
    t = t_axis(dur)
    f = f_lo + (f_hi - f_lo) * np.exp(-t * pitch_decay)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * amp_decay)
    c = fft_filter(noise(len(t), rng), lo=1500) * np.exp(-t * 400) * click
    return body + c


def snare_like(rng, dur=0.25, lo=900.0, hi=6000.0, decay=18.0, tone_hz=0.0, bursts=1) -> np.ndarray:
    t = t_axis(dur)
    nz = fft_filter(noise(len(t), rng), lo=lo, hi=hi)
    env = np.exp(-t * decay)
    if bursts > 1:  # clap: a few quick re-triggers
        env = np.zeros_like(t)
        for b in range(bursts):
            st = int(b * 0.011 * SR)
            env[st:] += np.exp(-(t[: len(t) - st]) * (decay if b == bursts - 1 else 90))
    out = nz * env
    if tone_hz:
        out += 0.4 * np.sin(2 * np.pi * tone_hz * t) * np.exp(-t * 30)
    return out


def hat(rng, dur=0.06, decay=60.0, lo=7000.0) -> np.ndarray:
    t = t_axis(dur)
    return fft_filter(noise(len(t), rng), lo=lo) * np.exp(-t * decay)


def pan(mono: np.ndarray, p: float) -> np.ndarray:
    """Constant-power pan, p in [-1, 1]."""
    a = (p + 1) * np.pi / 4
    return np.stack([mono * np.cos(a), mono * np.sin(a)], axis=1)


def place(buf: np.ndarray, start_s: float, sig: np.ndarray, gain=1.0) -> None:
    """Add a (n,) or (n,2) signal into a stereo buffer at a time in seconds."""
    if sig.ndim == 1:
        sig = pan(sig, 0.0)
    i = int(round(start_s * SR))
    if i >= len(buf):
        return
    j = min(len(buf), i + len(sig))
    buf[i:j] += gain * sig[: j - i]


def circular_reverb(x: np.ndarray, rng, seconds=1.6, mix=0.18, lo=200.0, hi=6000.0) -> np.ndarray:
    """Cheap stereo reverb by circular convolution with decaying filtered noise.
    Circular convolution means the tail wraps around, so loops stay seamless."""
    n = len(x)
    m = int(seconds * SR)
    t = np.arange(m) / SR
    out = x.copy()
    for ch in range(2):
        ir = fft_filter(noise(m, rng), lo=lo, hi=hi) * np.exp(-t * (6.9 / seconds))
        ir /= np.sqrt(np.sum(ir**2)) + 1e-9
        irp = np.zeros(n)
        irp[: min(m, n)] = ir[: min(m, n)]
        wet = np.fft.irfft(np.fft.rfft(x[:, ch]) * np.fft.rfft(irp), n=n)
        out[:, ch] = x[:, ch] + mix * wet
    return out


def soft_clip(x: np.ndarray, drive=1.0) -> np.ndarray:
    return np.tanh(x * drive) / np.tanh(drive)


def write_wav(path: Path, x: np.ndarray) -> None:
    """Write float stereo (-1..1) as 16-bit PCM WAV."""
    path.parent.mkdir(parents=True, exist_ok=True)
    if x.ndim == 1:
        x = np.stack([x, x], axis=1)
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def peak_normalize(x: np.ndarray, peak_db: float) -> np.ndarray:
    p = np.max(np.abs(x)) + 1e-12
    return x * (10 ** (peak_db / 20) / p)


def measure_lufs(path: Path) -> float:
    """Integrated loudness via ffmpeg's EBU R128 scanner."""
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af", "ebur128", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    m = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)
    return float(m[-1])


def loudnorm_stats(path: Path) -> dict:
    r = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af",
         "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"],
        capture_output=True, text=True,
    )
    return json.loads(r.stderr[r.stderr.rindex("{") :])

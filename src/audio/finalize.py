"""Finalize and check a rendered MP4's audio (run after every `remotion render`).

    python3 src/audio/finalize.py output/.../video.mp4 [more.mp4 ...]

1. Two-pass EBU R128 loudness normalisation to -14 LUFS, true peak -1 dBTP.
2. Re-encode audio as AAC, 44.1 kHz stereo (video stream copied untouched).
3. Checks: audio stream present, not silent, max volume below 0 dB, size under 15 MB.
Exits non-zero if any check fails.
"""
from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

MAX_BYTES = 15 * 1024 * 1024


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def loudnorm_measure(path: Path) -> dict:
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-vn", "-af",
             "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"])
    return json.loads(r.stderr[r.stderr.rindex("{"):])


def finalize(path: Path) -> None:
    m = loudnorm_measure(path)
    af = ("loudnorm=I=-14:TP=-1:LRA=11:linear=true"
          f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']},aresample=44100")
    tmp = path.with_suffix(".tmp.mp4")
    r = run(["ffmpeg", "-hide_banner", "-y", "-i", str(path), "-map", "0:v:0", "-map", "0:a:0", "-c:v", "copy",
             "-af", af, "-c:a", "aac", "-b:a", "160k", "-ar", "44100", "-ac", "2", "-movflags", "+faststart", str(tmp)])
    if r.returncode:
        raise SystemExit(r.stderr[-2000:])
    tmp.replace(path)


def check(path: Path) -> list[str]:
    problems = []
    p = json.loads(run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", str(path)]).stdout)
    audio = [s for s in p["streams"] if s["codec_type"] == "audio"]
    video = [s for s in p["streams"] if s["codec_type"] == "video"]
    if not audio:
        return ["no audio stream"]
    a = audio[0]
    vd = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-vn", "-af", "volumedetect", "-f", "null", "-"]).stderr
    mean = float(re.search(r"mean_volume: (-?[\d.]+) dB", vd).group(1))
    peak = float(re.search(r"max_volume: (-?[\d.]+) dB", vd).group(1))
    eb = run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-vn", "-af", "ebur128", "-f", "null", "-"]).stderr
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", eb)[-1])
    size = path.stat().st_size
    dur = float(p["format"]["duration"])
    print(f"{path}: {dur:.2f}s  video {video[0]['codec_name']} {video[0]['width']}x{video[0]['height']}  "
          f"audio {a['codec_name']} {a['sample_rate']} Hz {a['channels']}ch  "
          f"loudness {lufs:.1f} LUFS  mean {mean:.1f} dB  max {peak:.1f} dB  size {size/1e6:.2f} MB")
    if a["codec_name"] != "aac" or a["sample_rate"] != "44100" or int(a["channels"]) != 2:
        problems.append("audio is not AAC 44.1 kHz stereo")
    if mean < -50:
        problems.append(f"audio looks silent (mean {mean} dB)")
    if peak >= 0:
        problems.append(f"clipping: max volume {peak} dB")
    if abs(lufs + 14) > 1.5:
        problems.append(f"loudness {lufs} LUFS is not about -14")
    if size >= MAX_BYTES:
        problems.append(f"file is {size/1e6:.1f} MB (limit 15 MB)")
    return problems


def main():
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    check_only = "--check-only" in sys.argv
    failed = False
    for a in args:
        path = Path(a)
        if not check_only:
            finalize(path)
        problems = check(path)
        for pr in problems:
            print(f"  FAIL: {pr}")
        failed |= bool(problems)
    if failed:
        raise SystemExit(1)
    print("All audio checks passed.")


if __name__ == "__main__":
    main()

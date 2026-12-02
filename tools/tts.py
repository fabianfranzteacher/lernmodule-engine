#!/usr/bin/env python3
"""Lernmodule-Engine · tts.py — KI-Stimmen (Piper, lokal, kostenlos) für MODULE.audio.

Aufruf:  python3 tools/tts.py <modulordner> [--only key1,key2] [--force]
Braucht: pip install piper-tts ; ffmpeg ; Netz zu github.com (Stimmen werden einmalig geladen).

MODULE.audio = { key: { lines: [["Sprecher","Text"], ...], voices?: {"Sprecher":"en_GB-alan-medium"} } }
MODULE.voices = { "Sprecher": "<stimme>" }   moduleweite Zuordnung, "-" = Erzähler
Stimmen: docs/voices.md. Ergebnis: <modulordner>/audio/<key>.mp3 (Mono, 64 kbit/s).
"""
import json, os, subprocess, sys, tarfile, tempfile, urllib.request, wave, shutil

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CACHE = os.path.expanduser("~/.cache/lm-voices")
URL = "https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-{v}.tar.bz2"
# Standardstimmen nach Lizenz ausgewählt: zuerst CC0/gemeinfrei, dann CC BY (Namensnennung wird automatisch eingebaut)
DEFAULT = {"en": ["en_GB-cori-high", "en_GB-northern_english_male-medium", "en_GB-alba-medium", "en_GB-southern_english_female-low"],
           "de": ["de_DE-thorsten-high", "de_DE-kerstin-low", "de_DE-ramona-low", "de_DE-karlsson-low"]}
LICENSE = {
    "en_GB-cori-high": "Cori (Piper), LibriVox – gemeinfrei",
    "en_GB-alba-medium": "Alba (Piper), University of Edinburgh – CC BY 4.0",
    "en_GB-northern_english_male-medium": "Northern English Male (Piper), OpenSLR 83 – CC BY-SA 4.0",
    "en_GB-southern_english_female-low": "Southern English Female (Piper), OpenSLR 83 – CC BY-SA 4.0",
    "en_GB-jenny_dioco-medium": "Jenny (Piper), Dioco – eigene Lizenz, siehe github.com/dioco-group/jenny-tts-dataset",
    "en_GB-alan-medium": "Alan (Piper), Mycroft mimic3 – Lizenz unklar",
    "de_DE-thorsten-high": "Thorsten (Piper), Thorsten Müller – CC0",
    "de_DE-thorsten_emotional-medium": "Thorsten emotional (Piper), Thorsten Müller – CC0",
    "de_DE-kerstin-low": "Kerstin (Piper) – CC0",
    "de_DE-ramona-low": "Ramona (Piper), M-AILABS – Namensnennung",
    "de_DE-karlsson-low": "Karlsson (Piper), M-AILABS – Namensnennung",
}
PAUSE_SPEAKER, PAUSE_SAME = 0.55, 0.3


def voice_model(v):
    d = os.path.join(CACHE, "vits-piper-" + v)
    onnx = os.path.join(d, v + ".onnx")
    if not os.path.exists(onnx):
        os.makedirs(CACHE, exist_ok=True)
        tmp = os.path.join(CACHE, v + ".tar.bz2")
        print("  lade Stimme", v)
        urllib.request.urlretrieve(URL.format(v=v), tmp)
        with tarfile.open(tmp) as t:
            t.extractall(CACHE, filter="data")
        os.remove(tmp)
    if not os.path.exists(onnx + ".json"):
        sys.exit("Stimme ohne Konfiguration: " + v)
    return onnx


def say(model, text, out, length_scale):
    cmd = [sys.executable, "-m", "piper", "-m", model, "-f", out, "--length-scale", str(length_scale), "--sentence-silence", "0.25"]
    subprocess.run(cmd, input=text.encode("utf-8"), check=True, capture_output=True)


def silence(path, sec, rate):
    with wave.open(path, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate); w.writeframes(b"\x00\x00" * int(sec * rate))


def main():
    a = sys.argv[1:]
    if not a: sys.exit(__doc__)
    mod = a[0]
    only = set(a[a.index("--only") + 1].split(",")) if "--only" in a else None
    force = "--force" in a
    data = json.loads(subprocess.check_output(["node", os.path.join(ROOT, "tools", "build.mjs"), mod, "--dump-audio"]))
    lang = data.get("lang", "en")
    outdir = os.path.join(mod, "audio"); os.makedirs(outdir, exist_ok=True)
    gvoices = data.get("voices", {})
    credits_path = os.path.join(outdir, "credits.json")
    credits = json.load(open(credits_path)) if os.path.exists(credits_path) else {}
    for key, spec in data.get("audio", {}).items():
        if only and key not in only: continue
        mp3 = os.path.join(outdir, key + ".mp3")
        if os.path.exists(mp3) and not force:
            print("✓", key, "(vorhanden, --force zum Neuerzeugen)"); continue
        lines = spec.get("lines", [])
        voices = dict(gvoices); voices.update(spec.get("voices", {}))
        pool = list(DEFAULT[lang]); auto = {}
        speed = spec.get("lengthScale", 1.0)
        with tempfile.TemporaryDirectory() as td:
            parts, prev, rate = [], None, None
            for i, (spk, text) in enumerate(lines):
                spk = spk or "-"
                v = voices.get(spk) or auto.get(spk)
                if not v:
                    v = auto[spk] = pool[len(auto) % len(pool)]
                wav = os.path.join(td, f"{i:03d}.wav")
                say(voice_model(v), text, wav, speed)
                with wave.open(wav) as w: r = w.getframerate()
                if rate is None: rate = r
                if r != rate:  # einheitliche Abtastrate
                    fixed = wav[:-4] + "_r.wav"
                    subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", wav, "-ar", str(rate), fixed], check=True); wav = fixed
                if parts:
                    sp = os.path.join(td, f"{i:03d}_s.wav"); silence(sp, PAUSE_SAME if spk == prev else PAUSE_SPEAKER, rate); parts.append(sp)
                parts.append(wav); prev = spk
            lst = os.path.join(td, "list.txt")
            with open(lst, "w") as f:
                for p in parts: f.write(f"file '{p}'\n")
            subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-ac", "1", "-b:a", "64k", mp3], check=True)
        used = sorted({(voices.get(s or "-") or auto.get(s or "-")) for s, _ in lines})
        credits[key] = [LICENSE.get(v, v + " – Lizenz im MODEL_CARD prüfen") for v in used]
        json.dump(credits, open(credits_path, "w"), ensure_ascii=False, indent=1)
        print("✓", key, "→", mp3, "|", ", ".join(used))


if __name__ == "__main__":
    if not shutil.which("ffmpeg"): sys.exit("ffmpeg fehlt")
    main()

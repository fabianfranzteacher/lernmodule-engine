# KI-Stimmen (Piper, lokal)

`tools/tts.py` erzeugt Hörtexte mit Piper-Stimmen (neuronale TTS, läuft offline, kostenlos). Die Stimmen werden einmalig aus den sherpa-onnx-Releases auf GitHub geladen und in `~/.cache/lm-voices` gespeichert. Die Namensnennung schreibt das Skript automatisch nach `audio/credits.json`. Das Modul zeigt sie auf der Startseite an.

| Stimme | Sprache | Lizenz (laut MODEL_CARD) | Hinweis |
|---|---|---|---|
| `en_GB-cori-high` | britisch, weiblich | gemeinfrei (LibriVox) | Standard EN, hohe Qualität |
| `en_GB-northern_english_male-medium` | britisch (Nord), männlich | CC BY-SA 4.0 | Standard EN männlich |
| `en_GB-alba-medium` | schottisch, weiblich | CC BY 4.0 | |
| `en_GB-southern_english_female-low` | britisch (Süd), weiblich | CC BY-SA 4.0 | geringe Qualität |
| `en_US-amy-medium`, `en_US-ryan-high` | amerikanisch | im MODEL_CARD prüfen | für US-Englisch |
| `de_DE-thorsten-high` | deutsch, männlich | CC0 | Standard DE, hohe Qualität |
| `de_DE-kerstin-low` | deutsch, weiblich | CC0 | geringe Qualität |
| `de_DE-ramona-low`, `de_DE-karlsson-low` | deutsch | M-AILABS, Namensnennung | geringe Qualität |
| `en_GB-jenny_dioco-medium` | britisch, weiblich | eigene Lizenz (Dioco) | nur nach Lizenzprüfung |
| `en_GB-alan-medium` | britisch, männlich | unklar | nicht verwenden |

Zuordnung im Modul: `voices: {"Mia":"en_GB-cori-high","Sam":"en_GB-northern_english_male-medium","-":"en_GB-alba-medium"}`. Ohne Zuordnung verteilt das Skript die Standardstimmen der Reihe nach auf die Sprecher.
Tempo: im Browser je Niveau (★ 85 %, ★★ 95 %, ★★★ 100 %); Sprechmuster immer 100 %. `lengthScale` im Audio-Eintrag verlangsamt die Synthese selbst (z. B. 1.15).
Ohne Audio-Datei liest die Browserstimme vor (Notlösung, je nach Gerät unterschiedlich).

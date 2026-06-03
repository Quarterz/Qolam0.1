# Qolam — a focused Quran reader

A Tarteel-style Quran web app built with Next.js. Uses
[AbdullahGhanem/quran-database](https://github.com/AbdullahGhanem/quran-database)
for surah text and translations, and [everyayah.com](https://everyayah.com) for
verse-by-verse audio recitation.

## What's in here

- **Reader** — surah list, search, full Arabic text in Uthmani script, side-by-side
  translation, per-ayah audio with auto-advance, dark mode.
- **Bookmarks** — star any ayah, stored in `localStorage`.
- **Resume reading + streak** — last-read position and daily reading streak.
- **Memorize** — blur-then-reveal flow for working through a surah ayah-by-ayah.
- **Recite** — live Web Speech API recognition compared against the reference
  text. Honest about its limits (browser ASR is not a Quran-trained model).

## Build the data layer

```
python scripts/parse_sql.py
```

This reads `data/sql/quran.sql` (extracted from the upstream zip) and writes
JSON files into `public/quran/` that the app consumes:

```
public/quran/surahs.json
public/quran/editions.json
public/quran/ayahs/{surahId}.json            # Arabic + metadata
public/quran/translations/{editionId}/{surahId}.json
```

The default shipped editions are: 82 Arabic Uthmani, 77 Arabic Simple,
20 English (Saheeh International), 18 English (Pickthall), 30 Indonesian,
67 Urdu (Jalandhry), 27 French (Hamidullah), 8 German (Bubenheim),
74 English Transliteration. Edit `KEEP_EDITIONS` in `scripts/parse_sql.py`
to ship more.

## Run the app

```
npm install
npm run dev
```

Open http://localhost:3000.

## Where the AI recitation engine plugs in

Tarteel's mistake-detection is a Wav2Vec2/Whisper-class model fine-tuned on
annotated Quranic audio. The `/recite` page here uses Web Speech API as a
placeholder — swap it for a real model by:

1. Recording audio in the browser (`MediaRecorder` → WAV/Opus blob).
2. POSTing to a backend that runs the model (e.g. Python service with
   transformers + a Quran-trained checkpoint).
3. Returning a token-aligned transcript and per-token confidence.
4. Diffing against the reference ayah word-by-word in `ReciteClient.tsx`.

The UI surface is already shaped for that: the similarity bar and "what was
heard" panel will accept richer payloads with no rework.

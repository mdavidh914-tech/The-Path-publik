# The Path

[Bahasa Indonesia](README.md) | English

[![Checks](https://github.com/mdavidh914-tech/The-Path/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/mdavidh914-tech/The-Path/actions/workflows/ci.yml)

Learn to read the Qur'an and pray, one small step at a time. The Path works on a phone, laptop or TV, alone or with others. It is free and needs no account. Every lesson is available in English and Indonesian.

**[Open The Path in English](https://thepath.davidlab.web.id/en)** · [Report a mistake](https://github.com/mdavidh914-tech/The-Path/issues/new?template=koreksi.yml) · [Lesson writing guide (Indonesian)](pelajaran/README.md) · [Changelog](CHANGELOG.md#changelog)

[![The Path home page with three choices: Letters, Tajwid and Prayer](docs/gambar/beranda-en.webp)](https://thepath.davidlab.web.id/en)

## What you can learn

- **Letters** (28 lessons): where each Arabic letter is pronounced in the mouth or throat, how to read it, a video example and practice.
- **Joining and reading** (5 lessons): short vowels, joined letters, sukun, tashdid and tanwin.
- **Prayer** (1 lesson): wudu (washing before prayer) step by step, with the evidence and the differences between the four madhhabs (schools of Islamic law).
- **Tajwid** (in progress): the rules of recitation, for after you know the letters.

Each lesson is split into short slides. Move between them with the buttons, the arrow keys or a swipe. There is a full-screen mode for TVs and projectors.

<p>
  <img src="docs/gambar/wudu-en.webp" align="top" width="68%" alt="Wudu slide on a laptop: wash the hands, three times">
  <img src="docs/gambar/huruf-hp-en.webp" align="top" width="27%" alt="First slide of the lesson on the letter ع on a phone">
</p>

## Where the material comes from

- The letter lessons use videos by Shaykh Dr. Ayman Rushdi Suwayd as reading examples. Every lesson lists its sources, with the video timestamp or book page.
- Qur'an text is copied from the [Tanzil Project](https://tanzil.net) (Uthmani, [CC BY 3.0](https://tanzil.net/docs/text_license)). `npm run periksa` rejects a verse if even one vowel mark differs from that text.
- Verse meanings in English are published by Noor International Center, version 1.1.2, from [QuranEnc.com](https://quranenc.com/en/browse/english_saheeh). The Indonesian pages use the [Indonesian Ministry of Religious Affairs translation](https://quran.kemenag.go.id).
- Hadith translations come from [HadeethEnc.com](https://hadeethenc.com/en/home) (English v1.25.0, Indonesian v1.22.0) or are our own. Ours are marked "Our translation".
- Every lesson change is reviewed before it is published.

Found a wrong vowel mark, a problem with the evidence or an unclear explanation? [Open an issue](https://github.com/mdavidh914-tech/The-Path/issues/new?template=koreksi.yml) in English or Indonesian, and mention the lesson and slide number.

## Run it on your computer

You need Node.js 24. There is no database or secret key to set up.

```bash
git clone https://github.com/mdavidh914-tech/The-Path.git
cd The-Path
npm ci
npm run dev
```

Then open http://localhost:3000. The site is built with Next.js, and each lesson is one YAML file. The project documents are in Indonesian.

| Folder | Contents |
| --- | --- |
| [`pelajaran/`](pelajaran/README.md) | Lessons and the rules for writing them |
| `app/` | Pages and the slide player |
| `lib/` | Code that reads and checks the lessons |
| [`docs/adr/`](docs/adr) | Project decisions and the reasons for them |
| [`GLOSSARY.md`](GLOSSARY.md) | Meanings of the terms used in the project |

Before you send a change, run `npm run typecheck`, `npm test` and `npm run periksa` (the lesson check).

## Contributing

Send corrections and suggestions as an issue or a pull request. [CONTRIBUTING.md](CONTRIBUTING.md#contributing) explains how, and the [code of conduct](CODE_OF_CONDUCT.md#code-of-conduct) applies to everyone. Questions and ideas are welcome in the [forum](https://github.com/mdavidh914-tech/The-Path/discussions). Please report security problems [privately](https://github.com/mdavidh914-tech/The-Path/security/advisories/new).

## License and credits

The code is under the [MIT license](LICENSE). That license does not cover the contents of `pelajaran/`, `inggris/`, `terjemahan-ucapan/`, `data/` and `public/gambar/`. Qur'an text, translations, hadiths and videos stay under their owners' terms, so check those before reusing them.

The home page photos are from The Cleveland Museum of Art: a [Kufic Qur'an](https://clevelandart.org/art/1933.493), a [Qur'an from Spain](https://clevelandart.org/art/1933.440) and a [mihrab from Isfahan](https://clevelandart.org/art/1962.23). The wudu illustrations were made with AI.

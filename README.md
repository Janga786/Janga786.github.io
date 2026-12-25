# Jangara Bliss: portfolio site

Source for [janga786.github.io](https://janga786.github.io). I am a software engineer and computer engineering senior at Fort Lewis College, and an incoming MSE in Robotics student at the University of Pennsylvania (Fall 2027).

The site shows the perception and machine learning software I have built for robots: crack detection for a robot arm, a walking policy and its benchmark, a pretrained vision-language model on a humanoid, and the control software and firmware under them. Each project page gives the result, the conditions it holds under, the record behind it, and its limits.

## Stack

- Next.js 16 App Router with static export (`output: "export"`)
- TypeScript and one plain stylesheet, `app/globals.css`
- Archivo, downloaded at build time and served from the site
- Charts are static SVG, drawn at build time
- No analytics, no trackers, no third-party scripts
- GitHub Pages deployment from `out/`

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run lint
npm run build      # static site in out/
npx serve out      # preview the built site
```

There is no server runtime.

## Where things live

- `app/(home)/page.tsx`: the home page
- `app/(pages)/`: every other page, with the shared header and footer
- `content/profile.ts`: name, first line, bio, education, experience, skills, and the season I am looking for
- `content/projects/`: one entry per project page, with its story, results, limits, credit and media
- `content/project-table.ts`: the table on the projects page
- `content/loop-timing.json`: the numbers behind the loop chart
- `content/writing.ts`: links to public reports and run records
- `content/site-config.ts`: site URL and page metadata
- `public/media/`: photos and clips of the robots and boards
- `assets/og/`: photos used in link-preview images (built into `/og/<name>/card.png`)
- `scripts/loop_timing.py`: rebuilds `loop-timing.json` from the run logs in `rebot-crack-vision`
- `scripts/postbuild.mjs`: keeps the older link-preview addresses working after a build
- `public/resume.pdf`: the public resume, copied in as is

## Content rules

- Every number on the site traces to my records: my resume, a run log, a generated table or a report in one of my repositories.
- Every row in a results table says where it came from: real hardware, simulation, coursework or software.
- A clip of a robot is captioned with what controlled it. A number carries the conditions it holds under.
- Team work, course material and other people's models and hardware are credited on the page that uses them.
- Limits stay on the page. A number without a record is removed.

## Media

Video is H.264 MP4 without audio, under 8 MB per clip, with a poster frame. It does not autoplay. Images are WebP. Metadata is stripped from every file.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages. If the domain changes, update `siteUrl` in `content/site-config.ts`.

## License

The site's code is under the [MIT License](LICENSE). Photos, videos and other media in `public/` are not covered by that license.

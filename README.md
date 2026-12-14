# Jangara Bliss: portfolio site

Source for [janga786.github.io](https://janga786.github.io). I am a computer engineering senior at Fort Lewis College and an incoming MSE in Robotics student at the University of Pennsylvania (Fall 2027).

The site lists real-hardware work first, then hardware and embedded projects, then simulation and software. Each project page states the result, the evidence behind it, and its limits.

## Stack

- Next.js 16 App Router with static export (`output: "export"`)
- TypeScript and Tailwind CSS v4
- IBM Plex Sans and Mono, downloaded at build time and served from the site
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

- `content/profile.ts`: first-screen text, bio, education, experience, skills
- `content/projects.ts`: every project, with its results table, limits, credit and media
- `content/writing.ts`: links to public reports and run records
- `content/site-config.ts`: site URL and page metadata
- `components/`: results table, figure, where-it-ran tag, trace-error plot, header and footer
- `public/media/`: photos and clips of the robots and boards
- `assets/og/`: photos used in link-preview images (built into `/og/<name>/card.png`)
- `scripts/postbuild.mjs`: keeps the older link-preview addresses working after a build
- `public/resume.pdf`: the public resume, copied in as is

## Content rules

- Every number on the site traces to my records: my resume, a run log, a generated table or a report in one of my repositories.
- Every result and figure carries a tag that says where it came from: real hardware, simulation, coursework, software or offline analysis.
- A clip of a robot is captioned with what controlled it. A number carries the conditions it holds under.
- Team work, course material and other people's models and hardware are credited on the page that uses them.
- Limits stay on the page. A number without a record is removed.

## Media

Video is H.264 MP4 without audio, under 8 MB per clip, with a poster frame. It does not autoplay. Images are WebP. Metadata is stripped from every file.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes `out/` to GitHub Pages. If the domain changes, update `siteUrl` in `content/site-config.ts`.

## License

The site's code is under the [MIT License](LICENSE). Photos, videos and other media in `public/` are not covered by that license.

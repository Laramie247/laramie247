# laramie247.com

The website for LARAMIE247 INC (Laramie24X7, "Live & On Demand"), a nonprofit community media organization in Laramie, Wyoming.

Built with Next.js 16, React 19 and Tailwind CSS 4. The site is a static export (`output: "export"` in `next.config.js`), so every page is plain HTML built ahead of time.

## Deploying

The site is hosted on Vercel (project `laramie247s-projects/laramie247`). Every merge to `main` deploys automatically, usually within a minute or two. Make changes on a branch and open a pull request.

## Working on the site

Needs Node.js 20 or newer.

```bash
npm install
npm run dev     # local preview at http://localhost:3000
npm run lint    # check the code
npm run build   # full static build into the build/ folder
```

## Where things are

| Path | What it is |
|---|---|
| `app/` | One folder per page: `about`, `contact`, `event_board`, `live`, `membership`, `privacy`, `terms`. The home page is `app/page.tsx`. |
| `components/` | Shared parts: navigation, footer, hero, cards, Live Broadcast button. |
| `data/communityEvents.ts` | Events shown on the Community Event Board. |
| `data/membershipTiers.ts` | Membership levels, prices and Zeffy sign-up links. |
| `public/` | Images, logos and favicons. |
| `lib/googleCalendar.ts` | Google Calendar reader for the community calendar (currently turned off on the Event Board). |

## Policy pages

- Privacy Policy: `app/privacy/page.tsx`
- Terms of Service: `app/terms/page.tsx`

Each has an `EFFECTIVE_DATE` line at the top. Change it whenever the policy text changes.

## Contact

support@laramie247.com

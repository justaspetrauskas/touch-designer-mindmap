# TouchDesigner Mind Map

A map of TouchDesigner you can click through, for people who'd rather start from an idea than from an operator list.

Most TouchDesigner learning material is a reference: here's an operator, here are its parameters. This flips it. You start from what you want to make (say, fabric that wrinkles to music), and the app shows which operators get you there, why each one is there, and what goes wrong if you pick the obvious alternative. The first full lesson is the Noise TOP: a parameter map, three step-through builds (2D texture, 3D displacement, line animation from noise data) and a live playground for the parameters.

Every operator and parameter name is exported from TouchDesigner 2025 itself, and the lesson builds were rebuilt in TouchDesigner to check they actually work.

## Run it

Needs Node 20.19+ or 22.12+ (the repo pins 24.10.0 in `.node-version`).

```bash
npm install
npm run dev
```

Before committing anything, the two checks the project relies on (there's no test suite, by design):

```bash
npm run typecheck
npm run build
```

`typecheck` is doing more work than usual here. A lesson missing a part, a link to a node that doesn't exist, or a misspelled TouchDesigner parameter name all fail it. `build` then runs the content checks in Node before bundling (`npm run check:content` runs them on their own): parameters must follow TouchDesigner's order and grouping, every operator needs at least one parameter, no explanation can be empty, and every setting a lesson or goal uses must link to a parameter.

## Deploy to Cloudflare Pages

The site is static, so this is a one-time dashboard setup and then every push to `main` deploys itself. It fits comfortably in the free plan (unlimited requests for static files, 500 builds a month).

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com) (a free account is fine).
2. Go to **Workers & Pages** → **Create application** → the **Pages** tab → **Import an existing Git repository**.
3. Connect GitHub when asked, pick `touch-designer-mindmap`, then **Begin setup**.
4. Fill in the build settings:

   | Setting | Value |
   | --- | --- |
   | Production branch | `main` |
   | Framework preset | React (Vite) |
   | Build command | `npm run build` |
   | Build output directory | `dist` |

5. **Save and Deploy**. The first build takes a minute or two, and the site appears at `https://<project-name>.pages.dev`.

Things you *don't* need to do:

- **Set a Node version.** Pages reads `.node-version` from the repo. (Its default image ships an older Node 22, which is too old for Vite 8, so don't delete that file.)
- **Add redirects.** The whole app lives at `/` and keeps its state in the query string (`?node=…`, `?lesson=…`), so every shared link is a plain request for `index.html`.

After that, pull requests and other branches get their own preview URLs, which is handy for checking a new lesson before it goes live.

## Refreshing names from TouchDesigner

`src/content/generated/tdOperators.ts` is generated, not hand-written. With TouchDesigner 2025 open and the [touchdesigner-mcp](https://github.com/8beeeaaat/touchdesigner-mcp) server running on port 9981, run `scripts/td/export_params.py` inside TouchDesigner (via the MCP `execute_python_script` tool, with `OUTPUT_PATH` set to that file), then `node scripts/td/export_labels.mjs` to regenerate the smaller `tdLabels.ts` the app ships for setting names, then `npm run typecheck`. To see the lesson builds running, execute `scripts/td/build_noise_lesson.py` (Noise lesson), `scripts/td/build_topic_lessons.py` (audio, feedback, instancing and 3D basics) or `scripts/td/build_goal_projects.py` (the four goal projects) the same way, with `SCRIPTS_DIR` set to the `scripts/td` folder so they can load their shared helpers. They build into scratch components (`/noise_lesson`, `/topic_lessons`, `/goal_projects`). The goal projects never switch on a camera: the webcam project uses a bundled video as a stand-in.

## Where the planning lives

This project uses [Spec Kit](https://github.com/github/spec-kit). The rules everything follows are in `.specify/memory/constitution.md`, and the spec, plan and task list for the Noise pilot are in `specs/001-noise-pilot/`.

Third-party code notices are in `THIRD_PARTY_NOTICES.md`.

# Vinayak Kumar · Portfolio

A React and Vite portfolio with a procedural Three.js sculpture, a scroll-driven camera and seven linked sections. The build is static. FormSubmit handles contact messages. No self-hosted backend, API keys or external font service are required.

## Run the delivered project

Use a current Node.js release compatible with Vite 8. This project was tested with Node 26.4.0 and npm 11.17.0. From the extracted project root, run

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open [the portfolio](http://127.0.0.1:5173/). Use the navigation, scrolling, keyboard or footer arrows to move between sections. The pause control stops the continuous animation. Select a project to open its overview and repository link.

## Verify and build

```sh
npm test
npm run build
npm run preview -- --host 127.0.0.1
```

The tests build the app and start their own preview on port 4173. Run them before starting a manual preview. They use installed Google Chrome. On a machine without Chrome, use Playwright's Chromium build instead.

```sh
npx playwright install chromium
PW_CHROMIUM=1 npm test
```

The manual preview runs at [localhost](http://127.0.0.1:4173/). The contents of `dist/` can be served from the root of an HTTPS static site. The contact section makes the supplied phone number and email visible to visitors. The phone link uses the supplied digits without an inferred country code.

## Contact form

The Contact panel posts the visitor’s optional name, email and message to [FormSubmit](https://formsubmit.co/documentation) and uses the address in `src/content.js` as the recipient. The email field is also the reply address. Visitors can still use the email, phone, GitHub, LinkedIn and website links below the form.

After the first submission, open the FormSubmit email at the recipient address and click **Activate Form**. Check spam if needed. When deploying on a new domain, test the live form and check for a new activation request. FormSubmit [holds submissions for up to 30 days](https://formsubmit.co/help). The interface preserves drafts if a request fails or activation is pending. A submission acknowledgement means the service accepted the request. Only checking the inbox can verify receipt.

The form waits up to two minutes for a reply and shows a progress update after eight seconds. An explicit success clears the form. If the reply times out or the connection drops, the message may already have reached the inbox. The form preserves the draft, warns about possible duplicates and never retries automatically.

The automated tests intercept the external endpoint and never send mail. They simulate a slow successful response and a lost acknowledgement using the browser clock.

## Recreate the toolchain from scratch

These commands initialize an empty folder. The delivered project already includes its package manifest and lockfile. Prefer `npm ci` there to reproduce the tested dependency tree.

```sh
mkdir vinayak-portfolio
cd vinayak-portfolio
npm init -y
npm pkg set type=module
npm pkg set private=true --json
npm pkg set scripts.dev=vite scripts.build="vite build" scripts.preview="vite preview" scripts.test="playwright test"
npm pkg set scripts.format="prettier --write src tests *.js index.html" scripts.screenshots="node tests/inspect.mjs"
npm install react@19.3.1 react-dom@19.3.1 three@0.188.0 @react-three/fiber@9.8.2 @react-three/drei@10.7.9 gsap@3.15.1 framer-motion@15.0.3 @fontsource-variable/manrope@6.0.0 @fontsource-variable/space-grotesk@6.0.1
npm install -D vite@8.4.6 @vitejs/plugin-react@6.4.0 tailwindcss@4.3.5 @tailwindcss/vite@4.3.5 @playwright/test@1.66.1 prettier@3.9.6
```

Copy `src/`, `public/`, `tests/`, `index.html`, `vite.config.js`, `playwright.config.js` and `.prettierrc` from this project into that folder. Run `npm run dev`.

## Where to make changes

| File | Responsibility |
| --- | --- |
| [src/content.js](src/content.js) | Profile, bio, contact details, project descriptions, stacks, GitHub paths and accent colors |
| [public/vinayak.jpeg](public/vinayak.jpeg) | Square profile photo in About |
| [public/vinayak-kumar-cv.pdf](public/vinayak-kumar-cv.pdf) | Downloadable résumé |
| [src/credentials.js](src/credentials.js) | Certification categories, descriptions and verification links |
| [src/ui/Profile.jsx](src/ui/Profile.jsx) | About, certification filters, skills and education |
| [index.html](index.html) | Page title, description, favicon and JavaScript-free contact links |
| [src/App.jsx](src/App.jsx) | Section content, Framer Motion transitions, loading stages, responsive modes and fallback boundary |
| [src/useJourney.js](src/useJourney.js) | GSAP ScrollTrigger, section timing, hash navigation on load and media query subscriptions |
| [src/scene/World.jsx](src/scene/World.jsx) | R3F canvas, Catmull–Rom camera spline, pointer velocity, shader parameters and project placement |
| [src/scene/Atmosphere.jsx](src/scene/Atmosphere.jsx) | Procedural noise texture, star distribution, orbital paths and flares |
| [src/shaders](src/shaders) | GLSL displacement, surface normals, iridescent studio reflections, nebula and particles |
| [src/scene/Effects.jsx](src/scene/Effects.jsx) | UnrealBloomPass, chromatic aberration, grain and resolution adjustment |
| [src/ui/Contact.jsx](src/ui/Contact.jsx) | Contact fields, inline status, validation, timeout and FormSubmit delivery |
| [src/ui](src/ui) | Navigation, loader, SVG artwork, glass project buttons and native project dialogs |
| [src/style.css](src/style.css) | Tailwind theme, typography, glass materials and responsive layout |
| [tests/journey.spec.js](tests/journey.spec.js) | Production browser checks, frame cadence sampling, reduced motion and WebGL fallback |

## Rendering and accessibility

ScrollTrigger maps seven viewport-height anchors onto a continuous value from 0 to 6. The camera samples a point on the spline each frame. The same progress value controls the overlay, surface deformation and background. Time is the fourth animation input alongside the three spatial coordinates.

The metal mesh starts as a UV grid. The vertex shader wraps it around a trefoil and displaces it using noise and pointer speed. The fragment shader uses the deformed normals to reflect procedural light strips. All fonts and graphics ship with the site.

On desktop, Drei projects interactive HTML planes into the scene. This keeps project titles selectable by assistive technology and the buttons keyboard accessible. Small screens and reduced-motion mode use the same project buttons in a responsive layout. Escape closes a project dialog.

Pixel density is capped. The renderer samples frame time, lowers resolution under load and can turn off bloom. The frame rate depends on GPU, display, browser and power mode. The pause button switches the scene to on-demand rendering. A missing WebGL2 context, context loss, a scene error or a ten-second initialization timeout switches to a still rendered from the same scene.

## Preview images

With the development server running on port 5173, run `npm run screenshots` in another terminal to capture desktop and mobile layouts under `preview/`. To intentionally replace the fallback image after editing the shaders, run `npm run screenshots -- --poster`.

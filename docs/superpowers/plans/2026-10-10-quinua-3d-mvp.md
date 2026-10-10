# Quinua 3D MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a public, no-login Quinua 3D catalogue that visitors can open directly, explore through 3D/AR-capable product pages, listen to cultural content, and submit a basic purchase request.

**Architecture:** Use a static-first React + TypeScript web application with client-side routes, local catalogue data, optimized media references, and a small request service backed by localStorage for the initial thesis prototype. Isolate catalogue data, request behavior, 3D/AR presentation, and visual components so a real backend or contact channel can replace the prototype service later without changing the public flow.

**Tech Stack:** Vite, React, TypeScript, React Router, `@google/model-viewer`, Vitest, Testing Library, CSS with responsive custom properties, and a static-friendly deployment target.

**Spec:** `docs/superpowers/specs/2026-10-10-quinua-3d-mvp-design.md`

## Global Constraints

- The first version must work without account creation or login.
- The catalogue will contain up to ten authorized pieces.
- 3D assets use optimized GLB files, loaded on demand, with poster and fallback states.
- Augmented reality is optional and must have a complete 3D/2D fallback.
- Audio content includes a readable transcription.
- Dimensions remain visible even when AR is unavailable.
- The first version does not include automated payment processing or payment confirmation.
- Do not expose private keys or service credentials in public frontend code.
- Direct routes such as `/catalogo` and `/pieza/<id>` must work after deployment refresh.
- The visitor can complete the explore-to-request journey without credentials.

## Review Focus

- Direct navigation or refresh on a nested route must render the correct page instead of a hosting 404; test in the route configuration task.
- A device without AR support must still receive usable 3D/2D content and dimensions; test in the viewer task.
- A missing or slow 3D/media asset must not block the product page; test poster, loading, and error states in the viewer task.
- Invalid or repeated request submissions must not create misleading confirmations; test validation and request-code behavior in the request-service task.
- Mobile keyboard users and reduced-motion users must retain a clear, usable flow; test accessible controls and reduced-motion CSS in the shell task.

## File Structure

- `package.json`, `vite.config.ts`, `tsconfig*.json`: project scripts, build, and TypeScript configuration.
- `src/main.tsx`, `src/App.tsx`: application bootstrap and route composition.
- `src/data/pieces.ts`, `src/types/catalog.ts`: typed catalogue records and content contracts.
- `src/services/requestService.ts`: request validation, reference-code generation, and local persistence boundary.
- `src/components/BrandMark.tsx`, `src/components/PieceCard.tsx`, `src/components/AudioNarration.tsx`, `src/components/ModelViewer.tsx`, `src/components/OnboardingGuide.tsx`: focused reusable UI units.
- `src/pages/HomePage.tsx`, `src/pages/CatalogPage.tsx`, `src/pages/PiecePage.tsx`, `src/pages/RequestPage.tsx`, `src/pages/RequestConfirmationPage.tsx`, `src/pages/NotFoundPage.tsx`: route-level screens.
- `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/components.css`: visual system, responsive layout, states, and reduced-motion rules.
- `public/media/`: poster images, audio, and optimized 3D assets; original/unoptimized assets stay outside the distribution folder.
- `src/**/*.test.ts(x)`: unit and component tests colocated with the behavior they protect.
- `README.md`: local development, asset replacement, and deployment instructions.

### Task 1: Scaffold the frontend and route shell

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `index.html`
- Create: `src/main.tsx`, `src/App.tsx`
- Create: `src/pages/HomePage.tsx`, `src/pages/CatalogPage.tsx`, `src/pages/PiecePage.tsx`, `src/pages/RequestPage.tsx`, `src/pages/RequestConfirmationPage.tsx`, `src/pages/NotFoundPage.tsx`
- Create: `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/components.css`
- Create: `src/App.test.tsx`

**Interfaces:**
- Produces routes `/`, `/catalogo`, `/pieza/:pieceId`, `/solicitud/:pieceId`, and `/solicitud/confirmada` for later tasks.
- `App` consumes typed route parameters and renders a page-level not-found state for unknown paths or piece IDs.

- [ ] **Step 1: Write the failing route tests**

  Add tests that render the router at `/`, `/catalogo`, and `/pieza/vasija-andina`, assert the page landmarks, and assert that an unknown path renders the not-found message.

- [ ] **Step 2: Run the route tests and verify they fail**

  Run: `npm test -- --run src/App.test.tsx`

  Expected: FAIL because the Vite app and route components do not exist.

- [ ] **Step 3: Implement the minimal Vite/React shell**

  Configure React Router with the exact paths above, import the three CSS files, add semantic page landmarks, and add a responsive header/footer shell. Keep all copy in Spanish and expose a visible “Explorar piezas” action from the home page.

- [ ] **Step 4: Run the route tests and verify they pass**

  Run: `npm test -- --run src/App.test.tsx`

  Expected: PASS for all route and not-found assertions.

### Task 2: Add the typed catalogue and responsive public pages

**Files:**
- Create: `src/types/catalog.ts`, `src/data/pieces.ts`
- Create: `src/components/BrandMark.tsx`, `src/components/PieceCard.tsx`
- Modify: `src/pages/HomePage.tsx`, `src/pages/CatalogPage.tsx`, `src/pages/PiecePage.tsx`
- Create: `src/data/pieces.test.ts`, `src/components/PieceCard.test.tsx`

**Interfaces:**
- `Piece`: `{ id, name, shortDescription, culturalDescription, workshop, material, dimensions, priceLabel, availability, image, poster, model, audios, mapUrl, isReferenceModel }`.
- `AudioNarration`: `{ language, label, src, transcript }`.
- `getPieceById(id: string): Piece | undefined` and `getFeaturedPieces(): Piece[]`.
- `PieceCard` consumes `piece: Piece` and links to `/pieza/${piece.id}`.

- [ ] **Step 1: Write failing data and card tests**

  Assert every piece has a stable ID, visible name, dimensions, poster, and `isReferenceModel`; assert the card renders the name, availability, and detail link.

- [ ] **Step 2: Run tests to verify they fail**

  Run: `npm test -- --run src/data/pieces.test.ts src/components/PieceCard.test.tsx`

  Expected: FAIL because the catalogue contract and components do not exist.

- [ ] **Step 3: Implement the catalogue records and public cards**

  Add three representative Quinua pieces using local media paths and clearly label any asset that is a reference model. Build the home hero/featured section, catalogue grid, and detail content with dimensions and purchase-status language visible without opening 3D.

- [ ] **Step 4: Run tests to verify they pass**

  Run: `npm test -- --run src/data/pieces.test.ts src/components/PieceCard.test.tsx`

  Expected: PASS.

### Task 3: Implement the 3D, AR fallback, onboarding, and narration layer

**Files:**
- Create: `src/components/ModelViewer.tsx`, `src/components/AudioNarration.tsx`, `src/components/OnboardingGuide.tsx`
- Modify: `src/pages/PiecePage.tsx`, `src/styles/components.css`
- Create: `src/components/ModelViewer.test.tsx`, `src/components/AudioNarration.test.tsx`
- Create: `public/media/posters/`, `public/media/models/`, `public/media/audio/`

**Interfaces:**
- `ModelViewer({ piece }: { piece: Piece })` renders a poster-first viewer, on-demand GLB loading, AR action when available, dimensions, loading state, and non-blocking fallback/error state.
- `AudioNarration({ audios }: { audios: AudioNarration[] })` renders language controls, transcript, and independent playback state.
- `OnboardingGuide({ storageKey }: { storageKey: string })` shows a dismissible three-step guide and remembers dismissal locally.

- [ ] **Step 1: Write failing viewer and narration tests**

  Assert the viewer exposes the dimensions and fallback message, does not require AR to show product information, and renders transcript text for each available narration. Assert the onboarding guide can be dismissed and does not reappear after the stored dismissal flag is present.

- [ ] **Step 2: Run tests to verify they fail**

  Run: `npm test -- --run src/components/ModelViewer.test.tsx src/components/AudioNarration.test.tsx`

  Expected: FAIL because the components do not exist.

- [ ] **Step 3: Implement the progressive media experience**

  Register `@google/model-viewer` once, set `loading="lazy"`, use each piece poster before model readiness, and keep the 3D element out of the initial catalogue render. Add AR capability messaging without assuming that every browser supports it. Add audio controls with transcript and media-error messaging. Include optimized placeholder poster assets so the UI remains complete even before final scans are supplied.

- [ ] **Step 4: Run tests and build to verify the media layer**

  Run: `npm test -- --run src/components/ModelViewer.test.tsx src/components/AudioNarration.test.tsx` and `npm run build`

  Expected: PASS and a production build in `dist/` with no TypeScript errors.

### Task 4: Implement no-login request flow and confirmation state

**Files:**
- Create: `src/services/requestService.ts`, `src/services/requestService.test.ts`
- Modify: `src/pages/RequestPage.tsx`, `src/pages/RequestConfirmationPage.tsx`, `src/pages/PiecePage.tsx`
- Create: `src/components/RequestForm.tsx`, `src/components/RequestForm.test.tsx`

**Interfaces:**
- `RequestInput`: `{ pieceId: string, name: string, contact: string, quantity: number, message?: string }`.
- `RequestRecord`: `RequestInput & { referenceCode: string, createdAt: string, status: 'received' }`.
- `validateRequest(input: RequestInput): Record<string, string>` returns field errors without side effects.
- `submitRequest(input: RequestInput): RequestRecord` validates, generates a `Q3D-XXXXXX` reference code, and stores the record under a namespaced localStorage key.
- `RequestForm` consumes a `Piece` and calls `onSubmitted(record: RequestRecord)`.

- [ ] **Step 1: Write failing service and form tests**

  Assert blank name/contact, non-positive quantity, and unknown piece IDs are rejected; assert valid submission creates a six-character reference code, stores one record, and renders confirmation copy. Assert a second click for the same valid form does not create duplicate records during the same interaction.

- [ ] **Step 2: Run tests to verify they fail**

  Run: `npm test -- --run src/services/requestService.test.ts src/components/RequestForm.test.tsx`

  Expected: FAIL because the request boundary and form do not exist.

- [ ] **Step 3: Implement the local prototype request boundary**

  Keep the storage adapter behind `requestService.ts` so a future API or WhatsApp/email handoff replaces one module. Show explicit copy that the request is not a confirmed payment or stock reservation. Disable the submit action while processing and route successful submissions to the confirmation page.

- [ ] **Step 4: Run tests and verify the complete request flow**

  Run: `npm test -- --run src/services/requestService.test.ts src/components/RequestForm.test.tsx src/App.test.tsx`

  Expected: PASS, including direct navigation to the confirmation route with a valid reference code.

### Task 5: Apply visual polish, accessibility, and performance safeguards

**Files:**
- Modify: `src/styles/tokens.css`, `src/styles/global.css`, `src/styles/components.css`
- Modify: `src/components/*.tsx`, `src/pages/*.tsx`
- Create: `src/accessibility.test.tsx`

**Interfaces:**
- All public components must expose accessible names, visible focus, semantic headings, and responsive states without changing the route contracts.

- [ ] **Step 1: Write failing accessibility and performance assertions**

  Assert the public pages have one primary heading, buttons/links have accessible names, images have alt text, the viewer has a poster/loading state, and the reduced-motion media query disables nonessential transitions.

- [ ] **Step 2: Run the assertions to verify they fail where applicable**

  Run: `npm test -- --run src/accessibility.test.tsx`

  Expected: FAIL for any missing semantic label, alt text, or state discovered during the test.

- [ ] **Step 3: Implement the visual system and safeguards**

  Use a warm clay/earth palette with high-contrast text, fluid spacing, mobile-first grids, visible focus rings, reduced-motion behavior, lazy image loading, and clear media error states. Keep the design focused on the piece and the cultural story rather than decorative effects.

- [ ] **Step 4: Run tests and build**

  Run: `npm test -- --run` and `npm run build`

  Expected: all tests pass and the production build completes without warnings that indicate broken routes or missing imports.

### Task 6: Verify direct-link deployment and document handoff

**Files:**
- Create: `README.md`, `public/_redirects` or equivalent host route-fallback configuration
- Modify: `vite.config.ts`, `package.json` if required by the selected host
- Create: `e2e/direct-links.spec.ts` if a browser test runner is available

**Interfaces:**
- Production build must serve `/`, `/catalogo`, `/pieza/vasija-andina`, and `/solicitud/vasija-andina` directly.
- README documents `npm install`, `npm run dev`, `npm test`, `npm run build`, asset replacement, and the deployment command/configuration.

- [ ] **Step 1: Add route fallback configuration and deployment instructions**

  Configure the selected static host so direct requests to client-side routes return the application entry point. Document the hosting URL placeholder and the exact environment assumptions; do not put credentials in the repository.

- [ ] **Step 2: Run the production build and local preview**

  Run: `npm run build` then `npm run preview -- --host 127.0.0.1`

  Expected: the preview starts successfully and the four direct paths render the corresponding screens after refresh.

- [ ] **Step 3: Run the browser smoke check**

  Verify on desktop and a narrow mobile viewport: home → catalogue → piece → viewer fallback/3D → narration → request → confirmation. Verify a non-AR path still exposes dimensions and the request flow remains available.

- [ ] **Step 4: Record the final deployment result**

  Publish the built app to the available static-friendly host if credentials/access are present. Record the final public HTTPS URL in the handoff and state clearly if deployment is blocked by missing hosting credentials.

## Execution Notes

The workspace is not currently a Git repository, so commit checkpoints cannot be created until version control is initialized. The implementation can still proceed locally and the plan's test/build gates remain mandatory. The first implementation pass should use representative local content; final authorized photographs, scans, audio, and workshop contacts can be swapped through `src/data/pieces.ts` and `public/media/` without changing the route or component contracts.

# Quinua 3D MVP

## Purpose

Create a public, link-accessible MVP for presenting and requesting traditional Quinua pottery. The first version must work without account creation or login so an evaluator or visitor can open the link immediately and explore the experience.

## Agreed outcome

The prototype will be a functional public catalogue rather than a private demo. It will prioritize the thesis validation journey: discover a piece, understand its cultural and physical characteristics, inspect it in 3D when available, try augmented reality when supported, and submit a basic purchase request.

There will be no user registration, password, checkout gateway, or automatic payment confirmation in this first version. A request will be recorded locally or submitted through the configured contact channel, and payment will remain a manual future-stage operation.

## Scope of the first release

### Public experience

- Landing page explaining Quinua 3D and providing a clear call to explore the catalogue.
- Catalogue with up to ten authorized pieces.
- Search or simple category filtering when the catalogue contains enough pieces to justify it.
- Product detail page with name, workshop, authoring/authorization note, photos, dimensions, material, availability, price reference, and cultural description.
- Interactive 3D viewer using optimized GLB assets, loaded on demand.
- Optional augmented-reality action when the device/browser supports it, with a visible fallback message and complete 3D/2D experience when it does not.
- Audio controls for Quechua, Spanish, and English where recordings exist, each paired with readable transcription.
- Workshop information with map link and contact information.
- Basic order-request form without registration: name, contact method, selected piece, quantity, and optional message.
- Confirmation state after submission, with a reference code shown to the visitor.
- Short three-step onboarding for rotating, zooming, and activating AR.

### Deferred

- User accounts and profiles.
- Automated payment processing or verification through Yape/Plin APIs.
- Shipping-rate calculation and logistics management.
- Multi-vendor permissions and a full administrative back office.
- Analytics dashboards, reviews, wishlists, and social login.

## Recommended technical shape

Use a static-first web application with a small data layer. The public catalogue, text, and media references can be delivered from the frontend so the initial page remains fast and available through a direct deployment URL. The request form will use a single server-side endpoint or managed form endpoint only if persistent submission is required; otherwise it will provide a controlled contact handoff for the first demonstrable release.

The UI will be component-based and responsive. The 3D layer will use `<model-viewer>` with GLB files, lazy loading, a poster image, and a fallback card. The media directory will keep original assets separate from optimized distribution copies. The implementation must preserve the logical separation described in the thesis between interface, business rules, and media assets, even if the first deployment uses a lightweight backend service.

## Navigation

1. `/` — introduction, value proposition, featured pieces, and entry to the catalogue.
2. `/catalogo` — collection grid with lightweight cards.
3. `/pieza/<id>` — full piece detail, 3D/AR, cultural content, workshop, and request action.
4. `/solicitud/<id>` — no-login request form.
5. `/solicitud/confirmada` — confirmation and reference code.

The user must be able to reach a complete piece detail page from the home page in no more than two interactions.

## Performance and quality targets

- Do not download all 3D models on the catalogue page.
- Use responsive WebP/AVIF images and compressed audio.
- Keep the initial catalogue view usable before 3D assets finish loading.
- Provide a poster image and loading state for every 3D viewer.
- Make dimensions visible as text even when AR is unavailable.
- Respect reduced-motion preferences and maintain keyboard-visible focus.
- Validate form input in the browser and on the receiving endpoint.
- Never treat an uploaded payment screenshot as proof of payment.
- Avoid exposing private keys or service credentials in public frontend code.
- Handle failed media, unavailable AR, and failed request submission with clear user-facing messages.

## Content and data assumptions

The first release will use a small, curated set of authorized pieces. Each piece will have stable identifiers and a content record containing dimensions, media paths, language variants, availability, and authorization metadata. A piece can be marked as a reference model instead of the exact physical unit available for sale.

The initial prototype may use representative content and simulated request handling, but the interface must visibly distinguish reference information from confirmed availability and must not imply that a payment has been completed.

## Validation

The release will be checked on desktop and mobile layouts, at least one AR-compatible configuration, and one non-compatible configuration. The functional check will cover catalogue navigation, 3D loading, AR fallback, audio/transcript controls, map link, form validation, confirmation state, refresh/deep-link behavior, and failure states. The prototype will be considered ready when a visitor can open the public link without credentials and complete the full explore-to-request journey.

## Deployment

The app will be built as a production web bundle and published to a static-friendly hosting service that provides a shareable HTTPS URL and supports client-side routes. The deployment configuration must include route fallback so direct visits to `/catalogo` and `/pieza/<id>` work without first opening the home page. A custom domain can be added later without changing the public flow.

## Open decision for implementation

Before implementation, confirm whether the first request form should only show a simulated confirmation for thesis testing, or actually send the request to a contact destination such as WhatsApp or email. The rest of the public experience is fixed by this specification.

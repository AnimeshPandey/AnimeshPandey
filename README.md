<!-- Text between the marker comments is rewritten every morning by .github/workflows/update-readme.yml. -->

# Animesh Pandey

Senior frontend engineer in Bangalore. Since 2019 I've built interfaces that have to hold up under real data: marketing-measurement dashboards, a microfrontend platform with 50k+ daily users, and agentic AI products. When a bug teaches me something, it becomes a case in [The Frontend Casebook](https://frontendcasebook.com), with a demo you can break and then fix.

## Today's bug

<!-- symptom -->
> Adding 'use client' to a page made its JavaScript bundle much larger

<details>
<summary>What's going on?</summary>

Adding 'use client' to a Next.js page so one like button could use state turned the whole page into client code, shipping a markdown parser and a syntax highlighter to every reader. Moving the directive to the two interactive components kept the libraries on the server and cut client JavaScript from 125 KB to 5 KB.

Read the case and try both demos: **[Server vs Client Component Boundary](https://frontendcasebook.com/server-components-boundary/)**

</details>
<!-- /symptom -->

<sub>A different case each morning. Guess the cause before you open it.</sub>

## The shelf

<!-- shelf -->
<a href="https://frontendcasebook.com/cases/">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://github.com/AnimeshPandey/AnimeshPandey/raw/main/img/shelf-dark.svg">
<img src="https://github.com/AnimeshPandey/AnimeshPandey/raw/main/img/shelf-light.svg" width="480" alt="Bookshelf chart of Casebook topics. Performance 124, React 69, Accessibility 43, Network 39, CSS 36, JS &amp; TS 33, State 32, Testing 28, Tooling 21, AI UI 8, Motion 7, Security 7, UX 5.">
</picture></a>
<!-- /shelf -->

The Casebook has <!-- cases -->395<!-- /cases --> cases so far. A taller spine means more cases on that topic, and most cases sit on more than one shelf.

## What I make

- [The Frontend Casebook](https://frontendcasebook.com): interactive case studies on frontend craft, from tap-target sizing to React key identity. Each one reads at junior, mid or staff depth.
- [casebook-plugins](https://github.com/frontendcasebook/casebook-plugins): Claude Code plugins built from the cases: a frontend code review, a debugging coach, a lint hook, a mock system design interview and a report explainer. `casebook`, `casebook-interview` and `casebook-explain` are in Claude's plugin directory.
- npm tools from the cases, each finding linked to its case: [`@frontendcasebook/eslint-plugin`](https://www.npmjs.com/package/@frontendcasebook/eslint-plugin) (ESLint and Stylelint rules), [`@frontendcasebook/explain`](https://www.npmjs.com/package/@frontendcasebook/explain) (explains Lighthouse, axe, HAR, header, bundle and trace files), [`@frontendcasebook/vitest-env-audit`](https://www.npmjs.com/package/@frontendcasebook/vitest-env-audit) (finds the Vitest files that never needed a DOM), [`@frontendcasebook/layout-lint`](https://www.npmjs.com/package/@frontendcasebook/layout-lint) (layouts that break on worst-case data), [`@frontendcasebook/support-claims`](https://www.npmjs.com/package/@frontendcasebook/support-claims) (stale browser-support claims in docs), [`@frontendcasebook/truncated`](https://www.npmjs.com/package/@frontendcasebook/truncated) (full-text tooltips only for clipped labels) and [`@frontendcasebook/pr-shots`](https://www.npmjs.com/package/@frontendcasebook/pr-shots) (before and after screenshots for a pull request). All of them are on [frontendcasebook.com/open-source](https://frontendcasebook.com/open-source/).
- [frontend-design-mastery](https://github.com/AnimeshPandey/frontend-design-mastery): an open book on frontend system design, <!-- chapters -->190<!-- /chapters --> chapters of runnable TypeScript demos, challenges and interview mocks.
- [anmshpndy.com](https://anmshpndy.com): my portfolio. If you're hiring, the [60-second brief](https://anmshpndy.com/?brief=1) is the short version and the [resume](https://anmshpndy.com/resume.pdf) the long one.

## Latest

<!-- latest -->
**New on The Frontend Casebook**

- [The first search at the customer](https://frontendcasebook.com/the-first-search-at-the-customer/)
- [The Policy That Was Deleted](https://frontendcasebook.com/the-policy-that-was-deleted/)
- [Every Customer, Twice](https://frontendcasebook.com/every-customer-twice/)
- [The List That Preloaded Every Row You Scrolled Past](https://frontendcasebook.com/the-list-that-preloaded-every-row-you-scrolled-past/)
- [The Newer Address That Lost](https://frontendcasebook.com/the-newer-address-that-lost/)

**Writing**

- [Redesign 2026: before and after](https://anmshpndy.com/redesign-2026/)
- [Streaming Agent UI Without the Chatbot Clipart](https://anmshpndy.com/streaming-agent-ui-without-chatbot-clipart/)
- [Fundamentals of Functional JavaScript](https://anmshpndy.com/fundamentals-of-functional-javascript/)
<!-- /latest -->

## Work

- **Lifesight**, Senior Software Engineer (Dec 2025 to now). Frontend for the Unified Measurement OS: multi-touch attribution, the first-party Web SDK, the Shopify integration and agentic AI features. Cut CI validation from a 25-minute to a 7-minute median.
- **Tekion** (2021 to 2025). A microfrontend platform on Webpack Module Federation for 50k+ daily users, with 10+ modules each owned by its own team, and the shared component library.
- **Vassar Labs** (2019 to 2021). GovTech dashboards for Kerala-WRIS, the statewide water resource system.

<details>
<summary>Easter eggs on the portfolio</summary>

- Press <kbd>?</kbd> for the full list. On a phone, its buttons run them.
- Type <code>koi</code> and the pond spells my initials.
- Type <code>casey</code> and Casey walks by.
- Type <code>xray</code> to see the layout. <kbd>Esc</kbd> leaves.
- Type <code>hire</code> to jump to contact.
- Wait by the pond for paper boats, a dragonfly and Casey fishing.

</details>

Elsewhere: [frontendcasebook.com](https://frontendcasebook.com), [X](https://x.com/anmshpndy), [LinkedIn](https://www.linkedin.com/in/pandeyanimesh), the Casebook on [Instagram](https://www.instagram.com/frontendcasebook/), the [newsletter](https://frontendcasebook.com/links/) and the [portfolio source](https://github.com/AnimeshPandey/AnimeshPandey.github.io).

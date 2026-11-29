# Mobile quick wins — implemented

Completed by three parallel implementation agents with a follow-up style-guide synchronization pass, November 20, 2026.

- ProjectCard mobile description 16px, actions/statuses12px, linked action minimum44px high. Desktop rules unchanged.
- Intelligence and Axiom mobile narrative16px /28px line height. Special23px manifesto emphasis preserved.
- Mobile chapter labels, traits and disclosure indices11px. Section Eyebrow11px.
- Mobile story/project/nonpinned sector intro top gaps40px. Connections intro40px; desktop80px retained. Animation tracks excluded.
- Style guide imports production Heading, Eyebrow, Lead and ProjectCard. Removed blanket heading/paragraph specimen overrides; added real-class reading/disclosure/label references.

Validation: Biome check passed for all four changed TSX files; npx tsc --noEmit passed. Browser computed styles confirmed values above on homepage and guide at390×844, no horizontal overflow. Desktop1440×1000 retained56px homepage section headings,12px project descriptions,5px status text and14px disclosure paragraphs; those desktop readability issues remain intentionally outside this mobile batch. Guide display specimen now matches production112.32px at1440px width with upright green accent. Browser review caught and corrected chapter-label selector specificity.

![Mobile results](mobile-result.jpg)

Additional screenshots: [guide mobile](style-guide-mobile.jpg), [desktop homepage](projects-desktop.jpg), [desktop guide](style-guide-desktop.jpg).

Full legacy CSS lint was not run because the pre-existing compressed stylesheet has existing formatting debt; changes were reviewed in their scoped mobile declarations. No new tests for these presentation-only adjustments; browser verification and TypeScript checks were used.

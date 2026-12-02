# Proposed shared assets (`_shared/_proposed`)

**Status: PROPOSED (NET-NEW).** Assets that exist nowhere yet, not in the `tnlm-icon` font, not in `frontendweb_react_tnlm`, and not in `_shared/icons/` or `_shared/media/`. They are not registered: no `ds.json` → `icons[]` entry and no `icons.json` row. Promotion is a separate follow-up on the design owner's instruction.

## `icon-thumbup.svg`

The thumbs-up pair of the `thumbdown` glyph. The `tnlm-icon` font has `thumbdown`, which LeadManager and OneBid use, but no thumbs-up. The LeadManager feedback dialog uses the coloured emoji `img-emojis-thumbs-up` instead, which is not a line icon.

It is `_shared/icons/icon-thumbdown.svg` flipped vertically: every y coordinate becomes `24 - y`. The two match on the 24 × 24 grid, in stroke weight and in corners, and use the same `currentColor` fill. Requested by the design owner (Dec 2026) for the "This news is useful" button on the F-384 news cards.

**Until the font has it:** atlas carries it as the image token `asset-icon-thumbup-24x24`, because the design-creation agent reads token names, not icon files. A page draws the token as a mask, so it takes the text colour like a glyph:

```css
.icon-thumbup { display: inline-block; width: 1em; height: 1em; background-color: currentColor;
                -webkit-mask: var(--asset-icon-thumbup-24x24) center / contain no-repeat;
                        mask: var(--asset-icon-thumbup-24x24) center / contain no-repeat; }
```

Thumbs down stays the glyph, `<i class="tnlm-font thumbdown">`, at the same font-size.

**To make it a real glyph:**
1. Add this SVG to the IcoMoon project as `thumbup` and ship the font in `frontendweb_react_tnlm`.
2. Run `extract-icons.mjs` and then `npm run build:icons`. The glyph lands in `_shared/icons/` and, once the app renders it, in each DS's `assets/icons/`.
3. Delete this file, the `asset.icon` block in `design-system/atlas/tokens.json`, and this section.

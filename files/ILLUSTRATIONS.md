# Broad Reach illustration guide

How to draw a Broad Reach brand illustration, for people and for AI agents. Version 2, approved December 31, 2026.

- Approved set: 100 illustrations in 10 groups, each in two themes. Figma, page "Brand illustrations", section "Brand illustrations v2, simplified": https://www.figma.com/design/8fRzsEG9dJZGQbIIXzw9Bv/2026-Brand-Guidlines?node-id=144-223
- Version 1 (51 more detailed drawings) is kept as an archive. Do not copy its style for new work.
- Downloads: the Illustrations page of the Broad Reach brand hub.
- If this file and the approved set in Figma disagree, follow Figma.

## 1. The style in one line

One object as one solid shape, one detail inside it, one touch of yellow. Flat shapes, square corners, no outlines.

Models to match: Performance analytics, Package pricing, Location, Document and Global locations. If a drawing looks busier than those, remove shapes.

## 2. Colors

An illustration uses three colors and nothing else. Every shape plays one of four roles.

| Role | What it is for | Dark art, for light backgrounds | Light art, for dark backgrounds |
|---|---|---|---|
| Main (M) | The object itself | #005D69 | #A8D8DD |
| Backing (S) | The second shape: a lid, page, door or ground | #D9E6E8 | #248791 |
| Accent (Y) | The one thing to notice | #FFED50 | #FFED50 |
| Mark (K) | A check or symbol sitting on yellow | #005D69 | #005D69 |

Figma variables: color/teal/primary, color/teal/light, color/teal/overline-on-dark (#A8D8DD), color/teal/mid, color/yellow/brand.

The two themes are the same drawing. Only the colors change.

**Theme swap.** Yellow is hard to see on light teal. When a thin yellow detail sits directly on the main shape, swap Main and Backing in the light art only, so the yellow lands on mid teal. Main becomes #248791 and Backing becomes #A8D8DD. About half the set does this, including Package pricing, Returns and Quality assurance. Large yellow blocks, such as a parcel or a check badge, do not need it.

**Backgrounds.** Dark art goes on white. Light art goes on primary teal #005D69 or deep teal #00434C. Never put dark art on teal.

## 3. Shapes

- Square corners on boxes, buildings, vehicles, paper, screens, labels and bars. Rounded corners look too cute for this business.
- Keep a curve only where the real thing is round: wheels, pins, globes, magnifiers, clocks, award seals, umbrellas, alert badges.
- Lines have flat ends and sharp joins. Routes turn at right angles.
- No outlines or rings around shapes to separate them. Use the backing color or a gap.
- No shadows, gradients, transparency, textures or white fills. No small loose pieces around the object.
- No words or numbers. The symbols $ % ! ? and a check are fine.

## 4. Composition

- Draw on a 240 × 240 grid with a transparent background.
- The longest side of the artwork is 180 to 224 units. Leave at least 8 units clear on every side, ideally 12 or more, and center it by eye.
- Use as few shapes as you can: 2 to 5 for most, 4 on average. Merge parts of the object into one silhouette.
- Yellow covers a small part of the artwork, usually under a quarter.
- Center details in their shape and give them room. A symbol should have about as much space to the edge as to its nearest neighbor.
- Line thickness: 10 to 28 units, so it survives at small sizes. No thin lines.
- Everything sits straight. No tilted objects.

## 5. Reuse these parts

Use the approved drawing of a part before inventing a new one.

| Part | How it is drawn |
|---|---|
| Closed box | Main square 168 × 168 with a Backing lid 168 × 48 inside the top. Put the yellow symbol below the lid |
| Open box | Main body, Backing flaps leaning outward, yellow arrow or item |
| Pin | One solid Main pin with a yellow dot or symbol inside |
| Truck | One flat silhouette with a yellow detail |
| Building | One solid Main gable shape with a yellow detail |
| Document | Main page with a Backing folded corner, two Backing lines at most, one yellow detail |
| Speech bubble | One solid Main bubble with a yellow symbol |
| Done | Yellow circle with a check |
| Warning | Yellow triangle or symbol with ! |
| Canada | Maple leaf. Do not draw the map |
| USA | One star and three stripes. A star alone does not read as the USA |

## 6. Choose an idea people recognize

Name the object in two words before drawing. If you need a sentence to explain it, choose another object. Then show it to someone without the label, or look at it at 48 px.

Mistakes already made and fixed:

| It was meant to be | It looked like | Fix |
|---|---|---|
| A signature | A heartbeat line | Loose, looping handwriting |
| A flame | A crown | One teardrop flame with a single lick |
| A damaged parcel | An electrical warning | A jagged crack running the full height of the box |
| Canada | A shapeless blob | A pin with a maple leaf |
| A rising bar chart with a dot on top | The letter i | A trend arrow above the bars |
| A price tag | Fine, but the $ touched the edge | Smaller $, centered between the hole and the edge |
| The USA | Just a star | A star with three stripes |
| Abstract squares | Nothing in particular | A real object, such as a plug for integration |
| A shopping bag with a tall handle | A padlock | A wider bag with the handle cut into it |

## 7. Before and after pairs

Draw the same object twice.

- Before: the object in Backing, details in Main, with a yellow ! or ? circle.
- After: the object in Main, details in Backing, with a yellow check.

The "after" should be the bolder of the two.

## 8. What we tried and dropped

- Outlines around yellow dots, pins and paper.
- Rounded corners and rounded line ends.
- Detailed maps, warehouses and boxes in perspective. They were too hard to extend and used about 70 colors.
- Extra tones in one drawing, such as #EEF4F5 as a third teal.
- Many small parts (version 1). They were hard to read at small sizes.

## 9. Using them

- One illustration per slide, card or post.
- Do not recolor, outline, crop or add a shadow.
- Use them at 48 px or larger.
- Some topics come from website questions, not from a confirmed service: fragile, hazardous and temperature-sensitive goods, and insurance. Check that we offer it before promoting it.

## 10. Final check

1. One solid object, one detail, one yellow accent. Five shapes or fewer.
2. Only the three colors for that theme.
3. Square corners, flat line ends, no outlines.
4. Details centered, nothing touching an edge.
5. Clear on white and on primary teal.
6. Recognizable at 48 px without the label.
7. Looks like it belongs beside the approved set.
8. Approved by Hamy on the design team before it joins the set.

## 11. Example

Returns, written with role letters. Replace {M}, {S}, {Y} and {K} with the colors from section 2. This one uses the theme swap because the yellow arrow sits on the box.

```svg
<svg width="240" height="240" viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M36 36H204V204H36Z" fill="{M}"/>
  <path d="M36 36H204V84H36Z" fill="{S}"/>
  <path d="M96 176H164V132H108" stroke="{Y}" stroke-width="16"/>
  <path d="M112 102V162L68 132Z" fill="{Y}"/>
</svg>
```

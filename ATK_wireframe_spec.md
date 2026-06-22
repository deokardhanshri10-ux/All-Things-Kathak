# All Things Kathak (ATK) — Wireframe Specification

> ⚠️ **WIREFRAME DOCUMENT — LOW FIDELITY ONLY**
> This is a structural blueprint for vibe-coding purposes.
> - **Colors:** Black, white, and grey only — no color
> - **Typography:** System fonts or placeholder font labels only
> - **Images:** Grey placeholder boxes with label text (e.g. `[IMAGE]`, `[POSTER]`, `[VIDEO EMBED]`)
> - **Text:** All body copy is dummy/lorem placeholder text unless marked as **[REAL COPY]**
> - **No visual styling, gradients, shadows, or icons beyond basic UI indicators**

---

## Global Components (Present on Every Page)

### NAVBAR
```
+------------------------------------------------------------------+
| LOGO — ATK                [Research] [Conversations] [Archives]  |
|                           [Events] [Performances] [Book a Session]|
+------------------------------------------------------------------+
```
- Fixed to top, full-width
- Logo left-aligned
- Nav links right-aligned
- Active page underlined or highlighted in grey
- Mobile: Hamburger menu collapses nav links

---

### FOOTER
```
+------------------------------------------------------------------+
|  ATK — All Things Kathak                                         |
|                                                                  |
|  [Research] [Conversations] [Archives]                           |
|  [Events] [Performances] [Book a Session]                        |
|                                                                  |
|  Follow us: [Instagram] [YouTube] [LinkedIn]                     |
|                                                                  |
|  © 2025 All Things Kathak. All rights reserved.                  |
+------------------------------------------------------------------+
```
- Full-width, bottom of every page
- Two columns: branding left, nav links right
- Social media links as text labels or simple text icons

---

## PAGE 1 — Home / Landing Page

> This page serves as both the homepage and the about page.

---

### SECTION 1 — Hero
```
+------------------------------------------------------------------+
|  [NAVBAR]                                                        |
+------------------------------------------------------------------+
|                                                                  |
|  [FULL WIDTH IMAGE PLACEHOLDER — greyed out, 80vh]              |
|                                                                  |
|  Headline: "All Things Kathak"                          [REAL COPY]
|  Subheading: "A research and archival platform dedicated         |
|               to the living tradition of Kathak."       [REAL COPY]
|                                                                  |
|  [ EXPLORE OUR INITIATIVES → ]   ← CTA Button                   |
|                                                                  |
+------------------------------------------------------------------+
```
- Hero image: full-width greyed placeholder box
- Headline and subheading overlaid or below hero
- CTA button scrolls down to the Initiatives section

---

### SECTION 2 — About ATK
```
+------------------------------------------------------------------+
|  About All Things Kathak                                         |
|                                                                  |
|  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        |
|  Quisque vehicula sapien nec enim tincidunt, vel facilisis       |
|  tortor vulputate. Sed tincidunt ligula in dui fermentum.        |
|                                                                  |
|  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        |
|  Nulla facilisi. Proin in est at augue fermentum faucibus.       |
+------------------------------------------------------------------+
```
- Text-only block, centred or left-aligned
- 2–3 short paragraphs of dummy text

---

### SECTION 3 — Our Initiatives
```
+------------------------------------------------------------------+
|  Our Initiatives                          ← Section heading      |
|                                                                  |
|  +------------------+  +------------------+  +------------------+|
|  |                  |  |                  |  |                  ||
|  |   RESEARCH       |  |  CONVERSATIONS   |  |   ARCHIVES       ||
|  |                  |  |                  |  |                  ||
|  |  Lorem ipsum     |  |  Lorem ipsum     |  |  Lorem ipsum     ||
|  |  dolor sit amet  |  |  dolor sit amet  |  |  dolor sit amet  ||
|  |                  |  |                  |  |                  ||
|  | [Learn More →]   |  | [Learn More →]   |  | [Learn More →]   ||
|  +------------------+  +------------------+  +------------------+|
+------------------------------------------------------------------+
```
- 3 equal-width cards in a row
- Each card: title (bold), 2-line description, link button
- Cards link to their respective pages

---

### SECTION 4 — About the Founder
```
+------------------------------------------------------------------+
|  Meet the Founder                         ← Section heading      |
|                                                                  |
|  [IMAGE PLACEHOLDER]     Founder Name                [REAL COPY] |
|  (Square, greyed)        Lorem ipsum dolor sit amet,             |
|                          consectetur adipiscing elit.            |
|                          Quisque in sapien ac eros semper        |
|                          sodales. Integer facilisis nulla        |
|                          at dui feugiat aliquet.                 |
|                                                                  |
|                          Lorem ipsum dolor sit amet.             |
+------------------------------------------------------------------+
```
- Two-column layout: image left, text right
- Image: greyed placeholder square/circle

---

### SECTION 5 — Community Testimonials
```
+------------------------------------------------------------------+
|  What the Community Says                  ← Section heading      |
|                                                                  |
|  +----------------------+  +----------------------+              |
|  | "Lorem ipsum dolor   |  | "Lorem ipsum dolor   |             |
|  |  sit amet, conse-    |  |  sit amet, conse-    |             |
|  |  ctetur adipiscing." |  |  ctetur adipiscing." |             |
|  |                      |  |                      |             |
|  |  — Name, Title       |  |  — Name, Title       |             |
|  +----------------------+  +----------------------+              |
|                                                                  |
|  +----------------------+  +----------------------+              |
|  | "Lorem ipsum dolor   |  | "Lorem ipsum dolor   |             |
|  |  sit amet..."        |  |  sit amet..."        |             |
|  |  — Name, Title       |  |  — Name, Title       |             |
|  +----------------------+  +----------------------+              |
+------------------------------------------------------------------+
```
- 2-column grid of quote cards
- Each card: quote text, dash, name and title

---

### SECTION 6 — Trusted By
```
+------------------------------------------------------------------+
|  Trusted By                               ← Section heading      |
|                                                                  |
|  [LOGO]   [LOGO]   [LOGO]   [LOGO]   [LOGO]                     |
|  (Grey placeholder boxes in a horizontal row)                    |
+------------------------------------------------------------------+
```
- Single horizontal row of greyed-out logo placeholders
- Label each: `[PARTNER LOGO]`

---

### FOOTER
*(See Global Components)*

---

## PAGE 2 — Research

---

### SECTION 1 — Hero / Intro
```
+------------------------------------------------------------------+
|  [NAVBAR]                                                        |
+------------------------------------------------------------------+
|                                                                  |
|  Research                                            [REAL COPY] |
|                                                                  |
|  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        |
|  The idea behind research at ATK stems from a commitment to      |
|  documenting, questioning, and expanding the boundaries of       |
|  Kathak scholarship.                                             |
|                                                                  |
|  Lorem ipsum dolor sit amet, nulla facilisi. Proin in est        |
|  at augue fermentum faucibus. Sed ac lorem et augue tincidunt.  |
+------------------------------------------------------------------+
```
- Full-width text section
- Heading, 2–3 paragraphs about the idea and thought process behind research

---

### SECTION 2 — Kathak in Bombay Cinema
```
+------------------------------------------------------------------+
|  Kathak in Bombay Cinema                  ← Sub-heading          |
|                                                                  |
|  [IMAGE PLACEHOLDER]     Lorem ipsum dolor sit amet,             |
|  (Wide, greyed)          consectetur adipiscing elit.            |
|                          Quisque in sapien ac eros semper.       |
|                          Integer facilisis nulla at dui          |
|                          feugiat aliquet. Vestibulum ante        |
|                          ipsum primis in faucibus.               |
|                                                                  |
|                          [ Read More → ]                         |
+------------------------------------------------------------------+
```
- Two-column: image left, text + CTA right
- Topic-specific research entry

---

### SECTION 3 — Guest Speakers on ATK
```
+------------------------------------------------------------------+
|  Guest Speakers on ATK                    ← Sub-heading          |
|                                                                  |
|  +-------------------+  +-------------------+  +---------------+ |
|  | [IMG PLACEHOLDER] |  | [IMG PLACEHOLDER] |  |[IMG PLCHOLDR] | |
|  | Speaker Name      |  | Speaker Name      |  | Speaker Name  | |
|  | Title / Domain    |  | Title / Domain    |  | Title / Domain| |
|  | Lorem ipsum short |  | Lorem ipsum short |  | Lorem short   | |
|  +-------------------+  +-------------------+  +---------------+ |
+------------------------------------------------------------------+
```
- 3-column speaker cards
- Each card: greyed image, name, title, short bio line

---

### SECTION 4 — Past Research Talks
```
+------------------------------------------------------------------+
|  Past Research Talks                      ← Sub-heading          |
|                                                                  |
|  +----------------------------------------------------------+    |
|  | Talk Title — Lorem Ipsum                    [Date]       |    |
|  | Short description lorem ipsum dolor sit amet.            |    |
|  | [Watch Recording →]                                      |    |
|  +----------------------------------------------------------+    |
|                                                                  |
|  +----------------------------------------------------------+    |
|  | Talk Title — Lorem Ipsum                    [Date]       |    |
|  | Short description lorem ipsum dolor sit amet.            |    |
|  | [Watch Recording →]                                      |    |
|  +----------------------------------------------------------+    |
|                                                                  |
|  (Repeat pattern for all past talks)                             |
+------------------------------------------------------------------+
```
- Stacked list/card layout
- Each entry: title, date, short description, link

---

### FOOTER
*(See Global Components)*

---

## PAGE 3 — Conversations

---

### MODAL — Pop-Up (Appears on page load)
```
+------------------------------------------------------------------+
|  +--------------------------------------------------------+      |
|  |  ✕ Close                                               |      |
|  |                                                        |      |
|  |  Upcoming Townhall                         [REAL COPY] |      |
|  |                                                        |      |
|  |  Lorem ipsum dolor sit amet — Date, Time, Platform    |      |
|  |                                                        |      |
|  |  [ Register Now → ]                                    |      |
|  +--------------------------------------------------------+      |
+------------------------------------------------------------------+
```
- Centred modal overlay, greyed background
- Close (✕) button top-right
- Upcoming townhall details + registration CTA

---

### SECTION 1 — What is Kathak Townhall?
```
+------------------------------------------------------------------+
|  [NAVBAR]                                                        |
+------------------------------------------------------------------+
|                                                                  |
|  What is the Kathak Townhall?             ← Section heading      |
|                                                                  |
|  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        |
|  Quisque vehicula sapien nec enim tincidunt, vel facilisis       |
|  tortor vulputate.                                               |
|                                                                  |
|  Lorem ipsum dolor sit amet, consectetur. Proin in est at        |
|  augue fermentum faucibus. Sed ac lorem et augue tincidunt.     |
+------------------------------------------------------------------+
```

---

### SECTION 2 — Recent Townhall + Registration
```
+------------------------------------------------------------------+
|  Recent Townhall                          ← Sub-heading          |
|                                                                  |
|  [POSTER / IMAGE PLACEHOLDER — wide]                             |
|                                                                  |
|  Townhall Title / Theme                            [Date]        |
|  Lorem ipsum dolor sit amet, short description.                  |
|                                                                  |
|  [ Register for Next Session → ]                                 |
+------------------------------------------------------------------+
```

---

### SECTION 3 — Past Townhall Posters
```
+------------------------------------------------------------------+
|  Past Townhalls                           ← Sub-heading          |
|                                                                  |
|  +------------------+  +------------------+  +------------------+|
|  |                  |  |                  |  |                  ||
|  | [POSTER 1]       |  | [POSTER 2]       |  | [POSTER 3]       ||
|  | Grey placeholder |  | Grey placeholder |  | Grey placeholder ||
|  | Townhall Name    |  | Townhall Name    |  | Townhall Name    ||
|  | Date             |  | Date             |  | Date             ||
|  +------------------+  +------------------+  +------------------+|
|                                                                  |
|  (Repeat in rows for all past townhalls)                         |
+------------------------------------------------------------------+
```
- Grid of poster thumbnails (3 columns)
- **On click → Poster Detail Overlay:**

```
  +-----------------------------------------------------+
  | ✕ Close                                             |
  |                                                     |
  | [POSTER IMAGE PLACEHOLDER — large]                  |
  |                                                     |
  | Townhall Name / Theme                               |
  | Date                                                |
  |                                                     |
  | Summary: Lorem ipsum dolor sit amet, consectetur.  |
  | Quisque vehicula sapien nec enim tincidunt.         |
  |                                                     |
  | Continue the Conversation:                          |
  | +-----------------------------------------------+  |
  | | [Text input — "Leave a comment..."]           |  |
  | | [ Submit ]                                    |  |
  | +-----------------------------------------------+  |
  |                                                     |
  | Comments (0)                                        |
  +-----------------------------------------------------+
```

---

### SECTION 4 — Past Conversations by Siddhi
```
+------------------------------------------------------------------+
|  Past Conversations                       ← Sub-heading          |
|                                                                  |
|  +----------------------------------------------------------+    |
|  | Conversation Title                          [Date]       |    |
|  | Platform / Format — Lorem ipsum short description.       |    |
|  | [View / Listen →]                                        |    |
|  +----------------------------------------------------------+    |
|                                                                  |
|  (Repeat for all past conversations)                             |
+------------------------------------------------------------------+
```
- Stacked list of past 1-on-1 or public conversations
- Each row: title, date, short description, link

---

### FOOTER
*(See Global Components)*

---

## PAGE 4 — Archives

---

### SECTION 1 — What Are the Archives?
```
+------------------------------------------------------------------+
|  [NAVBAR]                                                        |
+------------------------------------------------------------------+
|                                                                  |
|  Archives                                            [REAL COPY] |
|                                                                  |
|  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        |
|  The ATK archives are a living repository of Kathak history,     |
|  documentation, and memory.                                      |
|                                                                  |
|  Lorem ipsum dolor sit amet. Nulla facilisi. Proin in est.       |
|                                                                  |
|  [ Be Part of Our Archive → ]   ← CTA Button                    |
+------------------------------------------------------------------+
```

---

### SECTION 2 — Archival Interviews
```
+------------------------------------------------------------------+
|  Archival Interviews                      ← Sub-heading          |
|                                                                  |
|  +------------------+  +------------------+  +------------------+|
|  | [VIDEO THUMBNAIL]|  | [VIDEO THUMBNAIL]|  | [VIDEO THUMBNAIL]||
|  | Interview Title  |  | Interview Title  |  | Interview Title  ||
|  | Name, Date       |  | Name, Date       |  | Name, Date       ||
|  | Short desc.      |  | Short desc.      |  | Short desc.      ||
|  | [Watch →]        |  | [Watch →]        |  | [Watch →]        ||
|  +------------------+  +------------------+  +------------------+|
|                                                                  |
|  (Note: Videos link out to YouTube)                              |
+------------------------------------------------------------------+
```
- 3-column grid of greyed thumbnail cards
- Each: thumbnail placeholder, title, name, date, short description, link

---

### SECTION 3 — Archival Videos
```
+------------------------------------------------------------------+
|  Archival Videos                          ← Sub-heading          |
|                                                                  |
|  +------------------+  +------------------+  +------------------+|
|  | [VIDEO THUMBNAIL]|  | [VIDEO THUMBNAIL]|  | [VIDEO THUMBNAIL]||
|  | Video Title      |  | Video Title      |  | Video Title      ||
|  | Date             |  | Date             |  | Date             ||
|  | Short desc.      |  | Short desc.      |  | Short desc.      ||
|  | [Watch →]        |  | [Watch →]        |  | [Watch →]        ||
|  +------------------+  +------------------+  +------------------+|
|                                                                  |
|  (Note: Videos link out to YouTube)                              |
+------------------------------------------------------------------+
```
- Same card pattern as interviews, kept as a separate section below

---

### FOOTER
*(See Global Components)*

---

## PAGE 5 — Events

---

### SECTION 1 — Events This Month
```
+------------------------------------------------------------------+
|  [NAVBAR]                                                        |
+------------------------------------------------------------------+
|                                                                  |
|  Events                                              [REAL COPY] |
|                                                                  |
|  [ June 2025 ▾ ]   ← Month selector / filter (dropdown)         |
|                                                                  |
|  +----------------------------------------------------------+    |
|  | [EVENT IMAGE — greyed placeholder]                       |    |
|  |                                                          |    |
|  | Event Title                                 [Date]       |    |
|  | Short description — Lorem ipsum dolor sit amet.          |    |
|  | [View Details →]                                         |    |
|  +----------------------------------------------------------+    |
|                                                                  |
|  +----------------------------------------------------------+    |
|  | [EVENT IMAGE — greyed placeholder]                       |    |
|  |                                                          |    |
|  | Event Title                                 [Date]       |    |
|  | Short description — Lorem ipsum dolor sit amet.          |    |
|  | [View Details →]                                         |    |
|  +----------------------------------------------------------+    |
|                                                                  |
|  (Repeat for all events in the selected month)                   |
+------------------------------------------------------------------+
```

### EVENT DETAIL — Overlay / Expanded Card (on click)
```
+-----------------------------------------------------+
| ✕ Close                                             |
|                                                     |
| [EVENT IMAGE PLACEHOLDER — large]                   |
|                                                     |
| Event Title                                         |
|                                                     |
| Date:     DD Month YYYY                             |
| Time:     00:00 AM / PM                             |
| Venue:    Lorem Ipsum Location                      |
|                                                     |
| About this Event:                                   |
| Lorem ipsum dolor sit amet, consectetur adipiscing  |
| elit. Quisque vehicula sapien nec enim tincidunt.   |
|                                                     |
| [ Register / Get Tickets → ]   ← External link     |
+-----------------------------------------------------+
```

---

### FOOTER
*(See Global Components)*

---

## PAGE 6 — Performances

---

### SECTION 1 — Hero / Class Overview
```
+------------------------------------------------------------------+
|  [NAVBAR]                                                        |
+------------------------------------------------------------------+
|                                                                  |
|  [FULL WIDTH IMAGE PLACEHOLDER — greyed, 60vh]                   |
|                                                                  |
|  Classes & Performances                              [REAL COPY] |
|  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        |
|                                                                  |
+------------------------------------------------------------------+
```

---

### SECTION 2 — Class Details
```
+------------------------------------------------------------------+
|  About the Classes                        ← Sub-heading          |
|                                                                  |
|  +-------------------------+   +-----------------------------+   |
|  | [IMAGE PLACEHOLDER]     |   | Class Name / Level          |  |
|  | (greyed square)         |   |                             |  |
|  |                         |   | Lorem ipsum dolor sit amet, |  |
|  |                         |   | consectetur adipiscing. Sed |  |
|  |                         |   | ac lorem et augue.          |  |
|  |                         |   |                             |  |
|  |                         |   | Schedule: Day, Time         |  |
|  |                         |   | Location: Lorem Ipsum       |  |
|  |                         |   | Level: Beginner / All       |  |
|  +-------------------------+   +-----------------------------+   |
|                                                                  |
|  (Repeat for each class type if multiple)                        |
+------------------------------------------------------------------+
```

---

### SECTION 3 — Actions / Downloads
```
+------------------------------------------------------------------+
|  +----------------------------+  +-----------------------------+ |
|  | [ Enroll in Waitlist → ]   |  | [ Download Schedule & Fees ]| |
|  +----------------------------+  +-----------------------------+ |
+------------------------------------------------------------------+
```
- Two side-by-side buttons, full-width on mobile
- Download button triggers a PDF download

---

### SECTION 4 — Student Testimonials
```
+------------------------------------------------------------------+
|  What Students Say                        ← Section heading      |
|                                                                  |
|  +----------------------+  +----------------------+              |
|  | [IMG] Student Name   |  | [IMG] Student Name   |             |
|  |                      |  |                      |             |
|  | "Lorem ipsum dolor   |  | "Lorem ipsum dolor   |             |
|  |  sit amet, conse-    |  |  sit amet, conse-    |             |
|  |  ctetur adipiscing." |  |  ctetur adipiscing." |             |
|  +----------------------+  +----------------------+              |
|                                                                  |
|  (Repeat in rows as needed)                                      |
+------------------------------------------------------------------+
```
- 2-column quote cards with small greyed avatar image

---

### FOOTER
*(See Global Components)*

---

## PAGE 7 — Book a Session

---

### SECTION 1 — 1-on-1 Consultations
```
+------------------------------------------------------------------+
|  [NAVBAR]                                                        |
+------------------------------------------------------------------+
|                                                                  |
|  Book a Session                                      [REAL COPY] |
|  Lorem ipsum — short intro about what you can book.              |
|                                                                  |
+------------------------------------------------------------------+
|                                                                  |
|  1-on-1 Consultations                     ← Sub-heading          |
|                                                                  |
|  Lorem ipsum dolor sit amet, consectetur adipiscing elit.        |
|  Book and pay directly for a personal session.                   |
|                                                                  |
|  +----------------------------------------------------------+    |
|  |  [ CALENDLY EMBED PLACEHOLDER ]                          |    |
|  |  (Full-width greyed box — "Scheduling tool loads here")  |    |
|  +----------------------------------------------------------+    |
+------------------------------------------------------------------+
```

---

### SECTION 2 — Workshops & Lectures / Public Speaking
```
+------------------------------------------------------------------+
|  Workshops & Lectures / Public Speaking   ← Sub-heading          |
|                                                                  |
|  Lorem ipsum dolor sit amet — dance festivals, universities,     |
|  and institutes can book ATK for curated workshops or speaking   |
|  engagements.                                                    |
|                                                                  |
|  +----------------------------------------------------------+    |
|  | [Inquiry / Expression of Interest Form — Placeholder]    |    |
|  |                                                          |    |
|  | Name: [ _____________________ ]                          |    |
|  | Organisation: [ _____________ ]                          |    |
|  | Type of Engagement: [ _______ ]  (dropdown)             |    |
|  | Message: [ _________________ ]                           |    |
|  |                                                          |    |
|  | [ Submit Enquiry → ]                                     |    |
|  +----------------------------------------------------------+    |
+------------------------------------------------------------------+
```

---

### SECTION 3 — Paid Promotions
```
+------------------------------------------------------------------+
|  Paid Promotions                          ← Sub-heading          |
|                                                                  |
|  Lorem ipsum dolor sit amet — guidelines on tiered pricing for   |
|  marketing, reviews, and collaborations.                         |
|                                                                  |
|  +------------------+  +------------------+  +------------------+|
|  | Tier 1           |  | Tier 2           |  | Tier 3           ||
|  | Lorem ipsum      |  | Lorem ipsum      |  | Lorem ipsum      ||
|  | ₹ XXXX           |  | ₹ XXXX           |  | ₹ XXXX           ||
|  | · Feature 1      |  | · Feature 1      |  | · Feature 1      ||
|  | · Feature 2      |  | · Feature 2      |  | · Feature 2      ||
|  | [ Enquire ]      |  | [ Enquire ]      |  | [ Enquire ]      ||
|  +------------------+  +------------------+  +------------------+|
+------------------------------------------------------------------+
```
- 3-column pricing tier cards
- Each: tier name, short description, price placeholder, feature list, CTA

---

### SECTION 4 — Download Portfolio / Media Kit
```
+------------------------------------------------------------------+
|  Portfolio & Media Kit                    ← Sub-heading          |
|                                                                  |
|  Lorem ipsum — download our media kit for press, collaborations, |
|  and institutional enquiries.                                    |
|                                                                  |
|  [ ⬇ Download Portfolio / Media Kit ]   ← Prominent button       |
+------------------------------------------------------------------+
```
- This button should also appear in the footer as a persistent link
- Button triggers PDF download

---

### FOOTER
*(See Global Components)*

---

## Navigation Flow Summary

```
                        [ HOME ]
                           |
    +-----------+----------+----------+-----------+
    |           |          |          |           |
[Research] [Conversations] [Archives] [Events] [Performances]
                                                      |
                                               [Book a Session]
```

| From Page       | Can Navigate To                                                         |
|-----------------|-------------------------------------------------------------------------|
| Home            | All 6 inner pages via navbar + initiative cards                         |
| Research        | All pages via navbar                                                    |
| Conversations   | All pages via navbar; poster opens overlay (stays on page)              |
| Archives        | All pages via navbar                                                    |
| Events          | All pages via navbar; event opens overlay (stays on page)               |
| Performances    | Book a Session (waitlist CTA); all pages via navbar                     |
| Book a Session  | All pages via navbar                                                    |

---

## Interaction Notes for Wireframing

| Interaction              | Behaviour                                                          |
|--------------------------|--------------------------------------------------------------------|
| Navbar links             | Standard page navigation                                           |
| Conversations pop-up     | Appears on page load, closed by ✕ button                          |
| Past townhall poster     | Opens an overlay/modal with summary + comment box                  |
| Events card click        | Opens an overlay/modal with full event details                     |
| Explore Initiatives CTA  | Smooth scroll to Section 3 (Initiatives) on Home                  |
| Be Part of Archive CTA   | Opens a form or mailto link (TBD)                                  |
| Download buttons         | Trigger PDF file download                                          |
| Calendly embed           | Third-party embed (placeholder block in wireframe)                 |
| Waitlist enroll          | Form or external link (TBD)                                        |
| Month selector (Events)  | Dropdown to filter events by month                                 |

---

*End of Wireframe Specification — All Things Kathak (ATK)*
*Document prepared for low-fidelity vibe-coding purposes only.*

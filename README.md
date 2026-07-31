# Braze Creative Compass

A Figma plugin that validates your designs against **Braze** channel specifications and best practices. Select a channel, pick a layer (or scan the whole page), and get instant feedback on text length, image dimensions, aspect ratios, and accessibility.

**Version:** 1.0.0  
**Author:** Adam Stone  

> **Figma Community:** If **Braze Creative Compass** is published in the Figma Community, you can [run it directly from there](https://www.figma.com/community/plugins) (search for "**Braze Creative Compass**"). For internal distribution only, use the installation steps below.

---

## Quick Start

1. **Run** the **Braze Creative Compass** plugin in Figma.
2. **Select a validation profile** (default: **Braze Default**) and a **Braze channel** from the dropdowns.
3. **Validate:** Select a **text layer** or **image frame** in your file — the **Validation** tab updates instantly. Or click **Scan Page** to validate all Braze-related frames on the current page.

---

## Overview

Braze Creative Compass helps creative and UX teams:   

- **Validate in context** — Choose a Braze channel (Mobile Push, In-App, Content Cards, Email, Web Push, SMS, WhatsApp), then select a text or image layer in Figma to validate against that channel’s specs.
- **Scan entire pages** — Use **Scan Page** to detect frames named with Braze channel keywords, then validate all text and image descendants at once.
- **Check accessibility** — When both text and background colors are available, the plugin reports WCAG 2.0 color contrast (AA/AAA).
- **Customize validation rules** — Create custom profiles to adjust text limits, image specs, and layer name aliases to match your team's standards.
- **Reference specs and best practices** — Use the **Specifications** and **Best Practices** tabs for limits, image specs, and channel-specific guidance.

Supported channels are identified by frame names containing keywords (e.g. “mobile push”, “in-app”, “content card”, “email”, “web push”, “sms”, “whatsapp”). Keywords to use in frame names (for scanning) include: **"mobile push"**, **"in-app"**, **"content card"**, **"email"**, **"web push"**, **"sms"**, **"whatsapp"**. Validation runs against built-in Braze specs for each channel.

---

## Installation & Usage

### Installation

1. **Install** the plugin in Figma (e.g. via **Plugins** → **Development** → **Import plugin from manifest**, or your org’s plugin distribution).
2. **Run** “Braze Creative Compass” from the Figma menu.
3. **Select a Braze channel** from the dropdown (e.g. **Mobile Push Notifications**, **In-App Messages**).
4. **Validate a single layer:**
   - Select a **text layer** or a **frame/rectangle/component with an image fill** (or an inserted image node) in Figma.
   - The **Validation** tab updates with text limits, image aspect ratios, and (when applicable) color contrast.
5. **Validate a whole page:**
   - Click **Scan Page**. The plugin finds frames whose names match channel keywords, validates all text and image children, and shows results in the **Scan Results** tab. **Click a frame or item in the results** to quickly navigate to and select it in Figma.

### Screenshots & visuals

*Screenshots of the plugin UI (main panel, **Validation** tab, **Scan Results** tab, and a safe zone overlay example) can be added here to improve orientation and engagement.*

### Additional tabs

Beyond validation, the plugin offers several helpful reference tabs:

- **Specifications** — Full text and image specs for the selected channel.
- **Best Practices** — Channel-specific and general best practices and warnings.
- **About** — Version and credits.

---

## Profile Management & Customization

**Braze Creative Compass** includes a profile management system that allows you to customize validation rules, text limits, image specifications, and layer name aliases to match your team's standards or client requirements.

### Accessing Settings

Click the **⚙️ Settings** icon in the plugin header to open the **Profile Settings** modal.

### Default Profile

- **Braze Default** — The built-in profile with official Braze specifications (read-only).
- This profile serves as the baseline and cannot be modified.
- All validations use the selected profile's specifications.

### Creating Custom Profiles

1. Click **⚙️ Settings** → **Create New Profile**.
2. A new profile is created as a copy of the default profile.
3. Edit the profile name, text limits, image specs, and aliases as needed.
4. Click **Save Profile** to persist your changes, or **Cancel** to discard.

**Note:** New profiles are only saved when you click **Save Profile**. Clicking **Cancel** discards unsaved changes.

### Editing Profiles

1. Open **Settings** → Click **Edit** next to a custom profile.
2. Modify values in the editable tables:
   - **Profile Name** — Change the profile's display name.
   - **Layer Name Aliases** — Configure which layer names match each spec element (comma-separated, e.g., "title, header, h1").
   - **Text Limits** — Edit hard limits, recommended lengths, and notes for each text element.
   - **Image Specifications** — Edit aspect ratios, dimensions, file sizes, and notes for each image type.
3. Click **Save Profile** to persist changes.

### Profile Actions

- **Edit** — Modify a custom profile's specifications and aliases.
- **Duplicate** — Create a copy of any profile (including the default).
- **Delete** — Remove a custom profile (default profile cannot be deleted).
- **Set Default** — Switch the active profile used for validation.
- **Export** — Download a profile as a JSON file for sharing or backup.
- **Import** — Upload a JSON file to create a new profile from exported data.

### Customizing Layer Name Aliases

Layer name aliases control how the plugin matches Figma layer names to validation specs. For example, if your team uses "Hero Banner" instead of "Hero Image", you can add "herobanner" to the `herozimage` aliases.

**To edit aliases:**

1. Open **Settings** → **Edit** a custom profile.
2. In the **Layer Name Aliases** section, edit the comma-separated list for each spec element.
3. Example: Change `headline: title, header, h1` to `headline: title, header, h1, heading-text, main-title`.
4. Save the profile.

**Default aliases include:**
- `headline`: title, header, h1, h2, h3, heading
- `subheadline`: subhead, subheadline, subheader, subheading, description, intro, teaser, lead
- `bodytext`: body, paragraph, text, content, p, desc
- `button`: button, cta, btn, action, link
- `herozimage`: hero, mainimage, banner
- `headerimage`: logo, headerimg

### Profile Storage & Sync

- Profiles are stored using Figma's `clientStorage` API, which syncs across **Figma Desktop** and **Figma Web** via your Figma account.
- Profiles persist across plugin sessions.
- Export/import JSON files to share profiles with your team or back them up.

### Switching Profiles

- Use the **Validation Profile** dropdown (above the channel selector) to switch between profiles.
- The active profile is used for all validations (single-layer and **Scan Page**).
- Changes take effect immediately when switching profiles.

---

## Validations Overview

The plugin performs:

| Category | What is checked |
|----------|------------------|
| **Text** | Character count vs recommended and hard limits per element (e.g. title, body, CTA). |
| **Image** | Aspect ratio and (where applicable) dimensions/file size guidance vs selected layer/frame. |
| **SMS (SMS channel only)** | GSM-7 vs UCS-2 encoding and segment count based on character set. |
| **Accessibility** | WCAG 2.0 color contrast (AA/AAA) when text fill and background fill are available. |

Results are shown as **Success**, **Warning**, or **Error** (e.g. over recommended, over hard limit, or aspect ratio mismatch).

---

## Validations by Message Type (Channel)

Below is a breakdown of all validations, grouped by Braze channel (message type).

---

### 1. Mobile Push Notifications

**Description:** The Ephemeral Layer — push notifications for iOS and Android.

#### Text validation

| Element | Hard limit | Recommended | Notes |
|--------|------------|-------------|--------|
| iOS Title | 1 line (approx. 35–50 chars) | 30–40 | Critical for scanability; avoid truncation with ellipsis. |
| iOS Body | ~4 lines (150–160 chars) on Lock Screen | 120 | Front-load critical info; can reduce to 3 lines with visuals. |
| Android Title | 1 line | 30–40 | Full hook at a glance. |
| Android Body (Collapsed) | ~1 line (40–50 chars) | 40 | Truncates aggressively; first 40 chars are critical. |
| Android Body (Expanded) | ~8 lines (450 chars) | 200 | User must expand; brevity still recommended. |

#### Image validation

| Type | Aspect ratio | Dimensions / file size | Notes |
|------|--------------|------------------------|--------|
| iOS Rich Push | 2:1 | Rec. 1038×1038 px (renders 1038×519). &lt; 10 MB (hard), &lt; 500 KB (rec. for latency) | Large files risk timeout on slow networks. |
| Android Expanded Push | 2:1 | Rec. 1024×512 px. &lt; 500 KB | Optimize for 3G/4G. |

#### Channel-specific warnings

- Android Channels (Oreo+): Misclassifying can lead to users disabling all app notifications.
- Priority: Prefer “Default” (0); overuse of High/Max causes alert fatigue.

---

### 2. In-App Messages (IAM)

**Description:** The Visual Canvas — slideups, modals, fullscreen.

#### Text validation

| Element | Hard limit | Recommended | Notes |
|--------|------------|-------------|--------|
| Slideup Body Text | 140 chars | 140 | Brevity required; ~3 lines max. |
| Modal Header Text | N/A | 40–50 | 1–2 lines; avoid pushing body off-screen. |
| Modal Body Text | N/A | 150 | 3–4 lines; scrolling possible but discouraged for conversion. |
| Modal Buttons (CTA) | N/A | 15–20 | Avoid wrapping on small screens; max 2 buttons. |

#### Image validation

| Type | Aspect ratio | Dimensions / file size | Notes |
|------|--------------|------------------------|--------|
| Slideup Image | 1:1 | Rec. 150×150 px. 5 MB | 50×50 px container; image scaled to fit. |
| Modal Image + Text | 29:10 | Rec. 1450×500 px. 5 MB | Banner-style header. |
| Modal Image Only | 1:1 | Max 1200×2000, min 600×600 px. 5 MB | Container resizes to image ratio. |
| Fullscreen Portrait (Image + Text) | 6:5 | Rec. 1200×1000 px. 5 MB | Image fills top 50%. |
| Fullscreen Portrait (Image Only) | 3:5 | Rec. 1200×2000 px. 5 MB | Cropping on L/R on tall devices. |

#### Channel-specific warnings

- HTML IAMs require developer implementation; test across devices.
- Dark mode: Plan for dark rendering (e.g. CSS media queries).

---

### 3. Content Cards

**Description:** The Persistent Feed — news feed / content cards.

#### Text validation

| Element | Hard limit | Recommended | Notes |
|--------|------------|-------------|--------|
| Title | N/A | 30–40 | Truncates with ellipsis; 1–2 lines recommended. |
| Description | N/A | 80–120 | Keep concise for feed scanning; 2–3 lines. |

#### Image validation

| Type | Aspect ratio | Dimensions / file size | Notes |
|------|--------------|------------------------|--------|
| Classic Card Image | 1:1 | Rec. 600×600 px. &lt; 1 MB | Square for consistent feed. |
| Captioned Image Card | 4:3 | Rec. 600×450 px. &lt; 1 MB | Landscape. |
| Banner Card | 6:1 | Rec. 1200×200 px. &lt; 1 MB | Full-width banner. |

#### Channel-specific warnings

- Animated GIFs in Mobile Content Cards need custom developer support.

---

### 4. Email

**Description:** The Detailed Messenger — newsletters and marketing email.

#### Text validation

| Element | Hard limit | Recommended | Notes |
|--------|------------|-------------|--------|
| Subject Line | N/A | 40–50 | Mobile preview ~30–40 chars; desktop ~60–70. |
| Preheader | N/A | 80–100 | Complements subject; avoid duplicating. |
| From Name | N/A | 20 | Recognizable brand or sender. |
| Headline | N/A | 30–50 | Clear, scannable headers. |
| Subheadline | 70 chars | 50 | Ideal 10–30 words as a tease for the paragraph below; often effective at roughly double the headline length. Keep under 70 characters for scannability and impact. |
| Body Text | N/A | 200 | Short paragraphs. |
| Button Text | N/A | 15–20 | Action-oriented CTA. |

#### Image validation

| Type | Aspect ratio | Dimensions / file size | Notes |
|------|--------------|------------------------|--------|
| Header Image | Flexible | Rec. 600 px wide. &lt; 200 KB | Standard email width. |
| Hero Image | 2:1 | Rec. 600×300 px. &lt; 200 KB | Above-the-fold impact. |

#### Channel-specific warnings

- Dark mode: Test logos/graphics on dark backgrounds (CSS/media queries).
- Image blocking: Assume images may not load; use alt text and live text for critical content.

---

### 5. Web Push

**Description:** Browser notifications.

#### Text validation

| Element | Hard limit | Recommended | Notes |
|--------|------------|-------------|--------|
| Title | Varies by browser | 30–40 | Similar to mobile push. |
| Body | Varies by browser | 120 | Front-load important information. |

#### Image validation

| Type | Aspect ratio | Dimensions / file size | Notes |
|------|--------------|------------------------|--------|
| Large Image | 2:1 | Rec. 360×180 px to 1440×720 px. &lt; 500 KB | Chrome, Firefox, Edge. |
| Icon | 1:1 | Rec. 192×192 px. &lt; 100 KB | Square badge/icon. |

#### Channel-specific warnings

- Browser support and behavior vary by browser and OS.
- Permission required; design opt-in flow carefully.

---

### 6. SMS/MMS

**Description:** The Direct Line — SMS and MMS.

#### Text validation

| Element | Hard limit | Recommended | Notes |
|--------|------------|-------------|--------|
| SMS Body (GSM-7) | 160 chars per segment | 160 | Standard encoding; most cost-effective. |
| SMS Body (UCS-2/Unicode) | 70 chars per segment | 70 | Triggered by emojis, smart quotes, special characters; higher cost. |
| MMS Body | 1600 chars | 500 | Supports images and longer text. |

#### Image validation

| Type | Aspect ratio | Dimensions / file size | Notes |
|------|--------------|------------------------|--------|
| MMS Image | Flexible | Rec. 1200 px max width. &lt; 500 KB | JPEG or PNG; some carriers compress. |

#### Special validation: SMS encoding

- **GSM-7:** Only characters in the GSM-7 set (and extended) → 160 chars per segment, lower cost.
- **UCS-2:** Any other character (e.g. smart quotes, emojis) → 70 chars per segment, higher cost.
- The plugin shows **encoding** (GSM-7 or UCS-2), **segment count**, and **chars per segment**. Non–GSM-7 content is flagged as a warning.

#### Channel-specific warnings

- Non–GSM-7 characters trigger UCS-2, reduce limit to 70/segment and increase cost.

---

### 7. WhatsApp

**Description:** Template-based messaging.

#### Text validation

| Element | Hard limit | Recommended | Notes |
|--------|------------|-------------|--------|
| Header Text | 60 chars | 50 | Optional. |
| Body Text | 1024 chars | 500 | Main content; supports variables. |
| Footer Text | 60 chars | 50 | Optional; often disclaimers. |
| Button Text | 20 chars per button | 15 | Max 3 buttons (or 2 + 1 CTA). |

#### Image validation

| Type | Aspect ratio | Dimensions / file size | Notes |
|------|--------------|------------------------|--------|
| Header Image | Flexible | N/A. &lt; 5 MB | JPEG or PNG. |
| Header Video | Flexible | N/A. &lt; 16 MB | MP4. |

#### Channel-specific warnings

- Templates must be approved by WhatsApp before use; plan for approval time.
- Character limits are strictly enforced; templates can be rejected if exceeded.

---

## Cross-Channel Validations

### Color contrast (accessibility)

- **When:** A text layer has both a solid text fill and a solid background fill (e.g. from parent or selection).
- **How:** Contrast ratio is computed (WCAG 2.0 formula) and mapped to:
  - **AAA:** ≥ 7:1.
  - **AA:** ≥ 4.5:1.
  - **AA Large:** ≥ 3:1 (warning).
  - **Fail:** &lt; 3:1 (error).

### General best practices (all channels)

- Graceful degradation when rich media doesn’t load or text truncates.
- Optimize file sizes for latency and performance.
- Accessibility: alt text, WCAG contrast, avoid critical text only in images.
- Plan for dark mode (e.g. CSS media queries).
- SMS: Avoid “smart quotes” and special characters to prevent UCS-2 and cost increase.

---

## Scan Page Behavior

- **Detection:** Frames (and components) whose **name** contains channel keywords are treated as Braze frames for that channel (e.g. “mobile push”, “in-app”, “content card”, “email”, “web push”, “sms”, “whatsapp”).
- **Data collected:** For each such frame, all descendants that are text layers or image-bearing rectangles/frames/components are collected (text content/length, image dimensions/aspect ratio).
- **Matching:** Each text node is matched to the best-matching text spec (by name/alias/containment); each image node to the best-matching image spec. Matching uses normalized names and the **active profile's aliases** (customizable in Settings). Default aliases (e.g. “title”, “body”, “hero”, “header”).
- **Output:** Per-frame and per-item status (success/warning/error) with messages (e.g. “Exceeds recommended”, “Ratio 1:1 != 2:1”). Clicking a frame or item selects that node in Figma.

---

## Safe Zone Guide for Fullscreen In-App Messages

For Fullscreen In-App Messages, ensuring content visibility across various screen sizes is crucial. The plugin can generate a visual safe zone guide:

1. Select a **frame or component** in Figma that represents your Fullscreen In-App Message.
2. Go to the **Tools** tab (or similar UI element) within the plugin and click **Create Safe Zone Overlay**.
3. A locked, dashed rectangle will be added inside your selection, indicating the recommended safe area for critical content.

*If the **Create Safe Zone Overlay** control is not yet in the UI, it can be added to trigger the built-in safe zone feature in the plugin code.*

---

## Troubleshooting / FAQ

**My frame isn't detected when I "Scan Page".**  
*Cause:* The frame's name does not contain one of the recognised channel keywords (e.g. "mobile push", "email").  
*Solution:* Rename your Figma frame to include the appropriate keyword (e.g. **"Braze - Mobile Push"**, **"Email - Newsletter"**).

**Color contrast validation isn't appearing for my text.**  
*Cause:* Color contrast is only calculated when the selected layer is a text layer with a solid fill, and its immediate parent or underlying layer has a solid background fill that can be detected. It may not work with complex gradients, masks, or deeply nested structures where the background is not easily determined.  
*Solution:* Ensure your text and its background use solid fills.

**The plugin isn't validating my text/image layer correctly (e.g. it thinks a title is a body).**  
*Cause:* The plugin matches layers based on common naming conventions (e.g. "Title", "Body", "Hero Image"). Very generic layer names can lead to misinterpretation.  
*Solution:* 
- Give your text/image layers descriptive names (e.g. **"Headline Text"**, **"Hero Image"**) or group them within frames that are clearly named to help the matching logic.
- **Customize aliases:** If your team uses different naming conventions, create a custom profile and add your layer names to the appropriate alias lists in **Settings** → **Edit Profile** → **Layer Name Aliases**.

**What about dynamic text variables (e.g. `{{first_name}}`)?**  
The plugin validates the raw character count as present in Figma. It does not account for the dynamic length of rendered variables. Always consider the potential expanded length of such variables when designing.

**What if I'm using component properties for text/images?**  
The plugin aims to validate the rendered content within instances. If you encounter issues, ensure overrides or property values are correctly applied.

---

## Changelog

**Version 1.0.0**

- Initial release of **Braze Creative Compass**.
- Supports validation for Mobile Push, In-App, Content Cards, Email, Web Push, SMS, and WhatsApp.
- Includes text length, image dimensions/aspect ratio, accessibility (WCAG 2.0 contrast), and SMS encoding checks.
- Introduces **Scan Page** functionality and in-plugin Braze specifications and best practices.
- **Profile Management System** — Create, edit, duplicate, delete, and export/import custom validation profiles.
- **Customizable Aliases** — Configure layer name matching rules per profile.
- **Profile Sync** — Profiles sync across Figma Desktop and Web via Figma account storage.

---

## File structure

- **manifest.json** — Figma plugin manifest (name, main, ui, editorType).
- **code.js** — Plugin sandbox: selection analysis, scan page, safe zone overlay, messaging to UI.
- **ui.html** — Plugin UI: channel selector, Validation / Scan Results / Specifications / Best Practices / About tabs, and all validation logic and Braze spec data.
- **cc_logo.png** — Plugin/About assets.

---

## References

- Braze channel and creative best practices (see in-app **Specifications** and **Best Practices** tabs).
- WCAG 2.0 for contrast ratios used in the accessibility check.

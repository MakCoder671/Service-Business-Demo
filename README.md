# Håtsa Web — One-Page Service Template

This is a framework-free website made with regular HTML, CSS, and JavaScript.
Every visible section uses directional placeholder wording so the template can
be adapted for cleaners, landscapers, contractors, photographers, and similar
service businesses.

## File guide

- `index.html` contains the words and page sections.
- `styles/main.css` connects all of the smaller CSS files.
- `styles/variables.css` contains the main colors and shared design settings.
- `styles/sections/` contains a separate CSS file for each part of the page.
- `styles/mobile.css` contains every phone and tablet layout change.
- `scripts/mobile-menu.js` controls the mobile navigation.
- `scripts/customization-panel.js` controls the drawer and its tabs.
- `scripts/color-picker.js` controls the live color choices.
- `scripts/design-options.js` controls fonts, images, navigation, and mobile choices.
- `scripts/mobile-preview.js` controls the synchronized phone preview.
- `scripts/current-year.js` places the current year in the footer.
- `thanks.html` is the page customers see after sending the contact form.
- `public/` contains the favicon and is ready for future images.

## Changing the colors

The floating `Customize preview` button opens a side panel with independent
choices for heading typography, body typography, image decoration, navigation,
mobile presentation, and six mood-based color palettes. Customers can mix these
options instead of being restricted to one complete style. Design settings and
palette colors are stored in
`styles/variables.css`, and the appearance of the picker is stored in
`styles/sections/palette-picker.css`.

Desktop customers can open `Preview Mobile` to view the website inside a live
phone frame. Small (375px), Standard (390px), and Large (430px) controls change the simulated phone
width. Every customization choice is copied into the phone preview immediately.
Customers viewing the template on a phone can open `Preview Desktop` to see a
scaled 1180-pixel browser view. The desktop preview automatically scales to fit
their available screen without changing the website's desktop layout.

The main mobile layout is stored in `styles/mobile.css`. It includes the sticky
header, mobile menu, stacked hero actions, compact cards, responsive images,
forms, footer, and contact dock. The Mobile Presentation dropdown provides
Standard, Floating, Bold Contrast, and Minimal versions.

Håtsa Web can apply the customer's selected palette or build a color system
around an existing logo or brand color at no additional cost.

Before delivering a finished client website, remove the customization HTML block
marked near the bottom of `index.html`, remove its four customization script
tags, and set the customer's final choices as the main values in the CSS files.

## Why the HTML is in one file

Regular HTML does not have a built-in way to combine separate section files.
Keeping the sections in one `index.html` means the site can open in any browser
without React, TypeScript, a build tool, or complicated JavaScript. Large comment
labels such as `<!-- Services -->` make each section easy to find.

The CSS and JavaScript are separated because browsers can connect those files
directly and reliably.

## Previewing the website

Open `index.html` in a browser. A local development server such as the VS Code
Live Server extension also works. There is nothing to install and no build
command is required.

## Connecting the contact form

The form uses FormSubmit, so the website does not need a custom backend.

1. In `index.html`, replace `YOUR-EMAIL-ADDRESS` with the business email.
2. Replace `YOUR-DOMAIN.com` with the real domain name.
3. Publish the website through a static host.
4. Send one test inquiry from the published website.
5. Open the activation email from FormSubmit and approve the form.
6. Send a second test inquiry and confirm that it arrives correctly.

The form includes a hidden spam-trap field, a clear email subject, and a custom
success page. FormSubmit can provide a private random form address after email
confirmation if the customer does not want their email shown in the HTML.

## Before launch

- Follow the directional wording in each section and replace it with the real
  business name, contact details, prices, and written content.
- Replace the photo placeholders with real images.
- Replace the form email and domain placeholders, activate FormSubmit, and send
  a successful test inquiry.
- Replace the favicon.
- Test the phone links, email links, form delivery, and mobile layout.

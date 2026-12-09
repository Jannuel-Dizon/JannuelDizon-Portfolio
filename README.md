# Jannuel Dizon — portfolio

A one-page portfolio site, live at <https://jannuel-dizon.github.io/JannuelDizon-Portfolio/>.

Hand-written HTML and CSS with a little vanilla JavaScript, and no build step or dependencies:

- `index.html` is all the content.
- `style.css` holds the layout and the light and dark themes.
- `theme.js` applies a saved light or dark choice before the page paints.
- `main.js` adds the theme toggle, the current-section nav highlight, fade-in on scroll and the typed hero line.

The page works fully with JavaScript turned off, and the animations respect "reduce motion".

To update the site, edit the files, commit and push to `main`. GitHub Pages redeploys in about a minute (`.nojekyll` tells it to serve the files as they are).

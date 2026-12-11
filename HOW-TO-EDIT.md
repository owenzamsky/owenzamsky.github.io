# How to edit and publish your portfolio

Your site is four things:

| File | What it holds | How often you'll touch it |
|---|---|---|
| `content.js` | **All the words**: intro, jobs, projects, photos list, writing, languages, contact | Often |
| `style.css` | Colors and fonts (first block only) | Sometimes |
| `photos/` | Your pictures (JPEG) | When adding photos |
| `index.html` | Page layout | Almost never |

---

## Part 1: Put the site online (one time, about 10 minutes, free)

1. **Make a GitHub account** at https://github.com/signup. Your username becomes part of your web address, e.g. `owenzamsky`.
2. **Create the site's repository:** click **+** (top right) → **New repository**.
   - Repository name: **`owenzamsky.github.io`** (your exact username, then `.github.io`).
   - Set it to **Public**, then click **Create repository**.
3. **Upload the files:** on the new repo page, click **uploading an existing file**.
   - Drag in `index.html`, `content.js`, `style.css` and `HOW-TO-EDIT.md`.
   - Drag in the whole **photos** folder too. You can drag a folder in Chrome, Edge or Firefox.
   - Click **Commit changes**.
4. **Turn on the website:** go to **Settings → Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then **Save**.
5. Wait 1–2 minutes and open **https://owenzamsky.github.io**. That's your live site.

### Optional: your own domain (like owenzamsky.com)

1. Buy the domain from a registrar such as Cloudflare, Porkbun, Namecheap or Squarespace Domains (about $10–15/year).
2. In GitHub, go to **Settings → Pages → Custom domain**. Type `owenzamsky.com` and click **Save**.
3. At your registrar, open the domain's DNS settings and add:
   - Four **A** records for `@` pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`.
   - One **CNAME** record for `www` pointing to `owenzamsky.github.io`.
4. DNS can take up to a day to update. Once it works, tick **Enforce HTTPS** in Settings → Pages.

---

## Part 2: Edit the site (any time, from any browser)

1. Go to your repository on github.com and click **`content.js`**.
2. Click the **pencil icon** (Edit this file).
3. Change the text, then click **Commit changes…** → **Commit changes**.
4. The live site updates in about a minute. Refresh the page to see it.

### Ready-made examples (all in `content.js`)

**Change any wording.** Find the sentence and retype it. Keep the quote marks around the text. If your text has an apostrophe, write `\'` (e.g. `'I\'ve'`) or use a curly apostrophe `’`.

**Remove a project, job or writing item.** Delete everything from its opening `{` to its closing `},` (including the comma).

**Add a project.** Copy a whole project block, from `{` to `},`, paste it where you want it, and edit the text. The **first** project is shown large.

**Change languages.** Edit the `languages:` list. `bar` sets how full the bar is (0–100). To remove one, delete its line.

**Add a link button.** In a `links: [ ]` list, add `['Button text', 'https://…'],`.

**Hide your phone number.** Change `phone: '(646) 234-6089',` to `phone: '',`. The phone button can then be deleted from `index.html` (search for `tel:`). Or just ask Claude.

### Add or swap photos

1. Make the photo a JPEG, ideally about 1800px wide and under 1 MB. On a Mac, open it in Preview → File → Export → JPEG. Or use https://squoosh.app.
2. Give it a simple name with no spaces, like `rikers-shoreline.jpg`.
3. In the repository, open the **photos** folder → **Add file → Upload files** → drag it in → **Commit**.
4. In `content.js`, add a line to the `photos:` list:
   `{ src: 'photos/rikers-shoreline.jpg', caption: 'Your caption.' },`
5. To put the photo on a project card instead, set that project's `photo: 'photos/rikers-shoreline.jpg',`.
6. To change the big top photo, change `heroPhoto:` and `heroCaption:`.

### Change the look

Open `style.css` and change only the first block (`:root { … }`):

- **Colors:** e.g. `--clay: #a6532f;` is the color of links and big numbers. Pick new hex codes at https://htmlcolorcodes.com. There's a second block just below it for night mode.
- **Fonts:** set `--heading-font` and `--body-font` to any font from https://fonts.google.com. Then update the matching `<link>` line near the top of `index.html`.
- **Rounded corners:** `--radius: 6px;` (0px for square corners, 16px for very rounded).

### If something breaks

Usually it's a missing quote mark or comma in `content.js`, and the page shows up blank. To undo:

1. Go to the repo and click **History** (the clock icon) on `content.js`.
2. Open the previous version, copy it, and paste it back.

Or paste the file into Claude and ask what's wrong.

### Preview before publishing (optional)

Download the files to a folder on your computer and double-click `index.html`. It opens in your browser exactly as it will look online.

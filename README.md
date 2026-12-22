# বিয়ের আমন্ত্রণ ওয়েবসাইট

## Edit
Change everything in `config.js` (see `TEMPLATE-GUIDE.md` for reusing the site for another wedding). Replace the samples: exact map location, phone, email, parents' names, event times, story.

Artwork is in `assets/`. To change a drawing, replace the file and keep its name (`run-1`, `run-2`, ...).

## Music
Create a `music` folder, put your song in it as `song.mp3`, and set the title, artist and album in `music` in `config.js`. Upload the folder to GitHub too.

Music: put your song at `music/song.mp3` and set its details in `W.music`. Upload the `music/` folder too.

## Publish on GitHub Pages
1. Create a public repository on github.com.
2. Add file > Upload files: upload `index.html`, `style.css`, `config.js`, `script.js`, `README.md`, the `assets/` folder to the root, then Commit.
3. Settings > Pages > Source: "Deploy from a branch", choose `main` and `/ (root)`, Save.
4. After a minute or two the site is at `https://USERNAME.github.io/REPOSITORY/`.

RSVP opens the guest's own email app; no server is needed, and the guest must press Send.

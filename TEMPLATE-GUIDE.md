# Using this site for a new wedding

1. **Copy the whole folder** and rename it (e.g. `wedding-rahim-sadia`). Never edit the original.
2. **Open `config.js`** and replace every value: names, date/time, venue, map, parents, message, events, phone, email, song details. This is the only text file you need to change.
3. **Song:** replace `music/song.mp3` (keep the name `song.mp3`, ideally under 4 MB).
4. **Artwork (only if the couple looks different):** replace the pictures in `assets/` with new ones, keeping the same file names. Each scene has two frames that alternate:

| Files | Where it appears |
|---|---|
| peek-1, peek-2 | couple peeking over the envelope |
| run-1, run-2 | first page |
| sit-1, sit-2 | বর ও কনে card |
| watch-1, watch-2 | countdown |
| haldi, mehendi, akd, reception, boubhat (each -1, -2) | the five events |
| post-1, post-2 | RSVP |
| rickshaw-1, rickshaw-2 | closing |

   Both frames of a pair must be the same size, with a transparent background, and the couple in the same position. The envelope, flap, seal, thread and flower files can stay.
5. **Publish** as a new GitHub repository (see README.md) and test the link on a phone.
6. Remove events you don't need by deleting their line in `events` in `config.js`.

# treysu.com

Source for [treysu.com](https://treysu.com). Plain HTML and CSS, no build step.

- `/` asks whether you're here for software or improv. **Hidden for now:** `_redirects` sends `/` and `/improv/*` to `/software/`.
- `/software/` has projects, GitHub, LinkedIn, resume, and the About page.
- `/improv/` has shows, reel, and teams.

To preview, run `python -m http.server 8000` in this folder and open http://localhost:8000. You need a local server because the shows list won't load from a plain file.

## Adding a show

Add one entry to `improv/shows.json`. You can do this from github.com, on your phone too: open the file, click the pencil, then commit.

```json
[
  { "date": "2027-01-17", "time": "7:30 PM", "show": "Winter Improv Fest",
    "team": "The Nightcap", "venue": "The Box", "link": "https://www.theboxabq.com/shows-tickets" }
]
```

- `date` is required and uses the `YYYY-MM-DD` format.
- `link` is optional. Leave it out and the show is listed without a Tickets button.
- A show disappears from the page by itself the day after its date, so you never need to delete old entries.

Weekly shows like The Nightcap are fixed rows in `improv/index.html`, listed under the dated shows.

# Pages CMS Project

The Pages collection stores Markdown in `content/`. Uploads go into `media/`. The repository root contains the Pages CMS configuration in `.pages.yml`.

To edit content, sign in to [Pages CMS](https://app.pagescms.org/) with GitHub and grant its GitHub App access to this repository. Then open the repository on the `main` branch.

## Restaurant menu

Open **Restaurant menu** in Pages CMS and update the restaurant name, introduction, sections, dishes, descriptions, or prices. Save to commit the changes to `menu.json` on `main`. Casa Oliva is sample content.

Run `node server.mjs` from the repository root and open `http://127.0.0.1:8000/`. The demo password is `casaolivamenu`. Set `DEMO_PASSWORD` to use another value, or `PORT` to choose another port.

The server checks the password and issues a one-hour, HTTP-only session cookie. The menu API reads the local `menu.json` after checking that session. Pull CMS edits from GitHub to preview them locally. Sessions reset when the server restarts.

This is a local simulation. The GitHub repository and its copy of `menu.json` are public. GitHub Pages serves static files and cannot run this Node server.

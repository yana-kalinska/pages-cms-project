# Pages CMS Project

The Pages collection stores Markdown in `content/`. Uploads go into `media/`. The repository root contains the Pages CMS configuration in `.pages.yml`.

To edit content, sign in to [Pages CMS](https://app.pagescms.org/) with GitHub and grant its GitHub App access to this repository. Then open the repository on the `main` branch.

## Restaurant menu

Open **Restaurant menu** in Pages CMS and update the restaurant name, introduction, sections, dishes, descriptions, or prices. Save to commit the changes to `menu.json` on `main`. Casa Oliva is sample content.

The site reads `menu.json` directly. For a local preview, run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`.

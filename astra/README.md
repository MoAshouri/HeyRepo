# Mohammad Ashouri · Astra

[Desktop preview](preview/desktop.webp) · [Mobile preview](preview/mobile.webp) · [Shared brief](../prompts/01-shared-initial.md)

Open `index.html` directly, or run `python3 -m http.server 8080` inside this folder and visit [localhost:8080](http://localhost:8080/). All runtime assets are local. There is no install or build step.

## Episode 4 content

The shared prompt supplies the name, seniority and specialty. No separate content pack was present in HeyRepo. This version uses the public projects from earlier episodes and [Mohammad’s public profile](https://github.com/MoAshouri/MoAshouri) for location and contact links. The frontend role descriptions summarize the interfaces in these repositories. Confirm the personal attribution before using this as a client-facing résumé.

| Project | Brief and visuals |
| --- | --- |
| [Forma Studio](https://github.com/MoAshouri/forma/tree/a0e3f873022a3096580a651ae979cb6cf58975f2) | Salon booking and staff tools. Local homepage capture with the built-in catalog. |
| [Glassplit](https://github.com/MoAshouri/glassplit/tree/202c2fe157be24c42bfc948d73b9fca61a52c249) | Receipt review and splitting. Screenshot from `code/public/preview.jpg`. |
| [Kettle & Bun](https://github.com/MoAshouri/KETTLEBUN/tree/f1924a7b08a72a712223bad78fb1a55572ba6c21) | Café ordering and WhatsApp handoff. Local homepage capture with the site's static burger fallback. |

The React stack is an original AI-generated illustration. Inter is bundled under its [OFL license](assets/inter-license.txt).

## Editing and checks

Edit the three articles in `index.html`. The dialog reads each article's screenshot, description, contribution and repository link. Without JavaScript the contributions remain visible and titles link directly to GitHub. Update contact destinations in both the introduction and the contact section.

For a recording, try the work button, both layouts, a project detail and the contact links. Escape closes a project and returns focus to its title. Reduced motion disables floating, pointer tilt and smooth scrolling.

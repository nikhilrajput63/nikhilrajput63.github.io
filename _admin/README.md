# Site admin guide: adding and changing photos

This folder is a guide for me. It is not linked from the website.
Note: this repository is public, so anyone browsing the repository on GitHub can see this page.

**Live site:** [nikhilrajput63.github.io](https://nikhilrajput63.github.io/) · [Profile](https://nikhilrajput63.github.io/profile/) · [CV](https://nikhilrajput63.github.io/cv/) · [PhD proposal](https://nikhilrajput63.github.io/phd-proposal/)
**Repository:** [github.com/nikhilrajput63/nikhilrajput63.github.io](https://github.com/nikhilrajput63/nikhilrajput63.github.io)

---

## How to upload (works the same for every folder)

1. Rename the photo on your computer to the exact name in the tables below.
2. Click the upload link for that folder.
3. Drag the file in (or click "choose your files").
4. Click the green **Commit changes** button.
5. Wait 1–2 minutes, then refresh the page with **Ctrl + Shift + R**.

Uploading a file with the same name as an existing one **replaces** it.

---

## 1. Profile page photos

**Upload link:** [Upload to assets/img](https://github.com/nikhilrajput63/nikhilrajput63.github.io/upload/main/assets/img)
**See the files:** [assets/img](https://github.com/nikhilrajput63/nikhilrajput63.github.io/tree/main/assets/img)
**Where they show:** [Profile page](https://nikhilrajput63.github.io/profile/)

| File name | Where it appears |
|---|---|
| `portrait.jpg` | Main photo at the top of the Profile page |
| `photo-1.jpg` | Gallery, first photo |
| `photo-2.jpg` | Gallery, second photo |
| `photo-3.jpg` | Gallery, third photo |
| `photo-4.jpg`, `photo-5.jpg`, … up to `photo-24.jpg` | More gallery photos, shown automatically in number order |

## 2. Homepage photos

**Upload link:** [Upload to assets/img/home](https://github.com/nikhilrajput63/nikhilrajput63.github.io/upload/main/assets/img/home)
**See the files:** [assets/img/home](https://github.com/nikhilrajput63/nikhilrajput63.github.io/tree/main/assets/img/home)
**Where they show:** [Homepage](https://nikhilrajput63.github.io/)

| File name | Where it appears | Best shape |
|---|---|---|
| `portrait.jpg` | Big photo at the top of the homepage | Portrait (tall), face near the top |
| `group.jpg` | Picture on the "About me" card | Landscape (wide), 3:2 |
| `talk.jpg` | "Presented my research" highlight | Landscape (wide), 3:2 |
| `trek.jpg` | "Beyond research" highlight | Landscape (wide), 3:2 |

The homepage and the Profile page have separate photo folders, so you can use a different portrait on each.

## 3. Event photos (conferences, talks, volunteering)

Each event has its own folder inside `assets/img/events/`:

| Folder | Files | Where they show |
|---|---|---|
| `events/bda-2026/` | `certificate.jpg` | Homepage BDA card, Profile news, CV publication |
| `events/icvgip-2025/` | `auditorium.jpg`, `certificate.jpg` | Homepage ICVGIP card, Profile news, CV volunteering |

**See the files:** [assets/img/events](https://github.com/nikhilrajput63/nikhilrajput63.github.io/tree/main/assets/img/events)
For a new event, create a folder named `event-year` (for example `interspeech-2027`) and ask for it to be linked on the pages; event photos do not appear on their own.

---

## Rules

- **Format:** the name must end in `.jpg`, all lowercase. A file ending in `.jpeg`, `.JPG`, `.png` or `.heic` will not show. Rename it first. On a phone, take a screenshot or export the photo as JPG.
- **Size:** keep each photo **under about 1 MB**, ideally 1200–2000 px on the long side. Big phone photos (4–7 MB) make the page slow on mobile. A free tool such as [squoosh.app](https://squoosh.app) shrinks them.
- **Remove a photo:** open the file on GitHub, click the **⋯** menu, choose **Delete file**, then **Commit changes**. A Profile slot with no photo goes back to its placeholder.

---

## Text changes

| What | File |
|---|---|
| Homepage | [`index.html`](https://github.com/nikhilrajput63/nikhilrajput63.github.io/blob/main/index.html) |
| Profile | [`profile/index.html`](https://github.com/nikhilrajput63/nikhilrajput63.github.io/blob/main/profile/index.html) |
| CV | [`cv/index.html`](https://github.com/nikhilrajput63/nikhilrajput63.github.io/blob/main/cv/index.html) |
| PhD proposal | [`phd-proposal/index.html`](https://github.com/nikhilrajput63/nikhilrajput63.github.io/blob/main/phd-proposal/index.html) |

To edit, open the file and click the pencil icon. Then change only the words between the tags and click **Commit changes**.

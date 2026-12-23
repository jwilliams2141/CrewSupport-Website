# Crew Support website — setup

## What's in this folder
| File | Page |
|---|---|
| index.html | Home (app download, proximity preview, roles, tutorials, updates) |
| platform.html | How the platform works, privacy, pricing, approval |
| tutorials.html | Video library with filters, search and pop-up player |
| faq.html | Searchable FAQ |
| updates.html | Announcements |
| contact.html | Contact form |
| contact/index.html | Sends the old /contact/ address to the new contact page |
| assets/config.js | **The only file you edit day to day** (videos, updates, links, forms) |
| assets/site.css, assets/site.js | Shared style and behavior |

## 1. Put it on GitHub (keeps your current images and legal pages)
1. Open your website repository on GitHub and back it up first: **Code > Download ZIP**.
2. Delete the old `index.html` (and old CSS/JS files if any). **Do not delete** the `images/` folder, the `legal/` folder or the `CNAME` file.
3. Click **Add file > Upload files**, drag in everything from this folder, and commit.
4. Wait about a minute and open https://crewsupport.net. Press Cmd+Shift+R to skip the cache.

The site expects these existing files: `images/hero.webp`, `images/Pilot.webp`, and the pages under `legal/legal/terms/`, `legal/legal/privacy/` and `legal/legal/disclaimer/`.

## 2. Forms (already connected)
The contact form and the Updates signup already post to your existing Brevo forms,
and support@crewsupport.net shows on the Contact page. To change any of them, edit
`supportEmail`, `contactAction` or `newsletterAction` in `assets/config.js`.
After going live, send one test message and one test signup and check they arrive in Brevo.

## 3. Add a tutorial video
1. Upload the video to YouTube (Unlisted is fine).
2. Copy the ID after `v=` in its link.
3. Paste it into the matching `id: ''` in `assets/config.js`. Add new entries by copying a line.

## 4. Post an update
Add a line at the top of `updates` in `assets/config.js` with a date, title and text.

## 5. When Android is live
Paste the Google Play link into `googlePlay`. The "Android coming soon" labels turn into buttons.

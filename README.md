# Facebook group — decline pending posts

Small **bookmarklet-style** script for Chrome: on your Facebook group **Pending posts** admin page, it scrolls the list and clicks each post’s **Decline** button (the gray button next to **Approve**), then confirms in the dialog when Facebook shows one.

## Requirements

- You must be a **group admin** (or have permission to moderate pending posts).
- Use **Google Chrome** (or another Chromium browser with a console).
- **Pause ad blockers** for `facebook.com` / `web.facebook.com` while running this, or decline requests may fail (`ERR_BLOCKED_BY_CLIENT`).

## How to use

1. Open the group’s **Pending posts** queue in the browser.
2. Open **Developer Tools** → **Console** (`Cmd+Option+J` on macOS).
3. Open `decline-pending-posts.js`, copy **all** of its contents, paste into the console, press **Enter**.

If the queue is long, Facebook may **virtualize** the list. When the script stops but posts remain, **scroll to the top** of the queue and run the script again.

## GitHub

After cloning or downloading this folder:

```bash
cd facebook-group-pending-decline
git init
git add .
git commit -m "Add pending-post decline console script"
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

If you already have a repo on GitHub, add the remote and push instead of `git init`.

## Disclaimer

Facebook’s HTML changes over time; you may need to adjust selectors if the UI changes. Use only on accounts and groups you legitimately administer. This is not affiliated with Meta.

# Automatic daily prices — one-time setup

What it does: every weekday morning a free GitHub job fetches the previous day's closing prices (Massive free plan,
OTC included) and saves them to `prices.json`. The website loads that file when it opens and shows
"Prices · close <date>" at the top. Names with no recent US trade keep their hand-set price (listed in `price-feed-map.json`).

## Steps (about 10 minutes)
1. Install **GitHub Desktop** (desktop.github.com) and sign in with a free GitHub account.
2. GitHub Desktop → File → **Add Local Repository…** → choose `~/Downloads/fcfpro` → **Publish repository**.
   Name it e.g. `fcfpro`. **Untick "Keep this code private"** (the site reads prices.json through GitHub's public file link).
3. On github.com open the repo → **Settings → Secrets and variables → Actions → New repository secret**.
   Name: `MASSIVE_KEY`   Value: your Massive API key.   (Never put the key in a file.)
4. Open the repo's **Actions** tab (click "I understand… enable" if asked) → **Update prices** → **Run workflow**.
   It takes about 2 minutes. A green tick means `prices.json` was refreshed.
5. Tell Claude your GitHub username and repo name. It will set the link in `prices-config.js`; you deploy that once more.
   After that the site updates itself every day with no redeploy.

## If something looks wrong
- Top bar turns amber / says STALE: the daily job has not refreshed in 4+ days; open the Actions tab and read the failed run.
- Wrong price for one ticker: add it to `skip` in `price-feed-map.json` (keeps its hand-set price) or to `alias` if the US symbol differs.
- The job refuses to overwrite `prices.json` if the feed looks empty or the key is rejected, and drops any price that is >40% away from the built-in one.

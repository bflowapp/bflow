# Bflow legal & support site

Static pages for the App Store "Privacy Policy URL" and "Support URL":
`index.html` (support), `privacy.html`, `style.css`.

Before publishing, replace `YOUR-SUPPORT-EMAIL` in both HTML files.

## Free hosting

**Option A: GitHub Pages (recommended)**
1. Create a public repo named `bflow` on github.com.
2. Upload the 3 files in this folder (Add file → Upload files) and commit.
3. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. After ~1 minute the pages are at
   `https://<username>.github.io/bflow/` and `https://<username>.github.io/bflow/privacy.html`.

**Option B: Netlify Drop (no account setup with git)**
Drag this folder onto https://app.netlify.com/drop. You get an HTTPS URL
like `https://<random-name>.netlify.app`, which you can rename in Site settings.

## After hosting
1. Put the two URLs in `work_assistant/lib/core/constants/app_links.dart`.
2. Run the release gate:
   `flutter test test/release_gate_test.dart --dart-define=RELEASE_GATE=true`
3. Enter the same URLs in App Store Connect → App Information
   (Privacy Policy URL) and the version page (Support URL).
4. App Store Connect → App Privacy: answer **"Data Not Collected"**,
   which matches this policy.

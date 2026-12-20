# Circubotix website

A lightweight, responsive, static website for **circubotix.in**. It uses plain HTML, CSS and JavaScript, so it can be hosted free on GitHub Pages — no paid server required.

## Publish with GitHub Pages

1. Sign in to GitHub and create a repository named `circubotixTeam.github.io` (or use an existing repository).
2. Upload **all files in this folder** to the repository root. Keep `index.html`, `styles.css`, `script.js`, `projects.js`, `logo.webp` and `brand-banner.webp` together.
3. Open the repository **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. GitHub will show the public Pages URL after deployment.

## Connect circubotix.in

In the repository's **Settings → Pages → Custom domain**, enter `circubotix.in` and save. At your domain registrar, configure DNS as GitHub Pages currently instructs. Typically:
- `A` records for the apex (`@`) to GitHub Pages IP addresses shown in GitHub's documentation.
- `CNAME` record for `www` pointing to `circubotixTeam.github.io`.

Use the exact DNS values in GitHub's current Pages documentation. DNS changes can take time to propagate. Enable **Enforce HTTPS** once GitHub makes it available.

## Add projects later

Open `projects.js` and add project objects to the array. Example:

```js
window.CIRCUBOTIX_PROJECTS = [
  {
    number: "001",
    title: "Line-following robot",
    description: "A small autonomous navigation prototype.",
    status: "IN PROGRESS",
    url: "https://github.com/circubotixTeam/your-repository"
  }
];
```

If the project has no public link yet, remove `url` and use `status`. Save and push the updated file to GitHub; the page will update automatically after deployment.

## Update contact and social links

Social links and `circubotix@gmail.com` are in `index.html`. Replace or remove any link when your official account changes.

## Notes

- The site is static and does not need a backend or database.
- The project list is maintained in `projects.js`; no admin panel is included.
- The domain file supplied for this site says `circubotix.in`.

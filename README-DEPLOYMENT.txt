# Indev Technologies — Static Website

This is a responsive, static HTML/CSS/JavaScript landing site prepared for deployment to Cloudflare Pages.

## Before public launch

1. Confirm that `hello@indevtech.co.za` exists and can receive mail, or change `contactEmail` in `site-config.js`.
2. Confirm the portfolio descriptions and the use of the Autriva and Cafe101 names/images are approved for public display.
3. Add real social profile links if/when those pages are created.
4. Review the site copy, service scope, and any claims before launch.
5. Add a privacy notice if you later add analytics, tracking pixels, or a form that collects personal information.

## Deploy to Cloudflare Pages (Direct Upload)

1. Sign in to https://dash.cloudflare.com/
2. Open **Workers & Pages**.
3. Select **Create application** → **Pages** → **Use direct upload**.
4. Create a NEW project, suggested project name: `indevtech`.
5. Upload this ZIP file (or the extracted folder containing `index.html` at its top level).
6. Select **Deploy site**.
7. Test the generated `https://<project-name>.pages.dev` address.

Important: Cloudflare documents that a Direct Upload project cannot later be switched to Git integration. If you want automatic Git-based deployments, create a separate Git-integrated Pages project instead of using Direct Upload.

## Connect indevtech.co.za

Do not change nameservers or DNS records until the current HostAfrica DNS zone has been reviewed and all existing records have been recorded, especially MX, SPF, DKIM, DMARC, and any existing website records.

Cloudflare Pages custom-domain process:
1. In the Pages project, open **Custom domains** → **Set up a domain**.
2. Enter `indevtech.co.za` and follow Cloudflare's instructions.
3. For an apex/root domain, Cloudflare requires the domain to be added as a Cloudflare zone and its nameservers configured to Cloudflare. This is a DNS-provider change, not just a single CNAME.
4. If preserving HostAfrica DNS/nameservers is preferred, ask whether a subdomain such as `www.indevtech.co.za` or `site.indevtech.co.za` can be used with a CNAME to the Pages `*.pages.dev` hostname. The custom subdomain must first be added in the Pages dashboard.
5. Verify HTTPS and test the site before adding the link to Autriva.

Official docs:
- Direct Upload: https://developers.cloudflare.com/pages/get-started/direct-upload/
- Custom domains: https://developers.cloudflare.com/pages/configuration/custom-domains/

## Project files

- `index.html` — page content and structure
- `styles.css` — responsive styling
- `script.js` — navigation and email CTA behavior
- `site-config.js` — configurable contact email

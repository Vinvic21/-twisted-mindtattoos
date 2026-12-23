# Twisted Mind Tattoos

React + Vite, single page. Node 18+.

    npm install
    npm run dev
    npm run build     # output in dist/
    npm run preview

Business details are at the top of `src/main.jsx`; repeat any change in `index.html`.

## Deploy (Vercel or Cloudflare Pages)
Preset Vite, build `npm run build`, output `dist`. Once you have the final HTTPS address, set
`VITE_SITE_URL` to it and redeploy to add the canonical link, social image and sitemap.
Test signed out on a phone and desktop: menu, filters, enlarged photos, call and map links,
/robots.txt, /sitemap.xml. Then add the site to Search Console and submit the sitemap.
The owner or an authorised manager adds the URL to the Business Profile. Google decides approval.

## Verify with the owner
- Permission to present this as the official website.
- Permission for every photo and the mural/art (artists and tattooed clients included); confirm each is the shop's work.
- Services (portrait, sleeve and cover-up come from review topics; lettering and colour from the photos).
- Exact name (reviews also say "Twisted Minds"), hours, holiday hours, LGBTQ+ friendly statement.
- Left out: email, socials, prices, ratings, reviews, artist names, the separate Loreto G Tattoos listing.
- Photos not used: the sports-logo sleeve (team trademark) and the embracing-figures piece (lettering cut off).

## QA
Passed: npm install, production build.
Not tested: browser console, mobile layout, interactions, deployed responses/HTTPS, structured-data validator.

# Animist Robotics website

One static page. No build step.

| To change | Edit |
| --- | --- |
| Words | `index.html`. Each section starts with a label such as `THE BET` |
| Mailing list | `index.html`, the two places marked `MAILING LIST` |
| Fonts | `index.html`, under `FONTS`. They load from Google Fonts |
| Colors, type, spacing | the top of `style.css` |
| Dark mode colors | `style.css`, under `Dark mode`. Change both copies |

## Connect the mailing list

In `index.html`, replace `YOUR-USERNAME` with your Buttondown username in both forms. For Kit, follow the note beside the first form.
Until then, the buttons open an email to hello@animistrobotics.com.
Sign up with your own address once it's live, to check that it arrives.

## Publish on GitHub Pages

1. Create a repository. It must be public on a free GitHub plan.
2. Upload the contents of this folder, so `index.html` sits at the top level.
3. Go to Settings > Pages. Under "Deploy from a branch", choose `main` and `/ (root)`, then save.

## Use animistrobotics.com

1. In Settings > Pages, set the custom domain to `animistrobotics.com`. Do this before changing DNS. GitHub adds a `CNAME` file; leave it there.
2. Where the domain is registered, add four `A` records for `@`:
   `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Add a `CNAME` record for `www` pointing to `YOUR-GITHUB-NAME.github.io`.
4. Leave the `MX` records alone. They carry your email.
5. When the DNS check passes, turn on "Enforce HTTPS". It can take up to a day.

The link preview image loads from animistrobotics.com, so it appears only after the domain is connected.

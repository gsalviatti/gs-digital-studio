# GS Digital Studio deployment

- Production Worker: [GS Digital Studio](https://gs-digital-studio.contactgsdigitalstudio.workers.dev/)
- Source: `index.html` contains the Bootstrap layout, inline custom CSS and scripts. Local Bootstrap and WebP files live in `assets/`.
- Build: `npm run build` generates `public-build/` for Cloudflare Workers Static Assets.
- Contact: the existing Formspree endpoint processes inquiries after the visitor gives consent and submits.

GitHub pushes and Cloudflare deployments are separate. Deploy the built assets to the existing Worker in the studio's Cloudflare account. Verify the public URL, language toggle, gallery and project builder after publishing.

The three demos have independent GitHub repositories and Workers. Their production URLs are listed in the gallery. Demo interactions use fictional data and do not create bookings.

## Rollback

The previous studio source is preserved at `rollback/pre-studio-v2`, commit `92937839b0480060b259f2a6c1ad920c2f96da2b`. The previous Cloudflare versions are also retained.

| Worker | Previous version ID |
|---|---|
| gs-digital-studio | `6e343be6-a65c-441e-b0f5-6430e53ca510` |
| forma-fitness-studio | `98df4ee5-fd61-4769-9662-6c419d614dc1` |
| casa-oliva-hotel | `fb3c1f14-4eef-4f0e-8ff4-c8a3dd9303e0` |
| revenue-intelligence | `29c3f39b-82dc-4362-b843-8693d5e4a1fd` |

For a production rollback, select the previous version in the respective Worker's Deployments tab and restore 100% traffic to it. The Git ref and the Cloudflare production deployment can be restored independently.

## Funnel measurement

Cloudflare Workers Analytics Engine stores stage and language in the `gs_studio_funnel` dataset. The site records Project Builder clicks, the first form edit per page and confirmed responses from the standard AJAX Formspree flow. Native fallback submissions are not counted. These are event totals and do not link steps to an individual. The browser honors Global Privacy Control and Do Not Track signals.

In Analytics Engine, run:

```sql
SELECT blob2 AS language, blob1 AS stage, SUM(_sample_interval) AS events
FROM gs_studio_funnel
WHERE timestamp >= NOW() - INTERVAL '7' DAY
  AND blob1 IN ('builder_click', 'form_start', 'form_success')
GROUP BY language, stage
ORDER BY language, stage
```

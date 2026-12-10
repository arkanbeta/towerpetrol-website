# Tower Petrol — Pages CMS setup and handover

This project is prepared for the hosted Pages CMS Free plan. Pages CMS is an editor for selected files in the GitHub repository; it does not replace hosting and does not add a database.

Official documentation:

- https://pagescms.org/docs/quick-start/
- https://pagescms.org/docs/how-it-works/
- https://pagescms.org/docs/configuration/
- https://pagescms.org/docs/configuration/localization/
- https://pagescms.org/docs/configuration/media/
- https://pagescms.org/docs/guides/collaborators/
- https://pagescms.org/docs/plans-and-billing/

## What the company editor can manage

The `.pages.yml` configuration exposes only:

1. Phone numbers, contact email, SEO title/description and About-section image.
2. Website text and WhatsApp messages in Arabic, Kurdish Sorani and English.
3. Service cards: add, edit, reorder and remove entries; update image, name, description and keywords in all three languages.
4. Project gallery: add, edit, reorder and remove entries; update image, caption and layout.
5. Images in the dedicated `assets/cms-media/` folder.

Each service/gallery entry is shared across all languages. The editor adds an entry once and supplies its translations in the same entry.

The CMS does not expose `index.html`, `css/`, `js/`, `.pages.yml`, `CNAME`, logos, the hero video or deployment configuration. It does not provide code/design editing.

## Free-plan permission limits — read before inviting

- Hosted Pages CMS Free includes basic collaborators, content editing, media and localization.
- Collaborators do not need a GitHub account or direct access to the repository. They sign in using the exact email address that received the invitation.
- A manager must sign in with GitHub and have write access to the repository.
- Free does not include custom collaborator roles or branch-level restrictions. Collaborators can edit all content and media exposed by `.pages.yml` on every branch.
- Collaborators can create, edit, rename and delete exposed content/media. The three fixed JSON files use `operations: false`, so they cannot be created, renamed or deleted as whole files; the nested service and gallery lists remain editable.
- The media library is limited to `assets/cms-media/`. A collaborator can delete an image in that folder, so they should not delete an image while it is still referenced by a service, gallery entry or About section.
- No custom actions are configured.

For a one-editor workflow, keep the CMS branch choice simple and make sure the editor works on the production branch only. A save to `main` is a direct commit, not a draft awaiting developer approval.

## One-time manager setup

1. Make a backup of the original repository outside the Pages CMS project.
2. Confirm the default branch and the GitHub Pages publishing source in repository Settings → Pages.
3. Sign in at https://app.pagescms.org/ with the GitHub account that has write access to `arkanbeta/towerpetrol-website`.
4. Install the Pages CMS GitHub App for this repository only. Do not grant access to every repository unless required.
5. Open `arkanbeta/towerpetrol-website` in Pages CMS and select the intended branch (normally `main`).
6. Confirm the sidebar shows Website information, Services and Project gallery. Check that image uploads target `assets/cms-media/`.
7. Invite yourself at a second email address and make a test edit/upload. Pages CMS recommends testing the collaborator experience before inviting the team.
8. Confirm the edit creates a commit and the live site updates after the deployment finishes.
9. Remove the test collaborator.
10. Invite the company's IT employee under Project → Collaborators → Invite collaborator using their company email address.

## Company editor instructions

1. Open the invitation email.
2. Sign in using the exact email address that received the invitation.
3. Open Website information to edit phone numbers, email, WhatsApp messages, SEO and translations.
4. Open Services to update service cards. A service has one image and translations for English, Arabic and Kurdish.
5. Open Project gallery to upload photos, edit captions and choose Standard, Wide or Tall layout.
6. Save changes. Pages CMS creates a Git commit; the live website updates after the hosting deployment finishes.

The dashboard is hosted at https://app.pagescms.org/. It is not `towerpetrol.com/admin`.

## Publishing, backups and rollback

Pages CMS commits changes; it does not run the website deployment. If GitHub Pages publishes from `main`, each save to `main` can become live after the Pages deployment completes. There is no separate approval step in this free workflow.

Keep a backup outside the CMS-managed repository. If an edit breaks the website, use GitHub commit history to revert the affected content commit, then wait for deployment.

## Ownership and account handover

Because the company paid for the domain and website, agree that the company should control its domain registrar account and the long-term GitHub/hosting ownership. A clean arrangement is a company-owned GitHub organization/repository with the developer retained as a maintainer. Transfer ownership only after the company has its accounts ready and you have documented the current DNS and GitHub Pages settings. Keep the `CNAME` file and custom-domain configuration intact.

## Important hosting note

Pages CMS does not change the hosting provider. It only commits content to GitHub. Before treating GitHub Pages as the company's permanent commercial hosting, review GitHub's current Pages terms/policy with the company; the CMS setup does not resolve hosting-policy questions.

## Content safety

- Content JSON is public website content. Never store passwords, private tokens or confidential company documents in it.
- Uploaded images are committed to the Git repository. The upload limit is 5 MB per image; prefer optimized WebP.
- The CMS does not translate automatically. The editor must provide all three language versions.
- The current CMS setup does not manage the logo, hero video, page layout, colors or code.

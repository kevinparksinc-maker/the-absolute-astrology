# The Absolute • Observatory 2027

This is a UI upgrade for the December 12 app export. The root of this repository has a different version. Use the current Google Studio project as the working copy. Keep its backend, chart engines, account data, prompts, audio and dependency versions.

![Desktop home](previews/desktop.webp)

| New visitor | Saved profile | Explore |
|---|---|---|
| ![Home](previews/phone.webp) | ![Profile](previews/profile.webp) | ![Tools](previews/tools.webp) |

[Profile form](previews/form.webp) · [Horary](previews/horary.webp)

## Google Studio installation

Copy this entire upgrades/observatory-2027 folder into the working project at the same path. Run these commands from the app root in a working branch.

```sh
node upgrades/observatory-2027/apply.mjs .
node upgrades/observatory-2027/apply.mjs . --apply
npm run build
```

The first command checks compatibility without writing. The second applies 15 UI files on the original export. Running it again skips files already installed. Keep the manifest and client folder beside the installer. No new npm packages are required by the UI.

If the installer reports a mismatch, it stops before writing. Preserve newer logic. Compare the supplied components with the current project and merge only the presentation changes. The five small edits in manifest.json under changes are before/after pairs for profile setup and the four illustrated headers. The other ten files are in client/. Do not overwrite an existing app with this partial client directory.

## Review before release

- Check home without a profile, start setup, and open a saved profile. Test Edit profile and Continue your reading.
- Try a category, search and clear filters. Open and dismiss the navigation menu with Escape.
- Check Birth Chart, Current Energy, Reading and Horary with live chart data. Confirm interpretation requests still require a user action. Verify sign-in, Download and the AI guide in the target environment.
- Check the mobile dock and desktop navigation. Publish only after the app owner approves.

The production build passed locally. Browser previews used a simulated guest session and a fictional saved profile. Live services and Android packaging were not tested. The original export and the upgraded copy both reported a missing core/astrology/InvariantVectorEngine import in server/invariant-xyz-provider.ts during the TypeScript check. The original npm lockfile also differed from package.json. Leave working project dependencies in place.

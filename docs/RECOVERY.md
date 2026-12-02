# Source Recovery Record

## Origin

- Source repository: https://github.com/mishvxxxoroshiy-svg/Dark-atlas-v2.0
- Imported branch: `dev`
- Source snapshot commit: `a1db2a772c31ca1e9729f0a5f5731dd1b8c9eae3`
- Canonical destination: https://github.com/mishvxxxoroshiy-svg/Dark-Atlas
- Destination branch: `master`
- Import commit: `05bcb77cd15d4bfbc5dee024c1a8e16d91d9b3e8`

## Scope

The recursive source tree contained 170 entries, including 128 file blobs. All 128 source files were materialized into the destination repository, including application routes, UI components, map data, font assets, domain libraries, package metadata and lockfile. The destination's original GitVerse workflow folder and original README were retained; the source README was absent from the imported branch.

## History note

This was a source snapshot import, not a full Git history rewrite. The original source repository and its branch/commit history remain available as a recovery reference. The canonical repository now has the imported code in its own history.

## Verification note

GitHub confirmed that the destination tree contains the imported application and domain files. Automated CI was added after the import. Its build, lint and type-check results must be confirmed before the source repository is considered safe to retire.

## Retirement policy

Do not delete the source repository until:
1. the destination build and type checks pass;
2. key routes and mobile layouts have been manually checked;
3. required secrets and persistent storage are configured;
4. any source-only changes after the imported commit have been compared;
5. a backup of the source repository has been retained.

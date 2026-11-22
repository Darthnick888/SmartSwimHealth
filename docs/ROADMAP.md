# Roadmap

## Committed — server-backed accounts and offline cache

- Status: committed
- Origin: the original app needed account-backed storage and offline access.
- Decision: Supabase accounts own online pain and recovery rows with RLS; the
  PWA also keeps a device-local IndexedDB cache with a localStorage fallback.
- Blocked on: none for the current account-backed and offline-cache scope.
- Touch-list: authentication, Supabase schema, local data repository, privacy
  documentation, and both tracker pages.

## Decided-pending-choice — PWA icon assets

- Status: decided-pending-choice
- Origin: PWA audit found that installable PNG icons were not present in the repo.
- Decision: the manifest and metadata reference `/icons/icon-192.png` and
  `/icons/icon-512.png`; supply branded PNG files before release.
- Blocked on: the final Smart Swim Health icon artwork.
- Touch-list: `public/icons/icon-192.png`, `public/icons/icon-512.png`, and
  manifest verification.

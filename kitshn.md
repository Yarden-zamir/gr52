# Trip journal on kitshn

[`kitshn.recipe.ts`](kitshn.recipe.ts) serves the built `site/` folder as an [Active Site](https://github.com/Yarden-zamir/kitshn/blob/main/docs/user/active-sites.md).
The GitHub workflow uses OIDC. Build the HTML locally before delivery. Each preview has separate data.

The build runs `sh tools/kitshn-build.sh`. It checks the SHA-256 sums of both [October 2026 archives](https://github.com/Yarden-zamir/gr52/releases/tag/trip-log-2026-10-28) before extraction.
Keep `/log/yarden-zamir/photos/` and `/log/yarden-zamir/orig/` intact. They serve 231 historical entries and their original downloads.
The page applies the archived edits first and the shared key last. The archive uses no upload quota.

## Who can do what

Keep `everyone` at `view`. Give the family `use` on this site card. Check inherited access too.
The sign-in link at the foot of the journal returns the reader to the same page.
Anyone with `use` can change the shared log. Hidden pictures still have public URLs.

## Edit a day

Sign in, open the day and choose **Log** or **Tips**. Select the pencil.
Use **Add a picture** to insert a photo, then select **Save**. If another editor changed the text, keep your draft and compare the latest entry before saving again.

![The journal editor with the Tips tab open and a sample draft](docs/journal-editor.jpg)

## What the browser saves

- Each file has one row in `photos`. Its key combines the journal name and the first 12 hex digits of the file’s SHA-1.
- Photos have a copy up to 2000 px, a thumbnail and a map icon. Keep the original on your device.
- Videos keep their original format. Playback and HEIC/HEIF imports depend on the browser. The journal reads embedded capture dates and GPS before it resizes photos. Each file can reach 100 MiB. The site has 1 GiB for new uploads.
- Text, captions, locations, visibility and the cover share `edits.yarden-zamir`. Each save checks the version. A photo change in the text applies to the latest English and Hebrew paragraphs.
- `uv run tools/log_pull.py` copies edits and cover URLs into the journal. It leaves the live key and uploads in place. Rebuild for a new link preview.

| State | What happens on save or retry |
| --- | --- |
| The journal cannot read the edits or photo list | Cached data stays available for reading. Reload to edit. |
| The same file already exists | The page skips it before decoding, even after a rename. |
| The upload stops before the row | The page tries to remove the files whose IDs it received. Select the file again. |
| The row reply is lost | The page retries with the same ID and checks the row. A matching row confirms the save. |
| The site rejects the row or confirms it is absent | The page reports the creation error and tries to delete this attempt’s uploads. |
| Another upload wins the same row | The page keeps the other row and tries to delete only this attempt’s uploads. |
| The page cannot confirm the row | It keeps the files and reports the creation error. |
| Another writer changes the same text | The editor keeps the draft. Copy it, reopen the editor and merge the changes. |
| Another writer edits a different language | The page retries the text save against the new version. |
| The page closes during transfer | Unconfirmed files can remain in storage. Reopen the page and check the log before a retry. |
| A text save fails during a network outage | Keep the editor open and select Save again after reconnection. |

## Local checks

Use Chrome, uv and the kitshn CLI. On a fresh checkout, run `sh tools/kitshn-build.sh` first.
The two archives total about 1.23 GB. Without the archived index and edits, the editor stays locked.
Start a disposable local copy from this directory.

```sh
uv run src/build.py
uv run tools/links.py --no-net
kitshn check
kitshn try --no-build --port 8787
```

In a second terminal, run `uv run tools/check_journal.py --port 8787`.
The test writes sample data to the disposable copy and checks desktop English and mobile Hebrew.
It tests concurrent edits, failed reads, upload cleanup and offline access.
[The media checks](tools/check_media.js) use synthetic HEIF metadata with substitute pixels and a browser-recorded WebM clip.
Stop the preview with Ctrl-C. Restart it with `KITSHN_TRY_AS=anonymous` or `KITSHN_TRY_AS=view` before the same test to check read-only access.
The local identities simulate grants. Check the actual family access and sign-in on the published card.

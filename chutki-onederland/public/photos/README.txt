PHOTOS FOLDER — Chutki's Magical ONEderland
==========================================

Put Chutki's 12 real photos here with EXACTLY these filenames:

  chutki-01.jpg
  chutki-02.jpg
  chutki-03.jpg
  chutki-04.jpg
  chutki-05.jpg
  chutki-06.jpg
  chutki-07.jpg
  chutki-08.jpg
  chutki-09.jpg
  chutki-10.jpg
  chutki-11.jpg
  chutki-12.jpg

Notes
-----
* JPEG works best (.jpg). If a photo is .png/.webp/.jpeg, convert or rename
  it, or update the path in src/config/site.config.ts.
* Original proportions are always preserved in enlarged views. The site never
  alters faces or applies filters.
* Captions default to "Memory 01" ... "Memory 12" (editable in
  src/config/site.config.ts). Only relabel as months if the family confirms
  the photos are in chronological order.
* Missing files are fine: the site shows a graceful placeholder until the
  real photo is added.
* BEFORE DEPLOYING: strip location metadata (EXIF GPS) from every photo, e.g.:

    exiftool -overwrite_original -gps:all= -xmp:geotag= chutki-*.jpg

  (Windows: install ExifTool from exiftool.org, or use your photo app's
  "remove location data" option.)
* PARENT PERMISSION is required before publishing any photo of a child.
  Use parent-approved, access-controlled hosting. An unlisted URL or a
  client-side PIN is NOT real privacy.
* This folder is ignored by .gitignore — never commit real family photos to
  a public repository.

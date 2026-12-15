#!/usr/bin/env bash
# Downloads every image used by the site from Figma into public/assets.
#
# The Figma MCP asset URLs are temporary (they expire ~7 days after they were generated).
# If a download fails with 403/404, re-run the design-to-code request to get fresh
# URLs and update the four TOKEN_* values below (the long UUID in each asset URL).
set -euo pipefail
cd "$(dirname "$0")/.."

BASE="https://www.figma.com/api/mcp/asset"
TOKEN_DESKTOP="f6b72a81-bce9-428a-b7f6-3520044fb725"   # desktop frame (1:2)
TOKEN_MOBILE="f52bc471-67b6-420a-bcb2-88f88008cac3"    # mobile page frame (1:340)
TOKEN_HERO_M="6f0f91be-e6b6-4a0b-9a89-34d7731535ce"    # mobile hero frame (43:44)
TOKEN_MENU="3e56a542-29d0-42e6-86c7-933566815bdd"      # mobile menu frame (6:32)

fail=0
dl() { # dl <token> <file-on-figma> <destination under public/assets>
  local token="$1" file="$2" dest="public/assets/$3"
  mkdir -p "$(dirname "$dest")"
  if curl -fsSL "$BASE/$token/$file" -o "$dest"; then
    [ -s "$dest" ] && echo "ok    $3" || { echo "EMPTY $3"; fail=1; }
  else
    echo "FAIL  $3"; fail=1
  fi
}

D="$TOKEN_DESKTOP"; M="$TOKEN_MOBILE"; H="$TOKEN_HERO_M"; U="$TOKEN_MENU"

# ── hero / brand / social ──
dl $D 1087f12b223c5d87.png hero/photo.png
dl $D ee5ff52ebcb8941d.svg hero/diagonal.svg
dl $D d1554d42ed7288c4.svg brand/logo.svg
dl $H 8e4e6b82998df611.svg brand/logo-mobile.svg
dl $D e3314bb046eb9478.svg social/mail.svg
dl $D f414f38f90ec98c3.svg social/github.svg
dl $D 87e235b129a63755.svg social/linkedin.svg
dl $H 0b90be937a4c70ca.svg social/m-mail.svg
dl $H c4e3ac0d83ad483b.svg social/m-github.svg
dl $H 01aaec0da0b646e6.svg social/m-linkedin.svg

# ── mobile header + menu ──
dl $H 87a7be773a35e90b.svg mobile/nav-bar.svg
dl $H 037a0aaa0e040af0.svg mobile/hamburger.svg
dl $U f2d812925206f3ad.svg mobile/menu-bar.svg
dl $U 2a957be2f47d2590.svg mobile/close.svg
dl $U 32e113cd9745bb29.svg mobile/menu-row.svg
dl $U d326c2a275bbc0c6.svg mobile/menu-row-contact.svg

# ── IT Berries art ──
dl $D a5e609dcb9655625.svg itb/ellipse-1.svg
dl $D 7ee061a660810e43.svg itb/ellipse-2.svg
dl $D 922ab5611ac281da.svg itb/rectangle-26.svg
dl $M 00bd638593d7284c.svg itb/m-ellipse-1.svg
dl $M f79ad290a70b17a9.svg itb/m-ellipse-2.svg
dl $M 74d788aedc75d828.svg itb/m-rectangle-26.svg
dl $M aee3e5a123aa7a04.svg itb/m-background.svg

# ── about ──
dl $D 4dd4b2594801e474.png separator-black.png
dl $D bac95eb4de5183b0.png services/design.png
dl $D d1633bb98d603258.png services/development.png
dl $D 3989b13735858be5.png services/maintenance.png

# ── skills ──
dl $D e5b461ee3e5d6cc8.svg skills/header-frame.svg
dl $D 04ff91f3c9997b8a.svg skills/html5.svg
dl $D 56def8ea18a6cc33.svg skills/css3.svg
dl $D 44accab915fa13e4.svg skills/sass.svg
dl $D 5f3b8c01cc1a3f96.svg skills/javascript.svg
dl $D bc4a6935086bbfce.svg skills/react.svg
dl $D e91620aae4c3d1af.svg skills/bootstrap.svg
dl $D 006474649219fc60.png skills/git.png
dl $D 30b967eae8b25495.svg skills/figma.svg
dl $D 6a122d42f752766d.svg skills/nodejs.svg
dl $D c88d1c95e14a5898.svg skills/mysql.svg
dl $D cfe5780cb649e62a.svg skills/mongo-leaf.svg
dl $D 4c97223822365e86.svg skills/mongo-stem.svg
dl $D b4d640957b04b21a.svg skills/mongo-shine.svg
dl $D 8abb5ac5b2b821fd.svg skills/typescript.svg
dl $D cffc2bd45a74f6fc.png skills/english.png
dl $D 2b5789d3616f1568.png skills/spanish.png
dl $D c64c6601344f10bc.png skills/cpp.png
dl $D 6d5c3ca7e4ead436.png skills/c.png

# ── portfolio ──
dl $D 56549139247435b7.png portfolio/header.png
dl $D e231af4613779056.png portfolio/tile-a.png
dl $D 6a006e377802c76f.png portfolio/tile-b.png
dl $D 479029593873ff31.png portfolio/tile-c.png

# ── footer ──
dl $D 65b2bd9f2eaa09f0.svg footer/icon-1.svg
dl $D 16ff85fc821fd290.svg footer/icon-2.svg
dl $D acdb2cff603969c3.svg footer/icon-3.svg
dl $D 86df23677ae416a6.svg footer/icon-4.svg
dl $D b2b3522044458062.svg footer/arrow.svg

echo
[ "$fail" = 0 ] && echo "All assets downloaded." || { echo "Some assets failed — see above."; exit 1; }

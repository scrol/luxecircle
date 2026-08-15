# Version snapshots

Annotated git tags mark **major restore points**. Use these when you want the site as it was at a named milestone — without hunting through commit history.

## Current tags

| Tag | Commit idea | Restore this when you want… |
|-----|-------------|-----------------------------|
| [`milestone/luxecircle-v1`](https://github.com/scrol/luxecircle/releases/tag/milestone/luxecircle-v1) | First public platform | Branding, Chapora/properties UI, tabbed listing detail, early admin |
| [`milestone/luxecircle-v2`](https://github.com/scrol/luxecircle/releases/tag/milestone/luxecircle-v2) | Production + visual system | Neon CMS, JWT admin, leads inbox, DB product routes, audit fixes, colorful amenity/location icons |

List every tag on a machine:

```bash
git fetch --tags
git tag -l -n20
```

## Restore a previous version

Inspect it (read-only checkout):

```bash
git switch --detach milestone/luxecircle-v2
```

Work from it as a branch (safe — `main` stays put):

```bash
git switch -c restore/v1 milestone/luxecircle-v1
```

Put `main` back to a snapshot **locally** (does not change GitHub until you push):

```bash
git switch main
git reset --hard milestone/luxecircle-v2
```

To publish that restore, you would need a force-push to `main`. Only do that if you are sure; it rewrites production history.

## Cut the next major version

After a large, coherent change (not every UI tweak):

```bash
git add -A
git commit -m "Describe why this is a milestone."
git tag -a milestone/luxecircle-v3 -m "$(cat <<'EOF'
LuxeCircle v3 milestone — safe revert point

What landed:
- …
EOF
)"
git push origin HEAD
git push origin milestone/luxecircle-v3
```

Then add a row to the table above.

Skip tagging for small copy/layout fixes. Tag when you would be unhappy if the next week of work had to be thrown away without an easy rollback.

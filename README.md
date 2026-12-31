# Broad Reach brand hub

Brand assets, templates and guidelines for Broad Reach teams.
Live site: https://broadreach-brand.github.io/brand-hub/

## Updating the live site
This site is a copy of the "Broad Reach brand hub" artifact in Claude. Update it after every change there.

1. Get the current files from the artifact into a folder. Read the live artifact first, so no one else's change is lost.
2. Run `python3 tools/public.py <that folder> <this folder>`. It copies the files, asks search engines not to list the site, and makes browsers load the new version.
3. Projects set to Public in the artifact go in a JSON list, given as a third argument. Never add private projects.
4. Commit and push to `main`. The site updates in a minute or two.

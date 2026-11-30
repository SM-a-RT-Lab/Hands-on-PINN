AUTO-DISCOVERING HANDS-ON-PINN HOMEPAGE

Upload/replace ONLY home/index.html in your repository:
https://github.com/SM-a-RT-Lab/Hands-on-PINN

The homepage automatically detects public root-level moduleN folders (module0, module2, module3, module4, ...).
Module 1 remains the special case at the repository root: index.html.
Every new module should be committed as module4/index.html, module5/index.html, etc.

How discovery works: the browser reads the public GitHub Contents API, then checks whether the corresponding GitHub Pages index.html URL exists. No token or backend is needed for a public repository. GitHub's unauthenticated API is rate limited; a fallback list shows modules 0-3 if GitHub cannot be reached. This fallback is not automatic and won't display later modules during an API outage.

For a custom description of a new module, edit the CATALOG object inside home/index.html (optional). Unlisted modules appear automatically with a generic title and description. Refresh the homepage to see newly deployed modules.

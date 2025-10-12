
🐛 Bug Report: Broken Navigation Links in Live Server
The Problem
When you launch index.html using the VS Code Live Server extension, clicking on any navigation link (like "Home", "About", etc.) results in a Cannot GET error.

Why This Happens
The links in the navigation menu use relative paths (e.g., ../pages/about.html). Live Server creates a web server at the root of the project folder. The relative paths are trying to navigate from the current file's location, which creates an incorrect URL that the server doesn't understand.

Example of a broken URL: .../templates/template-k../home/home.html

✅ The Solution: Use Root-Relative Paths
To fix this, we need to change all navigation links to be root-relative. This means every link should start with a forward slash (/), telling the browser to always start from the project's main folder.

How to Fix It
Identify Navigation Links: Look for the <nav> or <header> sections in all .html files (e.g., index.html, pages/home.html, pages/about-us.html, etc.).

Update the href attribute: Add a / to the beginning of the path in every <a> tag.

Example
Before (Broken 😞):

HTML

<a href="pages/about-us.html">About</a>
or

HTML

<a href="../templates/template-kit/about-us/about-us.html">About</a>
After (Fixed! 😄):

HTML

<a href="/pages/about-us.html">About</a>

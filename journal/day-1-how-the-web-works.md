---
title: "Day 1 - How the Web Works"
date: 2026-12-24
tags: [http, dns, browser, devtools, github]
---

# Day 1 - How the Web Works

**Student:** Pradeep S  
**Lab:** P1 - Environment Setup and First Repository

## Aim

To understand the basic working of the web, set up the development environment, create a simple webpage, and publish it using GitHub Pages.

## What I learned

- When a user enters a website address, the browser uses DNS to find the server's IP address.
- The browser sends an HTTP or HTTPS request to the server.
- The server responds with resources such as HTML, CSS, JavaScript, images, or JSON.
- The browser processes these resources and displays the webpage.
- HTTPS protects data in transit by encrypting the connection between the browser and the website.

## Common HTTP status codes

| Status code | Meaning |
|---|---|
| 200 | OK - request succeeded |
| 301 / 302 | Redirect |
| 404 | Not Found |
| 500 | Internal Server Error |

## Tools installed / used

- Git - version control
- Visual Studio Code - code editor
- Node.js - JavaScript runtime
- Web browser - testing and DevTools

## What I built

I created a simple responsive webpage using:

- `index.html` for the page structure and my introduction
- `style.css` for styling

## Git commands practiced

```bash
git status
git add .
git commit -m "Add P1 Hello World webpage and journal"
git push origin main
```

## DevTools Network observation

1. Open a website in Chrome or another browser.
2. Press `F12` or `Ctrl + Shift + I`.
3. Select the **Network** tab.
4. Reload the webpage.
5. Observe requests, resource types, status codes, and time taken.
6. Select a request to inspect its headers and response.

**Screenshot:** Add your own screenshot at `screenshots/devtools-network.png` in this repository.

## Problems faced and solutions

- I learned that Git commands must be run from the project folder in the terminal.
- I checked the repository status before committing to confirm which files were changed.
- I used GitHub Pages settings to publish the website from the `main` branch and root folder.

## Result

A basic Hello World webpage containing my name was created and prepared for publishing through GitHub Pages.

## Live website

Add the exact published URL shown in **GitHub → Repository → Settings → Pages**:

`[Paste your live GitHub Pages URL here]`

## Repository

`https://github.com/Pradeep08-coder/javascript-experiment-lab`

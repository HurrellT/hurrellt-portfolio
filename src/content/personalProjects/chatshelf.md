---
title: ChatShelf
img: chatshelf/cover.webp
description: A local library for organizing ChatGPT, Claude and Gemini conversations in Chrome and Firefox.
link: https://hurrellt.vercel.app/chatshelf
sourcecode: https://github.com/HurrellT
linkAvailable: true
sourcecodeAvailable: false
gallery:
  width: 1280
  height: 800
  images:
    - src: chatshelf/en/01-library.webp
      alt: Four favorite folders above a list of chats from ChatGPT, Claude and Gemini
      caption: Keep favorite folders within reach.
    - src: chatshelf/en/02-auto-organize.webp
      alt: Five chat titles selected for folder suggestions from Claude
      caption: Choose which titles to share with an assistant.
    - src: chatshelf/en/03-subfolders.webp
      alt: Work folder expanded in the sidebar with four subfolders in dark mode
      caption: Browse nested folders in dark mode.
    - src: chatshelf/en/04-search.webp
      alt: A grid with nine results for the search term design
      caption: Search across all three assistants.
    - src: chatshelf/en/05-import.webp
      alt: Three Japan travel chats selected for import into the Personal folder
      caption: Import chats from open tabs together.
---

I built ChatShelf to find a conversation even when I’ve forgotten which assistant I asked. [Explore ChatShelf](/chatshelf) in English or Spanish. The Chrome and Firefox store listings are pending.

### Inside the extension

- Save a chat from the toolbar, paste its link or import several conversations at once.
- Drag chats and folders into a hierarchy, star favorites and search by title, folder or platform.
- Review new chats when you open the library or enable automatic imports and title updates.
- Ask an assistant for folder suggestions and review each move before applying it.

I used TypeScript, React, Vite and WebExtension APIs. Each browser profile keeps its own library. You can move your saved links between browsers with a JSON backup.

[How ChatShelf handles your data](/chatshelf/privacy-policy)

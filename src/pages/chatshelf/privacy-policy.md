---
layout: ../../components/product/PolicyLayout.astro
projectSlug: chatshelf
title: ChatShelf — Privacy policy
lang: en
description: What ChatShelf saves in your browser, when it reads open tabs and what an assistant can see if you request folder suggestions.
---

# ChatShelf privacy policy

Updated December 23, 2026

ChatShelf is a Chrome and Firefox extension developed by Tomás Hurrell. You can organize links locally without a ChatShelf account. For privacy questions, email [hurrelltomas.dev@gmail.com](mailto:hurrelltomas.dev@gmail.com?subject=ChatShelf).

## Your library and permissions

ChatShelf uses browser storage for conversation links and titles, folders, favorites, last-used times, import preferences and skipped links. It also stores display and language preferences locally. Accounts used within one browser profile share that library. Chrome and Firefox keep independent copies.

Site access and scripting permissions on chatgpt.com, claude.ai and gemini.google.com let ChatShelf save the current conversation, read titles and links in open tabs and loaded sidebars, and help you request suggestions. The library does not archive message bodies.

After the first save or import, ChatShelf can check for new conversations and refresh titles when you open it, return to it or leave the library visible. By default it asks before importing new links. In **Settings → Chat updates**, you can disable both checks or choose automatic imports. These checks never ask an assistant to organize your chats.

## Optional assistant suggestions

For a batch, ChatShelf prepares a draft containing selected titles and folder names on the assistant site you choose. Titles can come from other providers. The draft excludes conversation URLs and message bodies. When you ask a single chat, the draft includes folder names in the existing conversation so the assistant can use that context.

The site can access text as soon as it appears in its editor, even before you press Send. Firefox may ask for optional website content permission first. If you decline, you can copy the prompt manually. You decide whether to send it. ChatShelf looks for the matching reply in that tab for up to five minutes and lets you review the suggested changes.

Your provider handles drafts and sent messages under its own settings and policies. See [OpenAI](https://openai.com/policies/privacy-policy/), [Anthropic](https://www.anthropic.com/legal/privacy) and [Google](https://policies.google.com/privacy).

## Storage, sharing and deletion

ChatShelf has no developer-operated sync, analytics or advertising service. It does not send your library to the developer or sell your information. It uses data obtained through browser APIs only for the features described here.

You can remove saved chats, delete folders and clear skipped links in Settings. Uninstalling the extension clears its local storage. These actions leave the original conversations and any sent prompts with their providers. Manage those separately on each site.

JSON backups contain private links, titles, folder organization and favorites in plain text. Keep them private and delete any exported files separately. Restoring a backup merges it into the current library.

## External sites

This site is hosted by [Vercel](https://vercel.com/legal/privacy-notice), which may process normal web request logs. The optional donation link opens [Ko-fi](https://ko-fi.com/Privacy). Neither needs access to your library.

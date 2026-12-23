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

### Encryption and backups

Starting with version 1.3.0, ChatShelf encrypts the local library with AES-256-GCM. When you first open the updated extension, it encrypts the previous library in place. The browser keeps the key separately in the extension’s IndexedDB. ChatShelf can use this key automatically, so anyone who can use your browser profile can also open your library. Language, theme and layout preferences remain outside the encrypted library.

Keep a backup before clearing profile data. Losing the local key can make the library unreadable. New JSON exports protect your links, titles, folders and favorites with a separate password that you choose. ChatShelf does not save or recover that password.

Older versions stored the library and exported JSON files in plain text. Restoring a backup merges it into the current library. ChatShelf can still import older files, but it cannot update or delete copies you previously exported. Store those files securely or replace them with encrypted backups.

## Limited Use

ChatShelf’s use and transfer of information received from Google APIs complies with the [Chrome Web Store User Data Policy](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq), including its [Limited Use requirements](https://developer.chrome.com/docs/webstore/program-policies/limited-use).

ChatShelf uses this information only to help you save, organize and reopen conversations. Optional folder suggestions share the information described above with the assistant you choose. ChatShelf does not sell user data or use it for advertising, credit decisions or lending.

## External sites

This site is hosted by [Vercel](https://vercel.com/legal/privacy-notice), which may process normal web request logs. The optional donation link opens [Ko-fi](https://ko-fi.com/Privacy). Neither needs access to your library.

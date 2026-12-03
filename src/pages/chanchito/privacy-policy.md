---
layout: ../../layouts/PrivacyPolicyLayout.astro
title: Chanchito — Privacy Policy
projectName: Chanchito
projectSlug: chanchito
lang: en
description: How Chanchito stores your ledger, fetches optional exchange rates, and lets you manage your data.
---

# Chanchito — Privacy Policy

**Last updated: December 3, 2026.**

Chanchito is a personal ledger for Android developed by **Tomás Hurrell (HurrellT)**.

## Ledger data and storage

Accounts, balances, transactions, categories, budgets, and settings are stored in a local database on your device. Chanchito does not require an account, connect to your bank, or send your ledger to the developer. It has no advertising, analytics, or automatic cloud backups.

You can attach a receipt by choosing a file through Android's file picker. Chanchito stores a reference to that file and uses the access you grant through the picker to open it. The file stays with the storage provider you selected.

## Optional exchange-rate lookups

You can enter rates by hand and use saved rates offline. If you request a quote, Chanchito sends the source currency and either the selected date or a request for the latest rate over HTTPS to the public exchange-rate feed hosted by jsDelivr, with a Cloudflare Pages endpoint as a fallback. These hosts may receive standard connection information such as your IP address. The lookup does not send account details, balances, transactions, or receipts.

## Importing, exporting, and deleting data

Chanchito reads only the CSV file you select for import. When you export, Android lets you choose where to save the file. Exported CSV files contain unencrypted financial information and remain wherever you save or share them. Ledger CSV exports cover accounts and records and omit data such as budgets, settings, and receipt files.

You can edit or delete records in the app. To remove the local ledger and app settings, clear Chanchito's storage in Android or uninstall the app. Delete exported files and original attachments separately if you want to remove those copies.

## Contact and changes

For privacy questions, email [hurrelltomas.dev@gmail.com](mailto:hurrelltomas.dev@gmail.com?subject=Chanchito%20privacy). If you email the developer, your address and the information you provide are used to respond. The date above shows when this policy was last updated.

---
title: Request Recon
img: request-recon/cover.webp
description: A Chrome DevTools extension for inspecting traffic and testing frontend behavior with custom REST and GraphQL responses.
link: https://hurrellt.vercel.app/request-recon
sourcecode: https://github.com/HurrellT/request-recon
linkAvailable: true
sourcecodeAvailable: true
gallery:
  width: 1280
  height: 800
  images:
    - src: request-recon/en/rules.webp
      alt: DevTools showing captured requests, a JSON response and five saved rules
      caption: Manage rules alongside live traffic.
    - src: request-recon/en/response.webp
      alt: Response headers and formatted JSON for a GET request
      caption: Inspect and copy response data.
    - src: request-recon/en/graphql.webp
      alt: GetWorkspace query and variables in the request inspector
      caption: Inspect a GraphQL operation.
    - src: request-recon/en/editor.webp
      alt: Rule editor matching POST requests by GraphQL operation name
      caption: Match a single operation on a shared endpoint.
    - src: request-recon/en/ai.webp
      alt: Optional AI response generator with the local Ollama provider selected
      caption: Choose a model for a mock response.
---

I built [Request Recon](/request-recon) to test what happens when an API returns an empty list, different data or a service error. A saved rule changes the response the browser receives when the request runs again. The original request still reaches the server.

### The latest DevTools panel

- Filter traffic by URL, method or GraphQL operation and copy headers or formatted JSON.
- Adjust the status, headers and body of a response, or simulate a failure.
- Manage rules beside the inspector, import or export them and toggle them from the toolbar.
- Optionally generate sample data with a local or cloud model. Review the sample before sharing it and the result before saving it.

Built with SolidJS 2, Vite and Chrome extension APIs. The screenshots show the latest development build. The [Chrome Web Store version](https://chromewebstore.google.com/detail/request-recon/ejcfbfnakgdgiiknapdkhdkfminchkja) may look different.

[How Request Recon handles captured data](/request-recon/privacy-policy)

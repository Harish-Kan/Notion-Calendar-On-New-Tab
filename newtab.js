// Notion Calendar sets `frame-ancestors` to Notion's own origins, so it can't be
// embedded here — the new tab has to navigate to it. `replace` instead of `href`
// keeps this page out of history, so Back from the calendar doesn't bounce here.
location.replace("https://calendar.notion.so/");

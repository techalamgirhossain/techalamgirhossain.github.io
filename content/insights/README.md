# Engineering Notes

Put one `.mdx` file per article here. The section (/insights/ and
/de/insights/) is only built and linked once at least one published note
exists, so an empty section never appears on the site.

```mdx
---
title: Why I prefer role-based locators in Playwright
description: One or two sentences for the list and for search engines.
date: 2027-01-15
updated: 2027-02-01        # optional
category: Test automation
locale: en                 # language the note is written in: en or de
tags: [playwright, testing]
draft: true                # remove when ready to publish
---

Text in Markdown. Use ## and ### headings; they build the table of contents.
Code blocks are highlighted at build time.
```

Files starting with `_` are ignored. See tests/fixtures/insights/ for a
working example.

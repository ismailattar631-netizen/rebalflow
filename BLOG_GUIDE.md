# Rebalflow blog: how posts are published

This file is the playbook for the blog on rebalflow.com. A new post goes out once every 3 days. Quality beats frequency: every post should be the most useful page on the internet for its specific question. Follow this exactly.

## Where things live

- Posts: `content/posts/YYYY-MM-DD-<slug>.md` (Markdown with YAML front matter)
- Images: `public/blog/<slug>/<name>.jpg` and referenced as `/blog/<slug>/<name>.jpg`
- Blog pages are generated automatically: `/blog` (index) and `/blog/<slug>`. The sitemap updates itself.
- Pushing to `main` on GitHub deploys to production on Vercel within about a minute.

## Front matter (all fields required unless noted)

```yaml
---
title: "Clear, specific title with the main keyword early (50–65 characters ideal)"
description: "One or two sentences, 140–160 characters, written for a human scanning Google results."
date: YYYY-MM-DD
author: Ismail
tags: [AI UGC ads, ...]
image: /blog/<slug>/<first-screenshot>.jpg
imageAlt: "What the screenshot actually shows"
---
```

The slug is taken from the file name after the date. Use lowercase words joined by hyphens, 3–7 words, containing the main keyword. Never reuse a slug that already exists.

## Topic rules

- Niche: AI UGC ads and the tools, platforms and tactics around them (AI video tools, avatars, ad platform policy, creative testing, hooks, scripts, e-commerce video, AI prompts for ads).
- Pick something genuinely new or trending in the last 2–3 weeks: a tool launch or update, a platform policy change, a new feature in Meta/TikTok/Google/YouTube ads, new data or research. Check the web first.
- Before choosing, list existing posts in `content/posts/` and do not repeat a topic or angle already covered. A follow-up on a changed situation is fine if it adds new facts.

## Writing rules (this is what makes it read like a person wrote it)

- 1,500–2,200 words. Every section has to earn its place; no padding.
- Depth over breadth: answer one specific question completely. Go further than the top Google results do: a worked example, a comparison table, exact settings or steps, real limitations and gotchas.
- Use at least 3 strong primary sources, and cross-check any number in two places where possible.
- Pick one main search query the post should rank for and use it naturally in the title, first paragraph, one H2 and the description. No keyword stuffing.
- Write like a practitioner talking to another practitioner: plain words, short and long sentences mixed, an opinion where one is warranted. First person plural ("we") is fine for advice and general practice.
- Open with the situation and why it matters now. No "In today's fast-paced digital landscape", no "Let's dive in", no "In conclusion", no "game-changer", "unlock", "elevate", "seamless", "leverage", "revolutionize", "delve".
- Use H2 sections, short paragraphs, a table or numbered checklist when it genuinely helps.
- Every factual claim (dates, numbers, policy wording, features, prices) must come from a source fetched during this run, and the source must be linked inline. Prefer official sources (company blogs, help centres, docs) over aggregators.
- Never invent statistics, quotes, client stories, results, prices or personal anecdotes. If a fact can't be verified, leave it out.
- Paraphrase sources in your own words. At most one short quote (under 15 words) per source.
- Include a practical section: a checklist, steps, or "what to do this week".
- Add one natural internal link to a relevant Rebalflow page (e.g. `/services/ai-ugc-video-ads`, `/services/product-video-ads`, `/services/prompt-packs`) or an earlier post. Do not oversell.
- End with a short italic sources line naming the main sources and a reminder that policies/tools change.
- Mention India or Indian brands only where it is genuinely relevant.

## Screenshots (required: at least 1, ideally 2)

- Take real screenshots in the user's Chrome browser (Claude in Chrome tools, `screenshot` with `save_to_disk: true`) of the actual pages the article discusses: the official announcement, help-centre page, tool interface or pricing page.
- Crop with Pillow to the relevant part. Remove anything personal: profile pictures, account names, emails, notification badges, browser chrome. Save as JPEG quality ~86, max width 1400 px.
- Give every image descriptive alt text and a caption in the Markdown title slot that names the source page, e.g.
  `![Alt text](/blog/<slug>/name.jpg "Screenshot: Google Ads Help, 'Page title'")`
- Do not screenshot logged-in dashboards that show the user's data, paywalled content, or images of real people.

## Publishing steps

1. Pull latest `main`.
2. Add the post and images.
3. Run `npm install` (if needed) and `npx next build`. Fix any error before pushing.
4. Commit with message `Blog: <title>` and push to `main`.
5. Wait ~90 seconds, then open `https://rebalflow.com/blog/<slug>` and confirm it loads (HTTP 200), shows the title and the images.
6. In Google Search Console (account rebalflow@gmail.com, property https://rebalflow.com/), inspect the new URL and click "Request indexing".

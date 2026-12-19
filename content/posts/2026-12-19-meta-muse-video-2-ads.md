---
title: "Meta Muse Video 2 for ads: what UGC advertisers can use now"
description: "Muse Video 2 for ads, explained: where Meta's new model runs today, what a UGC test batch costs, the fake-endorsement block, and a prompt workflow."
date: 2026-12-19
author: Ismail
tags: [AI UGC ads, Meta ads, Muse Video 2, AI video, Ads Creative Studio]
image: /blog/meta-muse-video-2-ads/meta-muse-video-2-announcement.jpg
imageAlt: "Meta Newsroom article titled Tell Your Story With New Muse Image and Video Features, dated December 16, 2026"
---

On December 16, Meta released Muse Video 2, its new video model, and said it will power video generation inside Ads Creative Studio. So the company that runs the auction now has a model that makes 30-second clips with synced dialogue, and it's putting that model next to your ad account. Muse Video 2 for ads isn't live yet, but the specs, prices and rules are already public.

For anyone making AI UGC ads, that raises questions the launch coverage mostly skips. What can you actually use today? What does a test batch cost? Will it make the testimonial-style videos UGC ads are built on? (Mostly not, and that's on purpose.) This post answers those from Meta's own announcement, API docs, pricing page and prompting guide.

One caveat first: the model is three days old. We haven't run Muse Video 2 creatives in live campaigns yet, so this is a setup guide, not a results report.

![Meta Newsroom article announcing Muse Video 2 and Muse Image 2, dated December 16, 2026](/blog/meta-muse-video-2-ads/meta-muse-video-2-announcement.jpg "Screenshot: Meta Newsroom, 'Tell Your Story With New Muse Image and Video Features'")

## The short version

- **What it is:** a video model that makes one clip of 4 to 30 seconds per request, with audio, from a prompt plus up to 20 reference images, 5 videos and 5 audio clips.
- **Where it runs today:** the Muse app and Meta AI, new effects in Instagram and Edits, and the Meta Model API. **Not yet** in Ads Creative Studio, and Meta gave no date.
- **Cost on the API:** $0.08 per second of generated video, so a 15-second clip is $1.20. Video you send in to edit or extend is billed at the same rate.
- **Output:** 720p only, 24 fps, MP4. Vertical comes out at 720x1280.
- **The UGC catch:** Meta's docs list "realistic deceptive content such as fake endorsements" as always blocked.

## Where Muse Video 2 for ads stands today

Meta's [Newsroom post](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/) splits the launch in two. Creators and small businesses can make ads in Muse now and share them to their channels. For advertisers, the models "will power" image generation in Advantage+ creative (that's Muse Image 2) and video generation in Ads Creative Studio (Muse Video 2). It's future tense, and there's no rollout date or country list.

![Meta Newsroom paragraph saying the models will power image generation in Advantage+ creative and video generation in Ads Creative Studio](/blog/meta-muse-video-2-ads/meta-muse-advertisers-paragraph.jpg "Screenshot: Meta Newsroom, 'Tell Your Story With New Muse Image and Video Features'")

Here's where you can use it right now:

| Surface | Muse Video 2 today? | Useful for ads? |
|---|---|---|
| Muse app / Meta AI | Yes | Quick concepting. You download and upload the result yourself. |
| Instagram Stories, Edits | Yes, as new video effects | For organic posts, not ad production |
| Meta Model API / Muse Code | Yes, pay as you go | The most control: references, exact length, ratio, batch runs |
| Ads Creative Studio | Announced, no date | Will sit next to your performance data |
| Advantage+ creative | Image generation only (Muse Image 2), announced | Static variations, not video |

If you haven't opened [Ads Creative Studio](https://www.facebook.com/business/tools/ads-creative-studio) yet, it's worth doing now. Meta describes it as a separate space for creative strategy. It groups your existing ads into creative styles, flags ad sets below your performance thresholds and ranks your top single-image and single-video ads from the last 7 days, by purchase ROAS unless you change it. Eligible advertisers reach it through the tools tab in their ad account. When video generation lands there, it will be fed by that analysis, so it pays to learn that side first.

TikTok is going the same way. In November it added newer Seedance models to Symphony that can generate up to 30 seconds per prompt, [according to Social Media Today](https://www.socialmediatoday.com/news/tiktok-updates-its-ai-video-ad-tools/874209/). Both big short-video ad platforms now ship their own generator inside the ad tooling.

## What the model actually does

The [API docs](https://dev.meta.ai/docs/muse-video) describe four modes, and each maps onto a common UGC production job:

1. **Create.** A clip from a prompt and reference images: a face, a product, a room, a first frame. This is your hook or full ad.
2. **Continue.** Pass a finished clip as `previous_video`, and the new clip picks up from its last frame. This is how you go past 30 seconds.
3. **Edit.** Pass a clip and describe the change: restyle it, add or remove an object, change the camera move. This is a cheap way to vary a winner's setting without reshooting the performance.
4. **Voice and audio references.** Up to five voice or music clips, so a presenter can keep one voice across ads.

The specs that matter for paid social:

- Length from 4 to 30 seconds in whole seconds. The default is 10.
- Six ratios, including 9:16 (720x1280), 1:1 (720x720) and 3:4 (720x960). There's no 4:5 option.
- **720p is the only resolution.** If your workflow expects 1080x1920 masters, you'll need an upscaling step.
- Renders usually take one to four minutes.
- Finished videos are deleted 30 days after the job ends, so download them.
- Muse Video 2 **isn't covered by zero data retention**: the job keeps your inputs and output. Think about that before you upload unreleased product shots.

Meta is also open about the weak spots. Character identity holds "not always exactly", voices can change from one clip to the next, and music may not carry over cleanly when you extend a clip.

## What a test batch costs: a worked example

The [pricing page](https://dev.meta.ai/docs/pricing-rate-limits#muse-video-pricing) is simple: $0.08 per second of generated video, with the audio track and reference images included. Video you send in, whether a clip to edit or one to continue, is also billed per second.

![Meta Model API pricing table showing Muse Video 2 at $0.08 per second for generated video and for input video](/blog/meta-muse-video-2-ads/muse-video-2-api-pricing.jpg "Screenshot: Meta Model API docs, 'Pricing and rate limits'")

That second line changes the maths. Say you plan one AI UGC concept with five hooks and test them properly:

| Job | Seconds billed | Cost |
|---|---|---|
| 5 hooks × 3 takes × 8 s | 120 s generated | $9.60 |
| 1 body clip, 20 s, 2 takes | 40 s generated | $3.20 |
| Edit the winning hook into 2 new settings (8 s in, 8 s out, each) | 32 s | $2.56 |
| **Total** | 192 s | **$15.36** |

Now compare two ways of making an 18-second ad. One 18-second take costs $1.44. A 10-second clip plus an 8-second extension costs $0.80 for the first clip, then $1.44 for the extension: 10 seconds of input plus 8 of output. That's $2.24 in total, more than 50% extra. Meta's own [prompting guide](https://dev.meta.ai/docs/skills/muse-video-2-guide.md) recommends one take for anything up to 30 seconds, says splitting a dialogue-free clip into chunks tends to look worse, and keeps extensions for videos longer than 30 seconds.

So under 30 seconds, don't chain clips. Generate in one take and fix the ending only if it breaks.

## The fake-endorsement block, and what it means for UGC scripts

Most coverage skipped this part. The docs' safety section lists what is always blocked, and "realistic deceptive content such as fake endorsements" is on that list, along with A-list celebrities, national politicians and iconic studio characters. The check runs on the prompt, the references and the finished video together. Meta also warns that the same prompt can pass on one run and fail on the next.

![Muse Video 2 API docs Safety section listing famous people, always-blocked content including fake endorsements, and how blocked videos fail](/blog/meta-muse-video-2-ads/muse-video-2-docs-safety.jpg "Screenshot: Meta Model API docs, 'Video generation with Muse Video 2', Safety")

A huge share of AI UGC ads are realistic people describing personal results: "I tried this for three weeks and my skin cleared up." When the person doesn't exist, that's a fake endorsement in plain terms. Expect those prompts to fail some or all of the time. Even when one slips through, it's the kind of ad that disclosure laws target. [Pennsylvania's AI ad law](/blog/pennsylvania-ai-ad-disclosure-law) takes effect on December 21.

Our view: build Muse Video 2 scripts around presenter framing. Have the character show the product, demonstrate it and say what it does, with claims you can back up. Don't invent a customer with an invented outcome. Presenter-style ads still look native in the feed, and they hold up under both the model's checks and ad review.

## How to prompt it for a UGC-style ad

Meta's guide is unusually practical. What matters for a talking-head product video:

1. **Build a product sheet, not a single photo.** The guide recommends front, side, back and top views, plus close-ups of any graphics. Single photos lose labels and engravings first.
2. **Name every reference by role.** "Ana from @Image1" on first mention, then just "Ana". Tags are case-sensitive and count in the order you attach them.
3. **Quote the dialogue exactly, once, with the speaker.** Characters may speak even without a script, so write "no speech" when you want silence.
4. **Write the label text in the prompt.** The guide says invented or smudged lettering appears when you leave wording open. For prices and offers, overlay text in the edit instead. It's safer for a CTA.
5. **Aim for about 10 seconds a clip.** Meta calls it the sweet spot for quality and prompt-following. Longer takes drop shots and add cuts.
6. **Say "one continuous shot, no cuts"** for selfie-style footage. Long clips can add a jump cut.
7. **For a consistent voice, use a 10–12 second voice sample** and skip voice adjectives like "warm, deep". According to the guide, adjectives pull the model away from the reference.
8. **Replace the music in post** if it matters. "No music" is sometimes ignored.

A prompt pattern built on those rules (swap in your own product and lines):

```text
9:16 vertical, one continuous handheld selfie shot, no cuts.
Ana from @Image1 stands in a bright bathroom holding the serum bottle
from @Image2, label facing the camera. The label reads exactly
"GLOW C 15%". Ana says: "Quick one. This is the vitamin C serum that
lives next to my sink. Two drops, morning only." She turns the bottle
so the label stays readable. Natural daylight. No music.
```

It's presenter framing, with no invented results and exact label text. At 10 seconds it costs $0.80 a take. Meta's guide warns against judging a prompt on a single take, so budget for three or so.

## Gotchas before you put it in an ad set

- **Visual sameness.** If every variant reuses the same character sheet and room, Meta's [creative diversity rating](/blog/meta-creative-diversity-ai-ugc-ads) will likely call the ad set Low. Change settings, shot types and first frames, not just lines.
- **Watermarking isn't settled for ads.** Meta says images and videos generated in Muse or Meta AI carry Content Seal, its invisible watermark. The announcement doesn't say whether API output or ad-tool output does. Plan your AI disclosure as if Meta can tell either way.
- **Input video rules are strict.** Clips you send to edit or extend must be MP4 or MOV, exactly one of the output sizes, exactly 24 fps and free of rotation metadata. Phone footage usually fails until you convert it.
- **Blocked jobs fail late.** The safety check runs after generation, so a blocked video comes back as failed with `content_policy_violation`. Budget for some failed renders.

## What to do this week

1. Open Ads Creative Studio, if your account has it, and learn the Improve creatives and Scale top creatives views.
2. Rewrite your AI UGC script templates into presenter framing. Remove invented personal results.
3. Build character and product sheets now. They'll work with the API today and with Ads Creative Studio later.
4. Run one small API test: one concept, five hooks, three takes each, at 9:16, for about $10.
5. Add an upscale step and a "replace music" step to your edit template.
6. Download every render within 30 days, and keep unreleased products out of uploads until you're comfortable with the data retention terms.

If you'd rather have the scripting, sheets and renders handled for you, that's what our [AI UGC video ads](/services/ai-ugc-video-ads) service does.

## The bottom line

Muse Video 2 isn't in your ad account yet. When it arrives, it will make cheap, decent 720p clips with dialogue, about $1.20 for a 15-second take on the API pricing, from a company that clearly doesn't want its model making fake testimonials. Use the wait to move your scripts away from invented customers and toward demos and presenters. That change is coming regardless of which tool you use.

*Sources: Meta Newsroom, "[Tell Your Story With New Muse Image and Video Features](https://about.fb.com/news/2026/12/introducing-muse-image-2-muse-video-2-new-ai-features/)" (December 16, 2026); Meta AI Research, "[Introducing Muse Video 2 and Muse Image 2](https://research.meta.ai/blog/muse-video2-and-image2)"; Meta Model API docs: [Video generation with Muse Video 2](https://dev.meta.ai/docs/muse-video), [Pricing and rate limits](https://dev.meta.ai/docs/pricing-rate-limits) and the [video prompting guide](https://dev.meta.ai/docs/skills/muse-video-2-guide.md); Meta for Business, [Ads Creative Studio](https://www.facebook.com/business/tools/ads-creative-studio); [Social Media Today](https://www.socialmediatoday.com/news/tiktok-updates-its-ai-video-ad-tools/874209/). Rollout dates, pricing and policies change, so check Meta's current pages before you build on them.*

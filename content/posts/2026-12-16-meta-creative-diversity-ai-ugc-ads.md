---
title: "Meta creative diversity rating: why AI UGC ad sets score Low"
description: "Meta's Creative diversity column rates each ad set High, Medium or Low. Why AI UGC ad sets often land on Low, what Meta measures, and how to fix it."
date: 2026-12-16
author: Ismail
tags: [AI UGC ads, Meta ads, creative testing, creative diversity, Andromeda]
image: /blog/meta-creative-diversity-ai-ugc-ads/meta-creative-diversity-help.jpg
imageAlt: "Meta Business Help Centre page for the Creative diversity metric, explaining that it compares images and video thumbnails in an ad set"
---

Meta's creative diversity rating is a column in Ads Manager that labels each ad set High, Medium or Low, depending on how alike its images and videos look. It showed up in August, and if you run AI UGC ads you've probably already seen a lot of Lows.

That's not a coincidence. AI UGC tools make it cheap to turn one script into ten videos, and the quickest way to do that is to keep the same avatar, the same room and the same framing and only change the words. To a person reading the scripts, those are ten different ads. To a metric that compares pictures, they're one ad uploaded ten times.

This post covers what Meta has actually published about the rating, why AI UGC ad sets are especially likely to score Low, and how we'd rebuild one of those ad sets. There's also a small script that flags look-alike thumbnails before you upload anything.

## What Meta's creative diversity rating actually measures

Meta's [help page for the metric](https://www.facebook.com/business/help/2371176336684086) is short, and the details matter:

- It's a label for an **ad set** (or an account), not for individual ads.
- It's worked out by **comparing the images and video thumbnails** in the ad set with each other. The similarity becomes a score, and thresholds turn the score into high, medium or low.
- Its stated purpose is to tell you whether the ad set needs more varied images and videos, to head off creative fatigue and improve performance.
- It's marked **estimated** and **in development**.

![Meta Business Help Centre page for Creative diversity, showing how it's used and how it's calculated](/blog/meta-creative-diversity-ai-ugc-ads/meta-creative-diversity-help.jpg "Screenshot: Meta Business Help Centre, 'Creative diversity'")

"In development" has a specific meaning. Meta's [page on metric labels](https://www.facebook.com/business/help/metrics-labeling) says these are measurements it is still testing and may adjust until they're accurate. So Meta can change the thresholds whenever it wants, and it hasn't published them.

You'll find it in Ads Manager under **Columns > Customize columns > Creative diversity**. [Search Engine Land reported the column on August 26](https://searchengineland.com/meta-ads-creative-diversity-485751), and the author noted that it rated some accounts Low that she considered varied.

Notice what the definition leaves out. It mentions only images and video thumbnails: nothing about ad copy, headlines, offers, voiceover, or anything in a video after the thumbnail. Going by that definition, two videos with the same thumbnail look identical to the rating, however different the scripts are.

## Why AI UGC ad sets get a Low rating

The usual AI UGC workflow runs straight into this definition. Here's how it tends to go:

1. You pick one avatar that performed well.
2. You write eight hooks for it.
3. The tool renders eight videos with the same person, background, framing, lighting and first frame.
4. You upload all eight to one ad set.

The thumbnails come out almost identical. The metric compares thumbnails, so this ad set gets Low, and on the numbers it should.

The bigger problem isn't the label, though. It's what Meta's delivery system does with ads like these. In its [December 2025 post on creative diversification](https://www.facebook.com/business/news/demystifying-creative-diversification), Meta explains that the ads system groups ads that share key visual and thematic attributes and treats them as variations of the same creative. Learnings and delivery optimisations are then shared at that creative level, not just per ad. So eight hooks on one avatar in one room may count as only one or two "creatives" to the system, however many ads you've loaded.

The same post separates two problems that get mixed up a lot:

![Meta's explanation of creative fatigue versus creative similarity](/blog/meta-creative-diversity-ai-ugc-ads/meta-creative-fatigue-vs-similarity.jpg "Screenshot: Meta for Business, 'Demystifying Creative Diversification'")

**Fatigue** means people have seen the same creative too often. **Similarity** means your ads look too much alike, even when they're technically different files. Meta says high similarity can also cause fatigue, because people see the ads as repetitive. AI UGC at volume is the easiest way we know to get both at once.

There's one more layer. In [October 2026 Meta described GenRecs](https://www.facebook.com/business/news/three-new-ai-innovations-in-ads-ranking), a system where large language models read each ad's text and images and describe it as semantic tokens covering attributes like brand, colour, fit and style. Meta presents this as a way to help new ads start performing sooner. Our reading, which Meta doesn't state directly: the ranking system now understands what an ad is about, not just what pixels it contains. So a new thumbnail on the same message probably isn't enough either. Fixing the label is the minimum. Getting distinct ideas into the ad set is the real goal.

## Does a Low rating hurt performance?

Meta hasn't said. Neither of the help pages above says a Low label changes delivery or costs. The help page only says the metric exists to suggest when you need more varied creative.

So we treat it as a smoke alarm, not a penalty. A Low on an ad set that's hitting its cost target is a note for your next creative batch. It isn't a reason to switch winners off. A Low on an ad set whose costs are rising is a different story. Check the Delivery column too. Meta's [creative fatigue help page](https://www.facebook.com/business/help/1346816142327858) says Ads Manager shows **Creative limited** when cost per result is above your past ads but under double, and **Creative fatigue** when it's double or more. It also counts recent exposures of the same image or video from your Page's other campaigns. If one avatar video is running in three campaigns, that adds up.

When fatigue does show up, Meta's first recommendation is to create a new ad with a "materially different" image or video, and to keep the original running rather than pausing it.

## What makes an AI UGC ad actually different

Meta's best-practice list in the diversification post says to build ads that differ in "look, feel, storyline, and message", and to aim them at different motivations or use cases. Here's how that maps onto the settings you control in an AI UGC tool:

| Lever | Low-diversity version | Higher-diversity version |
|---|---|---|
| Format | Every ad is a talking-head selfie | Mix talking head, hands-only demo, green-screen reaction, text-led static, two-person conversation |
| Setting | Same bedroom or bathroom set | Kitchen, car, desk, outdoors, plain studio wall |
| Person | One avatar, or near-identical ones | Visibly different people, ages and styles, or no person in shot |
| Framing | Same chest-up shot | Close-up, wide, over-the-shoulder, top-down product shot |
| Opening frame | Avatar mid-sentence | Product in hand, on-screen text, a screenshot, a reaction |
| Angle | Eight wordings of one benefit | Separate ads for problem, proof, demo, comparison, offer |
| Aspect ratio | All 9:16 | Add 4:5 and 1:1 where the placements use them |

The first five change the thumbnail. The last two change what the ad is about. You need both. If you only change the thumbnail, the label looks better but the system still sees one idea. If you only change the angle, the system might see different ideas, but the rating won't.

## A worked example: rebuilding a Low ad set

Here's an illustrative example, not a client account. Say a skincare brand has one Advantage+ sales ad set with six AI UGC videos for a vitamin C serum. All six use the same female avatar in the same bathroom, filmed chest-up, holding the bottle. The hooks differ: "I was sceptical", "Dermatologists don't tell you this", "My 30-day update", and so on. The rating says Low, and that's correct.

Here's how we'd rebuild it to six concepts with the same production budget:

| # | Concept | What the first frame shows | Angle |
|---|---|---|---|
| 1 | Keep the best original | Avatar in bathroom with bottle | Personal testimonial |
| 2 | Hands-only texture demo | Top-down: dropper, serum on fingertips, no face | How it feels and absorbs |
| 3 | Green-screen reaction | A different avatar in front of a screenshot of real reviews | Social proof |
| 4 | Morning routine in a car or at a desk | Wide shot, product on dashboard or desk | Fits a busy routine |
| 5 | Ingredient breakdown | Bold on-screen text over a plain colour background | What's in it and why |
| 6 | Two-person conversation | Two avatars side by side, one asking questions | Objections and answers |

Each one now opens on a different picture and makes a different argument. If a hook from the original batch was strong, carry it into one of the new formats rather than cutting it.

A few things to watch in a rebuild like this:

- **Keep the winner.** Concept 1 stays. Meta's fatigue guidance favours keeping the original ad active when you add new ones.
- **Change one ad set at a time.** Rebuilding everything at once makes it hard to tell what moved the numbers.
- **Don't break real claims.** The review screenshot in concept 3 has to be real reviews you have the right to show, and an ingredient claim has to be one you can back up. AI avatars don't change your advertising-law obligations. If the ads run in Pennsylvania, see our post on the [state's new AI ad disclosure law](/blog/pennsylvania-ai-ad-disclosure-law).
- **Expect the label to lag.** Meta hasn't said how often the rating refreshes, so check it again after a few days rather than a few minutes.

## Check your thumbnails before you upload

You don't have to wait for Ads Manager to tell you the ad set is Low. There are two quick checks.

**The contact-sheet test.** Grab the first frame of every video and put them all in one grid with any image tool. If you can't tell which thumbnail belongs to which ad from across the room, Meta's comparison probably can't either. One thing to know: Meta lets you set a specific image as a video's thumbnail (the Marketing API has a [dedicated thumbnail field](https://developers.facebook.com/docs/marketing-api/reference/ad-creative-video-data/) for it), so check the thumbnail you've actually set, not just the first frame.

**The script.** If you handle a lot of creative, this short Python script pulls the first frame from each video in a folder, adds any images, and lists the pairs that look nearly the same. It uses perceptual hashing, a standard way to measure how alike two images look. You need Python, `ffmpeg`, and `pip install pillow imagehash`.

```python
import itertools, pathlib, subprocess, sys
from PIL import Image
import imagehash

folder = pathlib.Path(sys.argv[1])
hashes = {}
for f in sorted(folder.iterdir()):
    if f.suffix.lower() in {".mp4", ".mov"}:
        frame = f.with_suffix(".first.jpg")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(f),
                        "-frames:v", "1", str(frame)], check=True)
        f = frame
    elif f.suffix.lower() not in {".jpg", ".jpeg", ".png"} or ".first." in f.name:
        continue
    hashes[f.name] = imagehash.phash(Image.open(f))

for (a, ha), (b, hb) in itertools.combinations(hashes.items(), 2):
    d = ha - hb  # 0 = identical, 64 = nothing alike
    if d <= 12:
        print(f"{d:>2}  {a}  <->  {b}")
```

Run it with `python thumbcheck.py path/to/ad-folder`. Each line it prints is a pair to rethink. A distance of 0 means the frames are effectively the same picture. In our test, two mock videos that shared a set and differed only in their hook text came out at 0.

This is our own rough proxy. It is not Meta's formula, which isn't public, and the cut-off of 12 is a starting point to adjust, not a number Meta uses. Perceptual hashing catches near-copies well. It won't catch two different photos of the same scene, which Meta's model may still treat as similar. Use the script to catch obvious duplicates and the contact sheet for the rest.

## A checklist for your next AI UGC batch

Before you render anything:

1. **Write angles before hooks.** Choose three to six distinct reasons to buy (problem, proof, demo, comparison, offer, identity), then write hooks within each.
2. **Give each angle its own format.** Not every angle needs a talking head. Hands-only demos and text-led statics are cheap to make and look nothing like an avatar video.
3. **Vary the person and the place.** If two ads share an avatar, they shouldn't also share a background and framing.
4. **Design the first frame on purpose.** Decide what the thumbnail shows for every ad, and set it as the thumbnail.
5. **Run the contact sheet or the script.** Merge or cut anything that pairs up.
6. **Upload, then add the Creative diversity column** next to cost per result and the Delivery status.
7. **Read Low as a creative-planning signal, not a kill switch.** Act on it when costs rise or you see Creative limited or Creative fatigue.

If you'd rather have this planned and produced for you, it's how we build [AI UGC video ads](/services/ai-ugc-video-ads) at Rebalflow: concepts first, renders second.

## The bottom line

Meta's creative diversity rating is crude, unfinished and only looks at pictures. Its message is still right, and AI UGC teams need to hear it more than anyone. Making many ads is easy now. Making ads that are actually different is the skill. Plan angles and formats before you open the tool and design every first frame. That's what the label is really asking for.

*Sources: Meta Business Help Centre pages on [Creative diversity](https://www.facebook.com/business/help/2371176336684086), [metric labels](https://www.facebook.com/business/help/metrics-labeling) and [creative fatigue](https://www.facebook.com/business/help/1346816142327858); Meta for Business, "[Demystifying Creative Diversification](https://www.facebook.com/business/news/demystifying-creative-diversification)" (December 16, 2025) and "[Inside the Three New AI Innovations in Ads Ranking](https://www.facebook.com/business/news/three-new-ai-innovations-in-ads-ranking)" (October 28, 2026); [Search Engine Land](https://searchengineland.com/meta-ads-creative-diversity-485751). The metric is still in development and Ads Manager changes often, so check Meta's current help pages before you act.*

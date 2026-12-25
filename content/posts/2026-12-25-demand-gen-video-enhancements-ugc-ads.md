---
title: "Demand Gen video enhancements: what Google does to UGC ads"
description: "Demand Gen video enhancements are on by default. What Google's AI makes from your UGC ads, where it can go wrong, and which settings to switch off."
date: 2026-12-25
author: Ismail
tags: [AI UGC ads, Google Ads, Demand Gen, YouTube Shorts, creative testing]
image: /blog/demand-gen-video-enhancements-ugc-ads/google-december-2026-demand-gen-drop.jpg
imageAlt: "Google Ads & Commerce Blog post from December 10, 2026, telling advertisers to turn on image and video enhancements powered by Gemini Omni"
---

Google's December Demand Gen update, published on [December 10](https://blog.google/products/ads-commerce/demand-gen-drop-december-2026/), has one creative tip at the top: turn on image and video enhancements "powered by Gemini Omni" so your assets get adapted to different formats and aspect ratios across YouTube and Google's display channels.

You probably don't need to turn anything on, though. Demand Gen video enhancements are already on by default for new campaigns. If you've launched a UGC video in Demand Gen lately, Google may already be serving versions of it that you never saw: a vertical version of your horizontal cut, or a shorter cut that Gemini assembled from what it decided were the key moments.

For polished brand videos that's mostly fine. UGC-style ads are different. The hook is timed to the second, the captions are burned in, there's often an AI disclosure on screen, and the face on camera may belong to a creator whose contract limits edits. So here's what the enhancements actually make, where they clash with UGC, and how we'd set them for each ad.

One caveat before we start. Google hasn't published performance data for these features, and we haven't run a controlled test of our own. Everything below comes from Google's help pages, linked inline.

## What changed in December, and what didn't

![Google's December 2026 Demand Gen drop announcement listing image and video enhancements powered by Gemini Omni](/blog/demand-gen-video-enhancements-ugc-ads/google-december-2026-demand-gen-drop.jpg "Screenshot: Google Ads & Commerce Blog, 'Spark new demand in 2027 with December's Demand Gen Drop'")

The enhancements themselves aren't new. Google's [video enhancements help page](https://support.google.com/google-ads/answer/13652431?hl=en) has described resized and shortened versions for a while. The new part is the label. The December post credits Gemini Omni, Google DeepMind's flagship model, but the help pages it links to don't mention Omni at all, and the post gives no dates, markets or results. So the December update isn't a new switch. It's Google pushing harder on settings that already exist.

There's also a separate Omni tool that's easy to confuse with this. [Omni in Google Ads](https://business.google.com/us/accelerate/announcements/omni-in-google-ads/) sits in Asset Studio and lets you generate and edit video from a brief, your brand guidelines and your static assets, then export 16:9 and 9:16 versions to Demand Gen or Performance Max. Google says it's free and watermarks the output with SynthID. That tool waits for you to use it. The enhancements run on their own.

## What Demand Gen video enhancements actually make

According to Google's page on [creative enhancements in Demand Gen](https://support.google.com/google-ads/answer/15701616?hl=en), the Creative optimizations card in a video ad has four options switched on by default: Shorter videos, Resized videos, Landing page previews and Generated text. Single image ads have their own "Videos" checkbox, also on by default, which builds video ads from your images.

![Google Ads Help page showing that Shorter videos, Resized videos, Landing page previews and Generated text are ticked by default in Demand Gen](/blog/demand-gen-video-enhancements-ugc-ads/demand-gen-video-enhancements-default-on.jpg "Screenshot: Google Ads Help, 'About creative enhancements and generative AI tools in Demand Gen'")

Here's each one, what it means for a UGC ad, and where to turn it off.

| Option | What Google does | Default | UGC risk |
|---|---|---|---|
| Resized videos | Makes square (1:1) or vertical (9:16) versions from a 16:9 original. Google says it "flips or extends" the video; the version it calls Model 2 uses generative AI to extend the frame | On | Burned-in captions and disclosure text near the edges can get cropped. Extension adds AI-made picture around a real person |
| Shorter videos | Gemini picks key moments and cuts a shorter version meant to grab attention in the first 5 seconds | On | Can drop the setup a claim needs, the offer, or an on-screen disclaimer |
| Landing page previews | Shows a screenshot of your landing page under the video. Screenshots are reviewed manually and can be retaken when the page changes | On | A mismatch between ad and page (price, offer, pop-up) is now visible in the ad itself |
| Generated text | Writes extra headlines and descriptions | On | Copy you didn't write sitting under a creator's face |
| Auto-generated video ads (single image ads) | Builds horizontal, square and vertical videos from your images, text and brand colours and fonts, including 10-second image-to-video clips | On | Not UGC at all, and they sit on a Google-owned channel you can't manage |
| Added voice-over | Turns one of your text assets into narration | Performance Max only, English only | Doesn't apply to Demand Gen |

Two details on the [auto-generated video ads page](https://support.google.com/google-ads/answer/16430641?hl=en) matter here. First, those videos live on a channel Google creates and you can't edit. If you change or delete the source images, the video is removed and rebuilt. Second, in Demand Gen asset reporting they show "Advertiser" in the Source column, the same as your own uploads. In Performance Max they're marked "Automatically created". So in Demand Gen you have to recognise them by eye.

Per the [video enhancements page](https://support.google.com/google-ads/answer/13652431?hl=en), both resized and shorter versions "run automatically if they pass a quality review". Nothing on the page says you get to approve them first.

![Google Ads Help availability table showing Demand Gen supports different orientations and shorter versions but not voice-over versions](/blog/demand-gen-video-enhancements-ugc-ads/video-enhancements-availability-by-campaign.jpg "Screenshot: Google Ads Help, 'About video enhancements', Availability and control")

## Why UGC ads need different settings

These features suit brand videos, where almost any 15 seconds of footage can stand on its own. UGC doesn't work like that.

**The hook is the ad.** A good UGC script is built in order: a hook, then the problem, a demo, proof and the call to action. A cut that "keeps the key moments" may keep the demo and drop the line that made people stop scrolling, or keep "it cleared my skin in a week" and lose the "results vary" line that came after it. Google says the shorter version keeps your message and look. It doesn't say which seconds it keeps, and the help page describes no way to edit the cut.

**Most UGC is shot vertical.** Google's examples all start from a 16:9 original and make 1:1 and 9:16 versions from it. The page doesn't say what happens to a 9:16 original. Most UGC starts life vertical, so the safe assumption is that the resize feature won't reliably give you a good horizontal version for in-stream. You need to make that yourself.

**Extending a real person's frame is an AI edit.** Model 2 generates new picture around your footage. If the footage shows a real creator, the new version is AI-edited footage of that person. Check the creator's usage agreement before letting a machine change their video. It also affects labelling. Google's [AI label settings page](https://support.google.com/google-ads/answer/17140115?hl=en) says that when Google's fully automated features create and serve your creatives, assets may be labelled as AI-made on your behalf, and those labels can't be overwritten. For campaigns targeting the EU, India, South Korea, Türkiye, Vietnam, California, New York or Pennsylvania, labelled ads carry a visible overlay. India is on that list, so for Indian brands advertising at home this applies to every campaign.

**Your own disclosure can get cropped.** The same page tells advertisers not to put their own AI labels in the corners or at the edges, and to opt out of image enhancements because they can crop the label. Google says this about images, not video. But turning 16:9 into 9:16 is a crop by definition, so we apply the same rule. If your AI disclosure or captions sit near the edge of a horizontal video, either move them to the centre or turn resizing off. If your ads run in Pennsylvania, our post on the [state's AI ad disclosure law](/blog/pennsylvania-ai-ad-disclosure-law) explains why the on-screen disclosure matters.

## A worked example: one UGC ad, four settings

Here's an illustrative example, not a client account. A skincare brand has a 30-second UGC-style video for a vitamin C serum. It's shot 9:16. The first three seconds are the hook, captions are burned in across the lower third, an "AI-generated presenter" line sits at the top of the frame, and the offer comes in at 24 seconds. The brand wants it on Shorts, in-feed and in-stream.

**1. Resized videos: off, and upload your own cuts.** A Demand Gen video ad takes 1 to 5 videos, in 16:9, 1:1, 4:5 and 9:16, according to Google's [Demand Gen video specs](https://support.google.com/google-ads/answer/17141078). Upload the 9:16 original, a 4:5 crop for feeds and a 16:9 version laid out properly (presenter on one side, product and text on the other). Videos have to be on YouTube first, but unlisted is fine. Once you've supplied every ratio yourself, switching resizing off costs you very little.

**2. Assign each cut to a format.** This is where you get real control. Under [creative preferences](https://support.google.com/google-ads/answer/14552284), turn on "Choose where your videos show" and pick In-stream, In-feed or Shorts for each video. By default every video shows everywhere. You need at least three videos for full control. One gotcha: editing the ad in Google Ads Editor or through the API resets every video to "all formats", so check after bulk edits.

**3. Shorter videos: make your own.** The specs page says videos under 10 seconds can't serve in-stream and recommends more than 15 seconds for reach. So we cut a 15-second version by hand: the same hook, one proof point, the offer and the CTA, with the disclosure line kept on screen. With that in the ad, Google's own short cut adds little, and it can drop the offer. We'd switch it off for any ad that makes a claim needing context. For a plain product demo with no claims, leaving it on is a reasonable test.

**4. Landing page preview: on, if the page matches the ad.** Open the landing page on a phone. If it shows the same product, the same price and no pop-up over the hero image, keep the preview on. If the ad says "30% off" and the page doesn't, fix the page before launch. The screenshot will make the mismatch obvious.

Generated text gets the same check as anything else under the creator's face. Read every suggested headline before publishing and delete any that make a claim you can't back up.

## How to test enhancements without guessing

Google says enhancements may help performance but gives no numbers. It depends on the ad, so test it on yours.

The simple version: in one ad group, run two copies of the same video ad with the same assets. Leave enhancements on in one and turn them off in the other. Then compare cost per result. To see where the difference comes from, segment campaign reporting by ad format (In-stream, In-feed, Shorts), which the creative preferences page says you can do.

Treat the result as a direction, not proof. Google decides how much delivery each ad gets, so the split won't be even. The [Demand Gen asset report](https://support.google.com/google-ads/answer/13699435) updates daily, and the cross-campaign view only lists active assets with impressions in the last 30 days, so give it at least a couple of weeks. Check the asset list for videos you didn't upload, too, since Google's auto-made ones aren't marked in Demand Gen.

Our default for UGC: enhancements off on hero ads with claims, disclosures or creator footage, and on for simple product demos and b-roll ads, where a bad crop costs little.

## Checklist before you publish a UGC ad in Demand Gen

1. **Cut every ratio yourself:** 9:16, 4:5 or 1:1, and a real 16:9 layout. Upload them to YouTube, unlisted if you prefer.
2. **Keep text away from the edges.** Captions, prices and AI disclosures belong in the centre of the frame.
3. **Make your own 15-second cutdown** with the hook, offer and disclosure intact. Nothing under 10 seconds if you want in-stream.
4. **Open the Creative optimizations card** and decide on Shorter videos, Resized videos, Landing page previews and Generated text one by one. Don't just accept the defaults.
5. **Turn on "Choose where your videos show"** and assign each cut to In-stream, In-feed or Shorts.
6. **Check the creator agreement** before allowing any AI resizing or extension of a real person's footage.
7. **Set the AI label** on assets that need one, especially for campaigns targeting India, the EU or the US states that require it.
8. **After launch, look through the asset report** for versions you didn't make, and recheck creative preferences after any Ads Editor or API edit.

If you'd rather get every ad already cut in the ratios you need, with the disclosure placed where crops won't touch it, that's part of how we make [AI UGC video ads](/services/ai-ugc-video-ads) at Rebalflow.

## The bottom line

Google's December update makes enhancements sound like something to switch on. For UGC, the useful move is the opposite: know they're already on and decide, ad by ad, which ones to keep. Resizing and auto-shortening save time on brand footage. On UGC, where timing, faces and disclosures carry the ad, doing those cuts yourself is still worth the extra work.

*Sources: Google Ads & Commerce Blog, "[Spark new demand in 2027 with December's Demand Gen Drop](https://blog.google/products/ads-commerce/demand-gen-drop-december-2026/)" (December 10, 2026); Google Ads Help pages on [video enhancements](https://support.google.com/google-ads/answer/13652431?hl=en), [creative enhancements in Demand Gen](https://support.google.com/google-ads/answer/15701616?hl=en), [auto-generated video ads](https://support.google.com/google-ads/answer/16430641?hl=en), [AI content labels](https://support.google.com/google-ads/answer/17140115?hl=en), [Demand Gen video specs](https://support.google.com/google-ads/answer/17141078), [creative preferences](https://support.google.com/google-ads/answer/14552284) and [asset reporting](https://support.google.com/google-ads/answer/13699435); Google, "[Omni in Google Ads](https://business.google.com/us/accelerate/announcements/omni-in-google-ads/)". Google changes these settings often, so check the current help pages before you rely on any default.*

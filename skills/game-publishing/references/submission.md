# Submission checklists

Checked 25 to 27 December 2026. Rules move, so open the linked page before you act on a number.

Steps that sign, pay, declare, submit, post, register or release belong to the owner. Prepare them and stop.

## Steam

Order of work:

1. Owner signs up: legal name matching the bank account, tax form, identity check, [$100 per game](https://partner.steamgames.com/doc/gettingstarted/appfee). The fee comes back after $1,000 of adjusted gross revenue.
2. Store page, content survey, price. Submit the page. The build [cannot be submitted before the page](https://partner.steamgames.com/doc/store/releasing).
3. Post it as Coming Soon by hand once approved.
4. Upload the build and set it live on the default branch. That is [the one they review](https://partner.steamgames.com/doc/store/review_process).
5. Submit the build. It does not need to be final, but it must contain what the page describes.
6. Press Release on the day.

Common reasons a build fails, from the [review guide](https://partner.steamgames.com/doc/store/review_process):

- It was only ever run from the folder. Steam now wants five minutes of play started from its own Play button.
- A runtime such as Visual C++ or DirectX is not ticked. Reviewers use wiped machines.
- A platform is listed with no launch option, or a depot is missing from the package.
- The executable was renamed but its data folder was not (Unity).
- Placeholder achievements, or achievements that cannot be unlocked.
- Pad support, languages or features on the page that are not in the build.
- Adult content in the files that the [content survey](https://partner.steamgames.com/doc/gettingstarted/contentsurvey) does not mention, even if players cannot reach it.

Next Fest: register from the full game, not the demo. The demo goes in for review [3 weeks before, or 5 to be live for the press preview](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest). Those are the last days, not good ones. While the queue is slow, send it a month before the one you need.

Steam Deck "Verified" needs [every feature on a pad, matching button icons, 30 fps at 800p, and letters at least 9 pixels tall at 1280x800](https://partner.steamgames.com/doc/steamdeck/compat).

| Steam art | Size |
|---|---|
| [Header capsule](https://partner.steamgames.com/doc/store/assets/standard) | 920 x 430 |
| Small capsule | 462 x 174, also shown at 184 x 69 and 120 x 45 |
| Main capsule | 1232 x 706 |
| Vertical capsule | 748 x 896 |
| Screenshots | At least 5, widescreen, gameplay only |
| [Library capsule](https://partner.steamgames.com/doc/store/assets/libraryassets) | 600 x 900 |
| Library hero | 3840 x 1240, no words, key art inside the middle 860 x 380 |
| Library logo | 1280 wide or 720 tall, transparent |
| [Trailer](https://partner.steamgames.com/doc/store/trailer) | Up to 1920 x 1080, 30 or 60 fps, H.264. Steam cuts six one-second clips from the first one for previews |

## App Store

- Build with [Xcode 26 or later](https://developer.apple.com/news/upcoming-requirements/) and the matching SDK.
- Over 40% of unresolved issues are about [completeness](https://developer.apple.com/distribute/app-review/): crashes, placeholders, dead links, missing login details.
- Demos and betas go to [TestFlight](https://developer.apple.com/testflight/), up to 10,000 outside testers, not to the store.
- From the [guidelines](https://developer.apple.com/app-store/review/guidelines/):
  - Screenshots show the game in use, not the title or a splash screen. All store art suits age 4 and up, whatever the rating.
  - Paid random items show their odds before purchase. Bought currency does not expire. Restorable purchases can be restored.
  - If it does not need an account, do not demand one. If players can make an account, they can delete it in the app.
  - A privacy policy is linked in the store and in the app.
  - The words "for kids" are for the Kids category, which restricts ads, links and analytics.
- [Page limits](https://developer.apple.com/app-store/product-page/): name 30 characters, subtitle 30, keywords 100 in total, up to 10 screenshots, up to 3 previews of 30 seconds.
- [Screenshots](https://developer.apple.com/help/app-store-connect/reference/screenshot-specifications): a set for the largest iPhone, and one for the 13-inch iPad if it runs there. Smaller sizes are scaled for you. From April 2027, apps built with the iOS 27.1 SDK or later also need iPhone Duo screenshots.
- Under $1 million a year, enroll in the [Small Business Program](https://developer.apple.com/app-store/small-business-program/) for 15%. It is not automatic.
- [Pre-orders](https://developer.apple.com/app-store/pre-orders/) run 2 to 180 days for a new app, and the app must be approved first.

## Google Play

- [$25 once](https://support.google.com/googleplay/android-developer/answer/6112435), plus an identity check.
- Personal accounts made after 13 November 2023 need [12 testers opted in for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465). If one leaves on day 10, the count may drop below 12, so recruit extra. Production and pre-registration stay locked until then.
- New games and updates target [Android 16, API level 36](https://support.google.com/googleplay/android-developer/answer/11926878).
- [Art](https://support.google.com/googleplay/android-developer/answer/9866151): icon 512 x 512, feature graphic 1024 x 500. Games need three screenshots at 1080p or more to be eligible for the larger placements.
- [Fees](https://support.google.com/googleplay/android-developer/answer/112622) depend on where the player is. In the new structure, 10% on the first $1 million, plus 5% if you use Google's billing. Elsewhere, 15% on the first $1 million if you enroll.
- [Staged rollout](https://support.google.com/googleplay/android-developer/answer/6346149) works for updates, not for the first release. Use testing tracks before launch.

## Web portals

- **CrazyGames** [limits](https://docs.crazygames.com/requirements/technical/): 250 MB and 1,500 files in all, 50 MB to first play, 20 MB for the mobile home page. Without their SDK the whole game counts, so keep it under 50 MB. It has to run on a Chromebook with 4 GB. Content fits [PEGI 12](https://docs.crazygames.com/requirements/intro/).
- **CrazyGames trial** ends after [7 days and 500 plays, or 21 days](https://docs.crazygames.com/resources/basic-launch-metrics/). Strong games there show 10 minutes or more average play, 10 to 15% back the next day, and 80% of visits reaching a minute. You may restart it once, in the first 7 days.
- **Poki** picks every game by hand. It pays [100% on players who come to you directly and 50% on players it brings](https://developers.poki.com/guide). Try its free playtest first. Its public pages gave us no size limit or review time.
- **itch.io** [HTML5 zip](https://itch.io/docs/creators/html5): `index.html` at the top, at most 1,000 files, 500 MB unpacked, 200 MB for one file. File names are case-sensitive. (Read as a search extract.)
- **Paths:** use relative ones only.
- **Godot:** export [single-threaded](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_web.html). Threads need cross-origin isolation, which blocks the ads and other outside scripts portals rely on.
- **Phones:** sound must resume after a call. On iOS that takes [a tap that calls `resume()`](https://docs.crazygames.com/requirements/technical/).
- Remove other portals' SDKs, ads and links from each build. Keep one source with a switch per store.

## Consoles

Hardware rules, prices and certification lists are under NDA. Do not guess them, and do not paste NDA text into prompts or public repos.

| | How to start | Known in public |
|---|---|---|
| Nintendo | [Register](https://developer.nintendo.com/the-process), accept the NDA, then apply separately for Switch information | [Free to join, individuals and home offices accepted](https://developer.nintendo.com/faq), adults only. You buy the hardware. Digital games can use the free IARC rating |
| Xbox | [ID@Xbox](https://www.xbox.com/en-US/developers/id) | 18 or over, NDA, supported country. A concept is approved from [a pitch deck or a build](https://developer.microsoft.com/en-us/games/articles/2025/04/helping-indie-developers-succeed-on-xbox/), then SDK and dev kits |
| PlayStation | [PlayStation Partners](https://partners.playstation.net/) | Business documents, an email at your own domain, and a pitch. (Read as a search extract.) |

Build these in before you apply, because they are painful to add later. This list is general porting advice, not any platform's checklist:

- Everything works on a pad, with the right button icons. An unplugged pad pauses the game.
- Suspend and resume at any moment, including mid-save.
- Saves are tied to the signed-in user, never corrupt, and handle a full disk.
- Text can be read on a small handheld and from a sofa.
- Steady frame rate and memory on the weakest target.
- Losing the network or the sign-in shows a clear message and a way on.
- The engine and every plug-in has a console license. Check this first. Web and Electron wrappers usually have no route.

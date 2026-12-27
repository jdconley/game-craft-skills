---
name: game-publishing
description: Take a finished or nearly finished game to players. Choose where to sell or launch it, spot the choices that block other stores, plan backward from a release date, prepare the store page, pass review, price it, and weigh a publisher deal. Use when deciding between Steam, Epic, itch.io, the App Store, Google Play, Poki, CrazyGames, consoles, Discord, Roblox or a subscription service, when writing store text or planning capsules, screenshots and trailers, when setting a release date, when a submission was rejected or is stuck, or when someone asks how to launch, sell, market or publish a game.
license: MIT
---

# Game publishing

Goal: the right people can find the game, get what the page promised, and pay for it in a way you chose on purpose.

Publishing does not repair a game. If strangers do not ask for another go, go back to `finding-the-fun` and `playtesting`. A small public test is still useful before that, so long as it is called a test.

**Store rules change every few months.** The facts here were checked from 25 to 27 December 2026. Open the linked page again before anyone pays, signs or announces a date.

## What the agent may do

- **Do:** research, prepare builds, run the checks, draft store text, capture screenshots, fill in the publishing sheet, list what is missing.
- **Leave to the owner:** accounts, identity and tax forms, fees, contracts, content and age-rating declarations, the final price, messages to stores, event and exclusivity sign-ups, and pressing Submit, Post or Release. Prepare each one so it takes them a minute.
- Never invent reviews, awards, player numbers or quotes. Never promise a feature that is not in the build.

## 1. Pick one home

Each store is a build to maintain, a page to keep honest and a queue to wait in. Start with one, prove it, then spread. A starting guide from this repo, not a measured result:

| The game is | Start with | Then consider |
|---|---|---|
| Paid, longer sessions, keyboard or pad | Steam, with a small demo on itch.io for early feedback | Epic, GOG, consoles |
| Quick to load, short sessions, free with ads | Poki or CrazyGames, not both. See below | The other web portals, or mobile |
| Touch first, short sessions | A web test, then the App Store and Google Play | Regional Android stores |
| Best on a sofa with a pad | Steam first, because it is the cheapest place to learn | Switch, Xbox, PlayStation |
| Played by a group that is already chatting | Discord Activity or Reddit | Web, Steam |
| A world or mode inside someone else's world | Roblox or Fortnite. This is a new game, not a port | |
| Built around a crank, a camera or a twist | The one device that has it | Direct sales |

**Poki or CrazyGames:** Poki chooses its games and its best deal wants the web to itself. CrazyGames is open to anyone. So ask Poki first, before the game is on other portals. If the answer is no, or the owner will not give up the rest of the web, go to CrazyGames. Set a date to stop waiting, because Poki publishes no reply time that we found.

**Asked for five stores at once?** Build for one. Paperwork that only waits, such as a Steam account or a Google test, can start alongside it.

[references/stores.md](references/stores.md) lists the places, with who gets in, the terms, the catch and how well each was checked. Read only the section you need. "Extract" or "Weak" there means confirm it before relying on it.

Check the way you earn against the store before anything else. Steam does not take [games whose business model is advertising](https://partner.steamgames.com/doc/gettingstarted/onboarding). CrazyGames allows [only the ads in its own SDK](https://docs.crazygames.com/requirements/intro/). Apple wants more than [a repackaged website](https://developer.apple.com/app-store/review/guidelines/).

## 2. Find the one-way doors

Some choices close others. Write down which of these you are about to use, and get a yes from the owner.

| Choice | What it closes |
|---|---|
| Poki's web exclusive deal | Every other web portal, plus Discord and YouTube Playables, for [5 years by default](https://developers.poki.com/guide/revenue-deal-types). Steam, mobile and consoles stay open. The page does not mention other apps that run web games, such as Facebook, Reddit and Telegram, so ask. The signed agreement sets the real terms |
| Putting the game on other web platforms first | Often Poki's revenue share. Games already live elsewhere may be [offered a one-time flat fee](https://developers.poki.com/guide/revenue-deal-types) with no exclusivity. The pages we read do not say whether a playable itch.io page counts, so ask before you put one up |
| Publishing on CrazyGames at all | A web-exclusive deal elsewhere, for a while. The [contract](https://files.crazygames.com/documents/developer_terms_20250818.pdf) runs 1 year from full launch, then renews each year unless you give a month's written notice. They may keep a game that uses their SDK up for a year after it ends |
| CrazyGames' optional exclusivity | Other browser game sites for 2 months from its full launch, in return for [50% more pay in those months](https://files.crazygames.com/documents/developer_terms_20250818.pdf). Steam and mobile stay open |
| Joining a Steam Next Fest | Every later one. [One per game](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest) |
| Releasing on Steam, Early Access included | Next Fest. It is for games [never released on Steam](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest), so a web version does not rule you out by itself |
| Slipping a Steam date by over a day in the last two weeks | The game [leaves the Personal Calendar](https://partner.steamgames.com/doc/marketing/visibility/personalcalendar) until it is out |
| Raising the price on Steam | [Any discount for 30 days](https://partner.steamgames.com/doc/marketing/discounts) |
| An individual account | Microsoft [cannot convert it](https://learn.microsoft.com/en-us/windows/apps/publish/partner-center/open-a-developer-account) to a company later. Google asks new personal accounts for a [14-day test](https://support.google.com/googleplay/android-developer/answer/14151465) |
| Signing with a publisher | Whatever platforms, regions and years the contract names |

## 3. Keep a publishing sheet

Create `docs/publishing.md` in the game's repo and keep it current. It is also the record that makes the next launch easier.

```text
Home store:        ___   because ___
One-way doors:     ___   agreed by ___ on ___
Earns by:          price ___ / ads / purchases / subscription / nothing yet
One line:          a [kind of game] where you [main verb] to [goal], but [twist]
Looks like:        three games its players already own
Release date:      ___   (public? yes / no)
Made with AI and shipped in the game: art ___ music ___ voice ___ text ___ translation ___
Not ours:          fonts, music, sounds, plug-ins, and the license for each
Log:               date | store | what was sent | answer | days waited | what we changed
```

Fill in the AI line as you work. Steam asks about [AI-made content that players see or hear](https://partner.steamgames.com/doc/gettingstarted/contentsurvey), and about guardrails if the game generates content while running. Coding help is not what that question is about. If you made the art or the text, it is. Yandex Games [allows AI-made art but bans live AI](https://yandex.com/dev/games/doc/en/concepts/requirements). Playdate's Catalog [takes no AI-made art, sound or text](https://help.play.date/developer/submit-to-catalog/). Google Play wants [a way to report bad output inside the app](https://support.google.com/googleplay/android-developer/answer/13985936) if the game generates content while running. CrazyGames' contract does not mention AI, and we found no rules from Poki or YouTube, so ask them. Keep the tool's name and license terms for each such asset.

## 4. Plan backward from the date

Steps inside one store run one after another, so add them up. Then add time for one rejection. Steps in different stores can overlap. Only then choose a date.

Example: a new Steam account on 25 December, at 47 days, is ready about 10 February. A month for the page and a month for the build make it mid-April. One rejection makes it May.

| Step | Published time | Plan for |
|---|---|---|
| Steam account, bank and tax | Tax check [up to 30 days](https://partner.steamgames.com/doc/gettingstarted/onboarding). A [queue tracker](https://howtomarketagame.com/steamqueue/) of developers' own reports showed about 44 days for a new account on 26 December 2026, with 90% done in 60. It was [47 in November](https://howtomarketagame.com/2026/11/19/3-new-steam-tools/). It does not say whether that includes the tax check | Start now, before the game is ready |
| Steam store page, then build | Page: [3 to 5 business days](https://partner.steamgames.com/doc/store/releasing). Build: the same normally, but Valve said [up to 12](https://steamcommunity.com/groups/steamworks/announcements/detail/696528162820984746) in November 2026 and still reports [significant delays](https://store.steampowered.com/news/group/4145017/view/696530069632320391). The tracker shows about 12 days for a page and 13 for a build, with 90% done in 14 and 21 | A month for each. Go back to a week each when the tracker or Valve shows the queue has cleared |
| Steam minimums | [21 days after the fee](https://partner.steamgames.com/doc/gettingstarted/onboarding), and [2 weeks as Coming Soon](https://partner.steamgames.com/doc/store/coming_soon) | Months as Coming Soon, not weeks |
| App Store review | [90% within 48 hours](https://developer.apple.com/distribute/app-review/) | A week |
| App Store featuring | [2 weeks at least, up to 3 months](https://developer.apple.com/app-store/getting-featured/) ahead | 3 months |
| Google Play, new personal account | [12 testers for 14 days in a row](https://support.google.com/googleplay/android-developer/answer/14151465), then an application, then review of [up to 7 days or longer](https://support.google.com/googleplay/android-developer/answer/9859751) | 6 weeks, 20 testers |
| Poki, YouTube Playables | No time found | Do not set a date until they answer |
| CrazyGames trial | [7 to 21 days](https://docs.crazygames.com/), with no income | A month |
| Xbox | Start certification [6 months ahead, with 2 months for testing and resubmitting](https://developer.microsoft.com/en-us/games/articles/2025/04/helping-indie-developers-succeed-on-xbox/) | The same for any console |

- The right-hand column is this repo's advice.
- Announce a console date only [after passing certification](https://developer.microsoft.com/en-us/games/articles/2025/04/helping-indie-developers-succeed-on-xbox/).
- Set the Steam date at least [60 days ahead](https://partner.steamgames.com/doc/marketing/visibility/personalcalendar) to be eligible for the full calendar page.
- The February 2027 Next Fest is [cancelled](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest/feb_2027). The next is [14 to 21 June 2027](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest/june_2027), with registration closing on 25 April. Your store page must [already be public](https://partner.steamgames.com/doc/marketing/upcoming_events/nextfest) by then. Many guides still list February. Valve calls June [its goal](https://store.steampowered.com/news/group/4145017/view/696530069632320391), so check again.

## 5. Make the page keep its promise

People decide from the small picture, then the first seconds of video, then the first screenshots. Work in that order.

- **Small picture.** One subject, the game's name, and nothing else. Look at it at 120 pixels wide next to ten rivals. Steam allows [only artwork, the name and an official subtitle](https://partner.steamgames.com/doc/store/assets/rules): no scores, awards or "wishlist now".
- **Trailer.** Play from the first second, with the HUD on. No logos first. Valve says you may have [under 10 seconds, perhaps with no sound](https://partner.steamgames.com/doc/store/trailer). Trailer editor Derek Lieu adds that people [click along the bar looking for raw gameplay](https://newsletter.gamediscover.co/p/game-trailers-breaking-down-a-key), so every part should show some. Show the loop, then variety.
- **Screenshots.** Real play, each showing something different: the core verb, the best moment, a choice, a new place. The first must work alone. Use the busiest readable moment, not an empty one.
- **Words.** The first line says what you do, not the backstory. Then three to five things the player gets, as verbs. Put the genre in plain words.
- **Tags and categories.** Copy the shape of games your players already own. Steam needs [5 tags and suggests up to 20](https://partner.steamgames.com/doc/store/tags).
- **Compare page and build.** List every claim, then find each one in the build. Steam's reviewers [make the same comparison](https://partner.steamgames.com/doc/store/review_process).

Take the look from the game, not from a template. `game-hud` and `game-menus` already collected its lettering and shapes.

## 6. Find the first players

- Put the page up once the look and the core are settled. Valve sees [no strong downside to a long wait](https://partner.steamgames.com/doc/store/coming_soon).
- A demo should be the best part, end wanting more, and link to the full game. One consultant's [survey](https://howtomarketagame.com/benchmarks/) put median demo play at 7 minutes for the lowest earners and 38 or more for the high ones. That shows a link, not a cause.
- **Do not chase 7,000 wishlists as a magic number.** It came from one chart on Steam that changed in June 2026. Valve says its new calendar has [no threshold](https://partner.steamgames.com/doc/marketing/visibility/personalcalendar). The consultant most often quoted for it, Chris Zukowski, now gives [wide ranges](https://howtomarketagame.com/2022/09/26/how-many-wishlists-should-i-have-when-i-launch-my-game/): roughly 8,000 to 60,000 for the calendar's default list, from a small sample.
- More wishlists still go with more sales. In his [160-game survey](https://howtomarketagame.com/2026/10/13/wishlist-inflation-is-real-but-they-are-still-important/) the total predicted first-month sales as well as the last 30 days did, though each one now sells about half as many copies as in 2020 to 2022.
- If months of real effort bring little interest, release it, learn, and make the next one. Buying ads for a game nobody wants is the expensive way to hear the same answer.

## 7. Pass review the first time

Run this on a clean machine or a fresh device, from the store's own download, not from your project folder. Details per store are in [references/submission.md](references/submission.md).

- [ ] It installs, starts, plays for ten minutes and quits from its own menu.
- [ ] No placeholder text, dead links, debug keys or test purchases.
- [ ] Everything the page claims is in the build.
- [ ] A reviewer can reach all of it: demo login, server on, notes for anything hidden.
- [ ] It survives sleep and resume, a call, no network, a full disk and an unplugged pad.
- [ ] The privacy policy, age rating and AI answers match what the game does, including what the plug-ins do.
- [ ] You own or licensed every asset, and the name is not someone else's.

When rejected, quote the exact reason in the log, fix that, and look for the same fault elsewhere before sending it back. A second failure costs a second wait.

## 8. Price and discounts

- Look at ten similar games by length, quality and age. Price among them, not below all of them.
- Selling a game that is free on the web: name what the paid one adds, such as more levels, saves, pad support or no ads, and say it on the page. If you cannot name it, make something new instead. Check that your web deal allows the paid version.
- Steam: a launch discount is optional, [7 to 14 days, 40% at most, with 10 to 15% suggested](https://partner.steamgames.com/doc/marketing/discounts). It must be set before release. After that, no discount for 30 days.
- Sources disagree. Xbox's developer team advises [against launch discounts](https://developer.microsoft.com/en-us/games/articles/2025/04/helping-indie-developers-succeed-on-xbox/) and prefers extra content.
- Steam refunds nearly any game with [under 2 hours played, within 14 days](https://store.steampowered.com/steam_refunds/). A short game needs a satisfying end. A long one needs to be good early.
- Selling direct: ask who handles sales tax. A "merchant of record" does. Many simple shops do not.
- For purchases inside the game, see `core-loops`. For children, check the law first.

## 9. A publisher, or not

Ask what they will do that you cannot: money, porting, console access, testing, press. If the answer is vague, publish it yourself.

- **Money:** the split, and what is taken out before the split. Cap the expenses. In one [published contract](https://www.gamedeveloper.com/business/what-makes-for-a-good-game-publishing-contract-2), an analyst worked out that a $500,000 advance needs about $1.28 million in sales before the developer's 50% begins. Do that sum for yours.
- **Rights:** license the game, do not hand it over. Name the platforms, regions and years.
- **Leaving:** what happens if they stop paying, shelve it or miss a date. Milestones need [a written test and a deadline for the answer](https://www.gamedeveloper.com/business/thinking-through-publishing-contracts-tips-and-lessons-learned).
- A lawyer who knows games reads it before anyone signs. An agent's summary is not that.
- An offer that asks you to pay is a service, not a publisher.

## 10. Release day and after

- Release early in the week with everyone awake, and nothing else planned. Steam games [do not release themselves](https://partner.steamgames.com/doc/store/releasing).
- Freeze features a week before. Have a tested way back to the last good build.
- Buy or download it as a stranger would, on each store, within minutes.
- Read every review and report for the first days. Fix crashes first, then whatever stops people early, and say what you fixed.
- Compare results with your guess in the publishing sheet. Write three lines: what worked, what did not, what to do next time.
- Port only when the first home shows people want it.

## If this happens, suspect this

| You see | Suspect | Try |
|---|---|---|
| People see it, few click | The small picture, or the wrong tags | Step 5, one change at a time |
| Many visits, few wishlists | Trailer opens slowly, or the genre is unclear | Play first, plain first line |
| Wishlists, few sales | Price, reviews, or they came from a giveaway | Read the negative reviews first |
| Many refunds | Crashes, or the page promised another game | Compare page and build again |
| Web players leave in a minute | Load time or menus | Aim for [under 20 MB](https://docs.crazygames.com/resources/basic-launch-metrics/), then `first-session` |
| Rejected as "minimum functionality" | A website in a wrapper | Real touch, sound, haptics, offline play |
| Works for you, fails review | Missing runtime or launch option | Clean machine test |
| Stuck in the queue | The queue | Do not resubmit to jump it. Postpone, and do it more than two weeks before the date |

## Done when

- [ ] One home is chosen, with the reason and the one-way doors written down and agreed.
- [ ] The date came from adding up step 4, with room for one rejection.
- [ ] A stranger who saw only the page can say what you do in the game.
- [ ] The store's own copy passed step 7 on a clean machine.
- [ ] The owner, not the agent, accepted the terms and pressed the button.
- [ ] After launch, the sheet says what you would do differently.

Related: `playtesting`, `first-session`, `core-loops` for purchases, `game-visuals`, `game-ui-accessibility`.

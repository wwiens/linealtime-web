# Clockline — product brief for the website

## In one line

**Clockline is a wide, glanceable day clock: the whole day laid out as a line, with your schedule on it.**

It runs on an 8.8-inch ultra-wide touch screen (1920 × 480, about the shape of a ruler), sitting on a desk, a shelf or a nightstand. Instead of only telling you *what time it is*, it shows *where you are in your day*: how much is behind you, what's coming up next, and how long until it starts.

## Tagline ideas

- Your day, at a glance.
- See the whole day, not just the time.
- A clock for the shape of your day.
- Time, laid out.

## Who it's for

- People who live by a schedule (family logistics, shift work, school runs, meetings) and want it visible without picking up a phone.
- Desk and home-office setups where a phone or laptop calendar is one click too far.
- People who like beautiful objects: each face is a small piece of design, not a dashboard.
- Makers and tinkerers. It runs on off-the-shelf hardware (an ESP32-P4 board or a Raspberry Pi with a Waveshare panel) and updates itself over Wi-Fi.

## Key benefits (for the hero and feature sections)

1. **The day as a line.** Morning to midnight runs left to right, and "now" moves along it. You feel how much of the day is left.
2. **Your calendar, on the wall.** Link up to three Google calendars. Events appear on the line in each calendar's colour, with "Next · Night shift at 10:00 PM — in 7h 15m" underneath.
3. **Nine faces, one swipe apart.** From a glowing hue ruler to a split-flap departure board to a typewriter tape, pick the face that suits the room and the mood.
4. **Calm at night.** From 10 PM a dim red Nightstand face takes over by itself, then wakes you with a full-brightness Good morning at your alarm time.
5. **No buttons, no app.** Swipe left and right for faces, up for Settings, down to set the time. Setup is done on the clock itself.
6. **Keeps itself up to date.** New versions install over Wi-Fi, and if one ever fails the clock goes back to the last good version on its own.

## How you use it

- **Swipe left or right** to change faces (a tap also moves to the next face).
- **Swipe up** for Settings.
- **Swipe down** to set the time.
- **Tap a reminder** on the line to delete it.
- **Tap the Nightstand** to step its brightness between 10, 25 and 50 %.

There are no buttons on the faces themselves; the whole screen is the clock.

## The faces

All screenshots are 1920 × 480 renders from the real UI, in `website-screens/`.

| # | Face | What it is | Image |
| --- | --- | --- | --- |
| 1 | **Spectrum Ruler** | 72 quarter-hour bars from 6 AM to midnight on a red-to-green-to-blue hue ramp. The current quarter glows; events are strips beneath it. | `03_spectrum.png` |
| 2 | **Walnut Day Bar** | A ruler on dark wood with Morning, Afternoon and Evening sections, and a medal-headed pin that walks along the day. | `04_walnut.png` |
| 3 | **Glow Columns** | 24 hour tiles. Events fill the hours they cover with a glow; a white line marks now; the alarm shows top right. | `05_glow.png` |
| 4 | **Daylight Band** | The day as a sky gradient through sunrise, noon and sunset, with past hours shaded. | `06_daylight.png` |
| 5 | **Split-Flap** | A departure board: hours, minutes, seconds, day and date on flaps that fall over as they change. | `07_flap.png` |
| 6 | **Sun Arc** | Layered hills under a sky that follows the sun. The sun (or the moon at night) travels a real arc from today's sunrise to sunset, with "1h 34m of daylight left". | `07b_sun.png` |
| 7 | **Words** | The time as a sentence: "It's just gone quarter past nine on a Tuesday morning." Changed words fade in. | `07c_words.png` |
| 8 | **Lunar Phase** | Tonight's moon in its real phase, how much is lit, and the days to the next full and new moon. | `07d_moon.png` |
| 9 | **Typewriter Tape** | Each minute is typed onto a paper ribbon that advances and drifts off to the left. Quarter hours are in red. | `07e_tape.png` |
| — | **Nightstand** | Red on black, dim, for the bedroom. Takes over automatically at night. | `16_nightstand.png` |

Sun Arc and Lunar Phase use real astronomy: sunrise, sunset and the moon's phase are worked out for your time zone.

## Features in detail

### Calendar
- Link up to **three Google calendars**. The clock shows a web address and a **QR code**; scan it with your phone, paste the calendar's private iCal link, done.
- Events for the coming week appear on every face in each calendar's colour.
- Refreshes every 15 minutes, with a **Sync now** button.
- Handles repeating events, exceptions, moved and cancelled meetings, and time zones.
- Screenshot: `08b_calendar.png`.

### Reminders
- Add your own reminders right on the clock: drag across the day to choose when, pick a label, a colour, a repeat (Once, Weekdays or Daily) and an alert (at start or 10 minutes before).
- Alerts appear as a banner you can tap away.
- Screenshots: `09_add_reminder.png`, `12_spectrum_with_reminder.png`, `19_alert_banner.png`.

### Night mode and alarm
- The Nightstand face takes over from 10 PM until 30 minutes after your alarm (or 7 AM).
- At the alarm time the screen goes to full brightness and says **Good morning**.
- The alarm is **visual only** (no sound). Present it as a gentle light alarm, not a loud one.
- Screenshots: `16_nightstand.png`, `14_alarm.png`.

### Setup
- First start: a welcome screen, a list of nearby Wi-Fi networks, an on-screen keyboard and a time-zone picker. No phone app, no account.
- Time comes from the internet once it's online; it can also be set by hand.
- Screenshots: `00a_wifi_welcome.png`, `00c_wifi_networks.png`, `02_set_time.png`, `08_settings.png`.

### Updates over Wi-Fi
- Open Settings → Software, scan the QR code or visit the address, choose the new version. The screen goes dark while it installs, then the clock restarts.
- **Safe by design:** a new version runs on trial first. If it doesn't start properly or can't reconnect to Wi-Fi within three minutes, the clock goes back to the previous version automatically.
- Screenshot: `08c_software.png`.

### Privacy
- No cloud service, no account, no tracking. The clock talks to your Wi-Fi, a time server and Google's calendar feed, nothing else.
- Your calendar's private link is stored only on the clock. It's never shown on screen, never logged and never sent back by the setup page.
- Setup and update pages only exist while you have that screen open, and only on your home network.

## Hardware and specs

| | |
| --- | --- |
| Display | Waveshare 8.8-inch DSI touch panel, 1920 × 480 landscape |
| Option A | Waveshare ESP32-P4 module dev kit (16 MB flash, 32 MB PSRAM), Wi-Fi 6 through its ESP32-C6 |
| Option B | Raspberry Pi 3B+ or 4 with Raspberry Pi OS Lite |
| Power | USB-C, 5 V; the panel needs at least 0.43 A |
| Connectivity | 2.4 GHz Wi-Fi |
| Calendars | Up to 3 Google calendars (private iCal link) |
| Updates | Over Wi-Fi with automatic rollback (ESP32) |
| Software | One UI codebase for both boards, built with LVGL |

Features that need Wi-Fi on the ESP32 (calendar, updates, network time) are marked in the app; on the Raspberry Pi, the time comes from the system clock.

## Visual identity

The product UI is dark, quiet and warm. The website should feel the same: a dark page that lets the bright faces glow.

**Colours used in the UI**

| Role | Hex |
| --- | --- |
| Background | `#0B0B0D` |
| Card | `#141519` |
| Lines / borders | `#2A2C33` |
| Text | `#F2F3F5` |
| Muted text | `#8E929C` |
| Accent (amber) | `#FFB15C` |
| Accent pressed | `#E89A45` |
| Text on amber | `#2A1A08` |
| Success green | `#8FD694` |

Each face also has its own palette: the hue ramp of Spectrum Ruler, the walnut wood, the sky blues of Sun Arc and Daylight Band, the red of the Nightstand.

**Typefaces** (all from Google Fonts, SIL Open Font License)
- **Inter**: UI text, labels, settings.
- **Barlow Condensed**: big time digits and the face labels.
- **Jost**, **Fraunces** and **Special Elite**: individual faces (Special Elite is the typewriter on Typewriter Tape).

Labels in the UI are small, spaced-out capitals ("SWIPE TO CHANGE FACE · SWIPE UP FOR SETTINGS"), a good motif to borrow for the site's section labels.

**Design suggestions**
- The product is extremely wide (4:1). Show screenshots full-width, edge to edge; a horizontal carousel or scroll-through of the faces suits the "day as a line" idea.
- A hero where the line advances or the faces cross-fade on a timer would echo the product.
- Use amber sparingly, for calls to action, as in the UI.

## Tone of voice

Calm, plain and precise, like the clock's own messages: "1 event left today", "1h 34m of daylight left", "Good morning". Short sentences, no hype, and say what it does rather than how clever it is.

## Suggested site structure

1. **Hero**: tagline, a full-width face, one line of explanation.
2. **The day as a line**: what makes it different from an ordinary clock.
3. **Faces gallery**: all nine plus the Nightstand, with one sentence each.
4. **Your calendar on it**: the calendar link flow with the QR code.
5. **Day and night**: Nightstand and the light alarm.
6. **Simple to live with**: swipes, on-screen setup, updates over Wi-Fi with rollback.
7. **Private by design**.
8. **Hardware and specs**.
9. **Build your own / get one**: the call to action (to decide, see below).

## Claims to avoid (current limits)

- The alarm makes **no sound**.
- **All-day events** are read but not yet drawn on the faces.
- Event titles show **without accents or emoji** (the fonts are basic Latin only).
- Only **Google** calendars are supported through their private iCal link (others publishing iCal may work but are untested).
- Wi-Fi setup, calendar and over-the-air updates are on the **ESP32** version; the Raspberry Pi version uses the Pi's own network and clock.

## Open questions for you

- Is Clockline something to **buy**, a **kit**, or an **open-source build-your-own** project? That decides the call to action.
- Price, availability and any enclosure/stand to show in photos.
- Product photos of the real clock in a room (the screenshots are renders of the screen only).
- Licence and whether to link the code repository.

## Screenshot files

All in `Claude outputs/website-screens/`, 1920 × 480 PNG, rendered by the app's own preview with sample data (no personal information):

`00a_wifi_welcome` · `00c_wifi_networks` · `02_set_time` · `03_spectrum` · `04_walnut` · `05_glow` · `06_daylight` · `07_flap` · `07b_sun` · `07c_words` · `07d_moon` · `07e_tape` · `08_settings` · `08b_calendar` · `08c_software` · `09_add_reminder` · `12_spectrum_with_reminder` · `14_alarm` · `16_nightstand` · `19_alert_banner`

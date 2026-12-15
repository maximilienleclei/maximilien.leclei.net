Sup sup!

Like many of us, I've always loved personal computers and the internet. It was definitely escapism at first, but I then went on to spend so much time with them that they've just become my actual world at this point.

I owe most of what makes my life great to these two: my knowledge, my job, many of my friends, my girlfriend, etc.

A couple of years ago I started realizing, like many of us, that this world was changing, becoming more hostile.

Certain entities, for the sake of their own survival (understandably), started using what we (semi-willingly) exchanged with them against us: our behaviour patterns to make us addicted, our desire for comfort to box us in, our limited options to make us scared of getting banned, and our innate fascination with conflict to transform online discourse from a place where we uplifted each other to a place where we now so often put each other down.

The wolves I ran away from in the physical world infiltrated my digital world.

---

Today, I present to you one of the ways my little person is attempting to not be swept away by this force of nature: by sustainably taking control of my personal devices and my internet experience.

I share it with you in the form of two repos: [`x86-64_setup`](https://codeberg.org/maximilienleclei/x86-64_setup) (for my regular computers) & [`AArch64_setup`](https://codeberg.org/maximilienleclei/AArch64_setup) (for my phone, tv, etc.), both with a 0BSD license that you can throw away.

The guiding principles are:\
1\) Build on top of things that no one and no thing can realistically take away from me (open-source, peer-to-peer, backups etc.)\
2\) Do not give anyone anything I do not want/need to give (zero-access & post-quantum encryption, app isolation, etc)\
3\) Make myself as comfortable as I possibly can in the context of 1+2

&nbsp;

[``x86-64_setup``](https://codeberg.org/maximilienleclei/x86-64_setup) is a GNU/Linux scripted setup, where most of what I can script is: the installation/configuration of my entire system, my apps and their own configurations.

[``AArch64_setup``](https://codeberg.org/maximilienleclei/AArch64_setup) is quite a bit different because there's no nice way to script things up for most of these devices. So instead, this repo is a very exhaustive documentation/tutorial that a local/cloud AI agent can relatively easily turn, in minutes, into a ready-to-use device.

&nbsp;

Some highlights:

[`x86-64_setup`](https://codeberg.org/maximilienleclei/x86-64_setup) (a desktop computer, a laptop, an old macbook & a steam deck)
- One repo builds all four of my machines. Each one gets its own quirks on top of a shared base.
- Impermanence: the system is rebuilt from a clean image at every boot. Only the paths I choose survive (app data, my cloud folder, SSH keys, Wi-Fi...); everything else, including whatever bloat apps leave behind, is gone at the next reboot.
- BTRFS snapshots: updates build a whole new system image next to the running one, so a failed update never touches what boots. If an update builds fine but doesn't work, the previous build is one boot-menu entry away. My persistent data is also snapshotted every hour.
- Every third-party app runs in its own sandbox (bubblewrap) with its own home folder. It can't see my files, and it only gets a filtered view of the rest of the system.
- Local AI on every machine, tuned to each one's hardware. It also splits a model across my desktop and laptop over an Ethernet cable.
- Encrypted disks, automatic daily backups to my Proton Drive, and a check command that tells me what's missing or broken after an install.
- A custom game launcher that unifies my video game library that spans games from 1962 to today.

&nbsp;

[`AArch64_setup`](https://codeberg.org/maximilienleclei/AArch64_setup) (my phone, my old phones, my tablet, my TV and my VR device)
- My phone runs GrapheneOS with ~25 profiles: one per company/ecosystem (Google, Meta, Microsoft, Tencent, banking...). Each one is its own encrypted silo with its own VPN connection, so they can't see each other or share an exit IP. Only a handful are ever allowed to run in the background.
- Google services only where they're truly needed. Otherwise everything comes from open-source stores (Obtainium, Accrescent) or anonymously through Aurora, and every app has exactly one thing that updates it.
- Devices are de-bloated down to a documented list of apps and settings. My old phones run de-Googled Android (LineageOS, /e/OS), and my tablet and TV are (almost) Google-free.
- Small apps I wrote for the gaps: Clipboard Sync (see below), Brightness Sync (one brightness across all phone profiles) and local/cloud AI Remote (start and chat with AI coding sessions on my desktop from my phone).

&nbsp;

And the combination of both:
- A media server with my owned music, movies, shows, that I can reach from anywhere.
- One clipboard shared across every device and every phone profile: text, images and files, with post-quantum encryption, wiped everywhere after 10 minutes (1 hour for files).
- My own private network (Headscale, a self-hosted Tailscale) for the devices that need to reach home. Everything else goes through Proton VPN.
- My games, saves and settings follow me across my computers, phones, tablet and TV (Syncthing & Proton Drive): I can stop playing on one device and pick up where I left off on another.

---

The scripts are a baseline, not a cage. I use my devices naturally, and when I want something to stick, I add it to the scripts/docs. And if any of my devices/components dies or gets lost, I can quickly get back to my exact setup on whatever comes next. Until then, I can adjust the rest of the setup so it stops relying on what's missing.

---

One last thing: this is my personal setup, tailored to my exact preferences. It doesn't make sense for anyone but me to install it as is.

If you want to build something similar, the realistic approach is to have your local/cloud AI agent help you build your own setup, feeding mine for directions, saving you many missteps along the way. If you need help getting there, let me know!

Best,\
Max

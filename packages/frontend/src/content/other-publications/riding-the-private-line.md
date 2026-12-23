---
title: "Riding the private line"
description: "Privacy Pools v2 and Railgun as transit maps: every intermediary that gets your data, stop by stop, and what changes when you follow our advice"
publishedOn: "2026-12-17"
authorId: l2beat_research
tag: Research
---

Austin Griffith's [Ethereum Transit Authority](https://ethereumtransitauthority.com) maps every intermediary who can read your data on an ordinary Ethereum transaction. Today we ride two private lines, Privacy Pools v2 and Railgun, and we note every station.

The maps read like his: one line per piece of your data, one stop per party that receives it. Time runs left to right. A line that shows up on both sides of the pool lets somebody tie your withdrawal to your deposit.

## Who's watching

We rate every privacy protocol against five adversaries. The public observer reads public transactions. The chain analyst correlates timing, amounts, gas payments and addresses. The network observer sees your traffic, from your ISP to RPCs and relayers. The privileged insider runs part of the system, holds keys or delivers the app. The future adversary archives public data and decrypts it once quantum computers break elliptic curves.

The cryptography rarely gives you away. The services around it do. Across the privacy projects we review, the same ones come back. The RPC provider, often Alchemy under the app's own key, gets your addresses and can group them by session or account ([Umbra](/privacy/projects/umbra), [Fluidkey](/privacy/projects/fluidkey), [Cloaked](/privacy/projects/cloaked), [Privacy Boost](/privacy/projects/privacy-boost), [zk.money](/privacy/projects/zkmoneyv6)). The hosted app decides what code you run. Every library it loads can be another intermediary: Umbra's wallet library sends your wallet address to Reown on connect. Relayers pay your gas and learn what you spend ([Hinkal](/privacy/projects/hinkal), Umbra). Then there is whoever holds a key: a company with your viewing key (Cloaked, Fluidkey), an enclave that reads every transfer (Privacy Boost, zk.money), a committee that can decrypt together ([Zama](/privacy/projects/zama-confidential-tokens)), a list every private spend must prove against ([Privacy Pools](/privacy/projects/privacy-pools-v2)), or a custodian holding your funds in transit ([Zcash via NEAR Intents](/privacy/projects/zcash-near-intents)).

## Examples

<!-- figure: how-to-read -->

### Privacy Pools v2

<!-- figure: privacy-pools -->

Open privacypools.com, connect your wallet, deposit. Come back later, withdraw. 18 stops.

0xbow runs 7 of them: the site, the feeds, the screening and the only relayer the app offers.

The black line is your IP address. It is exposed at 13 stops, on both sides of the pool.

The pink line is your deposit address. It should end at the pool. It doesn't. When you come back to withdraw, your wallet reconnects, the app opens on the deposit screen and asks for your balance every 20 seconds. Alchemy gets the deposit address next to your IP, under 0xbow's API key, in the very session you withdraw in. Your wallet's own servers get it too, of course.

<!-- figure: who-gets-what -->

The zk proof does its job, but privacy is violated all around it. Network observer: red. Privileged insider: red.

### Same trip, with advice

Can users do something? Yes, seven steps of it. Three of them change a colour on the map:

- Turn on NymVPN (paid) with the Random profile before anything else. Reconnect it before each session. Tor (free) would be the obvious pick, but 0xbow's relayer turns Tor exits away.
- Let nobody serve you the app. Import the release into your own IPFS node and open it by its hash. The hash pins the code: there is no quietly different version next time.
- Withdraw in a private window with the account key instead of a wallet. Let the relayer pay the gas and send to a fresh address.

The result is [a quieter ride](#privacy-pools-advised). Your IP gets off at the first stop, the VPN's entry. Everyone after it sees a stand-in. The deposit address never reaches the exit side. The hosted site, Alchemy and LI.FI are off the map.

The network observer goes from red to green. The privileged insider goes from red to yellow.

### Why only yellow?

Because no step gets rid of 0xbow. It still runs 5 of the stops. Its strongest powers don't touch the network:

- Its ASP can publish a new approved list at any time. Every private spend must prove against the latest one. A list without your deposit freezes every note descending from it. A list with few deposits shrinks your anonymity set.
- The app takes each recipient's viewing key from 0xbow's feed and never checks it against the chain. A swapped key lets 0xbow read that transfer.
- A multisig can upgrade the four core contracts without delay.

### Railgun, through RailOxide

<!-- figure: railgun -->

We rate Railgun with RailOxide, the most private released open-source client we found. Tor is built in. The devs fixed all the leaks we could identify.

The default trip has 20 stops. Six public RPCs get the reads that name you, each over its own Tor circuit. Only timing ties them together.

[One step fixes that](#railgun-advised): run your own Ethereum node and point the reads at it. The reads that name you now stay on your machine. 18 stops. The network observer goes green.

One host comes back three times, the PPoI node. It sees a Tor exit every time and your new notes once, blinded. No operator holds a viewing key. Upgrades wait 7 days. Four of five adversaries: green.

## Two compliance flavors

Both lines screen deposits. The difference is where the bouncer stands.

Privacy Pools puts him in the contract. Every private spend must prove against 0xbow's latest list. Whoever writes the list holds the door. And you can get thrown out, even if you had been approved before.

Railgun's contracts check nothing. The bouncer lives in the wallet: RailOxide spends only notes that carry a proof of innocence (PPoI). A list provider reads your public shield and lists it after an hour, or refuses it. A refused shield can still leave, you just broadcast that exit yourself. Some relayers also require PPoIs, even if a wallet does not.

<!-- figure: screening -->

## Fear the future adversary

Red on both lines. No user step helps.

In Privacy Pools v2 every account's viewing public key sits onchain. Deposit and change notes go to your own key. Once elliptic curves break, depositors and senders are exposed as well as recipients. In Railgun a break recovers every user's viewing key from onchain data alone.

<!-- figure: future-adversary -->

## Our preferred ride

Look at [the advised trip](#privacy-pools-advised) again. We ask you to wrap your whole computer in a VPN, run an IPFS node and open a private window. That is a lot of work for one withdrawal. None of it should be yours.

The Privacy Pools map has [a third tab](#privacy-pools-ideal): the same trip, with every point of our review fixed by the project. All greens. All that is left to you is to wait a while and use a fresh address. Here is what it takes:

- The route is built in. [anon-rpc](https://github.com/ethereum/anon-rpc) is an open standard for exactly this. The app hands its requests to a small pinned worker, which sends them through Tor or a mixnet. Privacy Pools already ships it as an option, off by default. On the ideal trip it is on, in the app and in the wallet, with a route of its own for each account and each session.
- The app arrives by its hash, a pinned onchain release we can reproduce from the source code.
- The ASP guards the entry only. It can refuse a deposit, but a listed deposit stays listed.
- An upgrade waits 30 days, enough time to leave before it lands.
- Your deposit's label is checked once, at its first spend. Later notes carry none. A payee has nothing to date your deposit by.
- Notes are encrypted with a post-quantum scheme. The chain keeps nothing to decrypt later.

## Mind the gap

Every line has intermediaries. What matters is what each one can see, what it can do to you and whether you can still get off.

<!-- figure: scoreboard -->

Riders: the ideal trip is what you can ask for. Projects: it is what we look for.

Privacy Pools v2 map: [ethbeat.org/publications/riding-the-private-line#privacy-pools-map](#privacy-pools-map)

Railgun map: [ethbeat.org/publications/riding-the-private-line#railgun-map](#railgun-map)

Every rating, with sources and the steps to stay private: [ethbeat.org/privacy](/privacy)

The original: [ethereumtransitauthority.com](https://ethereumtransitauthority.com)

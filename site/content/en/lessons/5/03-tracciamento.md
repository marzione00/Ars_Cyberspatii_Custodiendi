---
titolo: Tracking and consent
obiettivo: Describe how a third party embedded in many sites recognizes the same browser everywhere, prove how much of the browsing a coalition of trackers gathers in one profile and why partitioning cookies by site reduces it to a single site, and examine the consent that European law requires and the way banners collect it.
simbolo: traccia
fonti: S. Englehardt, A. Narayanan, Online Tracking: A 1-million-site Measurement and Analysis, ACM CCS, 2016 | S. Englehardt, D. Reisman, C. Eubank, P. Zimmerman, J. Mayer, A. Narayanan, E. W. Felten, Cookies That Give You Away: The Surveillance Implications of Web Tracking, WWW, 2015 | Directive 2002/58/EC, Art. 5(3), as amended by Directive 2009/136/EC | Regulation (EU) 2016/679, Art. 4(11) and Recital 32 | CJEU, Case C-673/17, Planet49, 2019 | EDPB, Guidelines 05/2020 on consent under Regulation 2016/679, 2020 | C. Matte, N. Bielova, C. Santos, Do Cookie Banners Respect my Choice?, IEEE S&P, 2020 | M. Nouwens, I. Liccardi, M. Veale, D. Karger, L. Kagal, Dark Patterns after the GDPR: Scraping Consent Pop-ups and Demonstrating their Influence, CHI, 2020
---
In a small village the baker knows that I buy wholemeal bread, the newsagent knows which papers I read, the ironmonger knows that I am repainting a room. None of them knows my day. Suppose, however, that in every shop a clerk of the same agency works behind the counter, and that the clerks exchange every evening what they have seen. The agency then owns a portrait that no shop owns and that nobody has ever drawn whole: it exists at a level above that of the shops, as the knowledge of an ant colony exists at a level above that of the single ants. On the web the agency exists, and its clerks are called trackers.

Every page that embeds a resource of a third party, an image, an advertising program, a sharing button, sends that third party a request, and with it the address of the page and the cookies that the third party has left in the browser. If the same third party is embedded in many sites, its cookie accompanies it everywhere: it is a **tracker**, and the third-party cookie allows it to recognize the same browser on sites that have nothing in common. In the measurement that Steven Englehardt and Arvind Narayanan carried out in January 2016 on the million most visited sites, the third parties present on at least two sites were more than 81,000, but only 123 appeared on more than 1% of the sites, and six organizations, among them Google, Facebook, Twitter and Amazon, on more than 10%.

## Synchronization {#sincronizzazione}

Two trackers can exchange their identifiers. The first makes the browser load a resource of the second, with its own identifier written in the address; the second, which receives its own cookie at the same time, records the correspondence. This is **cookie syncing**, and from that moment the two profiles are one. In the 2016 measurement, 45 of the 50 most widespread third parties synced with at least one other third party, 85 of the first 100, 157 of the first 200 and 460 of the first 1000; the most promiscuous cookie was passed to 82 other third parties, present together on 752 of the thousand most visited sites. The year before, Englehardt, with Dillon Reisman, Christian Eubank, Peter Zimmerman, Jonathan Mayer, Narayanan and Edward Felten, had shown that even a passive observer of the network, linking the visits that share a cookie of the traffic in clear and then the links among them, reconstructs from 62 to 73% of the browsing of a typical user.

The phenomenon can be reduced to a model. The user visits $k$ different sites; a coalition of $c$ trackers, which sync their identifiers, is present on each site with probability $q$ for every tracker, independently. We ask what share of the visits the largest profile of the coalition contains.

**Proposition 1.** With cookies shared by all sites, the profile of the coalition contains on average a share $1 - (1-q)^c$ of the visits, and no way of linking the visits through the cookies of the $c$ trackers gathers more of them. With cookies partitioned by site, no profile covers more than one site out of $k$.

*Proof.* A tracker absent from a site receives no request from that page, so a visit can enter a profile only if at least one of the $c$ trackers is present on the site. By independence, none is present with probability $(1-q)^c$, and by the linearity of the mean the expected share of the reachable visits is $1 - (1-q)^c$. With shared cookies every tracker presents the same identifier on all sites, and syncing joins the identifiers of the trackers: all the reachable visits end up in the same profile, which thus reaches the maximum. With partitioned cookies, the browser keeps for every tracker a distinct cookie for every top-level site; the identifiers that the same tracker receives on two different sites are independent, and syncing joins only those presented in the same page. Visits to two different sites therefore share no identifier, and no profile contains more than one of them.

∎

```esperimento nome=tracciamento
The share of the visits that the largest profile gathers, as the allied trackers grow. With cookies partitioned by site the curve stays at one site out of those visited.
```

## Partitioning and the fingerprint {#impronta}

Safari has blocked all third-party cookies by default since version 13.1, of 24 March 2020; Firefox assigns every site a separate cookie jar, with the protection it calls total, active for all desktop users since 14 June 2022. Proposition 1 says what these choices obtain, and at the same time marks their limit, because it speaks of cookies. A tracker can recognize a browser without storing anything in it, by computing a **fingerprint** from its characteristics, for example from the way it draws an image on a graphic canvas. In 2016 Englehardt and Narayanan found the fingerprint drawn from the canvas on 14,371 sites, 1.6% of the million, and in 98.2% of the cases the program computing it belonged to a third party. The fingerprint crosses the partitioning by site, because it requires no storage and stays the same on every site.

## Consent {#consenso}

European law takes up the question from the side of storage. The directive on privacy in electronic communications, in Article 5(3), as amended in 2009, allows storing information in the user’s terminal, or reading the information already stored, only with the user’s consent and after clear and complete information, except what is strictly necessary for the service requested. The General Data Protection Regulation defines consent as a freely given, specific, informed and unambiguous indication of wishes, expressed by a statement or a clear affirmative action, and Recital 32 excludes silence, pre-ticked boxes and inactivity. On 1 October 2019 the Court of Justice, in the Planet49 case, judged invalid the consent given with a pre-ticked box, and required the information to include the duration of the cookies and any access by third parties. In May 2020 the European Data Protection Board added that scrolling a page never constitutes consent, and that consent is not free when access to the site depends on accepting cookies.

The banners that collect this consent have been measured. Célestin Matte, Nataliia Bielova and Cristiana Santos examined 1426 sites with the banners of IAB Europe’s Transparency and Consent Framework, found among 28,257 European sites: 141 registered a positive consent before the user had chosen; of the 508 examined more closely, 236 presented choices already selected, and 27 registered a positive consent even after an explicit refusal. Midas Nouwens and his colleagues collected the banners of the five most widespread platforms on the ten thousand most visited sites of the United Kingdom, 680 in all, and found that only 11.8% met the minimal requirements drawn from European law; in an experiment with 40 participants, removing the refusal button from the first page increased consent by 22 or 23 percentage points, and placing separate controls for every purpose there reduced it by 8 to 20 points. Consent is a boundary that the law draws, and the form it takes on the page decides to a large extent on which side the user will find himself.

## Question: Consent by continued browsing {#prosegue}

A site shows a banner with the sentence “By continuing to browse you accept the profiling cookies”, and before any choice it has already set the cookies of three trackers. Let the reader explain which rules it violates and why.

```risposta
**The cookies set before.** The directive allows storing information in the terminal only after consent, except what is strictly necessary for the service: the cookies of trackers are not, and setting them before the choice is the same behaviour that Matte, Bielova and Santos found in 141 sites.

**Browsing as consent.** The regulation asks for a statement or a clear affirmative action, and Recital 32 excludes inactivity; the European Board specified in 2020 that scrolling a page never constitutes consent. Continuing to browse expresses no wish.

**The information.** According to the Planet49 judgment the user must also know the duration of the cookies and any access by third parties, which the sentence of the banner does not mention.
```

## Problem: Six organizations {#coalizione}

Every allied tracker is present on 10% of the sites, independently of the others, and the user visits 50 sites. With Proposition 1, let the reader compute the mean share of the browsing gathered by a coalition of one, five and twenty trackers, and how many are needed for 90%. If the six organizations present on more than 10% of the sites synced, what share would they gather at least? How many trackers are needed to reach the 62% of Englehardt and his colleagues? What changes with cookies partitioned by site?

```svolgimento
**One, five, twenty.** The share is $1 - 0.9^c$: $0.1$ with one tracker, $1 - 0.9^5 \approx 0.410$ with five, $1 - 0.9^{20} \approx 0.878$ with twenty.

**90%.** One needs $0.9^c \le 0.1$, that is $c \ge \ln 0.1 / \ln 0.9 \approx 21.85$: 22 trackers suffice, with which the share is about $0.902$.

**The six organizations.** With a presence of exactly 10% the share would be $1 - 0.9^6 \approx 0.469$; since each is present on more than 10% of the sites and the share grows with the presence, it is a minimum value.

**62%.** One needs $0.9^c \le 0.38$, that is $c \ge \ln 0.38 / \ln 0.9 \approx 9.18$: with 9 trackers the share is about $0.613$, with 10 about $0.651$.

**Partitioned cookies.** No profile covers more than one site out of 50, that is a share of $0.02$, however many trackers ally.
```

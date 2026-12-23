# How the Knowledge pages were researched

The **Knowledge** section of the app (js/know/) was researched on 22–23 December 2026. These rules were followed:

- Every fact comes from a page that was opened and read during the research, and that page is linked under the fact in the app.
- Official sources come first: gallantryawards.gov.in, the National War Memorial, the Indian Army, Navy and Air Force websites, the Ministry of Defence, PIB, the Ministry of Home Affairs, DRDO and the defence companies. Wikipedia, Bharat Rakshak and major newspapers are used where no official page says it, and the claim was checked to be cited there.
- Where sources disagree, the official figure is used and the disagreement is listed below.
- What could not be confirmed was left out, and is also listed below.
- Recent operations use only what the Government of India said officially.
- Only public, general-knowledge information is included: nothing about where units are deployed or how strong they are.

In all: 774 entries and table rows across seven topics.

The Hindi (हिंदी) and Hinglish pages are translations of the English ones. `node check.js know` makes sure each has the same entries, facts and source links as the English.

Found a mistake? The source linked under the entry is the authority. Correct `js/know/<topic>.en.js` and its `.hi.js` and `.hn.js` files, then run `node check.js know`.

## Photos (weapons, ships and aircraft)

83 of the 95 weapons, vehicles, ships, aircraft and missiles have a photo. Each one is the lead photo of the item's English Wikipedia article, taken only when the file is on Wikimedia Commons under a free licence: public domain, CC0, CC BY, CC BY-SA, GFDL, GODL-India or a Government of India edict. Each photo is credited under the picture with its photographer, its licence and a link to its Commons page. Each was shrunk to 520 pixels wide, and its camera data was removed.

Every photo was checked by eye against its entry. Removed after checking:
- Il-76MD: the entry's source was a list page, whose photo was a Jaguar. It now uses the Il-76 article's photo.
- Helina and Dhruvastra: the photo showed the ground-launched Nag.
- Mission Divyastra, Tejas Mk1A and Rafale-M: the photo repeated another entry's and did not show that test or version.
- Nagastra-1: the photo mostly showed people at an exhibition.

No free photo was found for:
- Arihant-class submarines and the K-4 missile;
- the Arnala-class corvettes, Sandhayak-class survey ships and MQ-9B;
- the long-range hypersonic missile;
- the light and protected vehicles.

Some photos show the same type in another country's service, for example an RAF Hawk, a Swiss PC-7 and Russian T-72 and T-90 tanks. The page says so above the first entry. The defence companies have no photos, because their logos are trademarks.

## Pictures of medals and heroes

**Medals (awards page).** Seven medals have pictures: the Maha Vir Chakra, Vir Chakra, Ashoka Chakra, Kirti Chakra, Sena Medal, Nao Sena Medal and Vayu Sena Medal. There is none of the Param Vir Chakra or the Shaurya Chakra, because their Wikipedia pictures are not freely licensed.

**Param Vir Chakra holders.** Ten have pictures. Four of them (Somnath Sharma, Karam Singh, Albert Ekka and Nirmal Jit Singh Sekhon) are India Post stamps. The rest have none, because the only pictures on Wikipedia are used there under fair use, which this app cannot copy. Captain Manoj Kumar Pandey's picture was removed, because it showed his signature, not him.

**Heroes.** 17 have pictures. Each person's article was found by searching Wikipedia for their name, and a match was kept only when the article was about that person. Wrong matches were removed by hand, for example "Major Sonam Wangchuk", which matched the engineer of the same name. Also removed after checking by eye:
- eleven Ashoka Chakra heroes, whose picture was the medal itself;
- Lt Col Hanut Singh: a memorial;
- Leading Seaman Chiman Singh: a group photo;
- Able Seaman Jaswant Singh Bawa: a map.

## Pictures on the wars page

24 of the 60 entries have a picture: photos from the wars, the 1971 Instrument of Surrender, memorials, relief operations, and two historical maps (Operations Trident and Python, and Hyderabad State in 1909). Removed after checking by eye:
- **Border maps** for Galwan, the 2016 surgical strikes, Operation Sindoor and Goa 1961. They are foreign-made maps that draw India's borders differently from the official map of India, so this app does not show them.
- **Repeats:** Jhangar, Zoji La, Tiger Hill and the Rezang La battle repeated another entry's picture.
- **Not of the event:**
  - Operation Cactus: an Il-76 in Hawaii.
  - Operation Mahadev: a valley landscape.
  - Vijay Diwas: Bangladesh's national memorial.

## Gallantry awards and the Param Vir Chakra

60 entries and table rows, from 98 sources. Sections: India's gallantry award system, Param Vir Chakra recipients, Param Vir Chakra: verified facts.

**Where sources disagree:**

- The Gallantry Awards portal's home-page counters and its list of names disagree: MVC 230 vs 216, VrC 1,352 vs 1,338, AC 94 vs 98, KC 470 vs 497, SC 2,136 vs 2,154 (checked 23 Dec 2026). I gave both.
- Karam Singh: the portal's 'effective date' and the MoD profile PDF give 23 May 1948 (the day Tithwal was captured); the National War Memorial and Wikipedia give 13 October 1948 for the fight at Richhmar Gali. I used 13 October 1948.
- Bana Singh: portal 23 June 1987 (effective date of award), National War Memorial 26 June 1987, Wikipedia 23 May 1987. I wrote 'June 1987'.
- Albert Ekka: National War Memorial gives 4 December 1971; Wikipedia gives 3 December 1971. The portal gives only the award date (26 January 1972). I used 4 December.
- Piru Singh: official 18 July 1948; Wikipedia 17 July 1948.
- Sanjay Kumar: citation and NWM text 4 July 1999; Wikipedia 5 July; the NWM page header shows 12 December 1999.
- Abdul Hamid: the NWM page header shows 10 September 1967, but its text and the citation say 10 September 1965.
- Manoj Kumar Pandey: the citation and NWM say Lieutenant; the portal says Captain; his MoD biography says he was promoted Captain during the Kargil conflict. NWM header date 9 July 1999 differs from the action (2/3 July).
- Joginder Singh: the portal list does not mark him posthumous and his 1962 citation says 'Missing', but his MoD profile PDF and NWM say posthumous. I marked him posthumous (this gives the official total of 14).
- Jadunath Singh: the citation says his post had nine men; NWM says 27 men at the post. I left the number out.
- Hoshiar Singh: NWM gives 15 December 1971, Wikipedia 17 December; the citation covers 15–17 December.
- Ramaswamy Parameswaran: portal 'effective date' 20 November 1987; citation and NWM 25 November 1987.
- Sena/Nao Sena/Vayu Sena Medal: the 1960 Gazette is dated 26 January 1960, while Wikipedia infoboxes say 17 June 1960. I used the Gazette.
- SYSM/UYSM/YSM: the Indian Navy gives Notification 40-Pres/80 dated 26 June 1980; Wikipedia says instituted 26 January 1980 and gazetted later. I wrote 'notified on 26 June 1980'.
- The Indian Navy pages have garbled ribbon text for the Vir Chakra and the AVSM; I used the Gallantry Awards portal and the 1960 PIB release for those ribbons.
- Karam Singh's birthplace: Wikipedia says Sehna village (Barnala); the official domicile is Bhaliawala (Sangrur). I gave only the date of birth.
- Living recipients in 2026: no official list was found. This relies on SSBCrack (22 July 2026: 'three living'), PIB New India Samachar (March 2026, Sanjay Kumar) and the portal's 2023 profile of Bana Singh.

**Left out, because it could not be confirmed:**

- Total numbers of Sena Medal (Gallantry), Nao Sena Medal (Gallantry), Vayu Sena Medal (Gallantry) and Mention-in-Despatches: no official running total was found.
- Monthly money allowances for gallantry awards: the Indian Navy pages (e.g. PVC Rs 10,000) and Wikipedia (PVC Rs 20,000 from 2017) disagree, and the current figure was not confirmed.
- Dates of birth of Subedar Joginder Singh and Lance Naik Albert Ekka: Wikipedia gives them without a citation, and the official pages do not show them.
- The exact date Mention-in-Despatches was instituted (sources only say it has been used since 1947).
- How Major Somnath Sharma was related to the family of the medal's designer: sources disagree.
- Bronze busts of all 21 PVC holders at the Param Yodha Sthal (2019): not confirmed on an official page I could open.
- Indian Army website pages on awards (indianarmy.nic.in) refused automated access, so they were not used.

## Heroes and their stories

75 entries and table rows, from 83 sources. Sections: Ashoka Chakra: the highest peacetime gallantry award, Maha Vir Chakra: the second-highest wartime award, Vir Chakra, Kirti Chakra and Shaurya Chakra, Women of courage, Unsung heroes: sailors, airmen, soldiers and civilians.

**Where sources disagree:**

- Ashoka Chakra total: the official portal showed 99 Ashoka Chakra entries on 23 Dec 2026, but some people appear twice (Ashok Kamte, Pramod Kumar Satapathy, P. M. Raman) and some entries look wrong (Lt Col Harsh Uday Singh Gaur listed under 1944; Tukaram Omble's page repeats 'Shaurya Chakra' and shows a 1955 date). Wikipedia, citing the same portal (retrieved June 2024), counts 87 recipients as of 2026, 68 posthumous. Both numbers are given in the intro.
- Flt Lt Suhas Biswas: the portal gives the award date as 3 Feb 1952; Wikipedia lists him under 1953.
- Bachittar Singh and Narbahadur Thapa: the portal uses the action date (13 Sep 1948); Wikipedia lists the award year as 1952, when the award was created.
- Naik Narbahadur Thapa's unit: the portal header says 5/5 Gorkha Rifles, the citation scan reads '3 Bn, The 5 Rifles'; the entry says only '5th Gorkha Rifles'.
- Capt Arun Singh Jasrotia: the scanned citation reads '15 September 1965', but the effective date is 14 September 1995; the entry says September 1995.
- Hav Hangpan Dada: the portal has no citation text. The Tribune says he killed three terrorists; Wikipedia's story says three killed and a fourth wounded, while its summary says four 'neutralised'. The entry follows The Tribune.
- Operation Trident: Cdr B. B. Yadav's citation says two enemy destroyers and a minesweeper were sunk; the portal's own operation page says a destroyer, a minesweeper and a cargo ship were sunk and a second destroyer badly damaged. The entry quotes the citation.
- Sqn Ldr A. B. Devayya: the entry says only that his citation records the F-104 as shot down.
- Brig Mohammad Usman: Wikipedia's text says he was killed defending Jhangar, but its infobox gives Nowshera as the place of death.
- Maj Mitali Madhumita: Wikipedia says she went into the Indian embassy, but Maj Laishram Jyotin Singh's official citation describes the 26 Feb 2010 target as a guarded residential compound; the entry says only 'attacked Indians in Kabul'. The claim that she was the first woman officer to receive the Sena Medal (Gallantry) is disputed (a Capt C. R. Leena in 1995 is named), so it was left out. The Tribune dates the Armed Forces Tribunal ruling to February 2014 and Wikipedia to February 2015, so no date is given.
- Wg Cdr Deepika Misra: Aviation and Defence Universe (which quotes the citation) dates the flood rescue to 2 Aug 2021 in northern Madhya Pradesh; Deccan Herald (Apr 2023) says 'last year' and adds Rajasthan. The entry uses Aug 2021 and Madhya Pradesh. No PIB or IAF page with her citation could be opened.
- Vir Chakra 2025: All India Radio says 15 Vir Chakras were approved on Independence Day 2025; only 12 names could be confirmed (9 IAF from the PIB list, 3 Army from the portal).
- Col Koshank Lamba and Lt Col Sushil Bisht: their citations do not name Operation Sindoor; All India Radio says only that the October 2025 gazette covers operations 'including Operation Sindoor'.
- Sandhu family citation: it says 16 attacks 'within a span of about 11 months', but gives dates from 31 Jan 1990 to 28 Dec 1991; the entry gives the dates only.
- Anjadip Island: the citation gives 18 Dec 1961 for the landing; Wikipedia, without a source, says the island was occupied on 22 Dec 1961.
- Shri R. P. Diengdoh: the portal dates the award to 2008, Wikipedia's table to 2009; his rank comes only from Wikipedia.
- Lt Keishing Clifford Nongrum: the citation calls him Lieutenant, the portal header Captain.
- Kamlesh Kumari: the portal's header leaves out 'posthumous' and her rank, though her citation says 'Constable (Mahila) ... (Posthumous)'.
- Some portal citations are scanned with OCR errors; spellings (e.g. 'Rukhsana Kosser', 'Ombale') follow the more common forms in the text, with the portal spelling noted.

**Left out, because it could not be confirmed:**

- Maj Mohit Sharma, Maj Mukund Varadarajan, Lt Navdeep Singh, Nk Neeraj Kumar Singh, Col N. J. Nair, L/Nk Mohan Nath Goswami, Hav Gajender Singh (NSG), Hav Bahadur Singh Bohra, Maj Dinesh Raghu Raman and Nb Sub Chuni Lal (Ashoka Chakra): the portal has no citation or only a heading, and no other source was opened.
- Shri Hemant Karkare, Inspector Vijay Salaskar, Shri Ashok Kamte, Inspector Mohan Chand Sharma, Shri Pramod Kumar Satapathy and Shri K. Prasad Babu: portal citations are cut off or badly scanned; left out.
- Brig Rajinder Singh (J&K State Forces, MVC 1948): no citation on the portal.
- Stories about Rfn Jaswant Singh Rawat holding Nuranang alone for days: not in his official citation.
- That ASI Tukaram Omble's act led to a terrorist being captured alive: not in the citation text that was read.
- Individual Operation Sindoor citations for Gp Capt Manish Arora, Gp Capt Animesh Patni and the other IAF Vir Chakra and Shaurya Chakra (Wg Cdr Abhimanyu Singh) awardees: only names or short fragments were found, so they get no separate entries.
- Flt Lt Gunjan Saxena's reported Shaurya Chakra: not found on the official portal.
- Sqn Ldr Minty Agarwal (Yudh Seva Medal) and other women not checked in this session.
- The number of bullets that hit Constable Kamlesh Kumari (11, per Wikipedia): uncited there.
- Col B. Santosh Babu's MVC announcement date (Republic Day 2021): not confirmed from an opened page; the effective date of 15 June 2020 is used.
- The 216 Maha Vir Chakra entries on the portal may count bars (second awards) and duplicates; no exact number of people is given.

## Wars and operations

76 entries and table rows, from 70 sources. Sections: India's wars since 1947, Battles and war-time stories, Major military operations, Peacekeeping, relief and rescue, Memorials and days of remembrance.

**Where sources disagree:**

- Kargil deaths: the Government (PIB, July 2026) gives 545 (537 Army, 5 IAF, 1 BSF, 2 civilians); Wikipedia's infobox gives 527 Indian killed. We use the official 545.
- 1965 war result: the Government marks it as a victory (PIB, 2025); Wikipedia records it as inconclusive with India ahead on the ground. Both views are given.
- 1947-48 war result: many analysts quoted by Wikipedia call it a stalemate; India held about two-thirds of the state.
- Goa 1961 dates: Wikipedia gives 17-19 December; PIB and the Navy give 18-19 December for the main operation.
- Operation Ganga totals: PIB in March 2022 said about 22,500 returned (1 Feb-11 Mar 2022, 90 flights); PIB in 2025-26 says 18,282 citizens on 90 flights. The gap is not explained; both are shown.
- Operation Kaveri start date: the PIB HADR document (Feb 2026) says launched on 19 April 2023; a search summary pointed to 24 April 2023 in the MEA annual report, which I did not open. The start date is left as 'April 2023'.
- Operation Brahma: the same PIB HADR document calls the Army hospital '60-bed' in one place and mentions a '200-bed field hospital' in another; and gives 750 tonnes of aid while the MoD Year End Review gives about 512 tonnes by Navy ships. The text avoids the bed count.
- UN peacekeeping deaths: MEA (May 2026) says 184 Indian peacekeepers; MoD Year End Review 2025 says 164 Army peacekeepers. These may count different groups; we show both with dates.
- Param Vir Chakra table on Wikipedia lists Lance Naik Albert Ekka under 'Battle of Hilli', but PIB (Param Vir Dirgha, 2025) says Battle of Gangasagar. We follow PIB.
- Naib Subedar Bana Singh: PIB says 'Operation Meghdoot in June 1987'; Wikipedia says 23 May 1987, Operation Rajiv. Only the year 1987 is used.
- Point 5140: the Vikram Batra article says the battalion was 'tasked' on 17 June and the assault began after midnight on 20 June 1999; the capture time is not stated exactly, so '20 June 1999' is used.
- Operation Sindoor: all details are from Government of India releases (PIB, MoD). Claims such as 'over 100 terrorists killed' are the Government's figures and have not been independently checked.
- Balakot 2019: India's claim that Wing Commander Abhinandan Varthaman shot down a Pakistani F-16 is disputed in some foreign reports cited on Wikipedia, so it is left out.
- Uri 2016: the DGMO statement on 18 Sep 2016 gave 17 soldiers killed; a later PIB note says 18. No number is used in the text.

**Left out, because it could not be confirmed:**

- Official Indian Army pages (indianarmy.nic.in history, UN missions, war memorials) and the National War Memorial site (nwm.gov.in) could not be opened: they timed out or refused automated access. PIB, MEA and Wikipedia were used instead.
- gallantryawards.gov.in loads its lists by script, so the Param Vir Chakra list was taken from Wikipedia and the PIB Param Vir Dirgha document.
- No new named military or evacuation operation in 2026 could be confirmed from official sources. An MEA annexure on the 'West Asia Crisis 2026' lists about 1,40,605 Indians helped to return, but it names no operation and its table is hard to read, so it is left out.
- Indian code names for the 1965 war (for example for the Lahore and Sialkot thrusts) were not found in the pages opened, so none are given.
- Casualty figures for the 1947-48, 1962, 1965 and 1971 wars were left out because the sources give ranges that do not agree.
- Exact dates and passenger counts for Operation Ajay flights (reported as 12-22 October 2023 in a search summary) were not seen on an opened page, so only '2023' is given.
- Details of Lieutenant Manoj Kumar Pandey's and Rifleman Sanjay Kumar's actions were not opened in this session, so they are named only as Param Vir Chakra recipients.
- The Doklam disengagement statement of 28 August 2017 on mea.gov.in could not be found; Wikipedia was used for Doklam.
- Battles at Chawinda, Phillora, Poonch, Tithwal, Bum La and Siachen (Bana Post) were not given separate entries.

## Ranks, units and regiments

172 entries and table rows, from 117 sources. Sections: Ranks and their equivalents, How the Army is built, How the Navy is built, How the Air Force is built, Arms and services of the Army, Infantry regiments, Commands of the three services, Who leads the forces (December 2026), Training academies and colleges, Important days and mottos.

**Where sources disagree:**

- CAS start date: PIB says ACM Ashutosh Dixit began his tenure on 1 November 2026; some reports give 31 October 2026, the day ACM A P Singh retired.
- Manekshaw: PIB gives 15 January 1973 for his elevation to Field Marshal, while Wikipedia gives 3 January 1973. The page says only 'January 1973'. PIB also gives 8 January 1969 as the day he became COAS, which does not match other accounts; that date was left out.
- Admiral of the Fleet: listed as the Navy's five-star equivalent in Wikipedia's equivalence table, which is uncited; Wikipedia also says no one has held it.
- The rank equivalence table comes from an uncited Wikipedia template; it matches the rank articles and the Navy pay-level Gazette order, but no single official chart comparing all three services was found.
- Dogra Regiment motto 'Kartavyam Anvatma': the official page translates it as 'Duty before Self'; Wikipedia gives 'Duty before Death'.
- Corps of Signals motto 'Teevra Chaukas': the official page translates it as 'Swift and Secure'; NIOS gives 'Intense Alertness'.
- IAF stations: NIOS says an Air Commodore commands a station, while Wikipedia says a Group Captain does. The page follows NIOS.
- Sikh Regiment centre: the official page says Ramgarh Cantt (Bihar); Ramgarh is now in Jharkhand, as the official Punjab Regiment page and Wikipedia show. The table says only 'Ramgarh Cantonment'.
- Grenadiers: the official page gives 'Sarvada Shaktishali' as the war cry and the first battalion as 12 Nov 1779; Wikipedia gives it as the motto, with 1778.
- Dates of raising differ between official pages and Wikipedia for the Mahar Regiment (1941 vs 1815), the Sikh Light Infantry (origins 1857 vs 1941/1944) and the Parachute Regiment (NIOS says it was formed in 1952; Wikipedia says 1944 or 1945). The table follows the official pages.
- IMA founding: The Tribune says the IMA came into existence on 1 October 1932; Wikipedia's infobox gives 10 December 1932 (the formal opening).
- Theatre commands: the status comes from SSBCrack's report on the Standing Committee on Defence (August 2026); the committee's report on sansad.in was not opened. A later report said the plan awaits approval 'at the highest level', but that came only from search results.
- Army motto: no official Army motto was found. Wikipedia's infobox gives 'Seva Paramo Dharmah' without a citation, so only 'Service before Self' from the Army's ethos page is used.
- The IAF motto is quoted in the Maintenance Command section of the IAF commands page as 'Nabha Sparsh Deeptam'; the usual spelling is 'Nabhah Sparsham Deeptam'. Its source in the Bhagavad Gita comes from Wikipedia.
- Central Air Command's headquarters is given as 'Bamrauli, Allahabad', as the IAF's page writes it; the city is now called Prayagraj.

**Left out, because it could not be confirmed:**

- How to address an officer: no official guidance found.
- Mottos, war cries and centres for Rajputana Rifles, Rajput, Jat, Punjab, Kumaon, Bihar, Naga, Parachute, Maratha LI, Mechanised Infantry, 4, 5, 8 and 11 Gorkha Rifles, and the Gorkha war cry 'Jai Mahakali, Ayo Gorkhali': found only in uncited Wikipedia tables. The official pages either did not load properly or did not give them.
- Raising date of the Strategic Forces Command.
- Founding years of OTA Chennai, OTA Gaya and the Sainik Schools; RIMC Dehradun (official site would not load).
- The 2019 decision to close OTA Gaya (seen only in search snippets; the academy was still commissioning officers in 2026).
- AWC's earlier name 'College of Combat' (no official page opened).
- Role of the Intelligence Corps (listed by NIOS, but no description opened); the Military Farms Service (listed by NIOS, present status not checked).
- The exact dates of Cariappa's tenure as C-in-C (Army page did not load).
- Unit strengths beyond the NIOS textbook figures, and any deployment locations of units.

## Weapons, ships and aircraft

160 entries and table rows, from 141 sources. Sections: Army: tanks, guns, air defence, rifles, helicopters and vehicles, Navy: carriers, warships, submarines and aircraft, Air Force: fighters, transports, helicopters, trainers, drones and air defence, Missiles: strategic, cruise, air defence and anti-tank, Makers: DRDO, defence PSUs and private industry.

**Where sources disagree:**

- INS Aridhaman: Indian media reported its commissioning on 3 April 2026 at Visakhapatnam, but Naval News noted there was no official confirmation; the entry says 'reported'.
- Apache (Army): Tribune says the first three arrived in August 2025, while other reports say July 2025; the entry says only '2025'.
- S-400: news reports in 2026 gave November 2026 for the fifth squadron, while Wikipedia (citing reports) says February 2027; delivery of the fifth was not confirmed by 23 Dec 2026.
- Tejas Mk1A: no handover was confirmed by 23 Dec 2026; Business Today (Nov 2026) said the programme is nearly two years behind schedule, so the March 2027 target may also slip.
- Agni-4 is called an intermediate-range missile in earlier PIB releases but a medium-range missile in the 6 Aug 2026 release.
- Agni-1 range is given by Wikipedia as 700–1,200 km; PIB releases do not state it. K-15 range varies (750 km to 1,500 km) in sources, so it was left out.
- Akash range is stated differently in Wikipedia (25 km in one place, 45 km in another), so no figure was given.
- INSAS start of service: Wikipedia's INSAS infobox says 1998, but the AK-203 article says 'in service since 1994'.
- ASW shallow water craft size: the PIB backgrounder says about 900 tonnes, the PIB Arnala release says gross tonnage over 1,490 tonnes, and DT Next says about 1,400 tonnes; no tonnage was used.
- Arnala-class numbering: PIB calls INS Agray the fourth ship of the Arnala class, while DT Next calls INS Anjadip the fourth ASW-SWC overall; the counts use different bases (class vs all 16 craft). The exact date of Anjadip's commissioning in February 2026 was not stated in the article opened.
- Defence production for FY 2024-25 is given as Rs 1.54 lakh crore in the June 2026 release; earlier provisional figures may differ.
- Igla-S contract details (dates and numbers) differ between news reports; only the 2025 emergency-procurement supply and the Rs 260 crore figure from Business Today were used.
- Several PIB pages were read through the GlobalSecurity.org mirror or Akashvani News because pib.gov.in blocked some automatic requests; pib.gov.in pages that were opened directly are cited as PIB.

**Left out, because it could not be confirmed:**

- Il-76MD and An-32 year of induction into the IAF (not found in the pages opened).
- C-130J exact induction date (only the 2008 purchase was confirmed).
- BrahMos range figures for each variant (only Wikipedia gave them, and the official BrahMos site could not be read); the Philippines contract date (PIB page could not be opened; only Wikipedia lists the Philippines as an operator).
- ATAGS number of guns (307) — the CCS approval release was not opened.
- Sea King retirement status and any replacement beyond the MH-60R.
- Kora-class and other older corvettes; INS Nistar's exact role (the year-end review only said it was built by HSL and commissioned 18 Jul 2025).
- QRSAM production contract (reported as expected, not confirmed).
- Nagastra-1R delivery date and the 2023 Rs 212 crore contract (could not confirm the citations).
- Rafale and other aircraft losses claimed during Operation Sindoor (disputed claims).
- Pinaka calibre and Pralay induction status (not stated in the pages opened).
- Official 'about us' pages of HAL, BEL, BDL, MDL, GRSE, CSL, GSL and HSL could not be read (scripts or errors), so founding years come from Wikipedia.
- Fleet sizes and base locations beyond what official releases state were left out on purpose.

## Borders, coasts and bases

97 entries and table rows, from 82 sources. Sections: India's Land Borders, The Lines on Our Borders, Coastline and Islands, Border and Security Forces, Passes, Glaciers, Roads and Tunnels, Well-known Bases and Commands.

**Where sources disagree:**

- Coastline: the old official figure 7,516.6 km (in use since the 1970s; still in the MHA Annual Report 2022-23 and a 2022 PIB factsheet as 7,517 km) and the revised 11,098.81 km (NHO with Survey of India; MoPSW circular 29 Apr 2025; PIB 4 Dec 2025) are both official. The MHA Border Management page now uses 11,098.81 km. Some secondary sites give the old figure as 7,561.6 km; not used.
- Coastline table: in the PIB table, Daman & Diu has only a revised figure (54.38 km). The old Goa figure (160.50 km) seems to have covered Daman & Diu too, because the old state figures add up to 7,516.6 km without Daman & Diu. The old cell is marked 'not shown separately'.
- EEZ: 2.02 million sq km (PIB, Lok Sabha reply, 22 Nov 2001) against 'over 2.2 million sq km' (PIB Deep Ocean Mission factsheet, 2022). Search results also showed 2.3 to 2.37 million sq km in other documents, which were not opened. Both opened figures are given, with dates.
- Land border lengths: Wikipedia's 'Borders of India' gives Bhutan 578 km, Pakistan 3,320 km and Nepal 1,752 km. The MHA figures (699, 3,323 and 1,751 km) are used.
- Afghanistan: Wikipedia's table lists the BSF against the Afghanistan border. We did not use this; the area is held by Pakistan, and no official source opened names a guarding force for it.
- Assam Rifles dual control (MHA administrative, MoD/Army operational) is taken from 2019 PTI reports and Wikipedia (citing The Hindu, 2020). No current MHA page stating it could be opened, and the final CCS decision on ending dual control was not found.
- Free Movement Regime: officially, MHA 'decided to scrap' the FMR and recommended immediate suspension on 8 Feb 2024, pending MEA's process. The stricter 10 km / 7-day pass regime from Dec 2024 is taken from The Tribune (14 Feb 2025). No official notification was found, and the 2026 position is unclear.
- Umling La: older PIB releases say 19,300 ft; the Guinness-verified figure in the PIB release of 16 Nov 2021 is 19,024 ft, which is used.
- DBO height: 16,614 ft is from the IAF/PIB release of 20 Aug 2013. Search snippets of other PIB releases (not opened) gave 16,200 ft and 15,500 ft.
- Mudh-Nyoma: 'operational on 12 Nov 2025', the 13,700 ft height and the 2.7 km runway are from The Tribune. Reports differ on the distance from the LAC (23 to 46 km), so the distance is left out. No PIB release on the operational status was opened.
- Zojila Tunnel: PIB (Jan 2026) says 'on track for 2028'; Akashvani (9 Jun 2026) says commissioning by February 2028. A Nov 2026 media claim of completion within 6 to 8 months was not verified.
- Andaman & Nicobar island count: the A&N administration profile says 836 islands and islets (31 inhabited). Many other sources say 572 islands. The Survey of India's island-count PDF returned a server error and could not be read.
- Khardung La height: the measured figure of about 5,359 m (17,582 ft) is cited in Wikipedia. Signboards have long claimed 5,602 m (18,379 ft).
- Zoji La height: Wikipedia gives conflicting figures (about 3,580 m in the infobox and 5,008 m in the text), so the pass height is left out. The 11,578 ft figure belongs to the Zojila tunnel.
- Assam Rifles: PIB (2026) calls 'Sentinels of the North East' its motto; the MHA Annual Report calls it the title by which the force is 'reverently known'. Wikipedia's other line, 'Friends of the Hill People', is uncited and not used.
- Radcliffe Line: the 17 Aug 1947 date is uncited in Wikipedia; it was confirmed from Open Magazine (Aug 2026).
- Bum La: its location comes from a Wikipedia page tagged as needing more citations, so its height and distance from Tawang are left out. Its role as a Border Personnel Meeting point is confirmed by the PIB MoD Year End Review 2019.
- LAC sectors: Wikipedia (citing the Indian Express) puts Arunachal Pradesh in the eastern sector. Sikkim's place in this sector scheme was not confirmed, so it is not mentioned.
- Simla Agreement: Wikipedia (citing the Economic Times and Samaa) says Pakistan suspended the agreement on 24 Apr 2025. This was not checked against an official Indian source and is not in the entry.

**Left out, because it could not be confirmed:**

- Rambilli / INS Varsha naval base (Project Varsha): no PIB or Indian Navy release found; only secondary reports.
- Farkhor and Ayni (Tajikistan) air bases: no official Indian confirmation found.
- Length of the Darbuk-Shyok-DBO road (often quoted as 255 km): not found in any official source opened.
- Present status of Jelep La (any reopening): no recent source.
- CISF motto: a search snippet suggested 'Duty with smile', but the page was not opened.
- Length of the LoC, and the length of the LAC as China sees it: no official figure found.
- Indira Point coordinates: sources gave different latitudes.
- Year the FMR began (1968 or 2018 in different reports): not confirmed.
- Length of the Sela Tunnel: PIB releases give different layouts (1,790 m and 475 m tubes, or 'over 1.5 km').
- Khardung La road built in 1976 by the BRO: the Wikipedia sentence has no direct citation.
- The 1962 battle at Bum La: uncited in Wikipedia.
- The Kailash Mansarovar Yatra routes via Nathu La and Lipulekh (2025): named in an MEA annual report seen only as a search snippet.
- Army deployment along the LoC, and any unit, strength or deployment details of forces and bases: left out on purpose.
- Pakistan's reported suspension of the Simla Agreement (April 2025): not confirmed officially.

## Briefings, customs and more

134 entries and table rows, from 77 sources. Sections: Briefings and orders, Customs, ceremonies and traditions, Joint military exercises, Agnipath and Agniveers, Women in the Armed Forces, Doctrine, agreements and the defence budget, NCC, Territorial Army, Sainik Schools, space and cyber, Glossary of common terms.

**Where sources disagree:**

- Orders format: no official Indian Army source found online; the five-paragraph format shown is the US Army's (FM 7-10) and is labelled as such. Only NCC fire control orders and radio rules are Indian.
- Salute rules are from Navy regulations (1964); equivalent Army and Air Force rules were not found online.
- NCC raising date: NCC Uttarakhand says 15 July 1948; other pages say 16 July 1948.
- Territorial Army: PIB 2021 says TA Act 18 Aug 1948 and formal raising 9 Oct 1949; an earlier PIB note speaks of inception on 9 Oct 1948. The motto is from a news site only.
- NCC special-entry vacancy numbers come from a state NCC directorate page and may be out of date.
- GSOMIA (2002) and ISA (2019) years are from Wikipedia only.
- SOSA: PIB release of 23 Aug 2024 says "signed yesterday", so about 22 Aug 2024; written as August 2024.
- Defence Space Agency approval (Sep 2018) and start (2019) are from Wikipedia and ANI, not an official release.
- Ekuverin is marked "Tri-Service" in the MoD 2025 review table; the only detail seen was an Army contingent airlifted by the IAF.
- Malabar 2026 edition number was not given in the PIB release.
- Navy Agniveer women at INS Chilka: 272 used (passing-out figure); a pre-event figure of 273 was also seen.
- Glossary: the Wikipedia list has few inline citations. AAR means after-action review there, but IAF releases use AAR for air-to-air refuelling; both shown.
- Exercise "latest edition" is the latest found in PIB pages; a newer edition may exist.
- Defence budget is Rs 7.85 lakh crore in PIB; some media round it to 7.84.

**Left out, because it could not be confirmed:**

- Indian Army forms of address (Sir, Sahab), Bada Khana and regimental mess customs: no official source found.
- SSB GTO task list and rules (PGT, HGT, command task, lecturette etc.): only coaching sites or uncited Wikipedia.
- Indian Army orders group (O Gp) and warning order format: not found in an official source.
- NCC handbook line that each battalion has six companies: could not be cross-checked; unit hierarchy left to other sections.
- OC (Officer Commanding), TAC HQ and JCO definitions: no cited source opened.
- NCC cadet strength figures: indiancc.mygov.in pages did not render.
- territorialarmy.in and joinindianarmy.nic.in could not be reached, so details from them are not included.
- Bright Star history (first held 1980): not confirmed in an opened source.
- Mission Shakti missile and satellite names: not in the MEA FAQ.
- IMBAX (India-Myanmar, 22-27 Apr 2025) left out of the table to keep it at 30 rows.

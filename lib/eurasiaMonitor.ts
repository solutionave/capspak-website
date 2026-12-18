export type EurasiaMonitorItem = {
  text: string;
  href: string;
};

export type EurasiaMonitorSection = {
  category: string;
  items: EurasiaMonitorItem[];
};

export type EurasiaMonitorIssue = {
  id: string;
  title: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  /** Optional Word document for the issue, served from /public */
  docUrl?: string;
  sections: EurasiaMonitorSection[];
};

// Newest issue first. Add new issues at the top of the array.
export const eurasiaMonitorIssues: EurasiaMonitorIssue[] = [
  {
    id: "2026-12-16",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-16",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-16.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Ukrainian President Volodymyr Zelensky said he is willing to step aside and forgo future elections if Russia agrees to end its war.",
            href: "https://www.france24.com/en/europe/20261215-zelensky-says-he-is-ready-to-step-down-if-russia-ends-the-war"
          },
          {
            text: "Hungary and Slovakia again blocked progress on Ukraine's and Moldova's EU accession, despite an apparent common understanding on sensitive transport and agriculture issues.",
            href: "https://kyivindependent.com/ukraine-moldova-eu-bids-held-up-as-slovakia-seeks-to-link-accession-to-serbia-montenegro-disputes/"
          },
          {
            text: "A UN report said Russia has imposed its education system on children in occupied regions of Ukraine and is attempting to erase Ukrainian identity, in violation of international law.",
            href: "https://www.euronews.com/2026/12/15/russia-using-schools-in-occupied-territory-to-erase-ukrainian-identity-un-report-says"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Russian Foreign Minister Sergei Lavrov said Moscow and Washington had found some common ground in discussions on the Ukraine conflict, but it was unclear whether European states could play a useful role in future peace efforts.",
            href: "https://www.reuters.com/world/lavrov-says-russia-found-common-ground-with-us-european-views-uncertain-2026-12-16/"
          },
          {
            text: "Kremlin Spokesman Dmitry Peskov said dialogue on further Russia-Ukraine prisoner exchanges is continuing through security services and ombudspersons.",
            href: "https://tass.com/politics/2235845"
          },
          {
            text: "Ukrainian President Volodymyr Zelensky is due in Paris on Wednesday for talks with French President Emmanuel Macron on a European-backed project to develop cheaper air defence missiles.",
            href: "https://www.rfi.fr/en/international/20261216-zelensky-heads-to-paris-for-talks-on-cheaper-missiles-to-defend-ukraine"
          },
          {
            text: "Russia and Ukraine carried out the first stage of a major prisoner-of-war swap in Belarus, exchanging 500 people each on Tuesday. Hundreds more were due to be swapped on Wednesday, for an expected total of over 3,000.",
            href: "https://www.bbc.com/news/articles/cm4gn138dl9wo"
          },
          {
            text: "Kazakh President Kassym-Jomart Tokayev met European Commission President Ursula von der Leyen on the second day of the G20 Leaders' Summit in Miami to discuss expanding the Kazakhstan-EU partnership.",
            href: "https://qazinform.com/news/tokayev-von-der-leyen-discuss-expanding-kazakhstan-eu-partnership"
          },
          {
            text: "European Commission President Ursula von der Leyen plans to visit Kazakhstan in April 2027 as the EU seeks to strengthen its partnership with Astana.",
            href: "https://caspianpost.com/kazakhstan/eu-commission-president-to-visit-kazakhstan-in-april-2027"
          },
          {
            text: "The US, Türkiye, Azerbaijan, Armenia, Kazakhstan and Uzbekistan signed a declaration supporting the Trump Route for International Peace and Prosperity (TRIPP), a planned transit link between Asia and Europe.",
            href: "https://aa.com.tr/en/turkiye/us-turkiye-azerbaijan-armenia-kazakhstan-uzbekistan-sign-declaration-advancing-tripp-transit-corridor/4160249"
          },
          {
            text: "Namibia and the Kyrgyz Republic signed two bilateral agreements to strengthen diplomatic relations and ease official travel.",
            href: "https://neweralive.na/namibia-kyrgyzstan-to-ease-official-travels"
          },
          {
            text: "Kyrgyzstan and France signed a readmission agreement expected to help improve cooperation against crime, during meetings in Paris between Interior Ministers Ulan Niyazbekov and Laurent Nuñez.",
            href: "https://open.kg/en/news/political-news/147260-kyrgyzstan-i-francija-dogovorilis-o-prjamom-obmene-informaciej-v-sfere-mvd.html"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Russian Deputy Prime Minister Alexander Novak said Russia earned over 40 trillion rubles ($482 billion) in additional revenue over the past decade through the OPEC+ oil production agreement.",
            href: "https://www.aa.com.tr/en/economy/russia-earned-over-482b-in-additional-revenue-from-opec-deal-in-10-years/4160020"
          },
          {
            text: "The Russian government approved plans to raise the annual capacity of the Power of Siberia gas pipeline to China from 38 billion to 44 billion cubic meters.",
            href: "https://www.azernews.az/region/269142.html"
          },
          {
            text: "Russian Foreign Minister Sergei Lavrov said other buyers had been found for Russian diesel initially shipped to the US under a deal promoted by President Donald Trump.",
            href: "https://www.reuters.com/business/energy/lavrov-says-other-buyers-found-shipped-russian-diesel-2026-12-16/"
          },
          {
            text: "Russia is banning LPG exports by non-producers for more than four months, until April 30, 2027, as its fuel crisis deepens.",
            href: "https://oilprice.com/Latest-Energy-News/World-News/Russia-Bans-LPG-Exports-as-Fuel-Crisis-Deepens.html"
          },
          {
            text: "US President Donald Trump announced that Kazakhstan and Uzbekistan are pledging $350 million in new funding for a Central Asian trade route, broadening an initiative on minerals development and energy cooperation.",
            href: "https://www.bloomberg.com/news/articles/2026-12-15/kazakhstan-uzbekistan-pledge-funds-to-trade-route-trump-says"
          },
          {
            text: "Armenian Deputy PM Mher Grigoryan and Russian Deputy PM Alexey Overchuk co-chaired the 25th meeting of the Armenia-Russia Intergovernmental Commission on Economic Cooperation in Moscow, after which a protocol was signed.",
            href: "https://report.az/en/region/armenia-russia-hold-economic-cooperation-talks-in-moscow"
          },
          {
            text: "Lithuanian President Gitanas Nausėda confirmed that Belarusian potash transit was discussed in diplomatic talks last month, but ruled out resuming it unless Minsk takes \"constructive\" steps, such as allowing Ukrainian grain to transit Belarus.",
            href: "https://pozirk.online/en/news/216119/"
          },
          {
            text: "Syria has invited Kazakhstan to take part in rebuilding its economy, with priorities including food security, industrial revival and infrastructure modernisation.",
            href: "https://qazinform.com/news/kazakhstan-eyes-new-transport-route-to-syrian-ports-f19369"
          },
          {
            text: "The National Bank of the Kyrgyz Republic acquired a 97.14% stake in Optima Bank, one of the country's five largest commercial banks by assets, from Kazakhstan's Alatau City Bank.",
            href: "https://economist.kg/en/nbkr-acquires-optima-bank-stake/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Satellite images obtained by RFE/RL show extensive construction on a Russian island in the Gulf of Finland, including buildings, helipads and harbour facilities at a World War II-era Soviet naval base site.",
            href: "https://www.rferl.org/a/russia-moshchny-island-military-base-soviet-rebuild/33920219.html"
          },
          {
            text: "AI companies Anthropic, OpenAI and Meta said a Russian software firm misused their AI models and other products in a scheme to lure men from Africa, Asia and South America into fighting for Russia in Ukraine.",
            href: "https://www.reuters.com/technology/russian-firm-used-ai-lure-foreign-men-fight-ukraine-ai-companies-say-2026-12-15/"
          },
          {
            text: "A leading Dutch newspaper's investigation reported a secret European intelligence network conducting sabotage operations against Russia at Ukraine's request.",
            href: "https://balticsentinel.eu/8602259/who-s-behind-legoland-the-secret-european-spy-network-helping-ukraine-sabotage-russia"
          },
          {
            text: "The Sri Lankan army held its first-ever army-to-army staff talks with Russia last week, as Foreign Minister Vijitha Herath prepares to visit Moscow for talks with Sergey Lavrov.",
            href: "https://www.tamilguardian.com/content/sri-lanka-holds-inaugural-military-talks-russia-foreign-minister-heads-moscow"
          },
          {
            text: "Britain has drawn up two military plans to defend the UK and NATO in a possible conflict with Russia, as its defence chief warns of declining military readiness.",
            href: "https://voennoedelo.com/en/posts/id23540-uk-draws-up-two-war-plans-in-case-of-conflict-with-russia"
          },
          {
            text: "Belarusian President Alexander Lukashenko said Belarus wants to draw on North Korea's military expertise and acquire its defence technologies, as the two deepen ties after supporting Russia's war in Ukraine.",
            href: "https://www.reuters.com/business/aerospace-defense/belarus-interested-north-korean-military-technology-lukashenko-says-2026-12-15/"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "A Moscow court sentenced US citizen Jonathan Ditmer to seven and a half years in prison for attempted drug smuggling, the second such case involving an American this month.",
            href: "https://www.reuters.com/world/russian-court-jails-us-citizen-75-years-drug-smuggling-case-interfax-reports-2026-12-15/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-15",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-15",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-15.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Pakistan, Iran, China and Russia agreed on Monday to hold more frequent consultations on Afghanistan and to strengthen regional coordination. Pakistan's special representative for Afghanistan made the announcement after talks in Tehran.",
            href: "https://www.arabnews.pk/pakistan/pakistan-iran-china-russia-hold-talks-agree-to-more-frequent-dialogue-on-afghanistan-3009970"
          },
          {
            text: "Russia is ready to formally document security guarantees for Ukraine and Europe, Russia's UN envoy Vasily Nebenzia said Monday. He claimed Moscow has no intention of attacking European countries.",
            href: "https://www.anews.com.tr/world/2026/12/15/russia-says-it-is-ready-to-document-security-guarantees-for-ukraine-europe"
          },
          {
            text: "Kyrgyzstan held consultations with the newly elected non-permanent members of the UN Security Council (UNSC) on the situation in Afghanistan. The talks focused on regional security, international engagement and efforts to promote peace and stability.",
            href: "https://www.ariananews.af/kyrgyzstan-holds-talks-with-incoming-un-security-council-members-on-afghanistan/"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Pakistan's Ambassador to Kyrgyzstan, Altamash Wazir Khan, urged a trade push, port access and faster visas between Pakistan and Kyrgyzstan.",
            href: "https://akipress.com/news:936489:Pakistani_Ambassador_urges_trade_push,_port_access_and_faster_visas_with_Kyrgyzstan/"
          },
          {
            text: "Britain accused Russia on Monday of being behind an unprecedented cyberattack on its energy sector in June. Prime Minister Andy Burnham pledged to respond \"robustly\".",
            href: "https://www.dawn.com/news/2051329/uk-vows-to-react-robustly-after-accusing-russia-of-energy-sector-cyberattack"
          },
          {
            text: "Russia declared it will observe three ceasefires in Ukraine over the holiday season. They cover this week's Christmas for Catholics and Protestants, New Year, and Orthodox Christmas in early January.",
            href: "https://www.aa.com.tr/en/russia-ukraine-war/russia-declares-3-ceasefires-with-ukraine-covering-western-and-orthodox-christmas-plus-new-year/4158462"
          },
          {
            text: "Russia's Foreign Ministry said Monday that it had summoned the head of the EU Delegation to Russia, Malena Mard. The summons was over the European Commission's plan to keep using proceeds from frozen Russian Central Bank assets to provide financial assistance to Ukraine.",
            href: "https://aa.com.tr/en/europe/moscow-protests-eu-use-of-frozen-russian-central-bank-proceeds-for-ukraine/4158658"
          },
          {
            text: "Russian Foreign Minister Sergey Lavrov met President Donald Trump, Vice President JD Vance, Secretary of State Marco Rubio, US special envoy Steve Witkoff and SpaceX founder Elon Musk on Monday. The meeting took place at a reception in Florida on the sidelines of the G20.",
            href: "https://aa.com.tr/en/americas/top-russian-diplomat-meets-us-officials-musk-at-g20-reception-in-florida/4159257"
          },
          {
            text: "Russia and Ukraine are planning their largest prisoner exchange on December 15–16 in Belarus.",
            href: "https://www.azernews.az/region/269251.html"
          },
          {
            text: "Kazakhstan and the United States advanced cooperation in nuclear energy technologies, aviation and digital infrastructure through a series of agreements. They were signed during President Kassym-Jomart Tokayev's visit to the United States.",
            href: "https://astanatimes.com/2026/12/kazakhstan-us-expand-cooperation-in-nuclear-energy-aviation-and-ai/"
          },
          {
            text: "President Kassym-Jomart Tokayev held a series of bilateral meetings with leaders from Armenia, the Netherlands, Finland and Poland. The meetings took place on the sidelines of the G20 Leaders' Summit in Miami.",
            href: "https://astanatimes.com/2026/12/tokayev-holds-talks-with-european-and-regional-leaders-on-g20-summit-sidelines/"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Mian Zahid Hussain, President of the Pakistan Businessmen and Intellectuals Forum and the All Karachi Industrial Alliance, urged the authorities to complete security clearance and restore the affected track in time. The aim is to meet the January departure of the freight train from Pakistan to Russia.",
            href: "https://www.brecorder.com/news/40453650"
          },
          {
            text: "Russia will begin imposing fines for advertising on Telegram and YouTube from January 1, the Federal Antimonopoly Service (FAS) announced.",
            href: "https://www.aa.com.tr/en/eurasia/russia-to-fine-advertisers-on-telegram-youtube-from-january/4158366"
          },
          {
            text: "European Union countries agreed on new sanctions against Russia targeting cryptocurrency and payment companies, banks and the military sector. They also cover a project similar to Starlink for satellite communications.",
            href: "https://moderndiplomacy.eu/2026/12/14/eu-agrees-new-russia-sanctions-targeting-moscows-starlink-rival/"
          },
          {
            text: "The Republic of Korea bought its highest volume of LNG from Russia in five years in November, according to a TASS analysis.",
            href: "https://tass.com/economy/2235167"
          },
          {
            text: "Russia's Finance Ministry proposed making cryptocurrency exchange operators responsible for calculating and withholding personal income tax on the earnings of individual crypto investors.",
            href: "https://crypto.news/russia-wants-crypto-exchanges-to-collect-income-tax-from-investors/"
          },
          {
            text: "Australia sent an additional €6 million to the Ukraine Energy Support Fund. With this tranche, its total assistance to Ukraine's energy sector reaches €30.54 million.",
            href: "https://united24media.com/war-in-ukraine/australia-adds-eur6m-to-ukraine-energy-fund-as-russia-keeps-striking-the-grid-25214"
          },
          {
            text: "Norway is giving 200 million crowns ($20 million) to boost the safety of nuclear power plants in Ukraine. This follows a warning last month by atomic safety regulators representing 38 countries that the risk of an accident is increasing this winter.",
            href: "https://www.usnews.com/news/world/articles/2026-12-15/norway-to-give-20-million-for-nuclear-safety-in-ukraine-as-risk-of-accident-rises"
          },
          {
            text: "Kazakh President Kassym-Jomart Tokayev said at the G20 summit in Miami on Monday that Kazakhstan is ready to take part in building the TRIPP corridor. He highlighted Kazakhstan's ambition to become a major Eurasian trade and logistics hub.",
            href: "https://www.anews.com.tr/world/2026/12/15/kazakhstan-ready-to-join-construction-of-trumps-tripp-project-president"
          },
          {
            text: "Kazakhstan and the United States signed a memorandum of understanding on cooperation in small modular reactor (SMR) technologies. It provides for assessing US reactor designs for possible use in Kazakhstan's energy sector.",
            href: "https://www.trend.az/casia/kazakhstan/4257794.html"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Sergey Chemezov, CEO of Russian state defence conglomerate Rostec, announced that the state arms exporter Rosoboronexport began fulfilling its obligations to a new foreign client for the Su-57 fifth-generation fighter in 2026. Kazakhstan, Iran, North Korea and India are seen as the most likely near-term clients, while Vietnam is expected to begin procurement at a later stage.",
            href: "https://militarywatchmagazine.com/article/russia-su57-fifth-gen-export-second-client"
          },
          {
            text: "South Sudan signed an agreement to send soldiers, officers and senior military personnel to Russia for advanced military training. It followed talks between the two countries' defence officials on strengthening bilateral military cooperation.",
            href: "https://www.sudanspost.com/south-sudan-signs-deal-to-train-military-officers-in-russia/"
          },
          {
            text: "Mongolia launched a global initiative to attract $150 billion to the water sector by 2030.",
            href: "https://akipress.com/news:936529:Mongolia_launches_global_drive_to_mobilize_$150_billion_for_water_sector_by_2030/"
          },
          {
            text: "The 14th consultative meeting between the Defence Ministries of Mongolia and South Korea took place on December 14 in Seoul.",
            href: "https://akipress.com/news:936522:Mongolia,_South_Korea_hold_14th_defense_consultative_meeting_in_Seoul/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-14",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-14",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-14.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Kyrgyzstan and Uzbekistan are continuing demarcation work along their shared state border.",
            href: "https://qazinform.com/news/kyrgyzstan-uzbekistan-continue-border-demarcation-process-69f5ed/amp"
          },
          {
            text: "Kyrgyzstan's UN mission held consultations in New York on the situation in Afghanistan with newly elected Security Council members for the 2027-2028 term.",
            href: "https://akipress.com/news:936260:Kyrgyzstan_hosts_UN_consultations_on_Afghanistan_ahead_of_Security_Council_term/"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "US Secretary of State Marco Rubio hosted a luncheon for Kazakh President Kassym-Jomart Tokayev, where they discussed further strengthening the Enhanced Strategic Partnership between the two countries.",
            href: "https://qazinform.com/news/tokayev-rubio-discuss-strengthening-kazakhstan-us-strategic-partnership-af085c"
          },
          {
            text: "US President Donald Trump said he expects world leaders to be \"respectful\" when Russian President Vladimir Putin joins the G20 summit by video link. His remarks followed British Prime Minister Andy Burnham's vow to confront Moscow directly over Ukraine.",
            href: "https://www.arabnews.com/world/trump-urges-respect-for-putin-as-uk-vows-to-confront-russia-over-ukraine-at-g20-3016376"
          },
          {
            text: "Al-Salheen Abdelnabi, Speaker of the Libyan House of Representatives, is preparing to visit Moscow at the invitation of the Russian State Duma Speaker to discuss stronger bilateral relations and cooperation.",
            href: "https://libyaobserver.ly/news/hor-speaker-visit-russia-state-dumas-invitation"
          },
          {
            text: "Kazakhstan became the 79th signatory to the US-led Artemis Accords on safe, transparent and coordinated space exploration. The accession was announced during President Tokayev's meeting with NASA Administrator Jared Isaacman.",
            href: "https://astanatimes.com/2026/12/kazakhstan-signs-artemis-accords-joining-global-space-exploration-partnership/"
          },
          {
            text: "President Trump said he would accept Ukrainian President Volodymyr Zelenskyy's invitation to visit Kyiv once peace is achieved.",
            href: "https://tvpworld.com/97021488/trump-says-hell-visit-ukraine-after-peace-agreed"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Kirill Dmitriev, President Putin's envoy and head of Russia's sovereign wealth fund, said he is working with American partners on a joint fund for regional reconstruction after the Ukraine conflict.",
            href: "https://www.politico.com/news/2026/12/13/russia-joint-fund-ukraine-rebuild-us-01209118"
          },
          {
            text: "EU foreign ministers gave political approval to a 22nd sanctions package against Russia, including a ban on visas for military personnel and athletes.",
            href: "https://tass.com/world/2234469"
          },
          {
            text: "Syria and Kazakhstan opened a business forum in Damascus on joint manufacturing and trade routes linking Central Asia with Syria's Mediterranean ports. Kazakh Trade and Integration Minister Arman Shakkaliyev led a delegation representing 20 companies and business associations.",
            href: "https://sana.sy/en/investment/2368242/"
          },
          {
            text: "Kazakhstan's Ministry of Artificial Intelligence and Digital Development signed an MoU with US cybersecurity firm Fortinet covering cybersecurity, AI security and protection of critical digital infrastructure.",
            href: "https://qazinform.com/news/kazakhstan-us-company-fortinet-sign-deal-to-strengthen-cybersecurity-cooperation-7da730"
          },
          {
            text: "Kyrgyzstan's State Tax Service expects collections of 410 billion soms in 2026, nearly half from trade and manufacturing, according to Deputy Chairman Kubanychbek Isabekov.",
            href: "https://akipress.com/news:936329:Kyrgyzstan_projects_410_billion_soms_in_2026_tax_revenue/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "The UK's defence chief is due to warn that Russia is highly likely to escalate the war in Ukraine and step up hybrid attacks on NATO members in the coming year.",
            href: "https://www.nytimes.com/2026/12/13/world/europe/russia-ukraine-uk-warning.html"
          },
          {
            text: "Turkey has reportedly agreed to sell its Russian-made S-400 long-range air defence systems to Indonesia, a move aimed at securing US F-35 fighter jets.",
            href: "https://militarnyi.com/en/news/turkey-sells-s400-to-indonesia-f-35/"
          },
          {
            text: "President Putin said Russia has placed the new Sarmat strategic missile system on combat duty, highlighting military modernisation and readiness to respond to potential threats.",
            href: "https://www.aa.com.tr/en/world/putin-says-russia-has-placed-new-sarmat-missile-system-on-combat-duty/4157289"
          },
          {
            text: "Russia's state arms exporter Rosoboronexport, part of Rostec, said Russia is ready to offer Southeast Asian partners licensed production of UAVs.",
            href: "https://en.vietnamplus.vn/vietnam-intl-defence-expo-2026-russia-ready-to-license-uav-production-in-southeast-asia-post357138.vnp"
          },
          {
            text: "Kyiv's European allies assess that Ukraine would need about 460,000 troops, costing some €470 billion ($509 billion) over 10 years, even with NATO's Article 5 protection, according to people briefed on the assessment.",
            href: "https://www.bloomberg.com/news/articles/2026-12-13/ukraine-s-european-allies-see-nato-entry-as-best-security-option"
          },
          {
            text: "Uzbekistan's Senate approved ratification of the agreement establishing the SCO Universal Center for Countering Security Challenges and Threats in Tashkent. It will coordinate regional efforts against terrorism, extremism and transnational organised crime.",
            href: "https://daryo.uz/en/2026/12/13/uzbekistans-senate-approves-establishment-of-sco-universal-center-in-tashkent/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-13",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-13",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-13.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "President Kassym-Jomart Tokayev has published an article in the US newspaper The Hill, marking 35 years of diplomatic relations between Kazakhstan and the United States and outlining opportunities for deeper cooperation in energy, critical minerals, technology, education and transport.",
            href: "https://astanatimes.com/2026/12/tokayev-outlines-new-opportunities-in-kazakhstan-u-s-relations-ahead-of-g20-summit/"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Russian Foreign Minister Sergey Lavrov will travel to Miami for the G20 Summit on December 14-15, where, on President Vladimir Putin's instructions, he will lead Russia's delegation.",
            href: "https://tass.com/politics/2234157"
          },
          {
            text: "US President Donald Trump said on Saturday that President Putin would join next week's G20 Summit via video conference, while Ukraine has not been invited.",
            href: "https://www.theguardian.com/world/2026/dec/13/ukraine-war-briefing-putin-to-join-g20-via-video-call-trump-says-as-zelenskyy-slams-kyivs-absence"
          },
          {
            text: "A recent call between President Trump and Ukrainian President Volodymyr Zelensky was contentious. Trump accused Zelensky of obstructing peace efforts, questioned Kyiv's commitment to peace, and urged him to travel to Moscow for direct talks and a quick agreement with Putin.",
            href: "https://www.24newshd.tv/13-Dec-2026/trump-tells-zelensky-go-russia-get-deal-done-putin"
          },
          {
            text: "Kazakhstan's President Tokayev will attend the G20 Leaders' Summit in Miami, Florida, on December 14-15 at President Trump's invitation.",
            href: "https://www.gov.kz/org/mfa-ottawa/press/news/details/1348295?lang=en"
          },
          {
            text: "President Trump will meet the leaders of Azerbaijan, Armenia, Uzbekistan and Kazakhstan on the sidelines of the G20 Summit in Miami.",
            href: "https://1news.az/en/news/20261212215505785-Trump-to-hold-meeting-with-leaders-of-Azerbaijan-Uzbekistan-Kazakhstan-and-Armenia"
          },
          {
            text: "First Deputy Foreign Minister of Kazakhstan Yerzhan Ashikbayev met a delegation from the UK House of Commons Foreign Affairs Committee to discuss the strategic partnership, trade, investment and parliamentary cooperation.",
            href: "https://qazinform.com/news/kazakhstan-and-uk-explore-ways-to-deepen-ties-under-strategic-partnership-and-cooperation-agreement-0f8012"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Russia said on Saturday it hopes the G20 Summit in the US will help restore the integrity of the global economic system and encourage a return to equal and mutually beneficial cooperation.",
            href: "https://www.aa.com.tr/en/world/russia-hopes-g20-summit-will-help-restore-global-economic-cooperation/4156752"
          },
          {
            text: "Ukraine is planning a plant to produce fuel for its nuclear power plants, according to Energy Minister Denys Shmyhal. He has previously backed developing the full cycle of nuclear fuel production within Ukraine.",
            href: "https://kyivindependent.com/ukraine-begins-designing-its-own-nuclear-fuel-production-plant/"
          },
          {
            text: "Uzbekistan and Belarus discussed expanding transport and logistics cooperation, as bilateral rail freight rose 130% in January-November 2026, according to Uzbekistan's Ministry of Transport. Total freight between the two reached 850,000 tons in 2025.",
            href: "https://www.trend.az/casia/uzbekistan/4256738.html"
          },
          {
            text: "The Kazakhstan-Hungary Business Forum in Debrecen brought together more than 20 Kazakh companies and 60 representatives of Hungarian businesses. Bilateral trade reached $177.1 million in the first nine months of 2026.",
            href: "https://qazinform.com/news/kazakhstan-hungary-seek-to-expand-trade-and-investment-ties-at-economic-forum-in-debrecen-759822"
          },
          {
            text: "The EU's 22nd sanctions package against Russia provides for a transaction ban on a Kyrgyz financial institution and activates a separate mechanism targeting Kyrgyzstan's cryptocurrency sector, according to RFE/RL's Ukrainian service.",
            href: "https://economist.kg/en/eu-envoys-agree-22nd-sanctions-package-kyrgyz-entity/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russia and Iran have held high-level talks in Moscow on sharing expertise to protect critical infrastructure and coordinate emergency response against modern threats.",
            href: "https://en.mehrnews.com/news/250032/Russia-Iran-discuss-protecting-critical-infrastructure"
          },
          {
            text: "Ukraine's military said on Saturday it had struck an electronics plant in Russia's Novgorod region overnight.",
            href: "https://www.arabnews.pk/world/ukraines-military-says-it-struck-an-electronics-plant-in-russias-novgorod-region-3009815"
          },
          {
            text: "Finland has drawn up plans to fortify sections of its approximately 1,340 kilometers border with Russia using multilayered barriers and unmanned weapons systems.",
            href: "https://united24media.com/world/finland-plans-drone-powered-kill-zone-on-its-border-with-russia-drawing-on-lessons-from-ukraine-25175"
          },
          {
            text: "Iraq dismissed reports that it intends to buy Russia's S-400 air defence system, saying military upgrades follow established programmes and allocated budgets. President Trump had recently said Iraq is looking at acquiring Turkey's Russian-made S-400 systems.",
            href: "https://middle-east-online.com/en/iraq-denies-reports-plans-purchase-russian-s-400-air-defence-system"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-12",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-12",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-12.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Plans to significantly advance the EU membership bids of Ukraine, Moldova and Montenegro in December have been blocked at a key meeting of the EU Enlargement Working Party, with concerns raised over Ukrainian competition in farming and trucking.",
            href: "https://kyivindependent.com/eu-membership-path-for-ukraine-moldova-montenegro-delayed-by-flurry-of-bilateral-complaints/"
          },
          {
            text: "Kazakhstan will chair the Commonwealth of Independent States (CIS) Interstate Council on Space in 2027, following a council meeting in Astana.",
            href: "https://astanatimes.com/2026/12/kazakhstan-to-chair-cis-interstate-council-on-space-in-2027/"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "A delegation of Russian company CRPT, led by Chairman of the Board Mikhail Dubin, called on Prime Minister Muhammad Shehbaz Sharif in Islamabad as Pakistan seeks Russian technological expertise for digitalisation and economic transformation.",
            href: "https://www.pakistantoday.com.pk/2026/12/12/pakistan-seeks-russian-tech-expertise-to-accelerate-digitalisation-economic-transformation"
          },
          {
            text: "Ukraine and Russia have signalled support for proposed ceasefires over Christmas and New Year, after their leaders held separate phone calls with US President Donald Trump.",
            href: "https://www.bbc.com/news/articles/c6y80m73jd1go"
          },
          {
            text: "Russian Foreign Minister Sergey Lavrov and Norwegian Foreign Minister Espen Barth Eide discussed bilateral relations and the state of affairs within the OSCE by telephone.",
            href: "https://tass.com/politics/2233811"
          },
          {
            text: "EU member states agreed on Friday to impose new sanctions on Russia over the war in Ukraine, including a visa ban on current and former Russian soldiers, while also seeking to limit Russian participation in sporting and cultural events.",
            href: "https://www.belganewsagency.eu/press-releases/39673/eu-member-states-agree-on-new-sanctions-against-russia/"
          },
          {
            text: "The US criticised Russia for obstructing efforts to strengthen UN sanctions on Sudan, even as both appeared to back a UN leadership candidate from the UAE, which is accused of arming one of Sudan's warring parties.",
            href: "https://www.al-monitor.com/originals/2026/12/us-lashes-out-russia-sudan-despite-apparent-alignment-uae-un-bid"
          },
          {
            text: "US President Donald Trump and Ukrainian President Volodymyr Zelensky separately announced a finalised Ukraine-Russia prisoner of war exchange, with Trump stating that 3,404 prisoners, 1,702 from each side, will return home.",
            href: "https://kyivindependent.com/trump-zelensky-announce-largest-prisoner-exchange-of-russias-war/"
          },
          {
            text: "Vietnam's National Assembly President Tran Thanh Man met Russian President Vladimir Putin at the Kremlin and called for Russia's continued support for stronger cooperation between the two legislatures.",
            href: "https://vovworld.vn/news/vietnam-russia-make-their-partnership-more-substantive-sustainable-2487341.vov5"
          },
          {
            text: "The fifth session of the Inter-Parliamentary Cooperation Committee between Vietnam's National Assembly and Russia's State Duma was held in Moscow, setting directions for future parliamentary cooperation.",
            href: "https://en.vietnamplus.vn/vietnam-russia-inter-parliamentary-cooperation-committee-convenes-fifth-session-post357072.vnp"
          },
          {
            text: "Russian President Vladimir Putin said US President Donald Trump has decided to free a Russian television correspondent detained in the US earlier this month.",
            href: "https://aa.com.tr/en/eurasia/putin-says-trump-has-agreed-to-release-detained-russian-journalist-in-us/4156424"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Pakistan Railways says it is fully prepared to launch the first freight train service to Russia in January 2027, as disclosed at a meeting on the project.",
            href: "https://www.app.com.pk/national/pakistan-railways-ready-to-launch-first-ever-freight-train-to-russia-in-january-2027-abbasi/"
          },
          {
            text: "Brazilian and Russian companies have signed a ten-year technological cooperation agreement to develop mineral processing and refining capabilities in Brazil.",
            href: "https://russiaspivottoasia.com/brazil-and-russia-agree-on-mineral-processing-technology-transfer-in-new-industrial-partnership/"
          },
          {
            text: "Russia's oil output fell almost 9% from October to November as Ukrainian attacks pushed refining activity to post-Soviet lows, according to International Energy Agency (IEA) data.",
            href: "https://www.reuters.com/business/energy/russias-oil-output-plunges-almost-9-november-ukrainian-strikes-iea-says-2026-12-11/"
          },
          {
            text: "The Eurasian Economic Union's common electricity market will begin operating in a limited format on 1 January 2027, according to Adylbek Kasymaliev, Chairman of the Cabinet of Ministers of Kyrgyzstan.",
            href: "https://akipress.com/news:935955:EAEU_common_electricity_market_to_launch_in_limited_format_in_2027__Cabinet_Chairman_Kasymaliev/"
          },
          {
            text: "The European Council approved the 10th payment under the Ukraine Facility, paving the way for Kyiv to receive nearly €3 billion ($3.2 billion) for recovery and modernisation.",
            href: "https://aa.com.tr/en/russia-ukraine-war/eu-council-approves-nearly-32b-in-fresh-aid-for-ukraine/4155804"
          },
          {
            text: "Belarusian President Alexander Lukashenko said Belarus may allow the transit of grain, including Ukrainian grain, through its territory if it does not harm Russia, state news agency BelTA reported.",
            href: "https://www.reuters.com/markets/commodities/belarus-may-allow-transit-ukrainian-grain-if-that-doesnt-harm-russia-lukashenko-2026-12-11/"
          },
          {
            text: "The US International Development Finance Corporation will provide $500 million in political risk insurance to Energy Resources of Ukraine, a US-Ukrainian firm, to expand its natural gas trading as early as this winter.",
            href: "https://www.reuters.com/business/energy/us-dfc-approves-500-million-risk-insurance-help-ukraines-eru-buy-more-lng-2026-12-11/"
          },
          {
            text: "An IMF official told investors that Ukraine cannot issue new international debt without breaching the Fund's sustainability rules, sources said, highlighting Kyiv's reliance on allied grants and cheap loans.",
            href: "https://www.reuters.com/world/ukraine-cannot-issue-new-debt-without-risking-imf-sustainability-rules-sources-2026-12-11/"
          },
          {
            text: "The Caspian Pipeline Consortium (CPC) plans to raise oil transportation from 69 million metric tons in 2026 to 71.5 million in 2027, General Director Nikolai Gorban said.",
            href: "https://www.reuters.com/business/energy/kazakhstans-cpc-pipeline-boost-oil-shipments-715-million-tons-2027-director-says-2026-12-11/"
          },
          {
            text: "Kazakh Prime Minister Olzhas Bektenov urged CIS member states to jointly draft the organisation's 2035 Development Strategy at the CIS Council of Heads of Government meeting in Moscow.",
            href: "https://qazinform.com/news/kazakh-pm-urges-cis-countries-to-jointly-map-out-2035-development-strategy-9a95fb"
          },
          {
            text: "Kyrgyzstan will assume the chairmanship of the Eurasian Economic Union (EAEU) on 1 January 2027, with Bishkek set to host the Eurasian Economic Forum.",
            href: "https://www.trend.az/casia/kyrgyzstan/4256394.html"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Japan has deployed long-range missiles on its northern island of Hokkaido, near Russia, as part of building its \"counterstrike\" capabilities against potential enemy attacks.",
            href: "https://www.euronews.com/2026/12/11/japan-deploys-long-range-missiles-near-russia-amid-souring-relations-with-moscow"
          },
          {
            text: "A car bomb in central Kyiv on Friday killed a general and three others in a rare attack on top security personnel, which Ukraine called a Russian terrorist act aimed at destabilising the country.",
            href: "https://www.reuters.com/world/europe/russian-strikes-kill-six-ukraine-hit-kyiv-bridge-2026-12-11/"
          },
          {
            text: "The Russian Aerospace Forces (VKS) conducted the eighth launch of the Angara-1.2 rocket, which lifted off from the Plesetsk Cosmodrome carrying military satellites.",
            href: "https://militarnyi.com/en/news/russia-angara-1-2-rocket-military-satellite/"
          },
          {
            text: "Russia's navy chief accused the US of securing \"full military control\" over Greenland, claiming Washington could use the island to block strategic Russian shipping routes and contain Moscow economically.",
            href: "https://www.newsweek.com/russia-accuses-us-seizing-control-greenland-crunch-talks-12815642"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "The Belarusian city of Lida has been designated the Commonwealth of Independent States (CIS) Tourism Capital for 2027.",
            href: "https://www.azernews.az/region/269063.html"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-11",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-11",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-11.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Russian President Vladimir Putin, speaking on Thursday at his annual year-end news conference, declined to say when the Ukraine war would end. He vowed to bolster the defences of the Kaliningrad exclave and pointed to Moscow's nuclear arsenal in a hawkish warning to Kyiv and the West.",
            href: "https://www.afp.com/en/putin-gives-no-timeline-end-ukraine-war-marathon-news-conference"
          },
          {
            text: "Kazakhstan has summarized the results of its presidency of the Eurasian Economic Union (EAEU). It did so at a Eurasian Intergovernmental Council meeting in Moscow chaired by Prime Minister Olzhas Bektenov.",
            href: "https://qazinform.com/news/a-year-of-ai-logistics-and-trade-kazakhstan-sums-up-eaeu-chairmanship-results-fe9bf9/amp"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Finance Minister Muhammad Aurangzeb held discussions with a delegation from Russia's Center for Research in Perspective Technologies (CRPT). Pakistan discussed using Russian digital product-tracking technology to improve tax compliance and combat counterfeiting.",
            href: "https://www.arabnews.pk/pakistan/pakistan-explores-russian-technology-to-boost-tax-compliance-combat-counterfeiting-3009616"
          },
          {
            text: "Vietnamese National Assembly President Tran Thanh Man and his spouse Nguyen Thi Thanh Nga arrived in Moscow with a high-ranking delegation to begin an official visit to Russia.",
            href: "https://english.vov.vn/en/politics/diplomacy/na-president-tran-thanh-man-spouse-begin-official-visit-to-russia-post1357447.vov"
          },
          {
            text: "Russia summoned Azerbaijani Ambassador to Moscow Rahman Mustafayev on Thursday, 10 December 2026. It lodged a strong protest over a conference in Baku that Moscow accused of promoting separatism and inciting ethnic hatred.",
            href: "https://www.aa.com.tr/en/europe/russia-summons-azerbaijani-ambassador-over-baku-conference/4154765"
          },
          {
            text: "French President Emmanuel Macron said Paris will host a meeting of a coalition aimed at strengthening Ukraine's air defences on 16 December. He announced this after a phone call with Ukrainian President Volodymyr Zelenskyy.",
            href: "https://aa.com.tr/en/world/paris-to-host-ukraine-air-defense-coalition-meeting-on-dec-16-macron-says/4155040"
          },
          {
            text: "Belarusian and Russian foreign ministry representatives held consultations in Moscow on 10 December on Russia's war against Ukraine. The meeting took place at the level of heads of the relevant departments.",
            href: "https://reform.news/en/belarusian-and-russian-foreign-ministries-hold-consultations-on-russia-s-war-against-ukraine/"
          },
          {
            text: "The Foreign Ministries of Belarus and Cambodia held the second round of consultations on general political matters in Minsk.",
            href: "https://mfa.gov.by/en/press/news_mfa/e8e3d2e9ccf7a45a.html"
          },
          {
            text: "Kyrgyz Foreign Minister Jeenbek Kulubaev held phone talks with Portugal's Minister of State and Foreign Affairs Paulo Rangel. They discussed sanctions and work within the UN Security Council.",
            href: "https://akipress.com/news:935832:Foreign_Ministers_of_Kyrgyzstan_and_Portugal_discuss_sanctions_and_work_within_UN_Security_Council/"
          },
          {
            text: "Kyrgyzstan and the United States held consultations in Bishkek on 10 December 2026 on the UN Security Council agenda. Kyrgyzstan is preparing to take up its non-permanent council seat for the 2027–2028 term.",
            href: "https://www.trend.az/casia/kyrgyzstan/4256176.html"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Putin said a mobile LNG facility could potentially be moved to the US state of Alaska. At his annual year-end press conference in Moscow, he said Russia and the US have \"many interesting ideas\" for economic cooperation, including on data centres.",
            href: "https://www.anews.com.tr/world/2026/12/10/putin-says-russia-could-potentially-move-mobile-lng-facility-to-us-state-of-alaska"
          },
          {
            text: "Russia intends to remain part of the OPEC+ alliance and keep working with its partners to ensure global energy security, Deputy Prime Minister Alexander Novak said.",
            href: "https://english.alarabiya.net/business/energy/2026/12/10/russia-sees-its-future-in-opec-deputy-pm-novak-says"
          },
          {
            text: "Vietnamese Deputy Prime Minister Pham Gia Tuc and his Russian counterpart Dmitry Chernyshenko co-chaired the plenary session of the 26th meeting of the Vietnam-Russia Intergovernmental Committee on Economic, Trade, and Scientific-Technological Cooperation. The two sides mapped out cooperation across 21 priority areas.",
            href: "https://english.vov.vn/en/politics/diplomacy/russia-vietnam-map-out-cooperation-across-21-priority-areas-post1357367.vov"
          },
          {
            text: "Putin said he would support keeping Elvira Nabiullina as Chair of the Central Bank of Russia after her term ends next year.",
            href: "https://www.bssnews.net/international/455458"
          },
          {
            text: "National Bank of Ukraine Governor Andriy Pyshnyi said he has submitted his resignation to President Volodymyr Zelenskyy.",
            href: "https://aa.com.tr/en/eurasia/ukraine-s-central-bank-governor-resigns/4155121"
          },
          {
            text: "Ukraine's parliament passed the 2027 budget on Thursday, setting defence spending at a record 43.5 percent of GDP. The war with Russia is approaching its five-year mark.",
            href: "https://www.arabnews.com/world/ukraine-parliament-passes-2027-budget-with-record-defense-spending-3015984"
          },
          {
            text: "The Asian Development Bank (ADB) has lowered its 2026 growth forecast for Kazakhstan from 4.8% to 4.6%, citing declining oil production.",
            href: "https://timesca.com/adb-cuts-kazakhstans-2026-growth-forecast-as-oil-production-declines/"
          },
          {
            text: "Trade turnover between Kyrgyzstan and Russia rose 9.7% from January to September 2026, reaching $3.18 billion. Both countries aim to raise bilateral trade to $5 billion. Cabinet Chairman Adylbek Kasymaliev announced the figures at the 27th meeting of the Kyrgyz-Russian Intergovernmental Commission.",
            href: "https://caspianpost.com/kyrgyzstan/kyrgyzstan-russia-set-5-billion-bilateral-trade-target"
          },
          {
            text: "Kyrgyzstan could receive up to $500 million in loans from the Asian Infrastructure Investment Bank (AIIB) under a new financing framework covering 2026–2028.",
            href: "https://caspianpost.com/kyrgyzstan/aiib-to-provide-kyrgyzstan-with-up-to-500-million-in-financing"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Putin said Russia will strengthen the economic and military resilience of Kaliningrad, its Baltic exclave, in response to what he described as Western threats.",
            href: "https://www.reuters.com/world/europe/putin-says-russia-will-strengthen-economic-military-resilience-kaliningrad-2026-12-10/"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskyy said Russia plans to deploy 40,000 servicemen in the Kaliningrad region.",
            href: "https://www.aa.com.tr/en/world/zelenskyy-says-russia-plans-to-deploy-40-000-troops-in-kaliningrad-exclave/4154957"
          },
          {
            text: "Putin warned that Moscow would respond in kind to attacks on Russian vessels outside the conflict zone, including in the Baltic Sea.",
            href: "https://www.aa.com.tr/en/world/russia-will-respond-globally-to-ukrainian-attacks-on-its-vessels-outside-conflict-zone-warns-putin/4154587"
          },
          {
            text: "Zelenskyy said Kyiv and Prague are working on a defence agreement known as the \"Drone Deal.\" He discussed it with the Czech Senate Speaker, and also discussed air defence with Macron.",
            href: "https://aa.com.tr/en/eurasia/ukraines-zelenskyy-discusses-drone-deal-with-czech-senate-speaker-air-defense-with-macron/4155246"
          },
          {
            text: "Indonesian Defence Minister Sjafrie Sjamsoeddin arrived in Belarus on an official visit. His delegation visited the sanctioned Peleng plant and the Military Medical Institute of the Belarusian State Medical University.",
            href: "https://reform.news/en/indonesian-defence-minister-visits-belarus/"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "The share of Poles siding with Ukraine in its war with Russia has fallen to 55%, down 16 percentage points since March 2025, according to a poll.",
            href: "https://www.aa.com.tr/en/russia-ukraine-war/polish-support-for-ukraine-in-war-with-russia-falls-to-55-poll/4154669"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-10",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-10",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-10.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "The 13th meeting of the Ministers of Justice of the Shanghai Cooperation Organisation (SCO) member states was held via videoconference. The ministers adopted a joint statement at the end of the meeting.",
            href: "https://eng.sectsco.org/20261210/2635582.html"
          },
          {
            text: "Armenia will hold a referendum in 2027 on whether to pursue European Union membership or remain in the Russian-led Eurasian Economic Union (EAEU). The vote puts a pivotal geopolitical choice before Armenian voters.",
            href: "https://www.bloomberg.com/news/articles/2026-12-09/armenia-eyes-2027-vote-to-choose-between-eu-and-russia-led-bloc"
          },
          {
            text: "Russian President Vladimir Putin is holding his annual year-end news conference today (Thursday). The televised question-and-answer marathon is taking place amid the ongoing conflict in Ukraine.",
            href: "https://www.france24.com/en/europe/20261210-putin-holds-annual-year-end-news-conference-amid-ukraine-conflict"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Federal Minister for Planning, Development and Special Initiatives Prof. Ahsan Iqbal said Pakistan and Kazakhstan have prepared a comprehensive five-year roadmap for 2026-2030. The roadmap aims to turn their longstanding diplomatic friendship into an economic partnership and raise bilateral trade to over $1 billion by 2030. He was addressing an international conference on new dimensions of Pakistan-Kazakhstan cooperation, organised by the Embassy of Kazakhstan.",
            href: "https://www.app.com.pk/national/pakistan-kazakhstan-set-sights-on-1bn-trade-target-by-2030-five-year-economic-roadmap-prepared-ahsan-iqbal/"
          },
          {
            text: "US FBI Director Kash Patel travelled to Moscow this week and met Russian officials, Attorney General Todd Blanche confirmed. Blanche said the visit concerned cybersecurity and anti-terrorism.",
            href: "https://www.reuters.com/world/us-fbi-director-patel-traveled-moscow-met-russian-officials-axios-reports-2026-12-09/"
          },
          {
            text: "Officials from Ukraine, the US and Europe discussed how to advance talks toward a settlement of the war with Russia. They also covered security guarantees and post-war reconstruction.",
            href: "https://www.reuters.com/world/europe/ukraine-us-european-negotiators-discuss-further-peace-talks-security-guarantees-2026-12-09/"
          },
          {
            text: "US Secretary of State Marco Rubio warned that Russia's war against Ukraine could continue well into the future. He urged Washington and its European allies to prepare for a prolonged conflict, even as the Trump administration pursues negotiations with Moscow.",
            href: "https://www.rferl.org/a/rubio-ukraine-war-trump-russia-strategy/33916607.html"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskyy said he believes the current US administration does not want Ukraine to win its war against Russia. He made the remarks in an excerpt of an interview with Politico.",
            href: "https://aa.com.tr/en/russia-ukraine-war/zelenskyy-says-current-us-administration-does-not-want-ukraine-to-win-war/4152679"
          },
          {
            text: "Kazakh Prime Minister Olzhas Bektenov met Vietnam's National Assembly Chairman Tran Thanh Man, who is on an official visit to Kazakhstan. The two countries are looking to double bilateral trade to $2 billion as they expand economic ties.",
            href: "https://astanatimes.com/2026/12/kazakhstan-vietnam-seek-to-double-trade-turnover-to-2-billion/"
          },
          {
            text: "Officials from Afghanistan's state-owned Afsotar International Transport and Shipping Company held talks with Kyrgyz representatives. They discussed expanding transport cooperation and easing the movement of commercial goods between the two countries.",
            href: "https://omidradio.com/en/2026/12/09/afghanistan-and-kyrgyzstan-discuss-easing-trade-transit/"
          },
          {
            text: "Kyrgyz Foreign Minister Zheenbek Kulubaev discussed investment opportunities and sanctions-related issues with a British parliamentary delegation. The delegation was led by Emily Thornberry, Chair of the House of Commons Foreign Affairs Committee.",
            href: "https://www.trend.az/casia/kyrgyzstan/4255581.html"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "India's government-backed Khanij Bidesh India Ltd has revived talks with Russia's state nuclear corporation Rosatom over a lithium exploration project in Mali, according to three people with direct knowledge of the matter.",
            href: "https://www.reuters.com/world/india/india-revives-talks-with-russias-rosatom-lithium-project-mali-people-say-2026-12-09/"
          },
          {
            text: "OTP, Hungary's biggest bank, held discussions with Russia on whether it could regularly repatriate profits. The talks are part of potential plans to maintain a business in the country.",
            href: "https://www.bloomberg.com/news/articles/2026-12-09/hungarian-bank-otp-discussed-deal-with-russia-to-repatriate-profit"
          },
          {
            text: "EU ambassadors failed to agree on the bloc's 22nd package of sanctions against Russia at a Coreper meeting on 9 December. Two main issues remain unresolved.",
            href: "https://eualive.net/eu-ambassadors-deadlocked-on-22nd-russia-sanctions-package/"
          },
          {
            text: "Kyrgyzstan is in talks with the European Union to prevent further sanctions on its financial sector. Foreign Minister Zheenbek Kulubaev told a parliamentary committee that the EU's proposed 22nd package against Russia could affect up to two more Kyrgyz banks.",
            href: "https://timesca.com/kyrgyzstan-sanctions-eu-bank-restrictions/"
          },
          {
            text: "The US House of Representatives passed legislation on Wednesday restricting the import, manufacture and sale of motor vehicles and related technology linked to China, Russia, Iran and North Korea.",
            href: "https://aa.com.tr/en/americas/us-house-passes-bill-targeting-vehicle-imports-related-technology-linked-to-china-russia-iran-north-korea/4153786"
          },
          {
            text: "The Russian-Kyrgyz Development Fund (RKDF) approved its 2027 budget, with plans to provide more than $210 million in financing to Kyrgyzstan's economy. The fund has also begun developing a new five-year strategy for 2028-2032.",
            href: "https://economist.kg/en/rkdf-to-channel-over-210-million-into-kyrgyzstans-projects-i/"
          },
          {
            text: "The head of Russia's state nuclear corporation Rosatom said construction of Kazakhstan's first nuclear power plant will start in the summer of 2027.",
            href: "https://www.aa.com.tr/en/eurasia/construction-of-kazakhstan-s-1st-nuclear-plant-to-start-in-summer-2027-russian-state-corporation/4153098"
          },
          {
            text: "Belarusian and Chinese companies signed new memorandums of cooperation at a business conference in Minsk. The areas covered include agriculture, mechanical engineering, industrial production, and scientific and technological development. The two sides have declared 2026-2027 as years of industrial cooperation.",
            href: "https://dairynews.today/news/belarus_i_kitay_obyavili_2026_2027_gody_godami_promyshlennoy_kooperatsii_2021608.html"
          },
          {
            text: "French companies plan to invest more than 1.5 billion euros in Kazakhstan over the next three years. Guy Sidos, Co-Chair of the Kazakhstan-France Business Council, announced this at a business roundtable in Paris.",
            href: "https://www.trend.az/casia/kazakhstan/4255821.html"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russian Foreign Intelligence Service (SVR) Director Sergey Naryshkin confirmed that a meeting was held in Moscow on 8 December. It brought together representatives of foreign intelligence services accredited in the Russian capital, including those from countries Moscow considers unfriendly.",
            href: "https://aa.com.tr/en/eurasia/russian-intelligence-chief-confirms-meeting-with-foreign-intelligence-representatives-in-moscow/4153443"
          },
          {
            text: "Regional officials in southern Russia said at least eight people were killed in a Ukrainian attack on the city of Taganrog. Another 78 people need medical attention.",
            href: "https://www.bloomberg.com/news/articles/2026-12-09/russia-says-eight-dead-in-attack-on-southern-city-of-taganrog"
          },
          {
            text: "President Vladimir Putin said on Wednesday that he expects Russia to take the whole of Ukraine's southeastern Zaporizhzhia region. He added that capturing the rest of Donetsk region remains a priority, nearly five years after Russia launched the full-scale war.",
            href: "https://www.reuters.com/world/putin-says-he-believes-russia-will-take-all-ukraines-zaporizhzhia-donetsk-2026-12-09/"
          },
          {
            text: "Russia showed its Garpiya-A1(E) long-range loitering munition outside the country for the first time at Airshow China 2026 in Zhuhai. Rosoboronexport, the state arms exporter, said the drone can fly at least 1,000 km and that no other weapon on the world market offers that range.",
            href: "https://defence-industry.eu/russia-shows-off-1000km-range-garpiya-attack-drone-in-china-offers-buyers-local-production/"
          },
          {
            text: "Ukraine aims to produce several times as many long-range strike drones in 2027, Defence Minister Evhenii Khmara said. Kyiv is seeking to pressure Moscow to end its invasion by striking deep inside Russia.",
            href: "https://www.reuters.com/business/aerospace-defense/ukraine-plans-produce-several-times-more-long-range-drones-2027-2026-12-09/"
          },
          {
            text: "Russia hopes to finalise agreements on the future of its military bases in Syria by the end of 2026, Deputy Foreign Minister Georgy Borisenko said.",
            href: "https://aa.com.tr/en/eurasia/russia-hopes-to-reach-deal-on-military-bases-in-syria-by-year-end-senior-diplomat/4153469"
          },
          {
            text: "Greece has told NATO it will make no new contribution for now to a program that finances purchases of US weapons for Ukraine, despite pressure from Washington.",
            href: "https://aa.com.tr/en/europe/greece-refuses-fresh-funding-for-us-arms-purchases-for-ukraine/4153505"
          },
          {
            text: "UN human rights monitors said war-related violence killed at least 2,087 civilians and injured 12,390 in government-controlled areas of Ukraine between 1 June and 30 November. That is a 76% increase on the same period last year, and the highest civilian toll since the 2022 invasion.",
            href: "https://www.bloomberg.com/news/articles/2026-12-09/ukraine-civilian-casualties-rise-to-highest-since-2022-invasion"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "A Moscow court sentenced US citizen Henry Joseph Ramos to 10 years and 6 months in prison for drug smuggling. It is the latest prosecution of a US national in Russia.",
            href: "https://www.reuters.com/world/russian-court-sentences-us-citizen-prison-drug-smuggling-tass-says-2026-12-09/"
          },
          {
            text: "A Russian court extended the pre-trial detention of Japanese journalist Yuki Imai until 13 March. Moscow accuses him of spying.",
            href: "https://www.reuters.com/world/europe/russian-court-extends-detention-japanese-journalist-accused-spying-until-march-2026-12-09/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-09",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-09",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-09.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Kazakhstan has withdrawn its proposal to suspend Armenia's membership in the Russia-led Eurasian Economic Union (EAEU). The move follows months of pressure from Moscow over Armenia's pursuit of closer ties with the European Union.",
            href: "https://www.thearmenianreport.com/post/kazakhstan-withdraws-proposal-to-suspend-armenia-from-russia-led-economic-union"
          },
          {
            text: "Top officials from China, Russia and Mongolia held talks in Beijing on Tuesday. They pledged to resist \"external interference\" and strengthen strategic alignment and connectivity.",
            href: "https://www.scmp.com/news/china/diplomacy/article/3377406/china-russia-and-mongolia-pledge-resist-external-interference-and-boost-connectivity"
          },
          {
            text: "Nine of the 11 candidates in Kyrgyzstan's upcoming presidential election have collected the minimum 30,000 voter signatures required for registration. They include the incumbent, President Sadyr Japarov.",
            href: "https://caspianpost.com/kyrgyzstan/kyrgyzstan-presidential-election-nine-candidates-collect-required-signatures"
          },
          {
            text: "UNICEF has warned that children in Ukraine could face their \"deadliest winter\" since the start of the Russia war. Temperatures are falling and attacks on energy infrastructure are intensifying.",
            href: "https://aa.com.tr/en/russia-ukraine-war/unicef-warns-ukrainian-children-could-face-deadliest-winter-since-start-of-russia-war/4152203"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Wang Yi, Director of the Office of the Central Commission for Foreign Affairs, co-chaired the 21st round of China-Russia strategic security consultation in Beijing with Sergei Shoigu, Secretary of the Russian Security Council. The two sides held in-depth discussions on major issues concerning the strategic security interests of both countries.",
            href: "https://www.fmprc.gov.cn/eng/wjbzhd/202612/t20261209_12075691.html"
          },
          {
            text: "US envoy Jared Kushner said on Tuesday that military representatives from the United States, Ukraine, key European countries and NATO will meet in Brussels \"over the coming days\" for talks on the Ukraine war.",
            href: "https://english.alarabiya.net/News/world/2026/12/08/us-envoy-kushner-announces-useurope-military-talks-on-ukraine-in-coming-days-"
          },
          {
            text: "Kremlin spokesman Dmitry Peskov described Germany's intention to provide Ukraine with intelligence for strikes on Russian territory as a \"hostile step.\"",
            href: "https://www.aa.com.tr/en/world/kremlin-calls-germanys-plans-for-providing-ukraine-with-intelligence-for-strikes-on-russia-hostile-step/4152341"
          },
          {
            text: "Kyrgyzstan has proposed that the United Arab Emirates introduce visa-free entry for Kyrgyz citizens for stays of up to 14 days. It described this as a first step toward facilitating travel between the two countries.",
            href: "https://www.trend.az/casia/kyrgyzstan/4255390.html"
          },
          {
            text: "At the 27th meeting of the Intergovernmental Commission on Cooperation between Kazakhstan and Russia, Kazakh Deputy Prime Minister Serik Zhumangarin and Russian Deputy Prime Minister Alexey Overchuk discussed prospects for developing bilateral relations. The talks covered trade, economic, transport and logistics cooperation.",
            href: "https://primeminister.kz/en/news/kazakhstan-and-russia-discuss-development-of-trade-economic-transport-and-logistics-cooperation-32199"
          },
          {
            text: "US President Donald Trump's special envoys Steve Witkoff and Jared Kushner held talks with Russian presidential aide Yuri Ushakov on Tuesday. They discussed efforts to arrange a large-scale prisoner exchange between Russia and Ukraine before Christmas.",
            href: "https://www.aa.com.tr/en/world/us-russia-discuss-potential-prisoner-exchange-between-moscow-kyiv/4152309"
          },
          {
            text: "Belarusian President Alexander Lukashenko discussed bilateral cooperation and regional developments with UAE President Sheikh Mohamed bin Zayed Al Nahyan during a meeting in Abu Dhabi, the Belarusian presidency said.",
            href: "https://aa.com.tr/en/eurasia/belarusian-uae-presidents-discuss-bilateral-ties-regional-developments/4152474"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskyy said on Tuesday (December 8) that keeping US troops in Europe is vital to deter Russia. His remarks came after Donald Trump said a looming US government shutdown would mean cutting aid to Ukraine and military commitments to the wider region.",
            href: "https://www.reuters.com/video/watch/idRW411508122026RP1/"
          },
          {
            text: "Belarusian President Alexander Lukashenko discussed cooperation between Belarus and Georgia with Georgian Prime Minister Irakli Kobakhidze in Abu Dhabi, UAE. The meeting took place on the sidelines of the UN Water Conference.",
            href: "https://pozirk.online/en/news/215177/"
          },
          {
            text: "Kazakhstan and the UAE signed five bilateral agreements on trade, investment, financial cooperation and technology. They were signed during a meeting between Kazakh President Kassym-Jomart Tokayev and UAE President Sheikh Mohamed bin Zayed Al Nahyan in Abu Dhabi.",
            href: "https://astanatimes.com/2026/12/kazakhstan-uae-sign-five-agreements-on-trade-investment-and-ai-cooperation/"
          },
          {
            text: "Aibek Dadebay, Chairman of Kazakhstan's National Assembly, and Tran Thanh Man, President of Vietnam's National Assembly, agreed to promote cooperation across various fields. They also agreed to enhance aviation connectivity and expand the space for economic cooperation.",
            href: "https://en.vneconomy.vn/vietnam-kazakhstan-enhance-parliamentary-role-and-expand-economic-cooperation.htm"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Delegates from 29 countries reaffirmed their commitment to negotiations on establishing the proposed Shanghai Cooperation Organisation (SCO) Development Bank. They did so at the conclusion of a two-day consultation meeting in Islamabad.",
            href: "https://profit.pakistantoday.com.pk/2026/12/08/sco-development-bank-talks-conclude-with-29-countries-backing-further-consultations"
          },
          {
            text: "Russia is buying sophisticated deep-sea robots from China, expanding its imports of dual-use goods. It is also forging a partnership with a Chinese manufacturer that has patented designs for underwater explosive devices.",
            href: "https://www.japantimes.co.jp/news/2026/12/09/asia-pacific/russia-chinese-deep-sea-robots/"
          },
          {
            text: "Rostec's order book has reached a record $65 billion, CEO Sergei Chemezov said on Tuesday. He cited foreign demand for weapons Russia has used in its war against Ukraine. Rostec is a Russian state-owned defence group.",
            href: "https://www.aa.com.tr/en/economy/russia-s-rostec-says-arms-used-in-ukraine-draw-interest-as-orders-hit-record-65b/4151730"
          },
          {
            text: "Afghan and Kyrgyz businesses signed seven cooperation agreements worth a total of $12.5 million. The agreements followed a business-to-business meeting in Kabul involving 84 companies from both countries, the Afghanistan Chamber of Commerce and Investment (ACCI) reported.",
            href: "https://www.trend.az/casia/kyrgyzstan/4255389.html"
          },
          {
            text: "Kyrgyzstan and the European Bank for Reconstruction and Development (EBRD) are preparing a framework agreement for €1 billion in financing.",
            href: "https://akipress.com/news:935295:Kyrgyzstan_and_EBRD_prepare_framework_agreement_for_1_billion_euros_in_financing/"
          },
          {
            text: "The European Commission has proposed a 22nd package of sanctions against Russia over its full-scale invasion of Ukraine. It includes expanded action against energy imports, further measures against banks and measures against sportspeople.",
            href: "https://www.reuters.com/business/finance/key-measures-european-commissions-proposed-22nd-russia-sanctions-package-2026-12-08/"
          },
          {
            text: "A panel session organised by the Russia–UAE Business Council (RUBC) was held in Moscow. It took place on the sidelines of the 13th Session of the Russian-Emirati Intergovernmental Commission on Trade, Economic and Technical Cooperation, and discussed new areas of economic cooperation amid growth in bilateral trade.",
            href: "https://www.zawya.com/en/press-release/events-conferences/russia-and-the-uae-discuss-new-areas-of-economic-cooperation-amid-growth-in-bilateral-trade-2882091"
          },
          {
            text: "Ukraine's economy could decline by 2-3% next year if Russia continues to block agricultural exports via the Black Sea, Agriculture Minister Taras Vysotskyi said.",
            href: "https://finance.yahoo.com/economy/articles/ukraine-economy-could-shrink-3-160030088.html"
          },
          {
            text: "Ukraine's Eastern Mining and Processing Plant and Germany's Hades Resources signed an agreement targeting the development of uranium deposits in Ukraine.",
            href: "https://www.world-nuclear-news.org/articles/ukraine-signs-agreement-for-uranium-mining-with-germanys-hades"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskyy and Finnish President Alexander Stubb held talks on December 8 with executives of the Finnish technology firms ICEYE and Nokia. The discussions focused on expanding cooperation in 5G mobile networks, military technology and satellite communications.",
            href: "https://united24media.com/war-in-ukraine/ukraine-teams-up-with-nokia-and-iceye-to-advance-5g-and-satellite-defense-tech-25067"
          },
          {
            text: "Kazakhstan's Freedom Holding Corp said on Tuesday that it has placed its first order for over $400 million worth of chips with Nvidia for its Sovereign AI Hub project. It is awaiting a US license for the delivery to proceed.",
            href: "https://www.reuters.com/world/asia-pacific/kazakhstans-freedom-holding-says-chip-deal-with-nvidia-track-2026-12-08/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russia's Foreign Ministry said Russia will take compensatory countermeasures to safeguard its national defence capabilities and state sovereignty if Japan permanently deploys hypersonic glide missile systems in Hokkaido.",
            href: "https://news.cgtn.com/news/2026-12-09/Russia-warns-Japan-against-deploying-hypersonic-missiles-in-Hokkaido-1SJ0PQWvlIs/p.html"
          },
          {
            text: "Russian state arms manufacturers showcased missile and air defence systems and an upgraded military helicopter at China's biggest air show. The display highlighted the rapid expansion of Russia's defence industry.",
            href: "https://www.reuters.com/business/aerospace-defense/russia-displays-weapons-upgraded-helicopter-china-air-show-ukraine-war-fuels-2026-12-08/"
          },
          {
            text: "Russia's State Duma has passed a bill raising the military service age limit for women to 50, and the reserve age for female officers to 55, from January 2027.",
            href: "https://voennoedelo.com/en/posts/id23242-russia-to-raise-military-service-age-limit-for-women-to-50"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskyy claimed on Tuesday that Russia plans to deploy an additional 50,000 North Korean troops. He accused Moscow of escalating and expanding the war in Ukraine.",
            href: "https://www.aa.com.tr/en/asia-pacific/zelenskyy-claims-russia-plans-to-deploy-50-000-additional-north-korean-troops/4151705"
          },
          {
            text: "Sweden has deployed a Patriot air defence system to Poland to protect a Ukrainian logistics hub in Rzeszow, Sweden's Armed Forces announced.",
            href: "https://kyivindependent.com/sweden-deploys-patriot-system-to-poland-to-protect-ukrainian-logistics-hub/"
          },
          {
            text: "Finland will send Ukraine its 36th military aid package, worth around €341 million, the Finnish Ministry of Defence said.",
            href: "https://www.azernews.az/region/268895.html"
          },
          {
            text: "More than 392,000 people have signed military service contracts in Russia in 2026, Security Council Deputy Chairman Dmitry Medvedev said.",
            href: "https://www.chinadailyasia.com/hk/article/643975"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "A US government plane made a second trip to Russia in three days on Tuesday. Neither Washington nor Moscow has offered a public explanation for the flights.",
            href: "https://www.reuters.com/business/aerospace-defense/us-government-plane-lands-moscow-second-time-three-days-data-shows-2026-12-08/"
          },
          {
            text: "Kazakhstan has joined the World Bank Group's Water Forward initiative. It plans to direct $8.4 billion of investment towards water infrastructure and resource management by 2030.",
            href: "https://www.intellinews.com/kazakhstan-joins-world-banks-water-forward-initiative-targets-8-4bn-water-investment-by-2030/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-08",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-08",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-08.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "US Defense Secretary Pete Hegseth is preparing to halt all support to Ukraine and withdraw thousands of troops from Europe if Congress cannot reach a government spending deal, according to a draft memo obtained by The Wall Street Journal.",
            href: "https://www.wsj.com/politics/policy/trump-government-shutdown-military-foreign-aid-35ef9d70"
          },
          {
            text: "NATO chief Mark Rutte said on Monday that the presence of NATO forces in eastern member states will not be part of any Ukraine peace talks, after Russia signalled that a post-war security framework for Europe should be up for discussion.",
            href: "https://www.reuters.com/business/aerospace-defense/natos-eastern-positions-not-up-discussion-any-peace-talks-rutte-says-2026-12-07/"
          },
          {
            text: "The first round of negotiations on the \"Eurasian Charter for Diversity and Multipolarity in the 21st Century\" will commence in Minsk on December 9.",
            href: "https://news.by/eng/news/politika/negotiations-on-eurasian-charter-for-multipolarity-to-begin-on-december-9"
          },
          {
            text: "Russia's State Duma Speaker Vyacheslav Volodin has been re-elected as Chairman of the Parliamentary Assembly of the Belarus-Russia Union State.",
            href: "https://www.sb.by/en/volodin-re-elected-as-chair-of-union-state-parliamentary-assembly.html"
          },
          {
            text: "Kazakhstan's President Kassym-Jomart Tokayev has signed a law ratifying the UN Convention against Cybercrime.",
            href: "https://www.trend.az/casia/kazakhstan/4255031.html"
          },
          {
            text: "Azamat Kadyraliev has been dismissed as Deputy Head of the Presidential Administration of Kyrgyzstan.",
            href: "https://www.trend.az/casia/kyrgyzstan/4254862.html"
          },
          {
            text: "The head of Russia's biggest business lobby said changing the law to allow Central Bank Governor Elvira Nabiullina to remain in office is an option, as more officials voice support for giving her another term.",
            href: "https://www.bloomberg.com/news/articles/2026-12-07/russia-business-lobby-head-open-to-lifting-nabiullina-term-limit"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Russian Foreign Minister Sergey Lavrov discussed the crisis involving Iran in a phone call with his Iranian counterpart Abbas Araghchi, the Russian Foreign Ministry said.",
            href: "https://aa.com.tr/en/world/russian-iranian-foreign-ministers-discuss-iran-crisis-in-phone-call/4151008"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskyy will visit Finland on Tuesday for an international summit aimed at securing more funding to build and renovate civilian shelters in Ukraine, the Finnish government said.",
            href: "https://www.reuters.com/world/europe/zelenskiy-visit-finland-summit-ukraines-civilian-defence-2026-12-08/"
          },
          {
            text: "Belarusian Foreign Minister Maxim Ryzhenkov met UN Under-Secretary-General Li Junhua and discussed progress in implementing the 2030 Agenda for Sustainable Development.",
            href: "https://news.by/eng/news/v_mire/belarus-foreign-minister-meets-with-un-deputy-secretary-general"
          },
          {
            text: "HH Sayyid Theyazin bin Haitham Al Said, Deputy Prime Minister for Economic Affairs, met Belarusian President Alexander Lukashenko in Muscat on Monday to discuss strengthening bilateral economic and investment cooperation.",
            href: "https://www.muscatdaily.com/2026/12/07/oman-belarus-seek-to-accelerate-joint-investment-projects/"
          },
          {
            text: "Kremlin spokesman Dmitry Peskov said there are currently no plans to hold a new round of Russia-US-Ukraine trilateral talks before the end of this year.",
            href: "https://www.chinadailyasia.com/hk/article/643886"
          },
          {
            text: "President Zelenskyy urged the United States on Monday to stop balancing its approach between Kyiv and Russian President Vladimir Putin, saying it was time for Washington to be decisive in supporting Ukraine.",
            href: "https://www.reuters.com/business/media-telecom/london-zelenskiy-says-russia-wants-destroy-uks-financial-centre-2026-12-07/"
          },
          {
            text: "President Lukashenko has arrived in the UAE on a working visit. He will attend the UN Water Conference in Abu Dhabi and hold talks with foreign counterparts to intensify interaction in areas of mutual interest.",
            href: "https://news.by/eng/news/prezident/lukashenko-arrives-in-uae-for-un-water-conference-and-bilateral-talks"
          },
          {
            text: "Hong Kong Acting Secretary for Security Michael Cheuk and Belarusian Deputy Minister of Justice Irina Stepuro signed a bilateral agreement on mutual legal assistance in criminal matters.",
            href: "https://www.news.gov.hk/eng/2026/12/20261207/20261207_203939_565.html?type=ticker"
          },
          {
            text: "President Tokayev met King Philippe of the Belgians on December 7 on the sidelines of the Conference on Humanity in War in Jordan, discussing bilateral cooperation, investment and new joint projects.",
            href: "https://astanatimes.com/2026/12/tokayev-invites-belgian-companies-to-join-kazakhstans-infrastructure-projects/"
          },
          {
            text: "Kyrgyz Deputy Minister of Economy and Commerce Mederbek Tumanov met Nicolas de Bouillane de Lacoste, Special Representative for Central Asia and Connectivity. They discussed Kyrgyz-French trade and economic relations, the bilateral legal framework and mechanisms for economic cooperation.",
            href: "https://egov.kg/en/ministry/economy/news/53375"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "A delegation of the Quetta Chamber of Commerce and Industry held a meeting in St. Petersburg with Pakistan's Honorary Consul General Dr Abdul Rauf Rind and Deputy Honorary Consul General Saifullah.",
            href: "https://www.dawn.com/news/2049769/quetta-traders-discuss-business-scope-in-russia"
          },
          {
            text: "The IMF expects Ukraine's GDP to decline by 0.8% in 2026 and 1% in 2027, citing Russian attacks on infrastructure.",
            href: "https://unn.ua/en/news/the-imf-has-downgraded-its-forecast-again-ukraines-economy-will-contract-in-2026"
          },
          {
            text: "Russian importers have purchased Nvidia semiconductors and equipment worth more than €100 million, according to an investigation by Finnish public broadcaster Yle.",
            href: "https://odessa-journal.com/over-300-intermediary-companies-helped-channel-nvidia-technology-into-russia"
          },
          {
            text: "The 71st session of the Belarus-Russia Union State Parliamentary Assembly, held in Moscow on December 7, approved the Union State's 2027 budget in two readings.",
            href: "https://www.sb.by/en/belarus-russia-union-state-s-2027-budget-adopted-at-parliamentary-assembly-session.html"
          },
          {
            text: "Trade officials from Iran and Belarus signed five MoUs in industry and mines, transfer of technical know-how and manufacturing machinery.",
            href: "https://en.mehrnews.com/news/249970/Tehran-Mink-ink-5-coop-MoUs-in-industrial-mining-sectors"
          },
          {
            text: "Kazakhstan will procure a communications satellite from a Chinese manufacturer for the first time. Its Republican Center of Space Communications has signed an agreement with China Great Wall Industry Corporation to supply the KazSat-3R satellite communications system.",
            href: "https://kz.kursiv.media/en/2026-12-08/engk-nknk-kazakhstan-to-procure-a-communications-satellite-from-china-for-the-first-time/"
          },
          {
            text: "The National Bank of Kazakhstan plans to build its own data center in Almaty with an approved budget of up to USD 37.6 million.",
            href: "https://timesca.com/kazakhstans-central-bank-plans-29-2-million-almaty-data-center/"
          },
          {
            text: "Kyrgyzstan's unemployment rate is projected at 4% in 2026 and 2027, according to the IMF's World Economic Outlook.",
            href: "https://akipress.com/news:935025:Unemployment_in_Kyrgyzstan_to_remain_at_4__until_2027_-_IMF/"
          },
          {
            text: "Russia will stop publishing electricity consumption figures under a government decree restricting access to a wide range of power sector data, removing a closely watched indicator of economic activity.",
            href: "https://www.themoscowtimes.com/2026/12/07/russia-hides-power-sector-data-amid-security-concerns-a812466"
          },
          {
            text: "UniCredit's Russian subsidiary has filed a claim of around 47.1 billion roubles ($566.82 million) in a Moscow court against the Italian bank's German subsidiary HVB, legal filings showed.",
            href: "https://www.reuters.com/legal/transactional/unicredit-russia-suing-banks-german-unit-over-500-million-legal-filings-show-2026-12-07/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russia is reportedly offering India access to its advanced S-500 air defence system, contingent upon India purchasing five more S-400 regiments.",
            href: "https://timesofislamabad.com/07-12-2026/russia-offers-india-s-500-access-for-more-s-400-buys/"
          },
          {
            text: "Wang Yi, Member of the CPC Central Committee Political Bureau and Director of the Office of the Central Commission for Foreign Affairs, will hold a trilateral security meeting in Beijing with Russian Security Council Secretary Sergei Shoigu and Mongolian National Security Council Secretary Byambajargal Altangerel.",
            href: "https://news.cgtn.com/news/2026-12-07/China-Russia-and-Mongolia-to-hold-meeting-of-High-Representatives-for-Security-Issues-1SGKmpE7bd6/p.html"
          },
          {
            text: "Germany's foreign intelligence service (BND) is preparing to expand support for Ukraine by supplying targeting data and sending personnel there following a law reform, public broadcaster ARD reported.",
            href: "https://kyivindependent.com/german-intelligence-to-help-ukraine-target-sites-in-russia-public-broadcaster-says/"
          },
          {
            text: "NATO Secretary General Mark Rutte said roughly 700,000 Russians have died during the full-scale invasion of Ukraine, the highest death toll yet from a public official.",
            href: "https://www.bloomberg.com/news/articles/2026-12-07/russian-death-toll-in-ukraine-reaches-700-000-nato-s-rutte-says"
          },
          {
            text: "President Zelenskyy said on Monday that British Prime Minister Andy Burnham informed him in London that the UK had decided to supply Ukraine with additional Storm Shadow missiles.",
            href: "https://aa.com.tr/en/russia-ukraine-war/zelenskyy-says-uk-to-provide-ukraine-with-additional-storm-shadow-missiles/4151127"
          },
          {
            text: "Dutch Defence Minister Dilan Yeşilgöz-Zegerius announced an additional €350 million to buy US weapons for Ukraine under the PURL initiative.",
            href: "https://united24media.com/war-in-ukraine/netherlands-pledges-additional-eur350-million-for-us-weapons-as-winter-strikes-hit-ukraine-25024"
          },
          {
            text: "Russia has put numbers on its S-71 family of jet-powered strike weapons for the first time, showing two versions each of the S-71K and S-71M at Airshow China 2026 in Zhuhai.",
            href: "https://defence-blog.com/russia-shows-s-71-drone-missiles-at-chinas-biggest-airshow/"
          },
          {
            text: "Ukrainian forces are using Britain's Skynet satellite system to help coordinate attacks on disputed territories, notably the Crimean Peninsula, according to Russian analyst Andrey Marochko.",
            href: "https://militarywatchmagazine.com/article/british-skynet-satellites-supporting-ukrainian-strikes"
          },
          {
            text: "Ukraine is setting up a permanent Long-Range (Global) Effects Command to coordinate strikes deep inside Russia, replacing a temporary joint center. Additional units are also being considered.",
            href: "https://thedefensepost.com/2026/12/07/ukraine-command-deep-strikes-russia/"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "Kazakhstan plans to launch three new KazEOSat-MR Earth observation satellites in 2027, expanding its ability to monitor national territory and obtain up-to-date information on changes across the country.",
            href: "https://qazinform.com/news/kazakhstan-to-launch-three-homegrown-satellites-b9ab04"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-07",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-07",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-07.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Russia has said it is prepared to wait for Armenia to decide whether to pursue European Union membership or remain in the Eurasian Economic Union (EAEU). Kremlin spokesperson Dmitry Peskov made the remarks.",
            href: "https://www.trtworld.com/article/483e016b8f80"
          },
          {
            text: "President Volodymyr Zelenskyy arrived in Britain on Sunday for talks with Prime Minister Andy Burnham. He also visited Ukrainian pilots who are undergoing training there.",
            href: "https://www.theguardian.com/world/2026/dec/07/ukraine-war-briefing-kyiv-and-moscow-in-strategic-stalemate-but-putin-poised-to-fight-through-winter-says-cia-chief"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Ukraine's European allies have agreed on a framework for peace negotiations with Russia. It includes provisions to lift sanctions on Moscow gradually, in exchange for compliance with a peace agreement.",
            href: "https://kyivindependent.com/europe-outlines-framework-for-russia-peace-talks-develops-sanctions-snapback-mechanism-politico-reports/"
          },
          {
            text: "EU foreign policy chief Kaja Kallas said Jared Kushner, US President Donald Trump's son-in-law and Ukraine envoy, has \"taken in\" all of Russia's narratives.",
            href: "https://www.reuters.com/world/eu-foreign-policy-chief-says-trumps-envoy-kushner-takes-in-russias-narratives-2026-12-06/"
          },
          {
            text: "Russian President Vladimir Putin and Kyrgyz President Sadyr Japarov reaffirmed their commitment to the continued active development of bilateral relations. They spoke by telephone.",
            href: "https://wisevoter.com/world/2026/12/06/putin-japarov-reaffirm-russia-kyrgyzstan-ties"
          },
          {
            text: "Foreign Minister Andrii Sybiha said on Dec. 6 that Ukraine's foreign diplomatic missions have given no indication they intend to relocate from Kyiv. He described their continued presence as a sign of solidarity with Ukraine.",
            href: "https://kyivindependent.com/no-foreign-embassies-plan-to-leave-kyiv-despite-renewed-russian-threats-sybiha-says/"
          },
          {
            text: "Germany, France, the UK and Ukraine issued a joint statement calling on Russia to agree to a winter \"energy ceasefire\". They framed it as a first step towards a stop in hostilities.",
            href: "https://www.trtworld.com/article/f540a04ea97c"
          },
          {
            text: "President Zelenskyy said on Sunday that he discussed air defence, a planned drone agreement and security guarantees with British Defence Secretary Wes Streeting during his UK visit.",
            href: "https://www.aa.com.tr/en/europe/ukrainian-president-discusses-air-defense-drone-deal-with-uk-defense-chief/4149853"
          },
          {
            text: "Ukrainian Armed Forces Commander-in-Chief Mykhailo Drapatyi said on Sunday that freezing the war with Russia under current conditions would leave Ukraine in a \"weak position.\"",
            href: "https://www.aa.com.tr/en/eurasia/ukraine-s-army-chief-says-ceasefire-with-russia-on-current-terms-would-leave-kyiv-in-a-weak-position-/4149972"
          },
          {
            text: "Iranian President Masoud Pezeshkian called for a comprehensive strategic roadmap to expand cooperation with Belarus. He said the two countries' considerable potential should be turned into practical joint initiatives. He spoke in Tehran during a meeting with Belarusian Minister of Industry Andrei Kuznetsov.",
            href: "https://www.tasnimnews.ir/en/news/2026/12/07/3767100/pezeshkian-urges-strategic-roadmap-to-boost-iran-belarus-ties"
          },
          {
            text: "President Kassym-Jomart Tokayev of Kazakhstan met UN Secretary-General António Guterres and King Abdullah II of Jordan on Dec. 6 during a working visit to Jordan. They discussed international humanitarian law, regional security and bilateral cooperation ahead of the Humanity in War High-Level Conference.",
            href: "https://astanatimes.com/2026/12/tokayev-meets-un-secretary-general-king-of-jordan-ahead-of-humanity-in-war-conference/"
          },
          {
            text: "Qatar's Minister of State for Energy Affairs, Saad Sherida Al Kaabi, met Mongolian Deputy Prime Minister Dorjkhand Togmid. They discussed energy relations and cooperation between Qatar and Mongolia.",
            href: "https://www.qatar-tribune.com/article/268373/business/minister-al-kaabi-meets-mongolian-deputy-prime-minister"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Russian Deputy Prime Minister Alexander Novak acknowledged on Sunday that conditions in Russia's domestic fuel market remain difficult, following Ukrainian attacks.",
            href: "https://www.aa.com.tr/en/eurasia/russian-deputy-prime-minister-says-domestic-fuel-market-conditions-remain-difficult-following-ukrainian-attacks/4149974"
          },
          {
            text: "India and Russia are in talks to develop fourth-generation nuclear reactors. The talks follow a proposal from India's Atomic Energy Commission to expand bilateral civil nuclear cooperation. Rosatom CEO Aleksey Likhachev confirmed the discussions as New Delhi works to scale up its atomic power capacity sharply.",
            href: "https://economictimes.indiatimes.com/news/defence/india-russia-in-talks-for-developing-fourth-generation-nuclear-reactors/articleshow/136511974.cms?from=mdr"
          },
          {
            text: "The International Monetary Fund said on Sunday that it reached a staff-level agreement on the second and third reviews of Ukraine's $8.1 billion, four-year Extended Fund Facility arrangement.",
            href: "https://www.globalbankingandfinance.com/imf-reaches-staff-level-agreement-ukraine/"
          },
          {
            text: "Kyrgyzstan's Chairman of the Cabinet of Ministers, Adylbek Kasymaliev, outlined four priority areas for cooperation at the 18th Economic Cooperation Organization (ECO) summit in Tehran. They are trade and transport logistics, industrial cooperation, energy and tourism.",
            href: "https://economist.kg/en/kyrgyzstan-presents-four-priority-areas-for-eco-cooperation/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russia has withdrawn the launchers for its Iskander-M ballistic missile systems from occupied Crimea. Ukrainian Armed Forces Commander-in-Chief Lt. Gen. Mykhailo Drapatyi said this at a briefing.",
            href: "https://militarnyi.com/en/news/russia-removes-iskander-missile-launchers-from-crimea/"
          },
          {
            text: "Commander-in-Chief Drapatyi said Ukraine has cut its troop losses by 25% since the summer, comparing the figure with four months ago. Reinforcing key areas of the front line in the eastern Donbas has held back Russian advances and stabilised key sections of the front.",
            href: "https://www.reuters.com/business/aerospace-defense/ukraine-cut-troop-losses-by-quarter-while-holding-back-russia-commander-says-2026-12-06/"
          },
          {
            text: "Polish fighter jets intercepted a Russian Il-20 reconnaissance aircraft over the Baltic Sea.",
            href: "https://www.trtworld.com/article/d29624b0080c"
          },
          {
            text: "Private companies will be able to hunt Russian submarines and carry out strikes on vessels under plans by the UK's ruling Labour Party. The plans would outsource part of the British fleet.",
            href: "https://www.pravda.com.ua/eng/news/2026/12/06/8066297/"
          },
          {
            text: "An upgraded version of the European-made Ruta cruise missile is expected to enter Ukrainian service by the end of 2026. Destinus founder Mikhail Kokorich told the Guardian this in an interview published on Dec. 6.",
            href: "https://kyivindependent.com/ukraine-expected-to-receive-upgraded-ruta-cruise-missiles-by-years-end-manufacturer-says/"
          },
          {
            text: "Ukraine is expected to receive its first Swedish Gripen fighter jets in early 2027. The aircraft will join efforts to protect the country's airspace.",
            href: "https://united24media.com/war-in-ukraine/ukraine-to-start-2027-with-a-major-air-force-upgrade-as-first-swedish-gripens-are-set-to-arrive-24987"
          },
          {
            text: "Military units from France, Germany and Lithuania will hold exercises near the Lithuanian-Belarusian border in the coming weeks. French Foreign Minister Jean-Noël Barrot said this.",
            href: "https://www.azernews.az/region/268771.html"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-06",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-06",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-06.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Russian Foreign Minister Sergey Lavrov said at the 24th Doha Forum on December 5, 2026, that Moscow will \"never, ever\" tolerate Ukraine joining NATO, restating Russia's long-standing red line on the alliance's enlargement.",
            href: "https://mid.ru/en/press_service/minister_speeches/2171820/"
          },
          {
            text: "Kazakh President Kassym-Jomart Tokayev will visit Jordan and the United Arab Emirates from December 6 to 8.",
            href: "https://qazinform.com/news/tokayev-to-visit-jordan-uae-dec-6-8-8f5efd/amp"
          },
          {
            text: "Vietnamese National Assembly President Tran Thanh Man and his spouse, along with a high-ranking Vietnamese delegation, will pay official visits to Kazakhstan and Russia from December 8 to 13.",
            href: "https://en.vietnamplus.vn/na-president-to-pay-official-visits-to-kazakhstan-russia-post356622.vnp"
          },
          {
            text: "The EU's top diplomat said Russia's recent attacks on Ukrainian civilian targets could amount to war crimes.",
            href: "https://www.dw.com/en/ukraine-recent-attacks-by-russia-could-amount-to-war-crimes-eu-says/live-80149246"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Pakistan has signed a Memorandum of Understanding (MoU) with Russia's ITMO University to send 1,000 students for studies in artificial intelligence (AI) and information technology (IT), expanding Pakistan-Russia educational and technical ties.",
            href: "https://digitalpakistan.pk/pakistan-sends-1000-students-to-russia-for-ai-studies/"
          },
          {
            text: "The Kremlin said on Saturday that Russia wants European nations to clarify their position on Ukraine war talks before any change to the format of negotiations can happen, Russian state media reported.",
            href: "https://www.reuters.com/world/europe/kremlin-says-it-wants-europeans-clarify-their-position-ukraine-talks-state-media-2026-12-05/"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskyy said on Saturday he has not received an invitation to the upcoming G20 summit in the US. He suggested President Donald Trump chose not to invite him because doing so alongside President Vladimir Putin could have prompted Russia to skip the event.",
            href: "https://www.aa.com.tr/en/world/zelenskyy-says-trump-has-not-invited-him-to-g20-summit/4149309"
          },
          {
            text: "CIA Director John Ratcliffe said Russian President Vladimir Putin is unlikely to consider a diplomatic end to the Ukraine war until at least next spring.",
            href: "https://www.reuters.com/world/europe/russia-unlikely-weigh-deal-end-ukraine-war-until-spring-cia-chief-says-2026-12-06/"
          },
          {
            text: "A high-level bilateral meeting was held between Bangladesh and Belarus to further strengthen cooperation in science, technology and innovation, including the exchange of technical knowledge and experience.",
            href: "https://businessinbangladesh.com.bd/bangladesh-and-belarus-keen-to-collaborate-on-exchanging-technical-knowledge-and-experience/"
          },
          {
            text: "Kazakhstan and Kyrgyzstan have pressed Moscow to return citizens reportedly recruited into the Russian military under the guise of civilian work for the war in Ukraine, according to regional reports, officials and advocates.",
            href: "https://mezha.net/eng/news/mezha-8f046b9ffad1e591f0068666_kazakhstan_and_kyrgyzstan/"
          },
          {
            text: "The second round of political consultations between the Ministries of Foreign Affairs of the Republic of Kazakhstan and the State of Kuwait was held in Kuwait.",
            href: "https://www.enbekshiqazaq.kz/en/news/404965-kazakhstan-and-kuwait-hold-second-round-of.html"
          },
          {
            text: "Kyrgyzstan's Minister of Justice Almaz Aiylchiev met Chinese Minister of Justice He Rong in Beijing, where the two sides discussed expanding cooperation in legal affairs.",
            href: "https://akipress.com/news:934667:Kyrgyzstan_and_China_discuss_expanding_cooperation_in_legal_affairs/"
          },
          {
            text: "Nigeria has established formal diplomatic relations with the Kyrgyz Republic, following an agreement to strengthen bilateral cooperation in trade, investment, security and other areas of mutual interest.",
            href: "https://guardian.ng/news/nigeria-opens-diplomatic-relations-with-central-asian-nation-kyrgyzstan/"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Ukraine has received nearly 245 tonnes of equipment from Sweden to protect its energy infrastructure.",
            href: "https://www.ukrinform.net/rubric-economy/4192118-sweden-delivers-nearly-245-tonnes-of-energy-equipment-to-ukraine.html"
          },
          {
            text: "Latvia's government is considering a ban on sending letters containing small items weighing up to 2 kilograms, and parcels weighing up to 20 kilograms, to and from Russia and Belarus.",
            href: "https://mezha.net/eng/news/mezha-fde2e8a9ddfcea37f27d4fec_latvia_proposes_banning/"
          },
          {
            text: "President Vladimir Putin authorized the launch of Russia's sixth Project 22220 nuclear-powered icebreaker, the Leningrad, at the Baltic Shipyard in St. Petersburg on Saturday. He highlighted the country's independent shipbuilding capabilities as Russia pushes ahead with ambitious Arctic development plans.",
            href: "https://www.thestandard.com.hk/world/article/350576/"
          },
          {
            text: "France will halve the number of tourist visas it issues to Russians next year compared to 2025, its foreign minister said, in the latest measure over Russia's war in Ukraine and amid fears of foreign interference.",
            href: "https://www.france24.com/en/europe/20261205-france-to-halve-number-of-tourist-visas-to-russians-amid-fears-of-foreign-interference"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "A high-level delegation from India's Naval War College, Goa, visited Russia's historic Cruiser Aurora in St. Petersburg and held extensive discussions with senior Russian military officials on naval capabilities and maritime security.",
            href: "https://www.lokmattimes.com/international/indian-naval-war-college-delegation-visits-russias-historic-cruiser-aurora-holds-defence-talks-a001-w01"
          },
          {
            text: "Russian authorities in the Arctic zone have been instructed to ensure \"mobilization readiness\" and to prepare regional economies to support national defence in the event of an armed attack. They must also be able to meet the needs of the population during wartime.",
            href: "https://caspianpost.com/regions/russia-orders-arctic-regions-to-prepare-for-wartime-economic-needs"
          },
          {
            text: "President Vladimir Putin has again rejected allegations that Moscow intends to attack European countries or NATO members, saying Russia has no plans to start a military confrontation with Europe.",
            href: "https://www.khaama.com/putin-russia-no-plans-attack-europe/"
          },
          {
            text: "MI6 chief Blaise Metreweli said more than 600,000 Russian troops have been killed in Ukraine since Moscow launched its full-scale invasion nearly five years ago.",
            href: "https://abcnews.com/International/wireStory/russia-pummels-kyiv-ballistic-missiles-killing-2-wounding-138686127"
          },
          {
            text: "Russia's Africa Corps is already using Starlink satellite internet terminals to communicate in Mali, even though Starlink has not officially launched its licensed services in the country, according to a November report by the research organisation Conflict Insights Group (CIG).",
            href: "https://militarnyi.com/en/news/russia-s-africa-corps-uses-starlink-in-mali-despite-no-official-launch/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-05",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-05",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-05.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Ukrainian representatives have not been invited to the G20 summit, scheduled to take place in the United States on December 14–15.",
            href: "https://www.azernews.az/region/268709.html"
          },
          {
            text: "Thirty-eight countries have urged the Belarusian authorities to end repression and to immediately and unconditionally release and rehabilitate all political prisoners. The joint statement was delivered on December 4 at the OSCE Ministerial Council meeting.",
            href: "https://reform.news/en/38-countries-call-on-belarus-to-end-repression-and-release-all-political-prisoners/"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Deputy Prime Minister and Foreign Minister Senator Mohammad Ishaq Dar received a late-night telephone call from Belarusian Foreign Minister Maxim Ryzhenkov. They discussed strengthening bilateral cooperation and promoting high-level exchanges to advance Pakistan–Belarus relations.",
            href: "https://www.app.com.pk/national/dpm-fm-fm-belarus-discuss-bilateral-cooperation/"
          },
          {
            text: "US President Donald Trump said he does not expect Russian President Vladimir Putin to attend the upcoming G20 summit in Florida, adding that Moscow would likely be represented by a senior official.",
            href: "https://www.aa.com.tr/en/americas/trump-says-putin-unlikely-to-attend-g20-summit-expects-russia-to-send-top-official/4148071"
          },
          {
            text: "The European Union, the United Kingdom and NATO have called on Russia to agree on a date for peace negotiations and engage seriously, without further delay, in efforts to end the war in Ukraine. They also reaffirmed their readiness to participate in the talks.",
            href: "https://sana.sy/en/politics/2364657/"
          },
          {
            text: "France summoned Russia's chargé d'affaires on December 4 over a \"fake\" account of an alleged conversation about Ukraine between French President Emmanuel Macron and British Prime Minister Andy Burnham.",
            href: "https://aa.com.tr/en/europe/france-summons-russian-charge-daffaires-for-fake-macron-burnham-exchange-on-ukraine/4148511"
          },
          {
            text: "European and Ukrainian representatives held a virtual strategy and coordination meeting with US envoys Jared Kushner and Steve Witkoff on December 4 to prepare for future multilateral peace talks with Russia.",
            href: "https://kyivindependent.com/officials-from-europe-ukraine-us-meet-to-align-positions-ahead-of-peace-talks-with-russia/"
          },
          {
            text: "Kazakhstan and Türkiye are seeking to expand investment and industrial cooperation in mining, metallurgy, manufacturing, construction and pharmaceuticals. The opportunities were discussed by Kazakh Deputy Foreign Minister Ardak Zebeshev and Turkish Ambassador Mustafa Kapucu.",
            href: "https://caspianpost.com/kazakhstan/kazakhstan-and-turkiye-seek-to-expand-investment-cooperation"
          },
          {
            text: "Kazakh Foreign Minister Mukhtar Tileuberdi held bilateral meetings on the sidelines of the 33rd OSCE Ministerial Council, discussing political ties, trade, investment, energy and regional cooperation.",
            href: "https://astanatimes.com/2026/12/kazakh-fm-holds-talks-with-foreign-ministers-on-osce-meeting-margins/"
          },
          {
            text: "The 5th meeting of the Azerbaijan-Kazakhstan Expert Council was held on December 4 in Astana at the Kazakhstan Institute for Strategic Studies (KazISS) under the President of Kazakhstan, with a focus on bilateral cooperation.",
            href: "https://azertag.az/en/xeber/azerbaijan_kazakhstan_expert_council_discusses_prospects_for_bilateral_cooperation-4538703"
          },
          {
            text: "Kyrgyz Foreign Minister Jeenbek Kulubaev will participate in the 24th Doha Forum in Qatar on December 5–6.",
            href: "https://www.trend.az/casia/kyrgyzstan/4254358.html"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "The European Commission has disbursed €1.79 billion to Ukraine under the €90 billion Ukraine Support Loan to address urgent military needs, including drones, ammunition and air and missile defence.",
            href: "https://defence-industry-space.ec.europa.eu/commission-disburses-nearly-eur18-billion-ukraine-drones-ammunition-and-air-and-anti-missile-defence-2026-12-04_en"
          },
          {
            text: "Ukrainian Agriculture Minister Taras Vysotskyi warned that a 15 percent reduction in exports could cut the country's GDP by 5 percent, saying Ukraine is living through \"the most pessimistic scenario\".",
            href: "https://www.france24.com/en/live-news/20261204-ukraine-battling-catastrophic-farm-export-losses-minister-says"
          },
          {
            text: "Ukraine's Western allies were set to advance plans on December 4 for sanctions on those providing flags, insurance or port services to ships supplying petroleum products to Russia, according to France's foreign minister.",
            href: "https://www.arabnews.com/world/allies-to-discuss-targeting-fuel-supplies-to-russia-france-says-3015244"
          },
          {
            text: "US President Donald Trump said Washington is securing billions of dollars' worth of rare earth minerals from Ukraine as compensation for military and financial assistance to Kyiv.",
            href: "https://www.azernews.az/region/268705.html"
          },
          {
            text: "The European Union announced on December 4 that it is adopting new sanctions to increase pressure on Russia over its continued attacks on Ukrainian civilians and civilian infrastructure.",
            href: "https://aa.com.tr/en/russia-ukraine-war/eu-announces-new-sanctions-against-russia-for-continued-attacks-on-ukraine/4148512"
          },
          {
            text: "Kazakh President Kassym-Jomart Tokayev said more than 6 trillion tenge (US$13.1 billion) in illegally acquired assets has been returned to the state. He warned that corruption, negligence and oversight failures can threaten national security.",
            href: "https://astanatimes.com/2026/12/kazakhstan-recovers-13-1-billion-in-illicit-assets-tokayev-calls-for-stronger-oversight/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Estonia's prime minister warned that Russia risks having the Gulf of Finland cut off in the event of war, which could strand its oil tanker fleet in a manner reminiscent of the closure of the Strait of Hormuz.",
            href: "https://www.bloomberg.com/news/articles/2026-12-04/estonia-warns-russia-risks-losing-baltic-sea-access-in-war-time"
          },
          {
            text: "Five staff members of the Russian Federal Nuclear Centre in Sarov, a key nuclear weapons research hub, were killed when a powder charge at a conventional ammunition manufacturing facility spontaneously detonated and caused a fire. International organisations reported no signs of a radiation leak.",
            href: "https://www.dawn.com/news/2049134/five-killed-in-russia-after-explosion-at-nuclear-arms-research-facility"
          },
          {
            text: "Commercial satellite imagery shows that Russia has rapidly expanded several military sites along NATO's northeastern flank since Finland and Sweden joined the alliance, as spillover from the Ukraine war fuels friction with Europe.",
            href: "https://www.japantimes.co.jp/news/2026/12/05/world/russia-military-finland-analysis/"
          },
          {
            text: "Rustam Ibrayev has been appointed Deputy Chairman of Kazakhstan's National Security Committee, where he will also head its Counterterrorism Service.",
            href: "https://qazinform.com/news/kazakhstan-names-new-deputy-chairman-of-national-security-committee-cead21"
          },
          {
            text: "Russia and Belarus, in a joint statement on December 4 following the OSCE Ministerial Council meeting, called on Western countries to begin work on eliminating the \"root causes\" of the security crisis in the OSCE region.",
            href: "https://aa.com.tr/en/russia-ukraine-war/russia-belarus-call-on-west-to-address-root-causes-of-osce-region-s-security-crisis/4148182"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-04",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-04",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-04.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Afghanistan's Taliban administration is seeking observer status in the Eurasian Economic Union (EAEU). Russia's Special Envoy for Afghanistan, Zamir Kabulov, said it must meet certain conditions and secure the approval of all member states.",
            href: "https://thekabultribune.com/en/0012128"
          },
          {
            text: "Kyrgyzstan outlined its priorities for its 2027–2028 membership of the UN Security Council on December 3. They were presented at the 33rd Ministerial Council of the Organization for Security and Co-operation in Europe (OSCE) in Lugano, Switzerland.",
            href: "https://www.trend.az/casia/kyrgyzstan/4253650.html"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Kazakhstan's Ambassador to Pakistan, H.E. Dr. Yerkin Tukumov, met Mr. Tazeen Akhtar, Editor-in-Chief of Pakistan in the World, and Mr. Muzaffar Bashir, Chief Reporter of Daily The Spokesman. They discussed stronger media cooperation and joint media projects between Kazakhstan and Pakistan.",
            href: "https://www.gov.kz/org/mfa-islamabad/press/news/details/1342323?lang=en"
          },
          {
            text: "US Secretary of State Marco Rubio told top NATO diplomats that Russia is not serious about negotiating a Ukraine peace deal, according to officials briefed on the discussion. This contradicts a more optimistic outlook the Trump administration presented to Congress earlier in the week.",
            href: "https://www.wsj.com/world/rubio-told-nato-officials-russia-isnt-serious-about-peace-in-ukraine-8d4afd14"
          },
          {
            text: "Russia summoned the French and British ambassadors on Thursday over an alleged transcript of a conversation between French President Emmanuel Macron and British Prime Minister Andy Burnham. It purportedly shows Macron calling for the war to be extended \"until at least 2029\" and Burnham hoping Russia would lose Crimea and Kaliningrad. France and Britain say it is forged.",
            href: "https://english.alarabiya.net/News/world/2026/12/04/russia-summons-envoys-over-macronburnham-transcript-ridiculed-as-fake"
          },
          {
            text: "Russia threatened retaliatory measures against the US unless Washington immediately releases Mikhail Akinchenko, a correspondent for Russian state broadcaster Channel One. He was detained by the Department of Homeland Security.",
            href: "https://www.bloomberg.com/news/articles/2026-12-03/russia-threatens-retaliation-over-journalist-s-detention-in-us"
          },
          {
            text: "EU countries and Norway agreed on Thursday to tighten visa restrictions for Russian nationals, including curbs on tourist visas. The move aims to address security concerns and maintain pressure on Russia over its invasion of Ukraine.",
            href: "https://www.themoscowtimes.com/2026/12/03/eu-ministers-agree-to-further-tighten-visa-restrictions-for-russians-a812445"
          },
          {
            text: "Mexican President Claudia Sheinbaum said on Thursday that Mexican citizens are being recruited to fight in the Russia-Ukraine war. Mexican authorities are in contact with the Russian embassy to address the issue.",
            href: "https://www.reuters.com/world/americas/mexico-talks-with-russia-over-citizens-recruited-ukraine-war-president-says-2026-12-03/"
          },
          {
            text: "Armenian Prime Minister Nikol Pashinyan and Russian President Vladimir Putin met in Moscow on Wednesday to discuss Armenia's foreign policy. Putin told Pashinyan that Armenia cannot be a member of both the EU and the EAEU at the same time.",
            href: "https://www.euronews.com/2026/12/03/pashinyan-and-putin-acknowledge-differences-but-vow-to-overcome-them-in-moscow-meeting"
          },
          {
            text: "Russian Foreign Ministry Spokesperson Maria Zakharova reiterated a call for foreign governments to evacuate their diplomatic missions from Kyiv. This followed a deadly bombardment that damaged the German Embassy building and the city's historic National Opera House.",
            href: "https://www.cnbc.com/2026/12/03/russia-ukraine-war-kyiv-germany-embassy-uk.html"
          },
          {
            text: "Ukraine's Minister of Agrarian Policy and Food, Taras Vysotskyi, said Kyiv is not currently negotiating with Belarus on the possible rail transit of Ukrainian grain to Baltic Sea ports.",
            href: "https://ukragroconsult.com/en/news/ukraine-is-not-negotiating-with-belarus-on-grain-transit-to-baltic-ports/"
          },
          {
            text: "Kazakhstan's Foreign Minister Mukhtar Tleuberdi attended the 33rd OSCE Ministerial Council on December 3. Participants discussed pressing security challenges across the OSCE area and the organization's adaptation to contemporary realities.",
            href: "https://qazinform.com/news/kazakhstan-reaffirms-commitment-to-dialogue-and-security-in-osce-area-ec1f51"
          },
          {
            text: "Kyrgyzstan and the OSCE signed a new agreement to strengthen their partnership and expand cooperation through the OSCE Programme Office in Bishkek.",
            href: "https://caspianpost.com/kyrgyzstan/kyrgyzstan-osce-sign-agreement-to-strengthen-cooperation"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Prime Minister Shehbaz Sharif was scheduled to meet Russian officials in St. Petersburg on Thursday, according to his office. Talks were to focus on expanding trade, investment and economic cooperation between Pakistan and Russia.",
            href: "https://www.arabnews.pk/pakistan/pakistan-pm-to-meet-russian-officials-in-st-petersburg-to-discuss-trade-and-investment-3008846"
          },
          {
            text: "The US Department of Commerce extended for one year an order temporarily revoking the export privileges of Russia's S7 Airlines.",
            href: "https://tass.com/economy/2229209"
          },
          {
            text: "Ukrainian attacks on Russian oil refining are taking a growing toll on state finances, with fuel supply subsidies on track for a record this year. Finance Ministry data show subsidies of 405.9 billion rubles ($4.9 billion) in November, taking the year's total to 2.04 trillion rubles.",
            href: "https://www.bloomberg.com/news/articles/2026-12-03/ukraine-s-refinery-strikes-leave-russia-facing-record-fuel-bill"
          },
          {
            text: "Armenian Prime Minister Nikol Pashinyan said he believes the political issue behind Russia's restrictions on Armenian goods has been resolved. He said the remaining issues should be settled at the working level.",
            href: "https://armenpress.am/en/article/1267322"
          },
          {
            text: "Serbia's Russian-owned oil company NIS has requested another waiver from US sanctions. It is seeking a special licence from the US Treasury Department to keep operating after its current waiver expires on December 11.",
            href: "https://www.reuters.com/business/energy/serbias-russian-owned-nis-oil-firm-seeks-us-sanctions-waiver-extension-2026-12-03/"
          },
          {
            text: "Ukraine has begun implementing a plan to replace the dollar with the euro as the reference currency for the hryvnia's official exchange rate. The central bank said the shift is part of efforts to strengthen economic ties with the EU.",
            href: "https://www.reuters.com/business/finance/ukraine-switch-reference-currency-euro-central-bank-says-2026-12-03/"
          },
          {
            text: "Belarus's gold and foreign exchange reserves fell by $567.8 million in November to $13.692 billion as of December 1, 2026, marking a third consecutive month of decline.",
            href: "https://en.belsat.eu/96850456/belaruss-gold-and-forex-reserves-drop-by-5678-million-in-november"
          },
          {
            text: "Uzbekistan's Tashkent Special Economic Zone and the Minsk Free Economic Zone of Belarus signed a memorandum of cooperation to strengthen business ties and promote joint investment projects.",
            href: "https://www.trend.az/casia/uzbekistan/4253547.html"
          },
          {
            text: "Kazakhstan and China are seeking to expand industrial cooperation, investment and transport connectivity. At the fourth Kazakhstan-China Forum on Interregional Cooperation in Nanjing, Deputy Prime Minister and Minister of National Economy Serik Zhumangarin cited 318 projects involving Chinese companies, worth $124.6 billion.",
            href: "https://astanatimes.com/2026/12/kazakhstan-and-china-advance-124-6-billion-investment-portfolio/"
          },
          {
            text: "Kazakhstan and Turkmenistan are moving to simplify cross-border cargo transport by introducing a permit-free system and removing entry fees for carriers from both countries.",
            href: "https://caspianpost.com/kazakhstan/kazakhstan-turkmenistan-move-toward-permit-free-cargo-transportation"
          },
          {
            text: "Kyrgyz Energy Minister Altynbek Rysbekov met Meerim Kozhokmatova, Director of the Regional Project Support Center for SCO Countries. They discussed potential cooperation in preparing and supporting energy investment projects.",
            href: "https://www.trend.az/casia/kyrgyzstan/4253811.html"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russia and Vietnam want to expand dialogue and coordination on arms control, disarmament and nonproliferation. This followed a working meeting between Russian Deputy Foreign Minister Sergey Ryabkov and Hoang Thi Thanh Nga, Director of the Multilateral Diplomacy and International Relations Department at Vietnam's Foreign Ministry.",
            href: "https://tass.com/politics/2229225"
          },
          {
            text: "Iran and Russia agreed during talks in Moscow to finalize a civil defence cooperation document within two months, according to Iran's civil defence chief, Brigadier General Gholamreza Jalali.",
            href: "https://caspianpost.com/iran/iran-russia-move-forward-with-civil-defense-cooperation-pact"
          },
          {
            text: "Russia vowed \"symmetrical actions\" on Thursday if Poland follows through on a proposal to shoot down drones and missiles over Ukraine that are heading towards NATO territory.",
            href: "https://www.politico.eu/article/russia-threatens-poland-over-proposal-to-shoot-down-missiles-over-ukraine/"
          },
          {
            text: "Representatives of 16 countries signed a joint declaration at the close of the South-Eastern Europe Defence Ministerial (SEDM). It includes Moldova's demand for the unconditional withdrawal of Russian troops and military equipment from Transnistria.",
            href: "https://kyivindependent.com/moldovas-call-for-russian-troop-withdrawal-from-transnistria-included-in-regional-defense-declaration/"
          },
          {
            text: "Russia's Defence Ministry, citing foreign media reports, said European leaders are discussing plans to destabilize Kaliningrad, a key Russian naval and missile outpost on the Baltic. It said the plans include a blockade and possible annexation.",
            href: "https://aa.com.tr/en/eurasia/russia-says-european-leaders-discussing-plans-to-destabilize-kaliningrad/4146886"
          },
          {
            text: "Armenian Prime Minister Nikol Pashinyan said Armenia and Russia have agreed to transfer full responsibility for security on Armenia's borders with Türkiye and Iran to Armenian border guards by January 1, 2029.",
            href: "https://aa.com.tr/en/turkiye/armenia-to-take-over-security-on-borders-with-turkiye-iran-from-russian-guards/4146521"
          },
          {
            text: "Ukraine's military plans to create a unified command for long-range strikes against Russia, bringing together a mission currently dispersed across the armed forces.",
            href: "https://www.longwarjournal.org/archives/2026/12/ukraine-moves-to-create-unified-command-for-long-range-strikes.php"
          },
          {
            text: "Germany will supply Ukraine with guided missiles for IRIS-T SLM air defence systems from Bundeswehr stocks.",
            href: "https://www.ukrinform.net/rubric-ato/4191565-germany-to-supply-ukraine-with-batch-of-irist-missiles.html"
          },
          {
            text: "Military healthcare cooperation was discussed in Minsk with representatives of Azerbaijan's military medical service. Talks covered medical support for military personnel and cooperation between the two countries' military and civilian healthcare systems.",
            href: "https://report.az/en/military/azerbaijan-belarus-discuss-cooperation-in-military-healthcare"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "Russia expanded its home-grown alternative to Elon Musk's Starlink on Thursday with a new group of satellites. According to the Defence Ministry, they were launched on a Soyuz rocket from the Plesetsk Cosmodrome in the Arkhangelsk region, about 800 km north of Moscow.",
            href: "https://www.reuters.com/business/media-telecom/russia-expands-its-answer-elon-musks-starlink-with-new-satellite-launch-2026-12-03/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-03",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-03",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-03.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Russian President Vladimir Putin received the parliamentary heads of Collective Security Treaty Organization (CSTO) states and members of the CSTO Parliamentary Assembly in the Kremlin, highlighting the parliamentary dimension of cooperation within the security bloc.",
            href: "https://tass.com/politics/2228415"
          },
          {
            text: "Kazakh President Kassym-Jomart Tokayev appointed Yermaganbet Bulekpayev as Deputy Prime Minister and Minister of Industry and Construction, relieving him of his duties as Governor of the Karaganda Region.",
            href: "https://caspianpost.com/kazakhstan/kazakhstan-appoints-new-deputy-prime-minister"
          },
          {
            text: "Mongolia's extraordinary presidential election will be officially called starting December 7, 2026, with voting scheduled for February 25, 2027.",
            href: "https://montsame.mn/en/article/ESWlbzg_KGS70s3nbTHr4"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Russia's Foreign Ministry summoned the ambassadors of Albania and Libya, accusing their countries of facilitating a November 22 Ukrainian naval drone strike on Russian vessels at the port of Benghazi. Moscow demanded explanations and guarantees against future attacks.",
            href: "https://www.reuters.com/world/europe/russia-says-ukraine-used-albanian-coast-attacks-russian-vessels-off-libya-2026-12-02/"
          },
          {
            text: "A North Korean government delegation led by First Vice Premier Kim Tok Hun left for Russia while leader Kim Jong Un was still on his state visit to China, according to state media.",
            href: "https://www.nknews.org/2026/12/top-north-korean-official-heads-to-russia-as-kim-jong-un-visits-china/"
          },
          {
            text: "US Secretary of State Marco Rubio warned that Russia's war against Ukraine increasingly risks spreading to other countries, following recent Russian missile and drone strikes on NATO territory.",
            href: "https://www.theguardian.com/world/2026/dec/02/russia-ukraine-war-nato-marco-rubio-europe"
          },
          {
            text: "Russian Foreign Ministry Spokeswoman Maria Zakharova said damage to the British ambassador's residence in Kyiv may have been caused by Ukrainian air defence systems rather than deliberate Russian targeting.",
            href: "https://www.reuters.com/world/russia-suggests-damage-uk-envoys-kyiv-residence-may-be-result-ukrainian-air-2026-12-02/"
          },
          {
            text: "Russia rejected Western media reports of alleged problems in its relations with North Korea, calling them a \"provocation\" by the Kyiv government.",
            href: "https://www.aa.com.tr/en/world/russia-rejects-reports-of-tension-with-north-korea-british-account-of-embassy-damage-in-kyiv/4145649"
          },
          {
            text: "Russian Foreign Minister Sergey Lavrov and Swiss Foreign Minister Ignazio Cassis discussed by phone preparations for this week's ministerial meeting of the Organization for Security and Co-operation in Europe (OSCE).",
            href: "https://aa.com.tr/en/europe/russian-swiss-foreign-ministers-discuss-osce-meeting-in-lugano/4145542"
          },
          {
            text: "Russia said any plan to transport Ukrainian grain by rail through Belarus to Baltic ports would require consultations between Moscow and Minsk. Belarusian Foreign Ministry Spokesman Ruslan Varankou said Minsk had received no official transit request from Kyiv.",
            href: "https://minutemirror.com.pk/russia-says-ukraine-grain-transit-via-belarus-would-require-talks-with-minsk-668497/"
          },
          {
            text: "Vietnam and Belarus agreed to deepen cooperation in defence, security and trade, signing a series of agreements during Belarusian President Alexander Lukashenko's visit to Hanoi.",
            href: "https://www.reuters.com/world/asia-pacific/vietnam-belarus-agree-deepen-defence-trade-ties-during-lukashenko-visit-2026-12-02/"
          },
          {
            text: "Kazakhstan's Deputy Prime Minister and Minister of National Economy Serik Zhumangarin called for a joint Central Asia-China transit corridor strategy at the 13th China-Central Asia Cooperation Forum, held in Nanjing on December 1-2.",
            href: "https://qazinform.com/news/kazakhstan-calls-for-joint-central-asiachina-transit-corridor-strategy-8a241b"
          },
          {
            text: "Kazakhstan's Vice President Erlan Karin met Ramil Hasan, Secretary-General of the Parliamentary Assembly of Turkic States (TURKPA), to discuss political reforms led by President Tokayev and prospects for cooperation with TURKPA.",
            href: "https://qazinform.com/news/vice-president-karin-holds-talks-with-turkpa-secretary-general-2a18ec"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Pakistan's Prime Minister Shehbaz Sharif offered Russian businesses access to Pakistani seaports, including the strategic Gwadar Port, to expand trade, transit links and bilateral connectivity.",
            href: "https://www.politicstoday.org/pakistan-russia-trade-sharif"
          },
          {
            text: "Prime Minister Shehbaz Sharif said Pakistan and Russia are holding technical and financial discussions on a modern steel plant at the existing Pakistan Steel Mills (PSM) site in Karachi as part of wider economic cooperation.",
            href: "https://thediplomaticinsight.com/pakistan-russia-plans-new-steel-plant-karachis-psm-site/"
          },
          {
            text: "Russia proposed expanding the use of national currencies in bilateral trade with Pakistan and called for diversified trade flows and better conditions for mutual investment.",
            href: "https://www.arabnews.pk/pakistan/russia-proposes-wider-use-of-national-currencies-in-trade-with-pakistan-3008761"
          },
          {
            text: "Russian Economic Development Minister Maxim Reshetnikov said Russia is preparing to launch a pilot project with Iran on cross-border electronic document management.",
            href: "https://www.iranintl.com/en/202612038679"
          },
          {
            text: "The UK will be the first NATO country to sanction \"Russia's answer\" to the Starlink high-speed satellite system, according to the UK Foreign, Commonwealth and Development Office (FCDO).",
            href: "https://www.bbc.com/news/articles/cq2d9z7z4j81o"
          },
          {
            text: "Russia launched the first phase of a major platinum group metals (PGM) project in the Arctic, which had been delayed for years by Western sanctions.",
            href: "https://mining.com.au/russia-launches-arctic-pgm-project/"
          },
          {
            text: "Ukraine faces a shortfall of 85.1 billion hryvnia ($1.9 billion) against its 2026 budget goal amid Russia's destruction of infrastructure, said Roksolana Pidlasa, Chair of the Verkhovna Rada Budget Committee.",
            href: "https://kyivindependent.com/ukraine-faces-1-9-billion-shortfall-as-russian-destruction-hammers-infrastructure/"
          },
          {
            text: "Belarusian Prime Minister Alexander Turchin and representatives of Demesne Trade LLC discussed prospects for Uzbek-Belarusian trade, economic and investment cooperation, including joint agricultural projects.",
            href: "https://akipress.com/news:934195:Uzbekistan_and_Belarus_consider_joint_projects_in_agricultural_sector/"
          },
          {
            text: "Kazakhstan's national oil and gas company KazMunayGas (KMG) and US-based technology company Emerson discussed expanding cooperation, including localising industrial equipment production in Kazakhstan.",
            href: "https://qazinform.com/news/kazmunaygas-and-emerson-discuss-localizing-production-in-kazakhstan-4ec7d0"
          },
          {
            text: "Kazakhstan and Japan proposed deeper cooperation on critical minerals, energy and industry at the ninth meeting of their Joint Government-Private Sector Commission on Economic Cooperation.",
            href: "https://astanatimes.com/2026/12/kazakhstan-japan-seek-deeper-industrial-cooperation-amid-disrupted-supply-chains/"
          },
          {
            text: "Kyrgyzstan's Ministry of Finance plans to issue 15.6 billion som in government treasury bonds in December 2026, 3.1 times the preliminary volume scheduled through the National Bank's auction platform in November.",
            href: "https://economist.kg/en/minfin-plans-15-6-bln-som-state-bonds-december/"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russia has stopped providing the United Nations with basic registration details for its military satellites. Satellite tracker Jonathan McDowell said on December 2 that the move breaks roughly 60 years of Soviet and Russian practice and breaches international law.",
            href: "https://www.sofx.com/russia-halts-un-military-satellite-reports-in-60-year-policy-break-tracker-finds/"
          },
          {
            text: "Russian missile experts are helping Iran develop key intercontinental ballistic missile (ICBM) technologies that could eventually put Europe and parts of the United States within range, The Wall Street Journal reported.",
            href: "https://www.wsj.com/world/russian-experts-are-helping-iran-with-icbm-technologies-f2e4df66"
          },
          {
            text: "Latvia said it would tighten security at its crossings with Russia while keeping them open, stopping short of Estonia's suspension of travel across its Russian border amid concerns over alleged Russian sabotage.",
            href: "https://www.reuters.com/world/latvia-boost-russia-border-security-wont-stop-travel-2026-12-02/"
          },
          {
            text: "Ukraine has begun test-firing its domestically developed Sapsan ballistic missile at targets inside Russia and hopes to bring it into service by mid-2027.",
            href: "https://defence-industry.eu/ukraine-is-already-testing-its-sapsan-ballistic-missile-against-targets-in-russia-top-commander-says/"
          },
          {
            text: "Ukrainian President Volodymyr Zelenskiy appealed for more air defences after Russian strikes on Kyiv and other cities killed at least 17 people. A total of 60 Patriot interceptors are still awaiting US approval.",
            href: "https://www.reuters.com/business/aerospace-defense/ukraine-appeals-more-air-defenses-60-patriot-interceptors-await-pentagon-2026-12-02/"
          },
          {
            text: "NATO foreign ministers did not agree on Poland's request to shoot down missiles over Ukraine heading towards alliance territory, NATO Secretary General Mark Rutte said after the talks.",
            href: "https://www.france24.com/en/europe/20261202-rubio-warns-ukraine-war-could-spread-beyond-borders-as-poland-seeks-missile-shootdowns-at-nato"
          },
          {
            text: "Kyrgyz Defence Minister Ruslan Mukambetov said the country is working to establish a layered air defence system.",
            href: "https://akipress.com/news:934279:Kyrgyzstan_working_to_establish_layered_air_defense_system,_Defense_Minister_says/"
          }
        ]
      },
      {
        category: "Miscellaneous",
        items: [
          {
            text: "A war simulation by the International Institute for Strategic Studies (IISS) found that Estonia and its NATO allies would struggle to repel a concerted Russian attack but would stop Russian forces from advancing beyond the border zone.",
            href: "https://www.theguardian.com/world/2026/dec/02/russia-estonia-nato-war-simulation"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-02",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-02",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-02.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Pakistan and Russia have agreed to strengthen counterterrorism cooperation. A joint statement issued after talks between Prime Minister Shehbaz Sharif and President Vladimir Putin in Moscow called for immediate measures to stop militant groups from using Afghan territory to threaten regional security.",
            href: "https://www.arabnews.pk/pakistan/pakistan-russia-pledge-counterterrorism-cooperation-oppose-militant-use-of-afghan-soil-3008712"
          },
          {
            text: "Russia has expelled Denmark's military attaché, the Russian Foreign Ministry said on Tuesday. Moscow described the move as a retaliatory measure.",
            href: "https://www.reuters.com/world/russia-expels-denmarks-military-attache-retaliatory-move-2026-12-01/"
          },
          {
            text: "The UN Human Rights Monitoring Mission in Ukraine (HRMMU) warned that Russia is confiscating homes belonging to displaced Ukrainians in occupied parts of Donetsk, Luhansk, Kherson and Zaporizhzhia. It described the practice as a \"mass confiscation\" policy that is prohibited by international humanitarian law.",
            href: "https://www.jurist.org/news/2026/12/un-monitors-warn-russia-is-carrying-out-mass-confiscation-of-displaced-ukrainians-homes/"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Prime Minister Shehbaz Sharif's official visit to Russia has yielded 17 bilateral documents. They include the leaders' joint statement and cooperation agreements on research and development, higher education and space exploration.",
            href: "https://tass.com/politics/2227855"
          },
          {
            text: "Russian Foreign Minister Sergey Lavrov held talks with Pakistani Deputy Prime Minister and Foreign Minister Mohammad Ishaq Dar in Moscow on Tuesday. The meeting took place ahead of the Putin–Sharif talks.",
            href: "https://aa.com.tr/en/eurasia/russian-pakistani-foreign-ministers-meet-ahead-of-putin-sharif-talks/4143955"
          },
          {
            text: "President Putin promised to help Pakistan, which currently holds the chairmanship of the Shanghai Cooperation Organization (SCO).",
            href: "https://tass.com/politics/2227773"
          },
          {
            text: "US envoy Jared Kushner, President Donald Trump's son-in-law, said negotiators had made \"a lot of progress\" after briefing US senators on efforts to end the war in Ukraine. Democrats who attended said they still lacked faith that the administration's approach would yield results, and new Ukraine talks are expected soon.",
            href: "https://www.reuters.com/world/us/trump-envoys-give-classified-us-senate-briefing-new-ukraine-talks-loom-2026-12-01/"
          },
          {
            text: "President Putin will hold talks with Armenian Prime Minister Nikol Pashinyan, who is visiting Moscow. The Kremlin had earlier announced the visit for December 2.",
            href: "https://tass.com/politics/2227929"
          },
          {
            text: "Russia expects Uzbek President Shavkat Mirziyoyev to make a state visit in May 2027, President Putin announced.",
            href: "https://tass.com/politics/2227913"
          },
          {
            text: "Foreign Minister Lavrov and his Turkmen counterpart Rashid Meredov discussed bilateral relations by telephone. They also discussed preparations for the 35th anniversary of diplomatic ties between the two countries.",
            href: "https://www.trend.az/casia/turkmenistan/4252558.html"
          },
          {
            text: "The UK government summoned Russia's top diplomat in London on Tuesday after a British diplomatic residence in Kyiv was damaged by drone fragments.",
            href: "https://www.scmp.com/news/world/russia-central-asia/article/3376439/russia-launches-drones-ukraine-zelensky-warns-ballistic-missile-threat"
          },
          {
            text: "Ukraine and Canada have launched a strategic \"2+2\" dialogue between their foreign and defence ministers. The aim is to coordinate foreign and defence policies and turn agreements into concrete action. The launch took place at NATO headquarters.",
            href: "https://www.ukrinform.net/rubric-polytics/4190621-ukraine-and-canada-launch-22-strategic-dialogue-at-nato-headquarters.html"
          },
          {
            text: "Belarusian President Alexander Lukashenko arrived in Vietnam for a three-day official visit, according to the Belarusian presidency.",
            href: "https://aa.com.tr/en/eurasia/belarusian-president-arrives-in-vietnam-for-3-day-official-visit/4144351"
          },
          {
            text: "Senior Lithuanian and Belarusian officials met for the first time in over six years. Lithuanian Prime Minister Mindaugas Sinkevicius said Belarus's Deputy Foreign Minister Igor Sekreta met Lithuanian foreign ministry official Darius Skusevicius.",
            href: "https://www.kyivpost.com/post/91760"
          },
          {
            text: "Kyrgyz Foreign Minister Jeenbek Kulubaev met Austrian Federal Council President Christine Schwarz-Fuchs in Bishkek on November 30, 2026. They reviewed the current state and prospects of Kyrgyz-Austrian relations.",
            href: "https://www.trend.az/casia/kyrgyzstan/4252510.html"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Kazakhstan's Ambassador to Pakistan, Dr. Yerkin Tukumov, said on Tuesday that the two countries want to turn their newly established strategic partnership into tangible gains in trade, transit and education. He set a target of raising bilateral trade from the current US$252 million to around US$1 billion annually within the next couple of years.",
            href: "https://www.app.com.pk/national/kazakhstan-eyes-around-us-1-billion-trade-with-pakistan-as-ties-enter-new-chapter-says-envoy/"
          },
          {
            text: "Russia will cut this year's domestic borrowing programme by 200-300 billion roubles, to 6.2-6.3 trillion roubles. It also expects to borrow less than budgeted in 2027, Finance Minister Anton Siluanov said.",
            href: "https://www.reuters.com/world/russia-borrow-200-billion-300-billion-roubles-less-than-planned-2026-siluanov-2026-12-01/"
          },
          {
            text: "Germany's Foreign Ministry confirmed that parliamentary amendments to the 2027 federal budget have not reduced the €11.612 billion earmarked for Ukraine. The entire allocation is dedicated to supporting the country.",
            href: "https://www.ukrinform.net/rubric-ato/4190580-german-foreign-ministry-confirms-116b-in-aid-for-ukraine-in-2027.html"
          },
          {
            text: "Fitch Ratings has upgraded its outlook for Kazakhstan's banking sector from neutral to improving for 2027. It cited stronger lending opportunities and a gradual recovery in profitability.",
            href: "https://astanatimes.com/2026/12/fitch-upgrades-kazakhstans-banking-sector-outlook-to-improving-for-2027/"
          },
          {
            text: "Kazakhstan's sovereign wealth fund Samruk-Kazyna repurchased its stake in the company running the Bogatyr coal mine. The buyback came two days before the fund's head was detained on corruption charges.",
            href: "https://www.bloomberg.com/news/articles/2026-12-01/kazakh-wealth-fund-buys-back-coal-mine-stake-as-ceo-detained"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Pakistan's Chief of Defence Forces (CDF) and Chief of Army Staff (COAS), Field Marshal Syed Asim Munir, met Russia's top military leadership in Moscow on Tuesday. They discussed bilateral defence cooperation, regional security challenges and the evolving international situation.",
            href: "https://minutemirror.com.pk/cdf-asim-meets-russias-top-military-commander-in-moscow-667927/"
          },
          {
            text: "NATO allies do not currently support shooting down Russian missiles over Ukraine, Secretary-General Mark Rutte said. He was pushing back on a contested Polish proposal meant to stop Russian projectiles from threatening the alliance.",
            href: "https://www.bloomberg.com/news/articles/2026-12-01/nato-opposes-shooting-down-russian-missiles-over-ukraine"
          },
          {
            text: "Kyrgyzstan's border guards will conduct combat readiness exercises on December 1-4.",
            href: "https://akipress.com/news:934000:Kyrgyzstan_s_border_guards_to_conduct_combat_readiness_exercises_on_December_1-4/"
          },
          {
            text: "Belarusian and Chinese military representatives met at the Minsk Military Commandant's Office. They exchanged experience on the functions and responsibilities of their respective areas of activity and discussed further cooperation.",
            href: "https://reform.news/en/chinese-military-delegation-arrives-in-belarus/"
          },
          {
            text: "The EU naval operation EUNAVFOR ATALANTA carried out its \"first-ever\" boarding of a suspected Russian shadow fleet tanker in the Arabian Sea, EU foreign policy chief Kaja Kallas said.",
            href: "https://aa.com.tr/en/europe/eu-naval-mission-boards-suspected-russian-shadow-fleet-tanker-in-arabian-sea/4144601"
          },
          {
            text: "Western allies will consider stepping up boarding operations and inspections at sea to disrupt Russia's \"shadow fleet\" of oil tankers, according to a note prepared for a ministerial meeting on Friday. The move could increase tensions with Moscow.",
            href: "https://www.reuters.com/world/europe/western-allies-weigh-more-ship-boardings-disrupt-russias-shadow-fleet-2026-12-01/"
          },
          {
            text: "The Belarusian Ministry of Defence has decided to reorganise the Special Operations Forces (SOF) into airborne assault troops.",
            href: "https://militarnyi.com/en/news/belarus-reorganized-sof-airborne-assault-troops/"
          },
          {
            text: "US President Donald Trump said on Tuesday that Turkey has agreed to \"get rid of\" its Russian defence systems. This would let Washington legally sell Ankara the F-35 fighter jets it has long wanted to buy.",
            href: "https://www.reuters.com/world/middle-east/trump-says-turkey-has-agreed-get-rid-russian-missile-defense-systems-2026-12-01/"
          },
          {
            text: "Russian state-owned defence group Rostec plans to display its 305E guided missile in China for the first time at Airshow China, which opens on 7 December. Its High-Precision Weapons subsidiary will exhibit the missile, which was designed for attack helicopters.",
            href: "https://defence-industry.eu/russias-rostec-to-give-305e-helicopter-launched-missile-its-china-debut-at-december-airshow/"
          },
          {
            text: "Germany and Ukraine signed a letter of intent that would allow the Bundeswehr to use Delta, the system Ukraine's armed forces use to coordinate combat operations.",
            href: "https://www.escudodigital.com/en/defense/europe/germany-signs-agreement-ukraine-use-delta-combat-management-system-rivals-palantirs-maven.html"
          },
          {
            text: "Lithuania will deploy additional military units to its border with Russia's Kaliningrad Oblast and strengthen border security. President Gitanas Nauseda said this responds to potential Russian provocations.",
            href: "https://kyivindependent.com/lithuania-to-reinforce-troops-along-russias-kaliningrad-border-amid-threat-of-provocations/"
          }
        ]
      }
    ],
  },
  {
    id: "2026-12-01",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-01",
    docUrl: "/Assets/EurasiaMonitor/CAPES-Eurasia-Monitor-2026-12-01.docx",
    sections: [
      {
        category: "Political",
        items: [
          {
            text: "Estonia shuts border with Russia. Estonia sealed its border with Russia on Monday amid rising tensions over the Ukraine war, cutting one of the EU's few remaining land links with Moscow. Foreign Minister Margus Tsahkna had earlier announced the closure, citing evidence that Russia's GRU military intelligence ordered a sabotage attack on an Estonian defence company.",
            href: "https://www.dawn.com/news/2048251/estonia-shuts-russia-border-amid-ukraine-tensions"
          }
        ]
      },
      {
        category: "Diplomatic",
        items: [
          {
            text: "Pakistan and Russia sign education and science accords. The two intergovernmental agreements cover higher education, and scientific, technical and innovation cooperation. Russian Minister of Science and Higher Education Valery Falkov and Pakistan's Minister of State for Federal Education and Professional Training, Wajiha Qamar, signed them ahead of the Putin-Shehbaz talks.",
            href: "https://www.investify.pk/news/100000163390/pakistan-russia-take-education-cooperation-up-a-grade"
          },
          {
            text: "Russia approves draft space agreement with Pakistan. The Russian government has approved a draft agreement with Pakistan on the exploration and peaceful use of outer space.",
            href: "https://caspianpost.com/economics/russia-approves-draft-space-cooperation-agreement-with-pakistan"
          },
          {
            text: "Rosatom chief proposes local ceasefire at Zaporizhzhia. The head of Russia's state nuclear corporation has proposed a local ceasefire from Saturday to begin repairing an external power line to the Russian-held Zaporizhzhia nuclear power plant.",
            href: "https://www.reuters.com/markets/commodities/russia-proposes-local-ceasefire-december-5-repair-power-line-zaporizhzhia-2026-11-30/"
          },
          {
            text: "Kyiv hopes for new Abu Dhabi talks before year-end. Ukrainian officials hope a new round of talks on ending the war will take place before the end of 2026, following an online call between European and Russian representatives.",
            href: "https://united24media.com/world/europe-russia-call-expected-ahead-of-next-round-of-abu-dhabi-peace-talks-24840"
          },
          {
            text: "Putin and el-Sisi discuss bilateral ties. Russian President Vladimir Putin and Egyptian President Abdel Fattah el-Sisi discussed cooperation and joint strategic projects in a phone call on Monday.",
            href: "https://www.aa.com.tr/en/eurasia/russian-egyptian-presidents-discuss-bilateral-ties-in-phone-call/4143104"
          },
          {
            text: "Italy and Germany reaffirm support for Ukraine. Italian Prime Minister Giorgia Meloni and German Chancellor Friedrich Merz also voiced concern over the risk of the conflict spreading to the Mediterranean.",
            href: "https://english.news.cn/europe/20261201/6744fa8efb5445fb8c17349948d8070d/c.html"
          },
          {
            text: "Belarus and Oman seek deeper economic ties. Belarusian President Aleksandr Lukashenko and Omani Sultan Haitham bin Tariq Al Said held talks at Bait Al Barakah Palace in Seeb on trade, joint investment projects and humanitarian cooperation.",
            href: "https://www.aa.com.tr/en/eurasia/belarusian-president-omani-sultan-seek-to-deepen-trade-economic-ties/4143005"
          },
          {
            text: "Ulaanbaatar and Bishkek discuss sister-city cooperation. Munkhbat Baljinnyam, First Deputy Governor of Ulaanbaatar, and Muratbek Atay, Deputy Mayor of Bishkek, discussed strengthening ties and identifying new areas of collaboration.",
            href: "https://akipress.com/news:933808:Representatives_of_Ulaanbaatar_and_Bishkek_discuss_areas_for_cooperation/"
          }
        ]
      },
      {
        category: "Economic / Commerce",
        items: [
          {
            text: "Putin signs 2027 federal budget. The law allocates 17.15 trillion rubles (about $208 billion) to national defence, or 35.2% of planned federal spending.",
            href: "https://www.aa.com.tr/en/eurasia/russia-allocates-more-than-a-third-of-2027-federal-spending-to-defense/4143331"
          },
          {
            text: "Russia restricts crypto access for \"unfriendly\" countries. The Bank of Russia will bar investors from these countries from buying bitcoin and other cryptocurrencies through Russian intermediaries for six months, ahead of the launch of the country's first exchange-traded crypto market.",
            href: "https://bitcoinmagazine.com/news/russia-bars-unfriendly-foreigners-bitcoin"
          },
          {
            text: "Russia and Türkiye extend gas supply deal. Gazprom and BOTAŞ have extended their agreement by three years, Moscow said. Novatek is also set to begin LNG deliveries to Türkiye in January as Russia seeks alternative markets ahead of the EU import ban.",
            href: "https://www.euronews.com/2026/11/30/russia-extends-gas-supply-deal-with-turkiye-as-eu-phases-out-russian-imports"
          },
          {
            text: "Russia to import more fuel as shortages deepen. Moscow has pledged to boost fuel imports and delay refinery maintenance following Ukrainian drone attacks on fuel-producing plants.",
            href: "https://www.reuters.com/business/energy/russia-pledges-import-more-fuel-shortages-worsen-2026-11-30/"
          },
          {
            text: "Ukraine cuts 2027 growth forecast. The government has lowered its forecast from 1.3% to 0.4% in the budget scenario, as Russian strikes push the economy into contraction.",
            href: "https://www.intellinews.com/ukraine-cuts-2027-growth-forecast-to-0-4-as-russian-strikes-stall-the-economy-489412/"
          },
          {
            text: "Ukraine weighs grain transit through Belarus. Facing a severe shortage of export capacity due to Russia's Black Sea blockade, Ukraine is considering moving grain by rail through Belarus to Baltic ports.",
            href: "https://www.reuters.com/markets/commodities/ukraine-considers-grain-transit-by-rail-through-belarus-baltic-sources-say-2026-11-30/"
          },
          {
            text: "Uzbekistan and Russia discuss trade expansion. Bilateral trade has grown by 10.5% since the start of 2026. The sixth meeting of the Working Group on Increasing Trade Turnover was held on 30 November.",
            href: "https://www.uzdaily.uz/en/uzbekistan-and-russia-discuss-removing-barriers-to-trade/"
          },
          {
            text: "Kazakhstan raises €700 million through Eurobonds. The Finance Ministry placed five-year euro-denominated sovereign bonds on 30 November at a final annual yield of 4.293%.",
            href: "https://dknews.kz/en/articles-in-english/412109-kazakhstan-raises-700-million-in-first-eurobond-sale"
          },
          {
            text: "Kazakhstan uncovers suspected defence embezzlement. President Kassym-Jomart Tokayev said more than 60 criminal cases have been opened after a Defence Ministry review, with preliminary losses estimated at 46 billion tenge.",
            href: "https://www.kt.kz/eng/government/kazakhstan_uncovers_suspected_military_embezzlement_worth_1378004973.html"
          }
        ]
      },
      {
        category: "Defence / Military",
        items: [
          {
            text: "Russia to factor Estonia's actions into military planning. Deputy Foreign Minister Alexander Grushko said Russia will take Estonia's \"hostile actions\" into account.",
            href: "https://www.chinadailyasia.com/hk/article/643508"
          },
          {
            text: "Russia's active Tu-95MS fleet reportedly down to 24. Open-source analysts' satellite count suggests only 24 of 55 pre-invasion bombers remain in active use, with 22 parked at a single Far East base.",
            href: "https://defence-blog.com/russias-tu-95-fleet-down-to-24-active-bombers-analysts-say/"
          },
          {
            text: "Armenia says it does not need Russian base. Prime Minister Nikol Pashinyan asked Moscow to say whether it plans to keep its base, days before his talks with President Vladimir Putin in Moscow.",
            href: "https://defence-blog.com/armenia-tells-russia-it-doesnt-need-its-base-in-gyumri/"
          },
          {
            text: "Zelenskyy discusses security guarantees. President Volodymyr Zelenskyy held discussions with EU representatives and Gen. Alexus Grynkewich, head of US European Command and NATO's Supreme Allied Commander Europe, ahead of a high-level meeting with Washington.",
            href: "https://www.aa.com.tr/en/world/zelenskyy-us-eu-officials-discuss-security-guarantees-for-ukraine/4143376"
          },
          {
            text: "Tokayev orders military reform plan. Kazakhstan's President has directed the government to approve a detailed plan by year-end, after an inspection found corruption across the Defence Ministry.",
            href: "https://thedefensepost.com/2026/11/30/kazakhstan-military-reform-plan/"
          },
          {
            text: "Kyrgyzstan proposes deportations without court rulings. The State Committee for National Security has proposed allowing the deportation of foreigners and stateless persons deemed a national security threat without a court decision.",
            href: "https://caspianpost.com/kyrgyzstan/kyrgyzstan-proposes-deporting-foreigners-without-court-rulings-on-security-grounds"
          }
        ]
      }
    ],
  },
];

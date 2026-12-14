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
    id: "2026-12-13",
    title: "CAPES-Eurasia News Monitor",
    date: "2026-12-13",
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
];

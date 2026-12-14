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
  sections: EurasiaMonitorSection[];
};

// Newest issue first. Add new issues at the top of the array.
export const eurasiaMonitorIssues: EurasiaMonitorIssue[] = [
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

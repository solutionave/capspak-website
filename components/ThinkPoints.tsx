// app/components/CapsThinkPoints.tsx

import Image from "next/image";
import Link from "next/link";

export type ThinkPoint = {
  title: string;
  blurb: string;
  image: string; // path under /public or a full URL
  href: string; // target article URL/route
};

export const DEFAULT_ITEMS: ThinkPoint[] = [
   {
    title: "Pakistan’s SCO chairmanship: From participant to agenda-setter",
    blurb:
      "By Dr. Sundas Khizar.   | Published November 18, 2026",
    href: "https://pakobserver.net/pakistans-sco-chairmanship-from-participant-to-agenda-setter/",
    image: "/Assets/capsthinkpoint/sco-chairmanship-agenda-setter.jpg",
  },
   {
    title: "El Niño and Asia’s Food Security!",
    blurb:
      "By Hadia Allaudin.   | Published November 19, 2026",
    href: "https://stratheia.com/el-nino-and-asias-food-security/",
    image: "/Assets/capsthinkpoint/el-nino-food-security.jpg",
  },
   {
    title: "Rasht–Astara and Pakistan’s Place on the Shifting Map of Eurasian Transit",
    blurb:
      "By Dr. Faisal Javaid.   | Published November 16, 2026",
    href: "https://crescenter.org/en/post/rasht-astara-and-pakistan-s-place-on-the-shifting-map-of-eurasian-transit",
    image: "/Assets/capsthinkpoint/rasht-astara.jpg",
  },
   {
    title: "Shield, not sword: Pakistan’s high-wire act in Mecca pact",
    blurb:
      "By Dr. Umair Pervez Khan.   | Published December 02, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/shield-not-sword-pakistans-high-wire-act-in-mecca-pact",
    image: "/Assets/capsthinkpoint/shield-not-sword.jpg",
  },
   {
    title: "From Joint Military Drills to Joint Prevention: A New Chapter in Indonesia–Pakistan Ties",
    blurb:
      "By Yusra Sarwar.   | Published December 11, 2026",
    href: "https://moderndiplomacy.eu/2026/12/11/from-joint-military-drills-to-joint-prevention-a-new-chapter-in-indonesia-pakistan-ties/",
    image: "/Assets/capsthinkpoint/capes-logo-card.png",
  },
   {
    title: "Punished for a payslip",
    blurb:
      "By Muhammad Umar.   | Published December 10, 2026",
    href: "https://www.thenews.pk/print/1453272-punished-for-a-payslip",
    image: "/Assets/capsthinkpoint/punished-for-a-payslip.jpg",
  },
   {
    title: "Pakistan's SCO Chairmanship and the Afghan Question: Bridging Security and Connectivity",
    blurb:
     " Dr. Faisal Javaid. | November 18, 2026",
    href: "https://www.ips.org.pk/pakistans-sco-chairmanship-and-the-afghan-question-bridging-security-and-connectivity/",
    image: "/Assets/capsthinkpoint/ips-logo.png",
  },
   {
    title: "Beyond the Beautification: Is Islamabad Actually Summit-Ready?",
    blurb:
     "  Rida Anwar. | September 30, 2026",
    href: "https://stratheia.com/beyond-the-beautification-is-islamabad-actually-summit-ready/",
    image: "/Assets/capsthinkpoint/o.png",
  },
   {
    title: "From Badr to Bilateral: Can the Badr MoU Transform Pakistan–Indonesia Defence Ties?",
    blurb:
     "  Rida Anwar. | November 04, 2026",
    href: "https://strafasia.com/title-from-badr-to-bilateral-can-the-badr-mou-transform-pakistanindonesia-defens-1793599484059 ",
    image: "/Assets/capsthinkpoint/m.png",
  },
   {
    title: "Shehbaz Moscow mission: Beyond goodwill",
    blurb:
     " Dr. Faisal Javaid. | November 29, 2026 ",
    href: "https://pakobserver.net/shehbaz-moscow-mission-beyond-goodwill/ ",
    image: "/Assets/capsthinkpoint/n.png",
  },
  {
    title: "A road is not a corridor",
    blurb:
     " Dr. Gul-i-Ayesha Bhatti.  |  October 17, 2026",
    href: "https://pakobserver.net/a-road-is-not-a-corridor/ ",
    image: "/Assets/capsthinkpoint/gul.png",
  },
  {
    title: "The Moscow Test",
    blurb:
     " By Dr. Gul-i-Ayesha Bhatti. |  published October 16, 2026",
    href: "https://www.nation.com.pk/16-Oct-2026/moscow-test",
    image: "/Assets/capsthinkpoint/nation.png",
  },
  {
    title: "Hindutva through memory: Erasing India's mosques",
    blurb: 
    "By Dr. Umair Pervez Khan. |  published October 08, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/hindutva-through-memory-erasing-indias-mosques",
    image: "/Assets/capsthinkpoint/club.png",
  },
   {
    title: "Pakistan Is Now Eurasia's Southern Gateway. Can It Use the Key?",
    blurb:
      "By Dr. Gul-i-Ayesha Bhatti.   | published October 20, 2026",
    href: "https://www.geopolitika.ru/en/article/pakistan-now-eurasias-southern-gateway-can-it-use-key",
    image: "/Assets/capsthinkpoint/point.png",
  },
  {
    title: "Hindutva through memory: Erasing India's mosques",
    blurb: " By Dr. Umair Pervez Khan. | published October 08, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/hindutva-through-memory-erasing-indias-mosques",
    image: "/Assets/capsthinkpoint/think.png",
  },
  
  {
    title: "Welcome to club economics",
    blurb:
      "By Dr. Gul-i-Ayesha Bhatti.   | Published September 22, 2026",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
    href: "https://pakobserver.net/welcome-to-club-economics/",
  },
  {
    title: "A Treaty Is Not Optional",
    blurb:
      "By Dr. Gul-i-Ayesha Bhatti.   | Published September 18, 2026",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
    href: "https://dailytimespk.com/a-treaty-is-not-optional/",
  },
  {
    title: "Understanding the CKU Railway: Kyrgyzstan Beyond the Debt Trap Narrative",
    blurb:
      "By Amaliya Khairun Nisa.   | Published August 27, 2026",
    image: "/Assets/capsthinkpoint/cku-railway.jpg",
    href: "https://moderndiplomacy.eu/2026/08/27/understanding-the-cku-railway-kyrgyzstan-beyond-the-debt-trap-narrative/",
  },
  {
    title: "What Indonesia’s Nickel Export Ban Built Over Time?",
    blurb:
      "By Hadia Allaudin.   | Published August 25, 2026",
    image: "/Assets/capsthinkpoint/indonesia-nickel.jpg",
    href: "https://stratheia.com/what-indonesias-nickel-export-ban-built-over-time/",
  },
  {
    title: "Beyond the Freight Train: Pakistan’s Eurasian Opportunity",
    blurb:
      "By Dr. Faisal Javaid.   | Published August 25, 2026",
    image: "/Assets/capsthinkpoint/freight-train.jpeg",
    href: "https://dailytimespk.com/beyond-the-freight-train-pakistans-eurasian-opportunity/",
  },
  {
    title: "Daria Dugina: Remembering a Young Voice of Eurasian Thought",
    blurb:
      "By Dr. Gul-i-Ayesha Bhatti.   | Published August 21, 2026",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
    href: "https://dailytimespk.com/daria-dugina-remembering-a-young-voice-of-eurasian-thought/",
  },
  {
    title: "Mecca Pact: Warning Only for Those Who Plan to Strike First",
    blurb:
      "By Dr. Umair Pervez Khan.   | Published August 16, 2026",
    image: "/Assets/capsthinkpoint/mecca-pact.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/mecca-pact-warning-only-for-those-who-plan-to-strike-first",
  },
  {
    title: "From Corridors to Clusters: CPEC 2.0 and the Next Phase of Industrial and Technological Cooperation",
    blurb:
      "By Dr. Sundas Khizar.   | Published August 15, 2026",
    image: "/Assets/capsthinkpoint/cpec-2.0-corridors-to-clusters.jpg",
    href: "https://issi.org.pk/wp-content/uploads/2026/08/PIVOT_Magazine_Aug__2026.pdf",
  },
  {
    title: "How Alexander Pushkin and Allama Iqbal Complement Each Other",
    blurb:
      "By Myra Saqib.   | Published July 31, 2026",
    image: "/Assets/capsthinkpoint/pushkin-iqbal.jpg",
    href: "https://www.geopolitika.ru/en/article/how-alexander-pushkin-and-allama-iqbal-complement-each-other",
  },
  {
    title: "From diplomatic solidarity to practical connectivity",
    blurb:
      "By Yusra Sarwar.   | Published September 16, 2026",
    image: "/Assets/capsthinkpoint/pak-malaysia-connectivity.jpg",
    href: "https://www.pakistantoday.com.pk/2026/09/16/from-diplomatic-solidarity-to-practical-connectivity",
  },
  {
    title: "Canberra’s Strategic Rise in Oceania ",
    blurb:
      "By Yusra Sarwar.   | Published July 19, 2026",
    image: "/Assets/capsthinkpoint/canberra.png",
    href: "https://www.nation.com.pk/11-Jul-2026/canberras-strategic-rise-in-oceania?fbclid=IwY2xjawTX_zxleHRuA2FlbQIxMABicmlkETJPM2ZEZ2sxQWEzNjBIMjZIc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHv1aHnC_9zERv1ylWPyW0DJyG1PdPZUMoK_piT9_sQrw5nPMdkwmHS2NRHT3_aem_MOytfyMo_3AV5w-7QSRaIw",
  },
  {
    title: "The Afghanistan Question",
    blurb:
      "By Dr. Gul-i-Ayesha Bhatti.   | Published July 11, 2026",
    image: "/Assets/capsthinkpoint/AfghanistanQuestion.png",
    href: "https://www.nation.com.pk/11-Jul-2026/afghanistan-question?fbclid=IwY2xjawTX_zxleHRuA2FlbQIxMABicmlkETJPM2ZEZ2sxQWEzNjBIMjZIc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHv1aHnC_9zERv1ylWPyW0DJyG1PdPZUMoK_piT9_sQrw5nPMdkwmHS2NRHT3_aem_MOytfyMo_3AV5w-7QSRaIw",
  },
  {
    title: "President Zardari’s Historic Kyrgyzstan Visit Revitalizes Pakistan’s Central Asia Policy",
    blurb:
      "By Dr. Faisal Javaid.   | Published July 11, 2026",
    image: "/Assets/capsthinkpoint/PresidentZardari.png",
    href: "https://dailytimespk.com/president-zardaris-historic-kyrgyzstan-visit-revitalizes-pakistans-central-asia-policy/?fbclid=IwY2xjawTX_4xleHRuA2FlbQIxMABicmlkETFaMW14Z21yNFlyZUdDZm5xc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHoAzaVfN7CgSYH29Wg9xYB_A7J689wqwh4ze_s72Q0BsOYhL7D87dt81H4W-_aem_gKg_3aZ9_HQALWlIhiOEJw",
  },
  {
    title: "Iran-US war: Who won the strategic communication battle? ",
    blurb:
      "By Dr. Umair Pervez.   | Published July 2, 2026",
    image: "/Assets/capsthinkpoint/us.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/iran-us-war-who-won-the-strategic-communication-battle",
  },
  {
    title: "From Volga to Moscow River ",
    blurb:
      "By  Dr. Gul-i-Ayesha Bhatti.   | Published May 30, 2026",
    image: "/Assets/capsthinkpoint/the-nation.png",
    href: "https://www.nation.com.pk/E-Paper/islamabad/2026-05-30/page-6/detail-6",
  },
   {
    title: "What the US-Iran deal means for West Asian security and Pakistan",
    blurb:
      "By  Dr. Khuram Iqbal.  | Published June 18, 2026",
    image: "/Assets/capsthinkpoint/iran.jpeg",
    href: "https://www.dawn.com/news/2008890",
  },
  {
    title: "Kazan forum & Putin’s vision",
    blurb:
      "By Gul i Ayesha Bhatti  | Published May 09, 2026",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
    href: "https://pakobserver.net/kazan-forum-putins-vision/",
  },
 {
    title: "Islamabad talks: Pakistan, backed by China, leads US‑Iran peace ",
    blurb:
      "By  Umair Pervez Khan | Published Apr 08, 2026",
    image: "/Assets/capsthinkpoint/usa-fury.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/islamabad-talks-pakistan-backed-by-china-leads-usiran-peace",
  },
    {
    title: "Rivalry without return",
    blurb:
      "By  Muhammad Umar | Published April 09, 2026 ",
    image: "/Assets/capsthinkpoint/ind-pak.webp",
    href: "https://www.thenews.pk/print/1408907-rivalry-without-return",
  },
   {
    title: "Rethinking Pakistan-Korea relationship",
    blurb:
      "By Dr. Khuram Iqbal & Dr. Umair Pervez Khan.  | Published April 03, 2026 ",
    image: "/Assets/capsthinkpoint/pak-korea-relationship.jpeg",
    href: "https://www.koreapost.com/news/articleView.html?idxno=48047",
  },
   {
    title: "Sharif’s Moscow pivot - Pakistan Observer",
    blurb:
      "By  Dr. Gul-i-Ayesha Bhatti.  | Published March 01, 2026",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
    href: "https://pakobserver.net/sharifs-moscow-pivot/",
  },
     {
    title: "Burden of proximity",
    blurb:
      "By   Muhammad Umar.  | Published  February 27, 2026",
    image: "/Assets/capsthinkpoint/burden-of-proximity.webp",
    href: "https://www.thenews.pk/print/1401605-burden-of-proximity",
  },
  {
    title: "Ukraine Peace Talks",
    blurb:
      "By  Dr. Gul-i-Ayesha Bhatti. | Published February 18, 2026",
    image: "/Assets/capsthinkpoint/ukeain-peace.jpg",
    href: "https://www.geopolitika.ru/en/article/ukraine-peace-talks",
  },
   {
    title: "Bangladesh’s elections: Challenges for the new administration ",
    blurb:
      "By Umair Pervez Khan  | Published February 18, 2026 ",
    image: "/Assets/capsthinkpoint/bangladesh-elections.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/bangladeshs-elections-challenges-for-the-new-administration",
  },
  {
    title: "Myth of a Muslim Nato",
    blurb:
      "By Muhammad Umar  | Published February 16, 2026 ",
    image: "/Assets/capsthinkpoint/muslim-nato.webp",
    href: "https://www.thenews.pk/print/1399325-myth-of-a-muslim-nato",
  },
   {
    title: "Trump, Russia & Ukraine peace",
    blurb:
      "By Dr. Gul-i-Ayesha Bhatti.  | Published  February 11, 2026",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
    href: "https://pakobserver.net/trump-russia-ukraine-peace/",
  },
  {
    title: "Islamabad–Astana Axis: Strategic Recalibration in Pakistan–Kazakhstan Ties after Tokayev’s Visit",
    blurb:
      "By Dr. Faisal Javaid.  | Published February 07, 2026",
    image: "/Assets/capsthinkpoint/astana.webp",
    href: "https://dailytimespk.com/islamabad-astana-axis-strategic-recalibration-in-pakistan-kazakhstan-ties-after-tokayevs-visit/",
  },
   {
    title: "Why does India want to rename Indus Valley Civilization?",
    blurb:
      "By Sardar Baksh | Published January 29, 2026",
    image: "/Assets/capsthinkpoint/india-civilization.jpg",
    href: "https://southasiatimes.org/why-does-india-want-to-rename-indus-valley-civilization/",
  },
   {
    title: "China’s call for visible and verifiable actions against the militancy in Afghanistan",
    blurb:
      "By Muhammad Asif Khan. | Published January 29, 2026",
    image: "/Assets/capsthinkpoint/china-call.jpeg",
    href: "https://www.ia-forum.org/Content/ViewInternalDocument.cfm?ContentID=21281",
  },
  {
    title: "Is the West facing its Sino-Soviet split moment?",
    blurb:
      "By Sardar Bakhsh | Published January 28, 2026",
    image: "/Assets/capsthinkpoint/Donald-Trump-WEF.jpg",
    href: "https://moderndiplomacy.eu/2026/01/28/is-the-west-facing-its-sino-soviet-split-moment/",
  },
    {
    title: "Rethinking Pakistan’s Palm Oil Dependency",
    blurb:
      "By Yusra Sarwar | Published January 22, 2026.",
    image: "/Assets/capsthinkpoint/palm-oil.jpeg",
    href: "https://dailytimes.com.pk/1439227/rethinking-pakistans-palm-oil-dependency/",
  },
   {
    title: "Caricature to contrast",
    blurb:
      "By Muhammad Umar | Published January 05, 2026",
    image: "/Assets/capsthinkpoint/Caricature.jpg",
    href: "https://www.thenews.pk/print/1390812-caricature-to-contrast",
  },
  {
    title: "Bangladesh shaken: Osman Hadi's killing, Tarique Rahman's return",
    blurb:
      "By Umair Pervez Khan | Published January 04, 2026",
    image: "/Assets/capsthinkpoint/bangladesh-shaken.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/bangladesh-shaken-osman-hadis-killing-tarique-rahmans-return",
  },
   {
    title: "What drives Students’ Educational Choices From West to East",
    blurb:
      "By Yusra Sarwar | Published December 31, 2025.",
    image: "/Assets/education-west-to-east.webp",
    href: "https://stratheia.com/what-drives-students-educational-choices-from-west-to-east/",
  },
   {
    title: "India-Bangladesh rift over Hasina: What is next",
    blurb:
      "By Umair Pervez Khan | Published December 8, 2025.",
    image: "/Assets/capsthinkpoint/bangladesh.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/india-bangladesh-rift-over-hasina-what-is-next",
  },
  {
    title: "Eroding nuclear stability",
    blurb:
      "By Muhammad Umar | Published November 29, 2025.",
    image: "/Assets/Events/Indianbsfsoldier.jpg",
    href: "https://www.thenews.pk/print/1383486-eroding-nuclear-stability",
  },
  {
    title: "Where Afghanistan Fits in Iran’s Changing Regional Playbook ",
    blurb:
      "By Syed Basim Raza and Muhammad Shoaib | Published October 31, 2025.",
    image: "/Assets/NewsImages/diplomat.jpg",
    href: "https://thediplomat.com/2025/10/where-afghanistan-fits-in-irans-changing-regional-playbook/",
  },
   {
    title: " Lost accord: Collapse of Pakistan-Afghanistan peace hopes ",
    blurb:
      "By Umair Pervez Khan | Published October 30, 2025.",
    image: "/Assets/capsthinkpoint/peace-hopes.jpg",
    href: "https://www.dailysabah.com/politics/diplomacy/erdogan-zelenskyy-back-istanbul-process-for-cease-fire-push-for-peace",
  },
  {
    title: "Why the Vietnam-Pakistan trade pact matters",
    blurb:
      "By Hadia Allaudin | Published October 17, 2025.",
    image: "/Assets/NewsImages/pak viet trade.jpg",
    href: "https://moderndiplomacy.eu/2025/10/17/why-the-vietnam-pakistan-trade-pact-matters/",
  },
  {
    title: "South Asian Community and Australia’s battle against Neo-Nazis ",
    blurb:
      "By Yusra Sarwar | Published October 2, 2025.",
    image: "/Assets/NewsImages/nazis.jpg",
    href: "https://www.pakistantoday.com.pk/2025/10/02/south-asian-community-and-australias-battle-against-neo-nazis/",
  },
  {
    title: "The Mounting Frustration Between Kabul and Islamabad over TTP",
    blurb:
      "By International Affairs Forum | Published September 29, 2025.",
    image: "/Assets/NewsImages/kabul & isb.png",
    href: "https://www.ia-forum.org/Content/ViewInternal_Document.cfm?contenttype_id=1&ContentID=19181",
  },
  {
    title: "Myanmar’s Rohingya: Persecuted and displaced",
    blurb:
      "By Muhammad Asif Khan | Published September 24, 2025.",
    image: "/Assets/NewsImages/rohingya.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/myanmars-rohingya-persecuted-and-displaced",
  },
   {
    title: "The decline of US influence in the Pacific: A blessing for Palestine",
    blurb:
      "By Sharjeel Siddiqui | Published September 23, 2025.",
    image: "/Assets/NewsImages/palestine.webp",
    href: "https://www.middleeastmonitor.com/20250923-the-decline-of-us-influence-in-the-pacific-a-blessing-for-palestine/",
  },
   {
    title: "IMEC without Türkiye: Can India succeed without bridge to Europe?",
    blurb:
      "By Umair Pervaiz Khan, Muhammad Asif Khan | Published September 3, 2025.",
    image: "/Assets/NewsImages/imec turkey.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/imec-without-turkiye-can-india-succeed-without-bridge-to-europe",
  },
  {
    title: "Quadcopters Have Become the Taliban’s New Weapon – and Pakistan Is Not Ready",
    blurb:
      "By Hammad Waleed, Mohammad Shoaib | Published September 3, 2025.",
    image: "/Assets/NewsImages/taliban weapon.jpg",
    href: "https://smallwarsjournal.com/2025/09/03/quadcopters-have-become-the-talibans-new-weapon-and-pakistan-is-not-ready/",
  },
  {
    title: "From non-proliferation to power generation: ASEAN’s nuclear dilemma",
    blurb:
      "By Ali Halim | Published September 1, 2025.",
    image: "/Assets/NewsImages/power generation.jpg",
    href: "https://www.onlineopinion.com.au/view.asp?article=23627",
  },
   {
    title: "From the Pacific to Pakistan",
    blurb:
      "By Yusra Sarwar | Published July 6, 2025.",
    image: "/Assets/NewsImages/pak to pacific.png",
    href: "https://dailytimes.com.pk/writer/yusra-sarwar/",
  },
  {
    title: "Spring Festival: A cultural bridge between Pakistan and China",
    blurb:
      "By Muhammad Asif Khan | Published January 27, 2025.",
    image: "/Assets/NewsImages/spring festival.png",
    href: "https://www.chinadaily.com.cn/a/202501/27/WS6796ff0ea310a2ab06ea9931.html",
  },
   {
    title: "Is Pakistan Ready to Ride the EV Wave with China?",
    blurb:
      "By Najam Ul Hassan Naqvi | Published January 27, 2025.",
    image: "/Assets/NewsImages/EV.jpg",
    href: "/docs/EV Wave.pdf",
  },
   {
    title: "Japan should start giving security aid to Pakistan",
    blurb:
      "By Najam Ul Hassan Naqvi | Published February 11, 2025.",
    image: "/Assets/NewsImages/Pakistan.jpg",
    href: "https://asiatimes.com/2025/02/japan-should-start-giving-security-aid-to-pakistan/",
  },
  {
    title: "South Korea's Demographic Challenge and Immigration Strategy: Opportunities for Pakistan?",
    blurb:
      "By Najam Ul Hassan Naqvi | Published March 16, 2025.",
    image: "/Assets/NewsImages/south-korea.jpg",
    href: "/docs/South Korea.pdf",
  },
  {
    title: "Is India still relevant in the US Asia-Pacific strategy?",
    blurb:
      "By Hadia Allaudin | Published August 7, 2025. Examining India's evolving place in Washington’s regional calculus.",
    image: "/Assets/NewsImages/Trump.jpg",
    href: "https://moderndiplomacy.eu/2025/08/07/is-india-still-relevant-in-the-us-asia-pacific-strategy/",
  },
  {
    title: "Turkey’s big energy gamble in post-Assad Syria",
    blurb:
      "By Sardar Bakhsh and Zainab Bibi | Published August 8, 2025. The geopolitical and economic risks of Ankara’s energy strategy.",
    image: "/Assets/NewsImages/Turkey.jpg",
    href: "https://www.middleeastmonitor.com/20250808-turkeys-big-energy-gamble-in-post-assad-syria/",
  },
  {
    title: "A Regional Blueprint For ECO Climate Cooperation",
    blurb:
      "By Areesha Nisar | Published August 9, 2025. Regional cooperation framework to address shared climate challenges.",
    image: "/Assets/NewsImages/Regional.jpg",
    href: "https://gasam.org.tr/a-regional-blueprint-for-eco-climate-cooperation/",
  },
  {
    title: "From reliance to rethinking: US’ decades-long bet on India shifts",
    blurb:
      "By Umair Pervez Khan | Published August 10, 2025. Why Washington may be reconsidering its strategic reliance on New Delhi.",
    image: "/Assets/NewsImages/Reliance.jpg",
    href: "https://www.dailysabah.com/opinion/op-ed/from-reliance-to-rethinking-us-decades-long-bet-on-india-shifts",
  },
  {
    title: "Pakistan’s engagement with Australia: from mines to markets",
    blurb:
      "By Areesha Nisar | Published August 19, 2025. Exploring trade diversification and mining cooperation opportunities.",
    image: "/Assets/NewsImages/Australia.jpg",
    href: "https://www.onlineopinion.com.au/view.asp?article=23609",
  },
  {
    title: "Islands on the Edge: The Pacific’s Struggle for Climate Justice",
    blurb:
      "By Hadia Allaudin | Published August 21, 2025. Pacific states’ survival depends on global climate commitments.",
    image: "/Assets/NewsImages/Islands.jpg",
    href: "https://www.internationalaffairs.org.au/australianoutlook/islands-on-the-edge-the-pacifics-struggle-for-climate-justice/",
  },
  {
    title:
      "Pakistan’s Role in Focus: Driving SCO 2025 to Deliver on Climate Promises",
    blurb:
      "By Ali Abdul Halim | Published August 22, 2025. Islamabad’s role in shaping a climate-positive agenda within SCO.",
    image: "/Assets/NewsImages/PakistansRole.jpg",
    href: "https://thediplomaticinsight.com/pak-role-in-driving-sco-to-deliver-on-climate/",
  },
  {
    title: "India’s Foreign Policy: A Case of Upholding Unilateral Norms",
    blurb:
      "By M. Asif Khan | Published July 17, 2025. An analysis of India’s foreign policy through the lens of unilateralism.",
    image: "/Assets/NewsImages/Indias Foreign.jpg",
    href: "https://gasam.org.tr/indias-foreign-policy-a-case-of-upholding-unilateral-norms/",
  },
  {
    title: "Opportunity or Dependency? Türkiye-Pakistan Energy Pact",
    blurb:
      "By Lidzikir Ahmad & Yusra Sarwar | Published July 17, 2025. Examining the implications of Türkiye-Pakistan energy cooperation.",
    image: "/Assets/NewsImages/opportunity.jpg",
    href: "https://gasam.org.tr/opportunity-or-dependency-turkiye-pakistan-energy-pact/",
  },
  {
    title:
      "Are China, Pakistan, Bangladesh Quietly Planting the Region’s New Framework?",
    blurb:
      "By Mr. Umair Pervaiz & Gulshan Rafiq | Published July 18, 2025. Insights into emerging regional alignments in South Asia.",
    image: "/Assets/NewsImages/CBP.jpg",
    href: "https://www.scmp.com/opinion/asia-opinion/article/3318341/are-china-pakistan-bangladesh-quietly-planting-regions-new-framework",
  },
];

// Pulls the date (e.g. "Published November 18, 2026") out of the blurb so the page can always show the
// newest Think Point first, no matter where a new item is added in the list.
function publishedTime(blurb: string): number {
  const m = blurb.match(/([A-Za-z]{3,9}\.?\s+\d{1,2},?\s+\d{4})/);
  const t = m ? Date.parse(m[1].replace(/\./, "")) : NaN;
  return Number.isFinite(t) ? t : -Infinity; // undated items go last
}

const SORTED_ITEMS: ThinkPoint[] = DEFAULT_ITEMS.map((item, i) => ({ item, i }))
  .sort((a, b) => publishedTime(b.item.blurb) - publishedTime(a.item.blurb) || a.i - b.i)
  .map(({ item }) => item);

export default function CapsThinkPoints() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
          Think Points
        </h2>
        <p className="mt-2 text-base text-gray-600">
          CAPES Think Point brings together the expertise of CAPES researchers/experts to offer fresh perspectives on the issues shaping the Asia-Pacific & Eurasian region. It provides a well-thought-out analysis that goes beyond conventional viewpoints and provides potential solutions.
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SORTED_ITEMS.map((item, idx) => (
          <article
            key={idx}
            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
          >
            <div className="relative aspect-[16/9] w-full">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                priority={idx < 3}
              />
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-semibold leading-snug">
                <Link
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : "_self"}
                  className="underline-offset-4 hover:underline focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300 rounded"
                >
                  {item.title}
                </Link>
              </h3>

              <p className="mt-2 text-sm text-gray-600 flex-1">{item.blurb}</p>

              <div className="mt-4">
                <Link
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : "_self"}
                  className="inline-flex items-center rounded-xl border border-gray-200 px-3 py-2 text-sm font-medium text-gray-900 transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-300"
                  aria-label={`Read more: ${item.title}`}
                >
                  Read More
                  <svg
                    className="ml-2 h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import { getRecentNews } from "../lib/news";
import Link from "next/link";
import { useMemo, useRef, useEffect, useState } from "react";

// ---- Publications data (easy to edit) ----
type Publication = {
  id: string | number;
  title: string;
  authors: string;
  date: string; // e.g. "2025-08-07" or "August 7, 2025"
  href?: string;
  image?: string;
};

function parseDate(d: string): Date | null {
  const cleaned = d.trim().replace(/\.+$/, "");
  const t = new Date(cleaned);
  return isNaN(t.getTime()) ? null : t;
}

const publications: Publication[] = [
  {
    id: 1,
    title: "Is India still relevant in the US Asia-Pacific strategy?",
    authors: "Hadia Allaudin",
    date: "August 7, 2025",
    href: "https://moderndiplomacy.eu/2025/08/07/is-india-still-relevant-in-the-us-asia-pacific-strategy/",
    image: "/Assets/NewsImages/Trump.jpg",
  },
  {
    id: 2,
    title: "Turkey’s big energy gamble in post-Assad Syria",
    authors: "Sardar Bakhsh and Zainab Bibi",
    date: "August 8, 2025",
    href: "https://www.middleeastmonitor.com/20250808-turkeys-big-energy-gamble-in-post-assad-syria/",
    image: "/Assets/NewsImages/Turkey.jpg",
  },
  {
    id: 3,
    title: "A Regional Blueprint For ECO Climate Cooperation",
    authors: "Areesha Nisar",
    date: "August 9, 2025",
    href: "https://gasam.org.tr/a-regional-blueprint-for-eco-climate-cooperation/",
    image: "/Assets/NewsImages/Regional.jpg",
  },
  {
    id: 4,
    title: "From reliance to rethinking: US’ decades-long bet on India shifts",
    authors: "Umair Pervez Khan",
    date: "August 10, 2025",
    href: "https://www.dailysabah.com/opinion/op-ed/from-reliance-to-rethinking-us-decades-long-bet-on-india-shifts",
    image: "/Assets/NewsImages/Reliance.jpg",
  },
  {
    id: 5,
    title: "Pakistan’s engagement with Australia: from mines to markets",
    authors: "Areesha Nisar",
    date: "August 19, 2025",
    href: "https://www.onlineopinion.com.au/view.asp?article=23609",
    image: "/Assets/NewsImages/Australia.jpg",
  },
  {
    id: 6,
    title: "Islands on the Edge: The Pacific’s Struggle for Climate Justice",
    authors: "Hadia Allaudin",
    date: "August 21, 2025",
    href: "https://www.internationalaffairs.org.au/australianoutlook/islands-on-the-edge-the-pacifics-struggle-for-climate-justice/",

    image: "/Assets/NewsImages/Islands.jpg",
  },
  {
    id: 7,
    title:
      "Pakistan’s Role in Focus: Driving SCO 2025 to Deliver on Climate Promises",
    authors: "Ali Abdul Halim",
    date: "August 22, 2025",
    href: "https://thediplomaticinsight.com/pak-role-in-driving-sco-to-deliver-on-climate/",
    image: "/Assets/NewsImages/PakistansRole.jpg",
  },
   {
    id: 8,
    title:
      "The decline of US influence in the Pacific: A blessing for Palestine",
    authors: "Sharjeel Siddiqui",
    date: "September 23, 2025",
    href: "https://www.middleeastmonitor.com/20250923-the-decline-of-us-influence-in-the-pacific-a-blessing-for-palestine/",
    image: "/Assets/NewsImages/palestine.webp",
  },
    {
    id: 9,
    title:
      "Myanmar’s Rohingya: Persecuted and displaced",
    authors: " Muhammad Asif Khan",
    date: "September 24, 2025",
    href: "https://www.dailysabah.com/opinion/op-ed/myanmars-rohingya-persecuted-and-displaced",
    image: "/Assets/NewsImages/rohingya.jpg",
  },
   {
    id: 10,
    title:
      "South Asian Community and Australia’s battle against Neo-Nazis",
    authors: " Yusra Sarwar",
    date: "October 2, 2025",
    href: "https://www.pakistantoday.com.pk/2025/10/02/south-asian-community-and-australias-battle-against-neo-nazis/",
    image: "/Assets/NewsImages/nazis.jpg",
  },
  {
    id: 11,
    title:
      "Why the Vietnam-Pakistan trade pact matters",
    authors: "Hadia Allaudin",
    date: "October 17, 2025",
    href: "https://moderndiplomacy.eu/2025/10/17/why-the-vietnam-pakistan-trade-pact-matters/",
    image: "/Assets/NewsImages/pak viet trade.jpg",
  },
  {
    id: 12,
    title:
      "Lost accord: Collapse of Pakistan-Afghanistan peace hopes",
    authors: "Umair Pervez Khan ",
    date: "October 30, 2025",
    href: "https://www.dailysabah.com/opinion/op-ed/lost-accord-collapse-of-pakistan-afghanistan-peace-hopes",
    image: "/Assets/NewsImages/peace-hope.jpg",
  },
  {
    id: 13,
    title:
      "Where Afghanistan Fits in Iran’s Changing Regional Playbook ",
    authors: "Syed Basim Raza and Muhammad Shoaib",
    date: "October 31, 2025",
    href: "https://thediplomat.com/2025/10/where-afghanistan-fits-in-irans-changing-regional-playbook/",
    image: "/Assets/NewsImages/diplomat.jpg",
  },
   {
    id: 14,
    title:
      "Eroding nuclear stability",
    authors: "Muhammad Umar",
    date: "November 29, 2025",
    href: "https://www.thenews.pk/print/1383486-eroding-nuclear-stability",
    image: "/Assets/Events/Indianbsfsoldier.jpg",
  },
    {
    id: 15,
    title:
      "India-Bangladesh rift over Hasina: What is next?",
    authors: "Umair Pervez Khan",
    date: "December 8, 2025",
    href: "https://www.dailysabah.com/opinion/op-ed/india-bangladesh-rift-over-hasina-what-is-next",
    image: "/Assets/capsthinkpoint/bangladesh.jpg",
  },
   {
    id: 16,
    title:
      "What drives Students’ Educational Choices From West to East",
    authors: "Yusra Sarwar",
    date: "December 31, 2025",
    href: "https://stratheia.com/what-drives-students-educational-choices-from-west-to-east/",
    image: "/Assets/education-west-to-east.webp",
  },
  {
    id: 17,
    title:
      "Bangladesh shaken: Osman Hadi's killing, Tarique Rahman's return",
    authors: "by Umair Pervez Khan",
    date: "January 04, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/bangladesh-shaken-osman-hadis-killing-tarique-rahmans-return",
    image: "/Assets/capsthinkpoint/bangladesh-shaken.jpg",
  },

  {
    id: 18,
    title:
      "Caricature to contrast",
    authors: "by Muhammad Umar",
    date: "January 05, 2026",
    href: "https://www.thenews.pk/print/1390812-caricature-to-contrast",
    image: "/Assets/capsthinkpoint/Caricature.jpg",
  },
  {
    id: 19,
    title:
      "Rethinking Pakistan’s Palm Oil Dependency",
    authors: "Yusra Sarwar",
    date: "January 22, 2026",
    href: "https://dailytimes.com.pk/1439227/rethinking-pakistans-palm-oil-dependency/",
    image: "/Assets/capsthinkpoint/palm-oil.jpeg",
  },
  {
    id: 20,
    title:
      "Is the West facing its Sino-Soviet split moment?",
    authors: "Sardar Bakhsh",
    date: "January 28, 2026",
    href: "https://moderndiplomacy.eu/2026/01/28/is-the-west-facing-its-sino-soviet-split-moment/",
    image: "/Assets/capsthinkpoint/split-moment.jpg",
  },
  {
    id: 21,
    title:
      "China’s call for visible and verifiable actions against the militancy in Afghanistan",
    authors: "",
    date: "January 29, 2026",
    href: "https://www.ia-forum.org/Content/ViewInternalDocument.cfm?ContentID=21281",
    image: "/Assets/capsthinkpoint/china-call.jpeg",
  },
   {
    id: 22,
    title:
      "Why does India want to rename Indus Valley Civilization?",
    authors: "",
    date: "January 29, 2026",
    href: "https://southasiatimes.org/why-does-india-want-to-rename-indus-valley-civilization/",
    image: "/Assets/capsthinkpoint/india-civilization.jpg",
  },
  {
    id: 23,
    title:
      "Islamabad–Astana Axis: Strategic Recalibration in Pakistan–Kazakhstan Ties after Tokayev’s Visit",
    authors: "Dr. Faisal Javaid. ",
    date: "February 07, 2026",
    href: "https://dailytimespk.com/islamabad-astana-axis-strategic-recalibration-in-pakistan-kazakhstan-ties-after-tokayevs-visit/",
    image: "/Assets/capsthinkpoint/astana.webp",
  },
   {
    id: 24,
    title:
      "Trump, Russia & Ukraine peace",
    authors: " Gul i Ayesha Bhatti",
    date: "February 11, 2026",
    href: "https://pakobserver.net/trump-russia-ukraine-peace/",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
  },
  {
    id: 25,
    title:
      "Myth of a Muslim Nato",
    authors: "Muhammad Umar ",
    date: "February 16, 2026",
    href: "https://www.thenews.pk/print/1399325-myth-of-a-muslim-nato",
    image: "/Assets/capsthinkpoint/muslim-nato.webp",
  },
   {
    id: 26,
    title:
      "Ukraine Peace Talks",
    authors: "Dr. Gul-i-Ayesha Bhatti",
    date: "February 18, 2026",
    href: "https://www.geopolitika.ru/en/article/ukraine-peace-talks",
    image: "/Assets/capsthinkpoint/ukeain-peace.jpg",
  },
  {
    id: 27,
    title:
      "Rethinking Pakistan-Korea relationship",
    authors: "Dr. Khuram Iqbal & Dr. Umair Pervez Khan.",
    date: "April 03, 2026",
    href: "https://www.koreapost.com/news/articleView.html?idxno=48047",
    image: "/Assets/capsthinkpoint/pak-korea-relationship.jpeg",
  }, 
  {
    id: 28,
    title:
      "Cybercriminality in the Asia-Pacific: Trends, State Responses, and Pakistan’s Role",
    authors: "Waleed Ahmad",
    date: "Jun 11, 2026",
    href: "/Assets/capsthinkpoint/Cybercriminality in the Asia-Pacific _ Trends, State Responses, and Pakistan’s Role.pdf",
    image: "/Assets/capsthinkpoint/waleed'soped.jpeg",
  }, 
  {
    id: 29,
    title:
      "What the US-Iran deal means for West Asian security and Pakistan",
    authors: "Dr. Khuram Iqbal.",
    date: "Jun 18, 2026",
    href: "https://www.dawn.com/news/2008890",
    image: "/Assets/capsthinkpoint/iran.jpeg",
  }, 
  {
    id: 30,
    title:
      "From Volga to Moscow River ",
    authors: "Dr. Gul-i-Ayesha Bhatti.",
    date: "Jun 30, 2026",
    href: "https://www.nation.com.pk/E-Paper/islamabad/2026-05-30/page-6/detail-6",
    image: "/Assets/capsthinkpoint/the-nation.png",
  }, 
  {
    id: 31,
    title:
      "Iran-US war: Who won the strategic communication battle? ",
    authors: "Dr. Umair Pervez. ",
    date: "July 2, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/iran-us-war-who-won-the-strategic-communication-battle",
    image: "/Assets/capsthinkpoint/gul.png",
  },
   {
    id: 40,
    title: "Beyond the Beautification: Is Islamabad Actually Summit-Ready?",
    authors: "Rida Anwar",
    date: "  September 30, 2026",
    href: "https://stratheia.com/beyond-the-beautification-is-islamabad-actually-summit-ready/",
    image: "/Assets/capsthinkpoint/o.png",
  }, 
   {
    id: 39,
    title: "From Badr to Bilateral: Can the Badr MoU Transform Pakistan–Indonesia Defence Ties?",
    authors: "Rida Anwar",
    date: " November 04, 2026",
    href: "https://strafasia.com/title-from-badr-to-bilateral-can-the-badr-mou-transform-pakistanindonesia-defens-1793599484059",
    image: "/Assets/capsthinkpoint/m.png",
  }, 
    {
    id: 38,
    title: "Shehbaz Moscow mission: Beyond goodwill",
    authors: " Dr. Faisal Javaid.",
    date: " November 29, 2026",
    href: "https://pakobserver.net/shehbaz-moscow-mission-beyond-goodwill/",
    image: "/Assets/capsthinkpoint/n.png",
  },
   {
    id: 42,
    title: "Pakistan's SCO Chairmanship and the Afghan Question: Bridging Security and Connectivity",
    authors: "Dr. Faisal Javaid",
    date: "November 18, 2026",
    href: "https://www.ips.org.pk/pakistans-sco-chairmanship-and-the-afghan-question-bridging-security-and-connectivity/",
    image: "/Assets/capsthinkpoint/ips-logo.png",
  },
   {
    id: 43,
    title: "From Joint Military Drills to Joint Prevention: A New Chapter in Indonesia–Pakistan Ties",
    authors: "Yusra Sarwar",
    date: "December 11, 2026",
    href: "https://moderndiplomacy.eu/2026/12/11/from-joint-military-drills-to-joint-prevention-a-new-chapter-in-indonesia-pakistan-ties/",
    image: "/Assets/capsthinkpoint/capes-logo-card.png",
  },
   {
    id: 44,
    title: "Punished for a payslip",
    authors: "Muhammad Umar",
    date: "December 10, 2026",
    href: "https://www.thenews.pk/print/1453272-punished-for-a-payslip",
    image: "/Assets/capsthinkpoint/punished-for-a-payslip.jpg",
  },
   {
    id: 45,
    title: "Shield, not sword: Pakistan’s high-wire act in Mecca pact",
    authors: "Dr. Umair Pervez Khan",
    date: "December 02, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/shield-not-sword-pakistans-high-wire-act-in-mecca-pact",
    image: "/Assets/capsthinkpoint/shield-not-sword.jpg",
  },
   {
    id: 46,
    title: "Rasht–Astara and Pakistan’s Place on the Shifting Map of Eurasian Transit",
    authors: "Dr. Faisal Javaid",
    date: "November 16, 2026",
    href: "https://crescenter.org/en/post/rasht-astara-and-pakistan-s-place-on-the-shifting-map-of-eurasian-transit",
    image: "/Assets/capsthinkpoint/rasht-astara.jpg",
  },
   {
    id: 47,
    title: "El Niño and Asia’s Food Security!",
    authors: "Hadia Allaudin",
    date: "November 19, 2026",
    href: "https://stratheia.com/el-nino-and-asias-food-security/",
    image: "/Assets/capsthinkpoint/el-nino-food-security.jpg",
  },
   {
    id: 48,
    title: "Pakistan’s SCO chairmanship: From participant to agenda-setter",
    authors: "Dr. Sundas Khizar",
    date: "November 18, 2026",
    href: "https://pakobserver.net/pakistans-sco-chairmanship-from-participant-to-agenda-setter/",
    image: "/Assets/capsthinkpoint/sco-chairmanship-agenda-setter.jpg",
  },
  {
    id: 37,
    title: "A road is not a corridor",
    authors: " Dr. Gul-i-Ayesha Bhatti.  ",
    date: " October 17, 2026",
    href: "https://pakobserver.net/a-road-is-not-a-corridor/ ",
    image: "/Assets/capsthinkpoint/gul.png",
  },
   {
    id: 36,
    title: "The Moscow Test",
    authors: "Dr. Gul-i-Ayesha Bhatti ",
    date: "October 16, 2026",
    href: "https://www.nation.com.pk/16-Oct-2026/moscow-test",
    image: "/Assets/capsthinkpoint/nation.png",
  },
  {
    id: 35,
    title: "Hindutva through memory: Erasing India's mosques",
    authors: "Dr. Umair Pervez Khan. ",
    date: "October 08, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/hindutva-through-memory-erasing-indias-mosques",
    image: "/Assets/capsthinkpoint/club.png",
  },
  {
    id: 34,
    title: "Pakistan Is Now Eurasia's Southern Gateway. Can It Use the Key?",
    authors: "Dr. Gul-i-Ayesha Bhatti. ",
    date: "October 20, 2026",
    href: "https://www.geopolitika.ru/en/article/pakistan-now-eurasias-southern-gateway-can-it-use-key",
    image: "/Assets/capsthinkpoint/point.png",
  },
   {
    id: 33,
    title: "Hindutva through memory: Erasing India's mosques",
    authors: "Dr. Umair Pervez Khan.",
    date: "October 08, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/hindutva-through-memory-erasing-indias-mosques",
    image: "/Assets/capsthinkpoint/think.png",
  },
  {
    id: 32,
    title: "Welcome to club economics",
    authors: "Dr. Gul-i-Ayesha Bhatti.",
    date: "September 22, 2026",
    href: "https://pakobserver.net/welcome-to-club-economics/",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
  },
  {
    id: 34,
    title: "Understanding the CKU Railway: Kyrgyzstan Beyond the Debt Trap Narrative",
    authors: "Amaliya Khairun Nisa",
    date: "August 27, 2026",
    href: "https://moderndiplomacy.eu/2026/08/27/understanding-the-cku-railway-kyrgyzstan-beyond-the-debt-trap-narrative/",
    image: "/Assets/capsthinkpoint/cku-railway.jpg",
  },
  {
    id: 35,
    title: "What Indonesia’s Nickel Export Ban Built Over Time?",
    authors: "Hadia Allaudin",
    date: "August 25, 2026",
    href: "https://stratheia.com/what-indonesias-nickel-export-ban-built-over-time/",
    image: "/Assets/capsthinkpoint/indonesia-nickel.jpg",
  },
  {
    id: 36,
    title: "Beyond the Freight Train: Pakistan’s Eurasian Opportunity",
    authors: "Dr. Faisal Javaid",
    date: "August 25, 2026",
    href: "https://dailytimespk.com/beyond-the-freight-train-pakistans-eurasian-opportunity/",
    image: "/Assets/capsthinkpoint/freight-train.jpeg",
  },
  {
    id: 37,
    title: "Daria Dugina: Remembering a Young Voice of Eurasian Thought",
    authors: "Dr. Gul-i-Ayesha Bhatti",
    date: "August 21, 2026",
    href: "https://dailytimespk.com/daria-dugina-remembering-a-young-voice-of-eurasian-thought/",
    image: "/Assets/capsthinkpoint/Gul-i-Ayesha-Bhatti.webp",
  },
  {
    id: 38,
    title: "Mecca Pact: Warning Only for Those Who Plan to Strike First",
    authors: "Dr. Umair Pervez Khan",
    date: "August 16, 2026",
    href: "https://www.dailysabah.com/opinion/op-ed/mecca-pact-warning-only-for-those-who-plan-to-strike-first",
    image: "/Assets/capsthinkpoint/mecca-pact.jpg",
  },
  {
    id: 39,
    title: "From Corridors to Clusters: CPEC 2.0 and the Next Phase of Industrial and Technological Cooperation",
    authors: "Dr. Sundas Khizar",
    date: "August 15, 2026",
    href: "https://issi.org.pk/wp-content/uploads/2026/08/PIVOT_Magazine_Aug__2026.pdf",
    image: "/Assets/capsthinkpoint/cpec-2.0-corridors-to-clusters.jpg",
  },
  {
    id: 40,
    title: "How Alexander Pushkin and Allama Iqbal Complement Each Other",
    authors: "Myra Saqib",
    date: "July 31, 2026",
    href: "https://www.geopolitika.ru/en/article/how-alexander-pushkin-and-allama-iqbal-complement-each-other",
    image: "/Assets/capsthinkpoint/pushkin-iqbal.jpg",
  },
  {
    id: 41,
    title: "From diplomatic solidarity to practical connectivity",
    authors: "Yusra Sarwar",
    date: "September 16, 2026",
    href: "https://www.pakistantoday.com.pk/2026/09/16/from-diplomatic-solidarity-to-practical-connectivity",
    image: "/Assets/capsthinkpoint/pak-malaysia-connectivity.jpg",
  },


];

// -------------------------------------------------------------
// Component: Publications + News with auto-scroll (styling preserved)
// -------------------------------------------------------------
export default function AnnouncementsParallax() {
  // REFS for auto-scrollers
  const publicationsScrollRef = useRef<HTMLDivElement | null>(null);
  const newsScrollRef = useRef<HTMLDivElement | null>(null);
  const publicationsPausedRef = useRef(false);
  const newsPausedRef = useRef(false);
  const publicationsRaf = useRef<number | null>(null);
  const newsRaf = useRef<number | null>(null);

  const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // NEWS: sort by date (Newest first)
  const newsItems = useMemo(() => getRecentNews(), []);
  const sortedNews = useMemo(() => {
    const arr = newsItems.slice();
    arr.sort((a, b) => {
      const ta = parseDate(a.date)?.getTime() ?? 0;
      const tb = parseDate(b.date)?.getTime() ?? 0;
      return tb - ta; // always newest first
    });
    return arr;
  }, [newsItems]);

  // Publications: sort newest first
  const sortedPublications = useMemo(
    () =>
      [...publications].sort(
        (a, b) =>
          (parseDate(b.date)?.getTime() ?? 0) -
          (parseDate(a.date)?.getTime() ?? 0)
      ),
    []
  );

  // Helpers
  const fmt = (d: string) => {
    const date = parseDate(d);
    if (!date) return d.trim();
    return new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Karachi",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  const safeISOString = (d: string) => parseDate(d)?.toISOString();

  // ---- Auto-scroll: Publications ----
  useEffect(() => {
    const wrap = publicationsScrollRef.current;
    if (!wrap || prefersReducedMotion()) return;
    let last = performance.now();
    const speed = 38; // px/s
    function loop(ts: number) {
      if (!wrap) return;
      const dt = ts - last;
      last = ts;
      if (!publicationsPausedRef.current) {
        wrap.scrollTop += (speed * dt) / 1000;
        if (wrap.scrollTop >= wrap.scrollHeight - wrap.clientHeight - 1) {
          wrap.scrollTop = 0;
        }
      }
      publicationsRaf.current = requestAnimationFrame(loop);
    }
    publicationsRaf.current = requestAnimationFrame(loop);

    const pause = () => (publicationsPausedRef.current = true);
    const resume = () => (publicationsPausedRef.current = false);
    wrap.addEventListener("mouseenter", pause);
    wrap.addEventListener("mouseleave", resume);
    wrap.addEventListener(
      "wheel",
      () => {
        publicationsPausedRef.current = true;
        setTimeout(() => (publicationsPausedRef.current = false), 2500);
      },
      { passive: true }
    );
    return () => {
      if (publicationsRaf.current)
        cancelAnimationFrame(publicationsRaf.current);
      wrap.removeEventListener("mouseenter", pause);
      wrap.removeEventListener("mouseleave", resume);
    };
  }, [sortedPublications]);

  // ---- Auto-scroll: News ----
  useEffect(() => {
    const wrap = newsScrollRef.current;
    if (!wrap || prefersReducedMotion()) return;
    let last = performance.now();
    const speed = 38; // px/s
    function loop(ts: number) {
      if (!wrap) return;
      const dt = ts - last;
      last = ts;
      if (!newsPausedRef.current) {
        wrap.scrollTop += (speed * dt) / 1000;
        if (wrap.scrollTop >= wrap.scrollHeight - wrap.clientHeight - 1) {
          wrap.scrollTop = 0;
        }
      }
      newsRaf.current = requestAnimationFrame(loop);
    }
    newsRaf.current = requestAnimationFrame(loop);

    const pause = () => (newsPausedRef.current = true);
    const resume = () => (newsPausedRef.current = false);
    wrap.addEventListener("mouseenter", pause);
    wrap.addEventListener("mouseleave", resume);
    wrap.addEventListener(
      "wheel",
      () => {
        newsPausedRef.current = true;
        setTimeout(() => (newsPausedRef.current = false), 2500);
      },
      { passive: true }
    );
    return () => {
      if (newsRaf.current) cancelAnimationFrame(newsRaf.current);
      wrap.removeEventListener("mouseenter", pause);
      wrap.removeEventListener("mouseleave", resume);
    };
  }, [sortedNews]);

  return (
    <section
      aria-labelledby="announcements-heading"
      className="py-24 bg-gradient-to-b from-[var(--color-brand-50)] via-white to-[var(--grey-50)]"
    >
      <div className="px-4 sm:px-6 lg:px-8 mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Publications */}
        <aside className="md:pl-8">
          <h3 className="text-3xl font-semibold tracking-tight">
            Think Points
          </h3>

          <div className="p-5 card bg-white/90 ring-1 ring-neutral-200/60 mt-12">
            <div
              ref={publicationsScrollRef}
              className="relative max-h-[520px] overflow-y-auto ann-scroll pr-1"
              aria-label="Publications auto scroller"
            >
              <ul className="space-y-3 ann-news">
                {sortedPublications.map((n, idx) => {
                  const hasImg =
                    typeof n.image === "string" && n.image.length > 0;
                  return (
                    <li key={`${n.id}-${idx}`} className="group/news">
                      <article className="relative rounded-md border border-neutral-200/70 bg-white px-4 py-3">
                        {/* IMAGE: clickable + fixed height wrapper */}
                        {typeof n.image === "string" && n.image.length > 0 && (
                          <div className="mb-3 overflow-hidden rounded-md relative h-28 sm:h-32">
                            {n.href ? (
                              <a
                                href={n.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open: ${n.title}`}
                                className="relative block h-full w-full"
                              >
                                <Image
                                  src={n.image}
                                  alt={n.title}
                                  fill
                                  className="object-cover transition-transform duration-300 group-hover/news:scale-[1.02]"
                                  sizes="(max-width: 768px) 100vw, 700px"
                                />
                              </a>
                            ) : (
                              <Image
                                src={n.image}
                                alt={n.title}
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 700px"
                              />
                            )}
                          </div>
                        )}

                        {/* Title */}
                        <h4 className="text-[13px] font-semibold leading-snug mb-1 line-clamp-2">
                          {n.href ? (
                            <a
                              href={n.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="focus:outline-none focus-visible:ring-2 ring-[var(--color-brand-600)] rounded-sm"
                            >
                              {n.title}
                            </a>
                          ) : (
                            n.title
                          )}
                        </h4>

                        {/* Author */}
                        <p className="text-[11px] text-neutral-600 mb-1">
                          {n.authors}
                        </p>

                        {/* Date */}
                        <div className="mt-1 flex justify-end">
                          <time
                            className="text-[11px] text-neutral-500"
                            dateTime={safeISOString(n.date)}
                            title={safeISOString(n.date)}
                          >
                            {fmt(n.date)}
                          </time>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>

              <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent" />
            </div>
          </div>
        </aside>

        {/* News Updates */}
        <aside className="md:pl-8">
          <h3 className="text-3xl font-semibold tracking-tight">
            News Updates
          </h3>

          <div className="p-5 card bg-white/90 ring-1 ring-neutral-200/60 mt-12">
            <div
              ref={newsScrollRef}
              className="relative max-h-[520px] overflow-y-auto ann-scroll pr-1"
              aria-label="News auto scroller"
            >
              <ul className="space-y-3 ann-news">
                {sortedNews.map((n, idx) => {
                  const img =
                    (n as any).image ||
                    (n as any).cover ||
                    (n as any).img ||
                    (n as any).thumbnail ||
                    "";
                  const hasImg = typeof img === "string" && img.length > 0;
                  return (
                    <li key={`${n.id}-${idx}`} className="group/news">
                      <article className="relative rounded-md border border-neutral-200/70 bg-white px-4 py-3">
                        {hasImg && (
                          <div className="mb-3 overflow-hidden rounded-md relative h-40">
                            <Image
                              src={img}
                              alt={n.title}
                              fill
                              className="object-cover"
                              loading="lazy"
                              sizes="(max-width: 768px) 100vw, 50vw"
                            />
                          </div>
                        )}

          <h4 className="text-[13px] font-semibold leading-snug mb-1 line-clamp-2">
  {n.href ? (
    <Link
      prefetch={false}
      href={n.href}
      className="focus:outline-none focus-visible:ring-2 ring-[var(--color-brand-600)] rounded-sm"
    >
      {n.title}
    </Link>
  ) : (
    n.title
  )}
</h4>



                        <div className="mt-1 flex justify-end">
                          <time
                            className="text-[11px] text-neutral-500"
                            dateTime={n.date}
                          >
                            {n.date}
                          </time>
                        </div>
                      </article>
                    </li>
                  );
                })}
              </ul>

              <div className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-white to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white to-transparent" />
            </div>
          </div>
        </aside>
      </div>

      <style jsx>{`
        .ann-scroll {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .ann-scroll::-webkit-scrollbar {
          display: none;
        }
        .ann-news {
          position: relative;
        }
        .ann-news > li {
          opacity: 0;
          transform: translateY(12px);
          animation: news-in 0.5s forwards;
        }
        .ann-news > li:nth-child(1) {
          animation-delay: 0.05s;
        }
        .ann-news > li:nth-child(2) {
          animation-delay: 0.1s;
        }
        .ann-news > li:nth-child(3) {
          animation-delay: 0.15s;
        }
        .ann-news > li:nth-child(4) {
          animation-delay: 0.2s;
        }
        .ann-news > li:nth-child(5) {
          animation-delay: 0.25s;
        }
        @keyframes news-in {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .ann-init {
          transform: translateY(16px);
        }
        .ann-visible {
          opacity: 1 !important;
          transform: translateY(0) !important;
          transition: transform 0.4s cubic-bezier(0.4, 0.8, 0.3, 1),
            opacity 0.35s ease;
        }
        [data-ann-card] {
          will-change: opacity, transform;
        }
        [data-ann-card].is-dim {
          opacity: 0.45;
          filter: blur(0.5px);
        }
        [data-ann-card].is-active {
          opacity: 1 !important;
          filter: none;
          box-shadow: 0 6px 18px -4px rgba(0, 0, 0, 0.12);
          transform: translateY(0) scale(1.015);
        }
        [data-ann-card].is-active h3 {
          text-decoration: underline;
          text-decoration-color: rgba(0, 0, 0, 0.12);
          text-underline-offset: 3px;
        }

        @media (prefers-reduced-motion: reduce) {
          [data-ann-card] {
            transform: none !important;
            opacity: 1 !important;
            filter: none !important;
          }
        }
      `}</style>
    </section>
  );
}

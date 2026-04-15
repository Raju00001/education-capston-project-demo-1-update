/* ═══════════════════════════════════════
   PLAY AND LEARN — script.js
   Complete working logic
═══════════════════════════════════════ */

// ─── DATA ───────────────────────────────────────────────────────────────────

const SUBJECTS = {
  bio1:  { name: 'জীববিজ্ঞান ১ম পত্র',    chapters: ['কোষ ও এর গঠন','কোষ বিভাজন','কোষ রসায়ন','অণুজীব','শৈবাল ও ছত্রাক','ব্রায়োফাইটা ও টেরিডোফাইটা','নগ্নবীজী ও আবৃতবীজী','টিস্যু ও টিস্যুতন্ত্র','উদ্ভিদ শারীরতত্ত্ব','উদ্ভিদ প্রজনন','জীবপ্রযুক্তি','জীবের পরিবেশ'] },
  bio2:  { name: 'জীববিজ্ঞান ২য় পত্র',    chapters: ['প্রাণীর বিভিন্নতা ও শ্রেণিবিন্যাস','প্রাণীর পরিচিতি','পরিপাক ও শোষণ','রক্ত ও সঞ্চালন','শ্বাসক্রিয়া ও শ্বসন','বর্জ্য ও নিষ্কাশন','চলন ও অঙ্গচালনা','সমন্বয় ও নিয়ন্ত্রণ','মানব জীবনের ধারাবাহিকতা','মানবদেহের প্রতিরক্ষা','জিনতত্ত্ব ও বিবর্তন','প্রাণীর আচরণ'] },
  phy1:  { name: 'পদার্থবিজ্ঞান ১ম পত্র',    chapters: ['ভৌত জগত ও পরিমাপ','ভেক্টর','গতিবিদ্যা','নিউটনীয় বলবিদ্যা','কাজ, শক্তি ও ক্ষমতা','মহাকর্ষ ও অভিকর্ষ','পদার্থের গাঠনিক ধর্ম','পর্যাবৃত্ত গতি','তরঙ্গ','আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব'] },
  phy2:  { name: 'পদার্থবিজ্ঞান ২য় পত্র',    chapters: ['তাপগতিবিদ্যা','স্থির তড়িৎ','চল তড়িৎ','তড়িৎ প্রবাহের চৌম্বক ক্রিয়া','তাড়িতচৌম্বক আবেশ','জ্যামিতিক আলোকবিজ্ঞান','ভৌত আলোকবিজ্ঞান','আধুনিক পদার্থবিজ্ঞানের সূচনা','পরমাণুর মডেল','সেমিকন্ডাক্টর ও ইলেকট্রনিক্স','জ্যোতির্বিজ্ঞান'] },
  chem1: { name: 'রসায়ন ১ম পত্র',  chapters: ['ল্যাবরেটরির নিরাপদ ব্যবহার','গুণগত রসায়ন','মৌলের পর্যাবৃত্ত ধর্ম ও রাসায়নিক বন্ধন','রাসায়নিক পরিবর্তন','কর্মমুখী রসায়ন'] },
  chem2: { name: 'রসায়ন ২য় পত্র',  chapters: ['পরিবেশ রসায়ন','জৈব রসায়ন','পরিমাণগত রসায়ন','তড়িৎ রসায়ন','অর্থনৈতিক রসায়ন'] },
  math1: { name: 'উচ্চতর গণিত ১ম পত্র',chapters: ['ম্যাট্রিক্স ও নির্ণায়ক','ভেক্টর','সরলরেখা','বৃত্ত','বিন্যাস ও সমাবেশ','ত্রিকোণমিতিক অনুপাত','সংযুক্ত কোণ','ফাংশন ও ফাংশনের লেখচিত্র','অন্তরীকরণ','যোগজীকরণ'] },
  math2: { name: 'উচ্চতর গণিত ২য় পত্র',chapters: ['বাস্তব সংখ্যা ও অসমতা','যোগাশ্রয়ী প্রোগ্রামিং','জটিল সংখ্যা','বহুপদী ও বহুপদী সমীকরণ','দ্বিপদী বিস্তৃতি','কনিক','বিপরীত ত্রিকোণমিতিক ফাংশন','স্থিতিবিদ্যা','সমতলে বস্তুকণার গতি','বিস্তার পরিমাপ ও সম্ভাবনা'] },
  eng:   { name: 'ইংরেজি ২য় পত্র',    chapters: ['Grammar Basics','Parts of Speech','Tense & Voice','Narration','Transformation','Sentence Correction','Composition'] },
  ict:   { name: 'আইসিটি',                  chapters: ['তথ্য ও যোগাযোগ প্রযুক্তি','কমিউনিকেশন সিস্টেমস','সংখ্যা পদ্ধতি ও ডিজিটাল লজিক','ওয়েব ডিজাইন পরিচিতি ও এইচটিএমএল','প্রোগ্রামিং ভাষা','ডেটাবেস ম্যানেজমেন্ট সিস্টেম'] }
};

const QUESTIONS_BY_SUBJECT = {
  bio1: {
    mcq: [
      { q: 'মাইটোসিসের কোন পর্যায়ে ক্রোমোজোম সবচেয়ে স্পষ্টভাবে দেখা যায়?', opts:['প্রোফেজ','মেটাফেজ','অ্যানাফেজ','টেলোফেজ'], ans:1, tags:['BUET 2022','DMCH 2021'], badge:'⭐ বেশি গুরুত্বপূর্ণ' },
      { q: 'মিয়োসিসের কোন উপ-পর্যায়ে ক্রসিং ওভার ঘটে?', opts:['লেপ্টোটিন','জাইগোটিন','প্যাকাইটিন','ডিপ্লোটিন'], ans:2, tags:['DU 2023','SUST 2022'] },
      { q: 'কোষ চক্রের S-পর্যায়ে নিচের কোনটি ঘটে?', opts:['কোষের বৃদ্ধি','ডিএনএ প্রতিলিপিকরণ','সাইটোকাইনেসিস','নিউক্লিয়াসের বিভাজন'], ans:1, tags:['BUET 2021','KUET 2023'], badge:'⭐ খুব গুরুত্বপূর্ণ' },
      { q: 'ক্লোরোফিল ক্লোরোপ্লাস্টের কোন অংশে অবস্থিত?', opts:['স্ট্রোমা','থাইলাকয়েড মেমব্রেন','বহিরাবরণ','ম্যাট্রিক্স'], ans:1, tags:['DU 2022'], badge:'⭐ গুরুত্বপূর্ণ' },
      { q: 'কোন অঙ্গাণুকে কোষের পাওয়ারহাউস (Powerhouse) বলা হয়?', opts:['রাইবোজোম','গলগি বডি','মাইটোকন্ড্রিয়া','নিউক্লিয়াস'], ans:2, tags:['BUET 2023'] },
    ],
    cq: [
      { stem: 'একটি উদ্ভিদের মূলের শীর্ষ কোষগুলো মাইক্রোস্কোপের নিচে রাখা হলো এবং বিভিন্ন পর্যায়ে বিভাজন পর্যবেক্ষণ করা হলো।', board: 'ঢাকা বোর্ড ২০২৩',
        parts: ['(ক) মাইটোসিস কী? (১ নম্বর)', '(খ) প্রোফেজ পর্যায়ে ক্রোমোজোমে কী কী পরিবর্তন ঘটে? (২ নম্বর)', '(গ) চিত্রসহ মেটাফেজ পর্যায় বর্ণনা করো। (৩ নম্বর)', '(ঘ) জীবদেহে মাইটোসিস ও মিয়োসিসের গুরুত্ব তুলনামূলক আলোচনা করো। (৪ নম্বর)'] },
    ],
    board: [
      { board:'ঢাকা', year:'২০২৩', type:'MCQ+CQ', topic:'মিয়োসিস, ক্রসিং ওভার' },
      { board:'চট্টগ্রাম', year:'২০২৩', type:'MCQ+CQ', topic:'মাইটোসিস, কোষ চক্র' },
      { board:'রাজশাহী', year:'২০২২', type:'MCQ+CQ', topic:'প্রোফেজ, মেটাফেজ' },
      { board:'কুমিল্লা', year:'২০২২', type:'MCQ+CQ', topic:'মিয়োসিস ১ ও ২' },
    ],
    uni: [
      { uni:'BUET', years:['2022','2021'], count:8, topics:'মেটাফেজ, ডিএনএ' },
      { uni:'DU', years:['2023','2022'], count:11, topics:'মিয়োসিস' },
      { uni:'Dhaka Medical', years:['2023'], count:6, topics:'মাইটোসিস' },
      { uni:'KUET', years:['2023'], count:5, topics:'প্রোফেজ' },
    ]
  },
  phy1: {
    mcq: [
      { q: 'একটি বস্তু সুষম বৃত্তাকার গতিতে চলছে। এর ত্বরণের দিক কোন বরাবর হবে?', opts:['স্পর্শক বরাবর','ব্যাসার্ধ বরাবর বাইরের দিকে','ব্যাসার্ধ বরাবর ভেতরের দিকে','৪৫° কোণে'], ans:2, tags:['BUET 2023'], badge:'⭐ খুব গুরুত্বপূর্ণ' },
      { q: 'বলের এসআই (SI) একক কী?', opts:['ডাইন','নিউটন','জুল','প্যাসকেল'], ans:1, tags:['DU 2022'] },
      { q: 'নিচের কোনটি স্কেলার রাশি?', opts:['বেগ','বল','দ্রুতি','সরণ'], ans:2, tags:['BUET 2022','KUET 2022'] },
      { q: 'পৃথিবীর পৃষ্ঠ থেকে মুক্তিবেগ কত (প্রায়)?', opts:['৭.৯ কিমি/সে','১১.২ কিমি/সে','৩.০ কিমি/সে','৫.০ কিমি/সে'], ans:1, tags:['BUET 2021'], badge:'⭐ গুরুত্বপূর্ণ' },
    ],
    cq: [
      { stem: 'একটি বলকে ভবনের ছাদ থেকে ২০ মি/সে আদিবেগে খাড়া উপরের দিকে নিক্ষেপ করা হলো।', board: 'রাজশাহী বোর্ড ২০২৩',
        parts: ['(ক) প্রাস কী? (১ নম্বর)', '(খ) বলটির সর্বোচ্চ উচ্চতা নির্ণয় করো। (২ নম্বর)', '(গ) বলটি শুরুর স্থানে ফিরে আসার সময় নির্ণয় করো। (৩ নম্বর)', '(ঘ) বলটির শক্তির রূপান্তর বিশ্লেষণ করো। (৪ নম্বর)'] }
    ],
    board: [
      { board:'রাজশাহী', year:'২০২৩', type:'MCQ+CQ', topic:'প্রাসের গতি' },
      { board:'ঢাকা', year:'২০২২', type:'MCQ+CQ', topic:'বৃত্তাকার গতি' },
    ],
    uni: [
      { uni:'BUET', years:['2023','2022'], count:12, topics:'গতিবিদ্যা, পর্যায়বৃত্ত গতি' },
      { uni:'DU', years:['2022'], count:7, topics:'তরঙ্গ, মহাকর্ষ' },
    ]
  },
  chem1: {
    mcq: [
      { q: 'কোন মৌলটির তড়িৎ ঋণাত্মকতা সবচেয়ে বেশি?', opts:['অক্সিজেন','ক্লোরিন','নাইট্রোজেন','ফ্লোরিন'], ans:3, tags:['BUET 2022'], badge:'⭐ খুব গুরুত্বপূর্ণ' },
      { q: 'পানির অণুর আকৃতি কেমন?', opts:['সরলরৈখিক','চতুষ্তলকীয়','V-আকৃতির (বাঁকানো)','সমতলীয় ত্রিভুজাকার'], ans:2, tags:['DU 2023'] },
      { q: '২৫°C তাপমাত্রায় বিশুদ্ধ পানির pH কত?', opts:['০','৭','১৪','১০'], ans:1, tags:['KUET 2022'] },
    ],
    cq: [
      { stem: 'অ্যাসিটিক এসিড এবং সোডিয়াম অ্যাসিটেট মিশ্রিত করে একটি বাফার দ্রবণ তৈরি করা হলো।', board: 'কুমিল্লা বোর্ড ২০২৩',
        parts: ['(ক) বাফার দ্রবণ কী? (১ নম্বর)', '(খ) উদ্দীপকের দ্রবণের বাফার ক্রিয়া ব্যাখ্যা করো। (২ নম্বর)', '(গ) বাফারটির pH গণনা করো। (৩ নম্বর)', '(ঘ) মানবদেহে বাফার হিসেবে রক্তের গুরুত্ব আলোচনা করো। (৪ নম্বর)'] }
    ],
    board: [
      { board:'ঢাকা', year:'২০২৩', type:'MCQ+CQ', topic:'অম্ল-ক্ষার, pH' },
      { board:'সিলেট', year:'২০২২', type:'MCQ+CQ', topic:'বন্ধন, আকৃতি' },
    ],
    uni: [
      { uni:'BUET', years:['2023'], count:9, topics:'তড়িৎ ঋণাত্মকতা, বন্ধন' },
      { uni:'Dhaka Medical', years:['2022'], count:6, topics:'pH, বাফার' },
    ]
  }
};

// Default to bio1 data for subjects we haven't fully defined
Object.keys(SUBJECTS).forEach(k => {
  if (!QUESTIONS_BY_SUBJECT[k]) {
    QUESTIONS_BY_SUBJECT[k] = JSON.parse(JSON.stringify(QUESTIONS_BY_SUBJECT.bio1));
  }
});

// Battle web questions by subject
const WEB_QUESTIONS = {
  bio1: [
    { q:'কোষ চক্রে S-পর্যায়ের পরে কোন পর্যায় আসে?', opts:['G1','G2','M পর্যায়','G0'], ans:1 },
    { q:'মাইটোকন্ড্রিয়ার প্রধান কাজ কী?', opts:['প্রোটিন সংশ্লেষণ','এটিপি উৎপাদন','ডিএনএ সংরক্ষণ','কোষ বিভাজন'], ans:1 },
    { q:'রেপ্লিকেশনের সময় কোন এনজাইম ডিএনএ-এর প্যাঁচ খোলে?', opts:['লাইগেজ','হেলিকেজ','পলিমারেজ','প্রাইমেজ'], ans:1 },
    { q:'মিয়োসিসে ক্রসিং ওভার কাদের মধ্যে ঘটে?', opts:['সিস্টার ক্রোমাটিড','নন-সিস্টার ক্রোমাটিড','ক্রোমোজোম','সেন্ট্রোমিয়ার'], ans:1 },
    { q:'রাইবোজোম কী দিয়ে গঠিত?', opts:['ডিএনএ + প্রোটিন','আরএনএ + প্রোটিন','লিপিড + প্রোটিন','ডিএনএ + আরএনএ'], ans:1 },
    { q:'কোন কোষীয় অঙ্গাণুর নিজস্ব ডিএনএ আছে?', opts:['রাইবোজোম','গলগি বডি','মাইটোকন্ড্রিয়া','লাইসোজোম'], ans:2 },
    { q:'উদ্ভিদ যে প্রক্রিয়ায় খাদ্য তৈরি করে তাকে কী বলে?', opts:['শ্বসন','গাজন','সালোকসংশ্লেষণ','পরিপাক'], ans:2 },
    { q:'স্বাভাবিক মানুষের সোমাটিক কোষে কতগুলো ক্রোমোজোম থাকে?', opts:['২৩','৪৪','৪৬','৪৮'], ans:2 },
    { q:'পরিণত অবস্থায় কোন রক্তকণিকায় নিউক্লিয়াস থাকে না?', opts:['শ্বেত রক্তকণিকা','লোহিত রক্তকণিকা','অণুচক্রিকা','লিম্ফোসাইট'], ans:1 },
    { q:'বংশগতির মৌলিক একক কী?', opts:['ক্রোমোজোম','ডিএনএ','জিন','প্রোটিন'], ans:2 },
  ],
  phy1: [
    { q:'নিচের কোনটি ভেক্টর রাশি নয়?', opts:['বল','বেগ','দ্রুতি','সরণ'], ans:2 },
    { q:'নিউটনের ২য় সূত্র: F = ?', opts:['mv','ma','m/a','v/t'], ans:1 },
    { q:'ক্ষমতার একক কী?', opts:['জুল','নিউটন','ওয়াট','প্যাসকেল'], ans:2 },
    { q:'পৃথিবী থেকে মুক্তিবেগ প্রায় কত?', opts:['৭.৯ কিমি/সে','১১.২ কিমি/সে','৫ কিমি/সে','৩ কিমি/সে'], ans:1 },
    { q:'সরল ছন্দিত স্পন্দনে (SHM) ত্বরণ সর্বোচ্চ কোথায় হয়?', opts:['সাম্যাবস্থানে','প্রান্তিক অবস্থানে','মধ্যবিন্দুতে','ভারসাম্য বিন্দুতে'], ans:1 },
    { q:'শব্দ কোনটির মধ্য দিয়ে চলাচল করতে পারে না?', opts:['বাতাস','পানি','ইস্পাত','শূন্যস্থান'], ans:3 },
    { q:'শূন্যস্থানে আলোর বেগ কত?', opts:['৩×১০⁸ মি/সে','৩×১০⁶ মি/সে','৩×১০¹⁰ মি/সে','৩×১০⁴ মি/সে'], ans:0 },
    { q:'ভরবেগ = ?', opts:['ma','mv','Ft','½mv²'], ans:1 },
    { q:'কোন তরঙ্গের চলাচলের জন্য মাধ্যম প্রয়োজন?', opts:['আলো','রেডিও','শব্দ','এক্স-রে'], ans:2 },
    { q:'কৃতকাজ = বল × ?', opts:['সময়','ভর','সরণ','বেগ'], ans:2 },
  ],
  default: [
    { q:'প্রথম কম্পিউটার প্রোগ্রামার কে?', opts:['অ্যালান টুরিং','অ্যাডা লাভলেস','চার্লস ব্যাবেজ','জন ফন নিউম্যান'], ans:1 },
    { q:'CPU-এর পূর্ণরূপ কী?', opts:['সেন্ট্রাল প্রসেসিং ইউনিট','কম্পিউটার প্রসেসিং ইউনিট','কন্ট্রোল প্রোগ্রাম ইউনিট','কোর প্রসেসিং ইউনিট'], ans:0 },
    { q:'সব ভাষার মা বলা হয় কোন ভাষাকে?', opts:['FORTRAN','BASIC','Assembly','C'], ans:3 },
    { q:'HTTP-এর পূর্ণরূপ কী?', opts:['হাইপারটেক্সট ট্রান্সফার প্রোটোকল','হাই টেক ট্রান্সফার প্রোটোকল','হাইপারটেক্সট ট্রান্সমিশন প্রোটোকল','হাই ট্রান্সফার টেক্সট প্রোটোকল'], ans:0 },
    { q:'বাইনারি ১০১০ এর ডেসিমাল মান কত?', opts:['৮','১০','১২','১৪'], ans:1 },
    { q:'এক বাইট কত বিটের সমান?', opts:['৪','৬','৮','১৬'], ans:2 },
    { q:'RAM এক ধরনের:', opts:['স্থায়ী মেমোরি','ইনপুট ডিভাইস','অস্থায়ী মেমোরি','আউটপুট ডিভাইস'], ans:2 },
    { q:'নিচের কোনটি অপারেটিং সিস্টেম নয়?', opts:['লিনাক্স','উইন্ডোজ','অ্যান্ড্রয়েড','ফটোশপ'], ans:3 },
    { q:'Wi-Fi-এর পূর্ণরূপ কী?', opts:['ওয়্যারলেস ফিডেলিটি','ওয়াইড ফিডেলিটি','ওয়্যারলেস ফ্রিকোয়েন্সি','ওয়্যার-ফ্রি ইন্টারনেট'], ans:0 },
    { q:'ইমেইলের জন্য কোন প্রোটোকল ব্যবহৃত হয়?', opts:['FTP','HTTP','SMTP','TCP'], ans:2 },
  ]
};

// Leaderboard data
const LB_DATA = [
  { name:'রিয়াজ করিম',     initials:'রি', college:'নটর ডেম কলেজ',         won:42, acc:'৮৮%', pts:2840, bg:'var(--ps)', color:'var(--p)' },
  { name:'সিফাত হোসেন',  initials:'সি', college:'রাজশাহী কলেজ',   won:38, acc:'৮৫%', pts:2610, bg:'#EFF6FF', color:'#1D4ED8' },
  { name:'নাফিসা আক্তার',   initials:'না', college:'ভিকারুননিসা নূন',   won:35, acc:'৮২%', pts:2450, bg:'#FEF2F2', color:'#B91C1C' },
  { name:'তামিম হাসান',   initials:'তা', college:'ঢাকা কলেজ',      won:31, acc:'৭৯%', pts:2280, bg:'#FFF7ED', color:'#C2410C' },
  { name:'মাহি ইসলাম',    initials:'মা', college:'চট্টগ্রাম কলেজ',  won:29, acc:'৭৭%', pts:2130, bg:'#F5F3FF', color:'#6D28D9' },
  { name:'ফারিয়া আলম',     initials:'ফা', college:'হলি ক্রস কলেজ',  won:27, acc:'৭৬%', pts:1980, bg:'#ECFDF5', color:'#065F46' },
  { name:'সাদ রহমান',    initials:'সা', college:'আদমজী ক্যান্টনমেন্ট',  won:25, acc:'৭৪%', pts:1920, bg:'#FDF4FF', color:'#7E22CE' },
  { name:'রাইসা বেগম',    initials:'রা', college:'সরকারি সিটি কলেজ',  won:24, acc:'৭৩%', pts:1860, bg:'#FFF1F2', color:'#BE123C' },
  { name:'নিলুফার খানম', initials:'নি', college:'ক্যান্টনমেন্ট কলেজ',  won:22, acc:'৭২%', pts:1750, bg:'#F0FDF4', color:'#166534' },
  { name:'আরিফ খান',      initials:'আ', college:'বিএএফ শাহীন কলেজ', won:20, acc:'৭১%', pts:1680, bg:'#FFFBEB', color:'#B45309' },
];

const ROADMAP_DATA = {
  bio1: {
    chapters: ['কোষ ও এর গঠন','কোষ বিভাজন','জীনতত্ত্ব ও বিবর্তন','সালোকসংশ্লেষণ','শ্বসন'],
    videos: {
      'কোষ ও এর গঠন': [
        { title:'কোষের গঠন সম্পূর্ণ লেকচার — এইচএসসি', channel:'10 Minute School', dur:'৪২ মিনিট', status:'done', url:'https://youtube.com' },
        { title:'প্রোক্যারিওটিক বনাম ইউক্যারিওটিক কোষ', channel:'Udvash', dur:'২৮ মিনিট', status:'active', url:'https://youtube.com' },
        { title:'কোষীয় অঙ্গাণু বিস্তারিত', channel:'TenMS Biology', dur:'৫৫ মিনিট', status:'todo', url:'https://youtube.com' },
      ],
      'কোষ বিভাজন': [
        { title:'মাইটোসিস ধাপে ধাপে', channel:'10 Minute School', dur:'৩৮ মিনিট', status:'done', url:'https://youtube.com' },
        { title:'মিয়োসিস ও ক্রসিং ওভার', channel:'Uddokta Learning', dur:'৪৫ মিনিট', status:'todo', url:'https://youtube.com' },
      ]
    }
  },
  phy1: {
    chapters: ['ভৌত জগৎ','ভেক্টর','গতিবিদ্যা','নিউটনীয় বলবিদ্যা','কাজ, শক্তি ও ক্ষমতা'],
    videos: {
      'ভেক্টর': [
        { title:'ভেক্টর যোগ ও উপাংশ', channel:'10 Minute School', dur:'৩৫ মিনিট', status:'done', url:'https://youtube.com' },
        { title:'স্কেলার বনাম ভেক্টর — ফুল ক্লাস', channel:'Udvash Physics', dur:'৪০ মিনিট', status:'todo', url:'https://youtube.com' },
      ],
      'গতিবিদ্যা': [
        { title:'গতির সমীকরণ সমূহ', channel:'10 Minute School', dur:'৪৮ মিনিট', status:'todo', url:'https://youtube.com' },
      ]
    }
  }
};
Object.keys(SUBJECTS).forEach(k => {
  if (!ROADMAP_DATA[k]) {
    ROADMAP_DATA[k] = {
      chapters: SUBJECTS[k].chapters.slice(0,5),
      videos: {}
    };
  }
});

// ─── STATE ──────────────────────────────────────────────────────────────────
let currentSubject = 'bio1';
let currentChapter = 0;
let currentTab     = 'mcq';
let currentRM      = 'bio1';
let currentRMChap  = null;
let weekOffset     = 0;
let studyLog       = {};
let battleMode     = 'custom';
let p1score        = 0, p2score = 0;
let customData     = {};
let webQList       = [], webQIdx = 0, webTurn = 1;
let battleTimer    = null;
let battleTimerSec = 30;

// ─── NAVIGATION ─────────────────────────────────────────────────────────────
function showHome(btn) {
  hideAll();
  document.getElementById('home-sec').style.display = 'block';
  // Subject bar should always stay visible as requested
  setNavActive('nb-home');
  animateCounters();
}

function showSection(id, btn) {
  hideAll();
  const el = document.getElementById('sec-' + id);
  if (el) { el.style.display = ''; el.classList.add('active'); }
  if (btn) setNavActive(btn.id || 'nb-' + id);
  if (id === 'questions')   initQuestions();
  if (id === 'leaderboard') renderLeaderboard();
  if (id === 'roadmap')     initRoadmap();
  if (id === 'profile')     { renderHeatGrid(); renderWeekChart(); renderSaBars(); }
  if (id === 'battle')      resetBattle();
}

function hideAll() {
  document.getElementById('home-sec').style.display = 'none';
  document.querySelectorAll('.page-sec').forEach(s => { s.style.display = 'none'; s.classList.remove('active'); });
}

function setNavActive(id) {
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const el = document.getElementById(id);
  if (el) el.classList.add('active');
}

function toggleMob() {
  document.getElementById('mob-nav').classList.toggle('open');
}
function closeMob() {
  document.getElementById('mob-nav').classList.remove('open');
}
function toggleSb() {
  document.getElementById('qsidebar').classList.toggle('open');
}
function toggleTheme() {
  const html = document.documentElement;
  const dark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', dark ? 'light' : 'dark');
  document.getElementById('theme-icon').className = dark ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
}

// ─── QUESTION BANK ───────────────────────────────────────────────────────────
function initQuestions() {
  renderChapterList();
  renderQuestionContent();
}

function selectSubject(btn, key) {
  currentSubject = key;
  currentChapter = 0;
  currentTab = 'mcq';
  document.querySelectorAll('.sbar-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.getElementById('sb-subj-name').textContent = SUBJECTS[key].name;
  
  // If clicked from Homepage (or any other page), automatically route to the Questions Bank
  if (!document.getElementById('sec-questions').classList.contains('active')) {
    showSection('questions', document.getElementById('nb-questions'));
    document.querySelectorAll('.sbar-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  
  renderChapterList();
  renderQuestionContent();
}

function renderChapterList() {
  const subj = SUBJECTS[currentSubject];
  const list = document.getElementById('chapter-list');
  list.innerHTML = '';
  subj.chapters.forEach((ch, i) => {
    const el = document.createElement('div');
    el.className = 'sb-item' + (i === currentChapter ? ' active' : '');
    el.innerHTML = `<span class="ch-n">${String(i+1).padStart(2,'0')}</span>${ch}`;
    el.onclick = () => { currentChapter = i; renderChapterList(); renderQuestionContent(); };
    list.appendChild(el);
  });
}

function renderQuestionContent() {
  const subj = SUBJECTS[currentSubject];
  const chap = subj.chapters[currentChapter];
  const data = QUESTIONS_BY_SUBJECT[currentSubject] || QUESTIONS_BY_SUBJECT.bio1;

  document.getElementById('ctb-subj').textContent = subj.name;
  document.getElementById('ctb-chap').textContent = chap;
  document.getElementById('ch-num').textContent   = 'অধ্যায় ' + String(currentChapter+1).padStart(2,'0');
  document.getElementById('ch-title').textContent  = chap;
  document.getElementById('ch-sub').textContent    = `${chap} থেকে গুরুত্বপূর্ণ টপিক — HSC ও বিশ্ববিদ্যালয় ভর্তির জন্য।`;

  const mcqs = data.mcq || [];
  const cqs  = data.cq  || [];
  document.getElementById('mcq-count').textContent = `(${mcqs.length * (currentChapter+1)})`;
  document.getElementById('cq-count').textContent  = `(${cqs.length})`;
  const done = Math.floor(mcqs.length * 0.45);
  const total = mcqs.length * 3;
  const pct   = Math.round(done/total*100);
  document.getElementById('prog-fill').style.width = pct + '%';
  document.getElementById('prog-pct').textContent  = pct + '% সম্পন্ন';
  document.getElementById('prog-cnt').textContent  = `${done} / ${total} প্রশ্ন`;

  // MCQ
  const mcqContainer = document.getElementById('mcq-container');
  mcqContainer.innerHTML = '';
  mcqs.forEach((q, qi) => {
    const card = document.createElement('div');
    card.className = 'q-card';
    const tags = (q.tags||[]).map((t,i) => `<span class="qy ${i===1?'med':''}">${t}</span>`).join('');
    const badge = q.badge ? `<span class="qbadge">${q.badge}</span>` : '';
    const opts = q.opts.map((o, oi) => {
      const letters = ['ক','খ','গ','ঘ'];
      return `<div class="q-opt" onclick="selOpt(this, ${oi === q.ans ? "'correct'" : "'wrong'"}, this.closest('.q-card'))">
        <span class="ol">${letters[oi]}</span>${o}</div>`;
    }).join('');
    card.innerHTML = `
      <div class="q-head"><div class="q-num">${qi+1}</div><div class="q-txt">${q.q}</div></div>
      <div class="q-meta">${tags}${badge}</div>
      <div class="q-opts">${opts}</div>
      <button class="ans-btn" onclick="revAns(this, '${['ক','খ','গ','ঘ'][q.ans]} — ${q.opts[q.ans]}')">উত্তর দেখো</button>`;
    mcqContainer.appendChild(card);
  });

  // CQ
  const cqContainer = document.getElementById('cq-container');
  cqContainer.innerHTML = '';
  cqs.forEach((cq, ci) => {
    const parts = cq.parts.map(p => `<div class="cq-part"><strong>${p.split(')')[0]})</strong>${p.split(')').slice(1).join(')')}</div>`).join('');
    cqContainer.innerHTML += `
      <div class="cq-card">
        <div class="cq-head"><div class="cq-num">${ci+1}</div><div class="cq-txt">${cq.stem}</div></div>
        <div class="q-meta" style="padding:8px 20px"><span class="qy board">${cq.board}</span></div>
        <div class="cq-body"><div class="cq-parts">${parts}</div></div>
      </div>`;
  });

  // Board table
  const boardWrap = document.getElementById('board-table-wrap');
  const boards = data.board || [];
  boardWrap.innerHTML = `<table class="uni-table"><thead><tr><th>বোর্ড</th><th>বছর</th><th>ধরন</th><th>টপিক</th></tr></thead>
    <tbody>${boards.map(r=>`<tr><td>${r.board}</td><td>${r.year}</td><td><span class="ubadge ub-b">${r.type}</span></td><td>${r.topic}</td></tr>`).join('')}</tbody></table>`;

  // Uni table
  const uniWrap = document.getElementById('uni-table-wrap');
  const unis = data.uni || [];
  uniWrap.innerHTML = `<table class="uni-table"><thead><tr><th>বিশ্ববিদ্যালয়</th><th>বছর</th><th>প্রশ্ন সংখ্যা</th><th>গুরুত্বপূর্ণ টপিক</th></tr></thead>
    <tbody>${unis.map(r=>`<tr><td><strong>${r.uni}</strong></td><td>${r.years.map(y=>`<span class="ubadge ub-b">${y}</span>`).join('')}</td><td>${r.count}</td><td>${r.topics}</td></tr>`).join('')}</tbody></table>`;

  switchTab(currentTab);
}

function switchTab(tab, btn) {
  currentTab = tab;
  document.querySelectorAll('.q-sec').forEach(s => { s.classList.remove('visible'); s.style.display='none'; });
  document.querySelectorAll('.qtab').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.ctb-tag').forEach(b => { b.classList.remove('sel'); b.className = b.className.replace(' sel',''); });

  const el = document.getElementById('tab-' + tab);
  if (el) { el.classList.add('visible'); el.style.display='block'; }

  if (btn) {
    btn.classList.add('active');
  } else {
    document.querySelectorAll('.qtab').forEach((b,i) => {
      if (['mcq','cq','board','uni'][i] === tab) b.classList.add('active');
    });
  }
}

function selOpt(el, result, card) {
  const opts = (card || el.closest('.q-card')).querySelectorAll('.q-opt');
  opts.forEach(o => { o.classList.remove('correct','wrong'); o.classList.add('disabled'); o.onclick=null; });
  el.classList.add(result);
}

function revAns(btn, txt) {
  btn.textContent = txt;
  btn.style.background = 'var(--pd)';
  btn.disabled = true;
}

// ─── LEADERBOARD ─────────────────────────────────────────────────────────────
function renderLeaderboard() {
  const tbody = document.getElementById('lb-tbody');
  const rankStyles = [
    { cls:'rank1', lbr:'r1' }, { cls:'', lbr:'r2' }, { cls:'', lbr:'r3' }
  ];
  tbody.innerHTML = LB_DATA.map((r, i) => {
    const rank = i+1;
    const lbrClass = rank<=3 ? ['r1','r2','r3'][i] : 'rn';
    const trClass  = rank===1 ? 'rank1' : '';
    return `<tr class="${trClass}">
      <td><span class="lbr ${lbrClass}">${rank}</span></td>
      <td><span class="lbav" style="background:${r.bg};color:${r.color}">${r.initials}</span> ${r.name}</td>
      <td>${r.college}</td>
      <td>${r.won}</td>
      <td>${r.acc}</td>
      <td class="lbpts">${r.pts.toLocaleString()}</td>
    </tr>`;
  }).join('') + `<tr class="my-row">
    <td><span class="lbr" style="background:var(--p);color:#fff">—</span></td>
    <td><span class="lbav" style="background:var(--pm);color:var(--p)">তুমি</span> তোমার নাম</td>
    <td>তোমার কলেজ</td><td>১৮</td><td>৭০%</td><td class="lbpts">১,৫৫০</td>
  </tr>`;
}

// ─── ROADMAP ─────────────────────────────────────────────────────────────────
function initRoadmap() {
  selectRMS(document.querySelector('.rm-sc.active') || document.querySelector('.rm-sc'), 'bio1');
}

function selectRMS(el, key) {
  currentRM = key;
  currentRMChap = null;
  document.querySelectorAll('.rm-sc').forEach(b => b.classList.remove('active'));
  if (el) el.classList.add('active');

  const data = ROADMAP_DATA[key] || ROADMAP_DATA.bio1;
  const list = document.getElementById('rm-ch-list');
  list.innerHTML = data.chapters.map((ch, i) =>
    `<div class="rm-ch-item" onclick="selectRMChap(this,'${ch}')">${ch}</div>`).join('');
  document.getElementById('rm-vid-area').innerHTML = '<div class="rm-ph">← বাম থেকে একটি অধ্যায় বেছে নাও</div>';
}

function selectRMChap(el, chap) {
  currentRMChap = chap;
  document.querySelectorAll('.rm-ch-item').forEach(b => b.classList.remove('active'));
  el.classList.add('active');

  const data   = ROADMAP_DATA[currentRM] || ROADMAP_DATA.bio1;
  const videos = (data.videos && data.videos[chap]) || [
    { title: chap + ' — ফুল লেকচার', channel: '10 Minute School', dur: '৪০ মিনিট', status: 'todo', url: 'https://youtube.com' },
    { title: chap + ' — রিভিশন ক্লাস', channel: 'Udvash', dur: '২৫ মিনিট', status: 'todo', url: 'https://youtube.com' },
  ];

  const statusMap = { done: ['✅','st-done','সম্পন্ন'], active: ['▶️','st-active','চলমান'], todo: ['📘','st-todo','দেখতে হবে'] };
  const thumbMap  = { done: 'vt-done', active: 'vt-active', todo: 'vt-todo' };

  document.getElementById('rm-vid-area').innerHTML = `<div class="vid-list">${
    videos.map((v,i) => {
      const [ico, stCls, stTxt] = statusMap[v.status] || statusMap.todo;
      return `<div class="vid-item">
        <a href="${v.url}" target="_blank">
          <div class="vid-thumb ${thumbMap[v.status]}">${ico}</div>
          <div class="vid-info">
            <div class="vi-title">${v.title}</div>
            <div class="vi-meta"><span>📺 ${v.channel}</span><span>⏱ ${v.dur}</span></div>
          </div>
          <div class="vi-status ${stCls}">${stTxt}</div>
        </a>
      </div>`;
    }).join('')
  }</div>`;
}

// ─── MCQ BATTLE ──────────────────────────────────────────────────────────────
function pickMode(mode) {
  battleMode = mode;
  document.getElementById('mc-custom').classList.toggle('selected', mode === 'custom');
  document.getElementById('mc-web').classList.toggle('selected', mode === 'web');
}

function showBattleScreen(id) {
  const ids = ['battle-lobby','cr1-write','cr1-answer','cr2-write','cr2-answer','web-mode','battle-result'];
  ids.forEach(i => document.getElementById(i).style.display = 'none');
  document.getElementById(id).style.display = 'block';
}

function startBattle() {
  p1score = 0; p2score = 0;
  clearInterval(battleTimer);

  const p1n = document.getElementById('p1-name').value || 'খেলোয়াড় ১';
  const p2n = document.getElementById('p2-name').value || 'খেলোয়াড় ২';
  const p1c = document.getElementById('p1-college').value || '';
  const p2c = document.getElementById('p2-college').value || '';

  if (battleMode === 'custom') {
    document.getElementById('cr1-write-title').textContent = `${p1n}, ${p2n}-এর জন্য প্রশ্ন লিখবে`;
    document.getElementById('cr2-write-title').textContent = `${p2n}, ${p1n}-এর জন্য প্রশ্ন লিখবে`;
    document.getElementById('cr1-ans-title').textContent   = `${p2n} — প্রশ্নের উত্তর দাও!`;
    document.getElementById('cr2-ans-title').textContent   = `${p1n} — প্রশ্নের উত্তর দাও!`;
    showBattleScreen('cr1-write');
  } else {
    // Web mode
    const subj = document.getElementById('battle-subject').value;
    webQList   = [...(WEB_QUESTIONS[subj] || WEB_QUESTIONS.default)];
    webQIdx    = 0; webTurn = 1;
    // Shuffle questions
    for (let i = webQList.length-1; i>0; i--) {
      const j = Math.floor(Math.random()*(i+1));
      [webQList[i],webQList[j]] = [webQList[j],webQList[i]];
    }
    document.getElementById('wp1-name').textContent    = p1n;
    document.getElementById('wp1-college').textContent = p1c;
    document.getElementById('wp1-av').textContent      = p1n[0].toUpperCase();
    document.getElementById('wp2-name').textContent    = p2n;
    document.getElementById('wp2-college').textContent = p2c;
    document.getElementById('wp2-av').textContent      = p2n[0].toUpperCase();
    document.getElementById('wp1-score').textContent   = 0;
    document.getElementById('wp2-score').textContent   = 0;
    showBattleScreen('web-mode');
    showWebQuestion();
  }
}

/* ── CUSTOM MODE ── */
function submitCustom(round) {
  const prefix = 'cr' + round;
  const q = document.getElementById(prefix+'-q').value.trim();
  const a = document.getElementById(prefix+'-a').value.trim();
  const b = document.getElementById(prefix+'-b').value.trim();
  const c = document.getElementById(prefix+'-c').value.trim();
  const d = document.getElementById(prefix+'-d').value.trim();
  const ans = document.getElementById(prefix+'-ans').value;

  if (!q || !a || !b || !c || !d) {
    alert('অনুগ্রহ করে জমা দেওয়ার আগে সব ঘর পূরণ করো!');
    return;
  }

  customData['r'+round] = { q, opts:[a,b,c,d], ans };
  clearInterval(battleTimer);

  if (round === 1) {
    renderCustomAnswer(1);
  } else {
    renderCustomAnswer(2);
  }
}

function renderCustomAnswer(round) {
  const data = customData['r'+round];
  const letters = ['ক','খ','গ','ঘ'];
  const answerId = round === 1 ? 'cr1-answer' : 'cr2-answer';
  const lqId     = round === 1 ? 'cr1-lq'     : 'cr2-lq';
  const tfId     = round === 1 ? 'tf1'         : 'tf2';
  const rtId     = round === 1 ? 'rt1'         : 'rt2';
  const p1n = document.getElementById('p1-name').value || 'খেলোয়াড় ১';
  const p2n = document.getElementById('p2-name').value || 'খেলোয়াড় ২';
  const answerer = round === 1 ? p2n : p1n;

  const opts = data.opts.map((o, i) => {
    const isCorrect = ['a','b','c','d'][i] === data.ans;
    return `<div class="q-opt" onclick="answerCustom(this, ${isCorrect}, ${round})" data-correct="${isCorrect}">
      <span class="ol">${letters[i]}</span>${o}</div>`;
  }).join('');

  document.getElementById(lqId).innerHTML = `
    <div class="lq-txt">${data.q}</div>
    <div class="lq-opts" id="${lqId}-opts">${opts}</div>
    <div id="${lqId}-result" style="display:none;margin-top:14px"></div>`;

  showBattleScreen(answerId);
  startCountdown(30, tfId, rtId, () => autoTimeoutCustom(round));
}

function answerCustom(el, isCorrect, round) {
  clearInterval(battleTimer);
  const lqId = round === 1 ? 'cr1-lq' : 'cr2-lq';
  const opts = document.querySelectorAll(`#${lqId}-opts .q-opt`);
  const p1n  = document.getElementById('p1-name').value || 'খেলোয়াড় ১';
  const p2n  = document.getElementById('p2-name').value || 'খেলোয়াড় ২';

  opts.forEach(o => { o.onclick = null; });
  opts.forEach(o => { if (o.dataset.correct === 'true') o.classList.add('correct'); });
  if (!isCorrect) el.classList.add('wrong');

  const resEl = document.getElementById(`${lqId}-result`);
  resEl.style.display = 'block';
  const winner = round === 1 ? p2n : p1n;
  if (isCorrect) {
    if (round === 1) p2score++; else p1score++;
    resEl.innerHTML = `<div class="turn-box">✅ সঠিক! ${winner} এক পয়েন্ট পেয়েছে!</div>`;
    showToast('✅ সঠিক!', true);
  } else {
    resEl.innerHTML = `<div class="turn-box" style="background:#FEF2F2;border-color:#FECACA;color:#B91C1C">❌ ভুল উত্তর!</div>`;
    showToast('❌ ভুল!', false);
  }

  setTimeout(() => {
    if (round === 1) {
      showBattleScreen('cr2-write');
    } else {
      endBattle();
    }
  }, 1600);
}

function autoTimeoutCustom(round) {
  const lqId = round === 1 ? 'cr1-lq' : 'cr2-lq';
  const opts  = document.querySelectorAll(`#${lqId}-opts .q-opt`);
  opts.forEach(o => { o.onclick = null; if (o.dataset.correct === 'true') o.classList.add('correct'); });
  const resEl = document.getElementById(`${lqId}-result`);
  resEl.style.display='block';
  resEl.innerHTML = `<div class="turn-box" style="background:#FEF2F2;border-color:#FECACA;color:#B91C1C">⏱ সময় শেষ! কোনো পয়েন্ট পাওয়া যায়নি।</div>`;
  setTimeout(() => {
    if (round === 1) showBattleScreen('cr2-write'); else endBattle();
  }, 1600);
}

/* ── WEB MODE ── */
function showWebQuestion() {
  if (webQIdx >= webQList.length) { endBattle(); return; }

  const q = webQList[webQIdx];
  const p1n = document.getElementById('p1-name').value || 'খেলোয়াড় ১';
  const p2n = document.getElementById('p2-name').value || 'খেলোয়াড় ২';
  const letters = ['ক','খ','গ','ঘ'];

  document.getElementById('wqnum').textContent  = `প্র ${webQIdx+1}/${webQList.length}`;
  document.getElementById('wqlbl').textContent  = `প্রশ্ন ${webQIdx+1}`;
  document.getElementById('wqtxt').textContent  = q.q;
  document.getElementById('turn-txt').textContent = webTurn === 1 ? `${p1n}-এর পালা` : `${p2n}-এর পালা`;

  const opts = q.opts.map((o, i) => {
    const isCorrect = i === q.ans;
    return `<div class="q-opt" onclick="answerWeb(this, ${isCorrect})" data-correct="${isCorrect}">
      <span class="ol">${letters[i]}</span>${o}</div>`;
  }).join('');
  document.getElementById('wqopts').innerHTML = opts;

  clearInterval(battleTimer);
  startCountdown(30, 'wtf', 'wt', () => {
    webAutoTimeout();
  });
}

function answerWeb(el, isCorrect) {
  clearInterval(battleTimer);
  const opts = document.querySelectorAll('#wqopts .q-opt');
  opts.forEach(o => { o.onclick = null; });
  opts.forEach(o => { if (o.dataset.correct === 'true') o.classList.add('correct'); });
  if (!isCorrect) el.classList.add('wrong');

  if (isCorrect) {
    if (webTurn === 1) { p1score++; updateWebScore(); }
    else               { p2score++; updateWebScore(); }
    showToast('✅ সঠিক!', true);
  } else {
    showToast('❌ ভুল!', false);
  }
  setTimeout(() => nextWebQ(), 1400);
}

function webAutoTimeout() {
  const opts = document.querySelectorAll('#wqopts .q-opt');
  opts.forEach(o => { o.onclick = null; if (o.dataset.correct === 'true') o.classList.add('correct'); });
  showToast('⏱ সময় শেষ!', false);
  setTimeout(() => nextWebQ(), 1200);
}

function nextWebQ() {
  webTurn = webTurn === 1 ? 2 : 1;
  webQIdx++;
  showWebQuestion();
}

function updateWebScore() {
  document.getElementById('wp1-score').textContent = p1score;
  document.getElementById('wp2-score').textContent = p2score;
  const max = Math.max(p1score, p2score, 1);
  document.getElementById('wp1-bar').style.width = (p1score/max*100) + '%';
  document.getElementById('wp2-bar').style.width = (p2score/max*100) + '%';
}

/* ── SHARED BATTLE ── */
function startCountdown(sec, fillId, textId, onEnd) {
  battleTimerSec = sec;
  document.getElementById(fillId).style.width = '100%';
  document.getElementById(textId).textContent = sec + ' সে';

  battleTimer = setInterval(() => {
    battleTimerSec--;
    document.getElementById(fillId).style.width = (battleTimerSec / sec * 100) + '%';
    document.getElementById(textId).textContent = battleTimerSec + ' সে';
    if (battleTimerSec <= 0) {
      clearInterval(battleTimer);
      onEnd();
    }
  }, 1000);
}

function endBattle() {
  clearInterval(battleTimer);
  const p1n = document.getElementById('p1-name').value || 'খেলোয়াড় ১';
  const p2n = document.getElementById('p2-name').value || 'খেলোয়াড় ২';

  document.getElementById('rp1n').textContent = p1n;
  document.getElementById('rp2n').textContent = p2n;
  document.getElementById('rp1s').textContent = p1score;
  document.getElementById('rp2s').textContent = p2score;

  let trophy = '🏆', winner = '', sub = '';
  if (p1score > p2score)      { trophy='🏆'; winner=p1n+' জিতেছে!'; sub='দারুণ খেলেছ, '+p1n+'!'; }
  else if (p2score > p1score) { trophy='🏆'; winner=p2n+' জিতেছে!'; sub='দারুণ খেলেছ, '+p2n+'!'; }
  else                        { trophy='🤝'; winner="ম্যাচটি ড্র হয়েছে!"; sub='দুজনকেই অভিনন্দন!'; }

  document.getElementById('rc-trophy').textContent = trophy;
  document.getElementById('rc-winner').textContent = winner;
  document.getElementById('rc-sub').textContent    = sub;

  showBattleScreen('battle-result');
}

function resetBattle() {
  clearInterval(battleTimer);
  p1score = 0; p2score = 0; customData = {};
  webQList = []; webQIdx = 0; webTurn = 1;
  pickMode('custom');
  showBattleScreen('battle-lobby');
}

function showToast(msg, correct) {
  const old = document.querySelector('.ans-toast');
  if (old) old.remove();
  const t = document.createElement('div');
  t.className = 'ans-toast ' + (correct ? 'correct-toast' : 'wrong-toast');
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 1400);
}

// ─── AI GUIDE ───────────────────────────────────────────────────────────────
async function runAI() {
  const sscRoll = document.getElementById('ssc-roll').value.trim();
  const sscReg  = document.getElementById('ssc-reg').value.trim();
  const hscRoll = document.getElementById('hsc-roll').value.trim();
  const hscReg  = document.getElementById('hsc-reg').value.trim();
  const sscGpa  = parseFloat(document.getElementById('ssc-gpa').value) || 0;
  const hscGpa  = parseFloat(document.getElementById('hsc-gpa').value) || 0;
  const group   = document.getElementById('ai-group').value;
  const pref    = document.getElementById('ai-pref').value.trim();

  if (!sscRoll || !hscRoll || !sscGpa || !hscGpa) {
    alert('অনুগ্রহ করে অন্তত: SSC রোল, HSC রোল, SSC GPA এবং HSC GPA পূরণ করো।');
    return;
  }

  document.getElementById('ai-loading').style.display = 'block';
  document.getElementById('ai-results').innerHTML = '';

  const prompt = `You are an AI assistant for Bangladesh university admission guidance...`;

  try {
    const res = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [{ role: 'user', content: prompt }]
      })
    });
    const data = await res.json();
    const raw  = data.content.map(b => b.text || '').join('');
    const clean = raw.replace(/```json|```/g,'').trim();
    const unis  = JSON.parse(clean);
    renderAIResults(unis);
  } catch(e) {
    console.error(e);
    document.getElementById('ai-results').innerHTML = `
      <div class="info-banner b-board">⚠️ AI থেকে তথ্য আনা সম্ভব হয়নি। নিচে ডেমো তথ্য দেখানো হলো।</div>
      ${getDemoResults(sscGpa, hscGpa, group)}`;
  } finally {
    document.getElementById('ai-loading').style.display = 'none';
  }
}

function renderAIResults(unis) {
  const levelClass = { ok: 'pct-ok', mid: 'pct-mid', no: 'pct-no' };
  const levelText  = { ok: 'যোগ্য ✓', mid: 'যোগ্য ✓', no: 'যোগ্য নয় ✗' };
  document.getElementById('ai-results').innerHTML = unis.map(u => {
    const lvl = u.level || (u.eligible ? 'ok' : 'no');
    const body = u.eligible
      ? `<div class="air-dates">
          <span class="adate apply-d">আবেদন: ${u.applyStart} – ${u.applyEnd}</span>
          <span class="adate exam-d">পরীক্ষা: ${u.examDate}</span>
         </div>
         <div class="air-subjs">${(u.subjects||[]).map(s=>`<span class="asubj">${s}</span>`).join('')}</div>`
      : `<div style="font-size:13px;color:var(--tl)">${u.reason || 'ন্যূনতম যোগ্যতা পূরণ হয়নি।'}</div>`;
    return `<div class="air-box ${u.eligible?'':'air-no'}">
      <div class="air-head">
        <div class="air-name">${u.name}</div>
        <span class="air-pct ${levelClass[lvl]}">${levelText[lvl]}</span>
      </div>
      <div class="air-body">${body}</div>
    </div>`;
  }).join('');
}

function getDemoResults(sscGpa, hscGpa, group) {
  const combined = sscGpa + hscGpa;
  const isScience = group === 'বিজ্ঞান';
  const unis = [
    { name:'🏛️ BUET',              eligible: isScience && combined >= 9.0, reason:'বিজ্ঞান বিভাগ ও মোট জিপিএ ৯.০০+ প্রয়োজন', applyStart:'১ অক্টো', applyEnd:'২০ অক্টো', examDate:'১০ নভে ২০২৫', subjects:['CSE','EEE','ME','CE'] },
    { name:'🏥 ঢাকা মেডিকেল',      eligible: isScience && combined >= 9.0, reason:'বিজ্ঞান বিভাগ ও মোট জিপিএ ৯.০০+ প্রয়োজন', applyStart:'৫ অক্টো', applyEnd:'২৫ অক্টো', examDate:'৭ নভে ২০২৫', subjects:['MBBS','BDS'] },
    { name:'🎓 ঢাকা বিশ্ববিদ্যালয়',   eligible: combined >= 8.0, reason:'মোট জিপিএ ৮.০০+ প্রয়োজন', applyStart:'১৫ অক্টো', applyEnd:'৫ নভে', examDate:'২২ নভে ২০২৫', subjects:['Pharmacy','Physics','Chemistry'] },
    { name:'🏫 KUET',               eligible: isScience && combined >= 8.5, reason:'বিজ্ঞান বিভাগ ও মোট জিপিএ ৮.৫০+ প্রয়োজন', applyStart:'২০ সেপ্টে', applyEnd:'১০ অক্টো', examDate:'১৫ নভে ২০২৫', subjects:['CSE','EEE','ME'] },
    { name:'🏫 রাজশাহী বিশ্ববিদ্যালয়', eligible: combined >= 7.5, reason:'মোট জিপিএ ৭.৫০+ প্রয়োজন', applyStart:'১ নভে', applyEnd:'২০ নভে', examDate:'৫ ডিসে ২০২৫', subjects:['Physics','Chemistry','Math'] },
  ];
  return unis.map(u => {
    const lvl = u.eligible ? 'ok' : 'no';
    const levelClass = { ok:'pct-ok', no:'pct-no' };
    const levelText  = { ok:'যোগ্য ✓', no:'যোগ্য নয় ✗' };
    const body = u.eligible
      ? `<div class="air-dates"><span class="adate apply-d">আবেদন: ${u.applyStart} – ${u.applyEnd}</span><span class="adate exam-d">পরীক্ষা: ${u.examDate}</span></div>
         <div class="air-subjs">${u.subjects.map(s=>`<span class="asubj">${s}</span>`).join('')}</div>`
      : `<div style="font-size:13px;color:var(--tl)">${u.reason}</div>`;
    return `<div class="air-box ${u.eligible?'':'air-no'}"><div class="air-head"><div class="air-name">${u.name}</div><span class="air-pct ${levelClass[lvl]}">${levelText[lvl]}</span></div><div class="air-body">${body}</div></div>`;
  }).join('');
}

// ─── SCHOLARSHIP ─────────────────────────────────────────────────────────────
function toggleSchForm() {
  const box = document.getElementById('sch-form-box');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
}

function submitScholarship() {
  const name   = document.getElementById('sch-name').value.trim();
  const mobile = document.getElementById('sch-mobile').value.trim();
  const sscGpa = document.getElementById('sch-ssc').value;
  const hscGpa = document.getElementById('sch-hsc').value;

  if (!name || !mobile || !sscGpa || !hscGpa) {
    alert('অনুগ্রহ করে তোমার নাম, মোবাইল এবং GPA পূরণ করো।');
    return;
  }

  document.getElementById('sch-form-box').innerHTML = `
    <div class="success-banner">
      ✅ <strong>আবেদন জমা হয়েছে!</strong> আমাদের টিম তোমার তথ্য যাচাই করে ২-৩ দিনের মধ্যে যোগাযোগ করবে।
    </div>`;
}

function filterSch(btn, type) {
  document.querySelectorAll('.sf-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.sch-card').forEach(c => {
    const t = c.dataset.type || '';
    c.classList.toggle('hidden', type !== 'all' && !t.includes(type));
  });
}

// ─── PROFILE / STUDY TRACKER ─────────────────────────────────────────────────
function logStudy() {
  const subj  = document.getElementById('log-subject').value;
  const hours = parseFloat(document.getElementById('log-hours').value);
  if (!subj || !hours || hours <= 0) { alert('অনুগ্রহ করে বিষয় ও ঘণ্টা সঠিকভাবে দাও।'); return; }

  const today = new Date().toISOString().slice(0,10);
  if (!studyLog[today]) studyLog[today] = {};
  studyLog[today][subj] = (studyLog[today][subj] || 0) + hours;

  document.getElementById('log-subject').value = '';
  document.getElementById('log-hours').value   = '';

  renderHeatGrid();
  renderWeekChart();
  renderSaBars();
  showToast('✅ পড়া যোগ করা হয়েছে!', true);
}

function renderHeatGrid() {
  const grid = document.getElementById('heat-grid');
  grid.innerHTML = '';
  const today = new Date();
  const cells  = 52 * 7;

  for (let i = cells - 1; i >= 0; i--) {
    const d    = new Date(today); d.setDate(d.getDate() - i);
    const key  = d.toISOString().slice(0,10);
    const hrs  = studyLog[key] ? Object.values(studyLog[key]).reduce((a,b)=>a+b,0) : 0;
    const lv   = hrs === 0 ? 0 : hrs < 1.5 ? 1 : hrs < 3 ? 2 : hrs < 5 ? 3 : 4;
    const cell = document.createElement('div');
    cell.className = 'hcell'; cell.dataset.lv = lv;
    cell.title = `${key}: ${hrs}h`;
    grid.appendChild(cell);
  }
}

const DAYS = ['রবি','সোম','মঙ্গল','বুধ','বৃহস্পতি','শুক্র','শনি'];
function renderWeekChart() {
  const today = new Date();
  const chart = document.getElementById('wk-chart');
  chart.innerHTML = '';
  let total = 0;
  const startOffset = weekOffset * 7;

  for (let i = 6; i >= 0; i--) {
    const d   = new Date(today); d.setDate(d.getDate() - i - startOffset);
    const key = d.toISOString().slice(0,10);
    const hrs = studyLog[key] ? Object.values(studyLog[key]).reduce((a,b)=>a+b,0) : 0;
    total += hrs;

    const pct = Math.min(hrs / 8 * 100, 100);
    chart.innerHTML += `<div class="wkd">
      <div class="wkb-wrap"><div class="wkb" style="height:${pct}%"></div></div>
      <div class="wk-lbl">${DAYS[d.getDay()]}</div>
      <div class="wk-hrs">${hrs || ''}${hrs?'ঘ':''}</div>
    </div>`;
  }
  document.getElementById('wk-total').textContent = `মোট: ${total.toFixed(1)} ঘণ্টা`;
  const baseDate = new Date(today); baseDate.setDate(baseDate.getDate() - startOffset);
  document.getElementById('wk-lbl').textContent = weekOffset === 0 ? 'এই সপ্তাহ' : `${baseDate.toDateString().slice(4,10)}`;
}

function chgWeek(dir) {
  weekOffset += dir;
  if (weekOffset > 0) weekOffset = 0;
  renderWeekChart();
}

function renderSaBars() {
  const el   = document.getElementById('sa-bars');
  const all  = {};
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0,10);
    if (studyLog[key]) {
      Object.entries(studyLog[key]).forEach(([s,h]) => { all[s] = (all[s]||0) + h; });
    }
  }

  if (Object.keys(all).length === 0) {
    el.innerHTML = '<p style="font-size:13px;color:var(--tl)">এই সপ্তাহে এখনো কোনো পড়া লগ করা হয়নি।</p>'; return;
  }

  const max = Math.max(...Object.values(all));
  el.innerHTML = Object.entries(all).sort((a,b)=>b[1]-a[1]).map(([s,h]) =>
    `<div class="sa-row">
      <div class="sa-n">${s}</div>
      <div class="sa-bg"><div class="sa-fill" style="width:${h/max*100}%"></div></div>
      <div class="sa-h">${h.toFixed(1)}ঘ</div>
    </div>`).join('');
}

// ─── STAT COUNTER ────────────────────────────────────────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-n[data-target]').forEach(el => {
    const target = parseInt(el.dataset.target);
    let cur = 0;
    const step = Math.ceil(target / 60);
    const iv = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.textContent = cur.toLocaleString();
      if (cur >= target) clearInterval(iv);
    }, 20);
  });
}

// ─── INIT ────────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  showHome();
});
export interface RiveHotspotCard {
  trigger: string;
  title: string;
  image: string;
  body: string;
}

export interface PublicationItem {
  label: string;
  href?: string;
}

export interface ProcessStep {
  code: string;
  title: string;
  body: string;
}

export const ABOUT_BIO_TOP_DESKTOP = [
  'Digital Product Designer',
  'B2B Systems & Design Systems',
  'Based in Hanoi, Vietnam',
  'Available for Product & Lead UI/UX roles'
];

export const ABOUT_BIO_TOP_MOBILE = [
  'Digital Product Designer',
  'B2B Systems & Design Systems',
  'Based in Hanoi, Vietnam',
  'Open to new opportunities'
];

export const ABOUT_BIO_BOTTOM_DESKTOP =
  'I turn messy business logic into clear, buildable interfaces — working directly with BA & engineers from flow to handoff.';

export const ABOUT_BIO_BOTTOM_MOBILE =
  'I turn messy business logic into clear, buildable interfaces — working directly with BA & engineers from flow to handoff.';

export const ABOUT_AWARDS = [
  '2021 — Present · Product & UI/UX',
  '18+ shipped products (VN & JP)',
  'B2B SaaS, GIS Maps, EdTech, IoT',
  '200+ components Design System',
  'End-to-end: Flow, UI & Dev Handoff'
];

export const ABOUT_PUBLICATIONS: PublicationItem[] = [
  { label: 'Design System là gì?', href: '/playground' },
  { label: 'Design Token không phải tiền ảo', href: '/playground' },
  { label: 'Semantic Tokens trong thực tế', href: '/playground' },
  { label: 'Handoff thiết kế cho Dev', href: '/playground' }
];

export const ABOUT_CAPABILITIES = [
  ['UI/UX Design', 'Product Design', 'Design Systems'],
  ['Brand Identity', 'Framer & Webflow', 'Prototyping', 'Dev Handoff']
];

export const ABOUT_TRUSTED_BY = [
  'VNEXT',
  'JPREP',
  'Meey Group',
  'Hitachi',
  'Sơn Thành Logistic',
  'EduplaX',
  'Lotte Mall',
  'TADT SmartHome',
  'ME Group Japan',
  'Cadena'
];

export const APPROACH_STEP: ProcessStep = {
  code: 'A1',
  title: 'Approach',
  body: 'Làm rõ bài toán nghiệp vụ trước khi vẽ giao diện. Từ buổi trao đổi đầu tiên đến lúc bàn giao cho đội kỹ thuật, mọi quyết định thiết kế đều bám sát ràng buộc thực tế của sản phẩm.'
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    code: 'P1.',
    title: 'Trao đổi ban đầu',
    body: 'Nắm bối cảnh sản phẩm, đối tượng sử dụng và các ràng buộc về kỹ thuật hoặc tiến độ.'
  },
  {
    code: 'P2.',
    title: 'Làm rõ phạm vi',
    body: 'Chốt cấu trúc thông tin, luồng nghiệp vụ chính và các mốc bàn giao cụ thể.'
  },
  {
    code: 'P3.',
    title: 'Thiết kế & phản biện',
    body: 'Dựng wireframe/UI kèm các trạng thái biên (empty, error, loading) và rà soát cùng BA/Dev.'
  },
  {
    code: 'P4.',
    title: 'Bàn giao kỹ thuật',
    body: 'Hoàn thiện file Figma có phân tầng component, ghi chú logic tương tác và token rõ ràng cho Dev.'
  },
  {
    code: 'P5.',
    title: 'Đồng hành sau bàn giao',
    body: 'Hỗ trợ 1 tháng giải đáp thắc mắc và tinh chỉnh các chi tiết phát sinh khi lên code.'
  }
];

export const RIVE_HOTSPOT_CARDS: Record<string, RiveHotspotCard> = {
  catclick: {
    trigger: 'catclick',
    title: 'CATS 🐈️',
    image: '/assets/images/dTiML3aEClyvavkrPCc0iOylGM-fa8ba0.jpg',
    body: `Hello, my name is Chó, or “Dog” in Vietnamese, the grown-up among the three. Mom & Dad rescued me when I got into an accident in 2020. I have a baby sister, Cáo (“Fox”), a paralyzed calico who is somehow VERY active and acts like a peasant. Then there’s Chuột (“Mouse”), the youngest and pretty handsome (but not as me). Dad begged Mom to adopt him in 2022 after he lost a leg. Ofc she said yes!!!

Yes yes yes, we love our parents. Taking care of special-needs cats can be exhausting for them, but our family always have so much happiness, laughter, and comfort. And we know we’re the best decision mom & dad’ve ever made. Meowhehehehe.

-The most responsible one
P/S: Someone tell Dad to put MY pic here instead of Cáo. Pls.`
  },
  bidaclick: {
    trigger: 'bidaclick',
    title: 'AMERICAN POOL 🎱',
    image: '/assets/images/0iLXNvXWnRhLWd2KpZJjF2ilc-b43f8f.jpg',
    body: `Hmm, let us see. We don’t really know when we first got involved with him. Maybe when he was a tiny, tiny boy. But we were on a break all the time. It’s complicated. He loves sports, always has. Football, tennis, basketball, and so many others... But us??!? We know we hit different, ya know. We’re there when he’s stressed with work or life, though maybe we give him a little stress too.

We make him put his headphones on, focus on every shot, slow down, stay patient, and be fully present. Sometimes he comes with friends, sometimes alone. Oh wait, not completely alone! There’s always his chick, the Predator Aspire cue with a Revo shaft.

-The Nine Ball (that he always misses), for all!`
  },
  cayclick: {
    trigger: 'cayclick',
    title: 'PLANTS 🪴',
    image: '/assets/images/R2iMAYXBzPPRJ3ngWQRmwslzA-b6f7fb.jpg',
    body: `Back in 2018, when he rented his own apartment, he said that he would only have me, Monstera Deliciosa, to make his room look fresh and “green”. But you know what? One day, he bought those Variegated Monsteras (spoiler: they’re no better than me), then Calatheas, and Philodendrons. He still told me I was the best and loved me dearly — he had them only as side chicks to make the room more Pinterest-ish and full of plants.

He got into it way too deep, to the point where he imported so many rare plants from South Africa and Europe during Covid. Although now he doesn’t have many side chicks, I still never forgive him after the day I overheard him telling his wife that Anthuriums were actually his (4ever) favorite. What a liar!

-Peace! Monstera Deliciosa`
  },
  gameclick: {
    trigger: 'gameclick',
    title: 'VIDEO GAMES 🎮',
    image: '/assets/images/ZgddmsCXOFFo2haaS9ds9BEkEk-32b2ff.jpg',
    body: `Oh yeah, we’ve been with him longer than that Pool dude bragging up there. Just go ask him how long we’ve been together! Pretty sure he doesn’t remember!! That means it’s been LONG. He doesn’t hang out with us as much as he used to, but we give him a different way to relax and disconnect from work. He mostly plays alone, usually FC in Manager or Player Career Mode. Sometimes jumps into a few rounds of Mario Kart or Overcooked with his wife and friends.

Favorite game? Red Dead Redemption 2, for sure. He couldn’t really enjoy another open-world game after that. Me and his wife even caught him crying while playing once, just saying. Maybe GTA 6 can make him forget Red Dead. But just a bit :)

-Grunting PS5 in the corner`
  },
  laptopclick: {
    trigger: 'laptopclick',
    title: 'WORKING SPACE 💻',
    image: '/assets/images/fVEut52qU2AVChRz8lHJ5UD0U-78c1a8.jpg',
    body: `He sure does invest in us the most, every single year. Us? Never a waste! Come on, we bring him so much joy and get him to sit down and actually work, besides his clients, ofc.

Before he settled into this apartment, he constantly updated and refined us as he adapted to each new living space. Luckily, things have slowed down since moving into this home, and we know he’s genuinely happy with us now: MacBook Pro M4, Studio Display, Herman Miller Aeron, standing desk, Magic Mouse and Keyboard (blehh), Bose QuietComfort, BenQ monitor, and beCreatus dock.

-Studio Display, the representative
P/S: His wife has now stolen us from him because she got into that “editing career” lollll. Poor man. SOS she’s coming!!!`
  },
  miclick: {
    trigger: 'miclick',
    title: 'WIFEY 👩',
    image: '/assets/images/qJ3UJOSXivATJlbEA0caAzDzlA-72001c.jpg',
    body: `Finally, it’s my turn, but I don’t like that I come before that Arsenal column. You know... the most important one should be last!! Did I go for the wrong man?

Anywayyyy, we started dating in 2016 while studying abroad. I was in NL, and he was in FI. Back then, my friends and even him always said I was blinded by love because I was his biggest supporter from Day 0, before he became the designer and the man he is today. Well, I truly was, but I mean... there were signs for me to see, so I wasn’t totally blind.

I didn’t get into his life at 10 like Arsenal, but we’ve been through so many ups and downs together. And I would still do it all again. Talented? Gifted? Idk. But he sure has the hard work and resilience.`
  },
  reanclick: {
    trigger: 'reanclick',
    title: 'ARSENAL ⚽️',
    image: '/assets/images/qU7YCrBz19wOQg71c3OLNyNg-5b1e57.png',
    body: `The legend doesn’t need to talk much, innit? This dude has been a Gooner since the Invincibles season. His mom is a huge fan too, so she passed that love on to him. But him... he was a real one! In the 2006 Champions League final, he was just a little kid and cried A LOT.

One of his biggest dreams? In 2023, after years of hard work, he finally made it to the Emirates Stadium and watched the team play. About the long wait until 2026 for another trophy? Hard for him, we know. But eyyy, he got to celebrate us winning the Premier League again after 22 years.

And btw, he also kept a promise he made as a kid... to get his very first tattoo. Ofc his wife had to push him. Ask him for a pic!`
  },
  sotdclick: {
    trigger: 'sotdclick',
    title: 'AWARDS 🏆',
    image: '/assets/images/TSDE4HS6FjqMtF96KlUJ2PbXlJA-fb1ac2.jpg',
    body: `No, we honestly changed his life. He always said we were never the main purpose whenever he designed a website, but come on!! We’ve always been a huge source of motivation for him!! We know how we make him feel. Surreal! That’s the word to describe the feeling of recognition alongside some of the best agencies and creatives around the world.

What do you mean we only bring him recognition?!? We opened so many doors for him, from new clients to new opportunities. We’re part of his personal identity as a designer. And you wonder if us, award-winning websites, convert? Well... we don’t know for sure. But we’ve been converting into clients for him for years.

-It’s us on the wall!`
  },
  timeclick: {
    trigger: 'timeclick',
    title: 'WATCHES ⌚️',
    image: '/assets/images/oZb6YM6lKJriqVq5O1aJgzJa4DE-c8ae38.jpg',
    body: `Adopted us recently in 2025 but we’re the most expensive hobby he’s ever had. *proudd*. Of course, he didn’t know much at the beginning and kept buying those simple dress watches with clean white dials. *rolling eyes*.

Over time, this man grew up and had a vision: 5–6 watches covering different categories like dress, GMT, chronograph, tank, and dive watches, with a mix of modern and vintage pieces. So now he has me, a Longines Saint-Imier Chronograph, a Tudor Black Bay Pro, a vintage King Seiko Superior, and a legendary Casio. He also wants to get a diver like an Omega Seamaster or a sporty Grand Seiko. But whatever!

-Signed, I’m always the best, THE Longines`
  }
};

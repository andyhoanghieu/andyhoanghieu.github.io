export const SITE_ASSETS = {
  logoCube: {
    faceOne: '/assets/vectors/R4RlD3IldAw8k5cRONJ8SJJgqG4-97740d.svg',
    faceOneHover: '/assets/vectors/Bi57PSNgEGNhXnUjCjYBKAacRQ-598bee.svg',
    faceTwo: '/assets/vectors/EwHniTuZoV3ME15lpjBiKTAYilc-2b4a4b.svg',
    faceTwoHover: '/assets/vectors/JZyDNnSPROUpFuFHbWYIKApoHng-e3e1b1.svg'
  },
  audio: {
    open: {
      src: '/assets/media/TPy4R9I2nyWcMGl3iIx3nrZhdo-d3cafa.mp3',
      volume: 0.5
    },
    scroll: {
      src: '/assets/media/NwRpkuqMO8dekRRBn6RJjQlpM-80de59.mp3',
      volume: 0.23
    },
    hover: {
      src: '/assets/media/hxSMzW8WhffneAE4dlHetxMRI-d30f8e.mp3',
      volume: 0.22
    },
    aboutClick: {
      src: '/assets/media/6cRNA8zDeZycaafxCb1ax6o-19e970.mp3',
      volume: 0.5
    }
  },
  rive: {
    creditsLoop: '/assets/3d/I7sDqjqViJfFWtj8WbkQgjeYP8-ac0e81.riv',
    aboutHead: '/assets/3d/kMKOjaDQErebIbGsFDadsiHYG30-a80f5b.riv'
  },
  lottie: {
    homeScroll: '/assets/lottie/lS6ID9P8uuYjO76b2j9eAbrilA.json'
  },
  showreelVimeoUrl: 'https://vimeo.com/1217193217?fl=pl&fe=sh',
  showreelEmbedUrl:
    'https://player.vimeo.com/video/1217193217?autoplay=1&loop=0&muted=0&controls=1&playsinline=1&title=0&byline=0&portrait=0&dnt=1'
} as const;

export const NAV_ITEMS = [
  { label: 'WORK', href: '/', transitionLabel: 'Andy Hoang Hieu' },
  { label: 'ABOUT', href: '/about', transitionLabel: 'ABOUT' },
  { label: 'PLAYGROUND', href: '/playground', transitionLabel: 'PLAYGROUND' },
  { label: 'CONTACT', href: '#contact', transitionLabel: 'CONTACT' }
] as const;

export const SITE_EMAIL = 'andyhoanghieu@gmail.com';
export const SITE_CV_URL = 'https://drive.google.com/file/d/13UQoiGb84kneeu4nDRCCzEID9FDQPKCF/view';

export const ASTRONAUT_ASSETS = {
  heroIllustration:
    'https://framerusercontent.com/images/zwKGWOYzpW91S8ZZxmizBF5Z8s.png?width=1052&height=1052',
  cubeIllustration: '/assets/images/andy-cube-astronaut.png',
  introAstronaut: '/assets/images/andy-intro-astronaut.png',
  introAstronautReady: '/assets/images/andy-intro-astronaut-ready.png',
  introAstronautStrain: '/assets/images/andy-intro-astronaut-strain.png',
  introAstronautPush: '/assets/images/andy-intro-astronaut-push.png',
  avatar:
    'https://framerusercontent.com/images/hKH2Vh8djOLMUpQ6UfutmRNjhFI.png?width=1280&height=1280',
  portrait:
    'https://framerusercontent.com/images/Q3JF6qtQ2mk2wyzA3AVCI3ASrrI.jpg?width=1152&height=2048'
} as const;

export const CONTACT_SECTIONS = {
  row1: [
    {
      label: 'Drop me a line',
      links: [
        { label: 'andyhoanghieu@gmail.com', href: 'mailto:andyhoanghieu@gmail.com' },
        { label: '+84 967 679 803', href: 'tel:+84967679803' }
      ]
    },
    {
      label: 'Resume / CV',
      links: [
        {
          label: 'View CV (PDF)',
          href: 'https://drive.google.com/file/d/13UQoiGb84kneeu4nDRCCzEID9FDQPKCF/view'
        }
      ]
    }
  ],
  row2: [
    {
      label: 'More design stuff',
      links: [
        { label: 'Behance', href: 'https://www.behance.net/andyhoanghieu' },
        { label: 'Dribbble', href: 'https://dribbble.com/andyhoanghieu' }
      ]
    },
    {
      label: 'Design & life updates lately',
      links: [
        { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andyhoanghieu/' },
        { label: 'Instagram', href: 'https://instagram.com/_andy.hoaghieus_' },
        { label: 'Facebook', href: 'https://www.facebook.com/andy.hoaghieus' }
      ]
    }
  ],
  row3: [
    {
      label: 'Based in Hanoi, Vietnam',
      links: [{ label: 'andyhoanghieu.framer.ai', href: 'https://andyhoanghieu.framer.ai' }]
    }
  ]
} as const;

export const CREDITS_SECTIONS = [
  {
    label: 'Owner & Product Design',
    links: [{ label: 'Andy Hoang Hieu', href: 'https://www.linkedin.com/in/andyhoanghieu/' }]
  },
  {
    label: 'Character',
    links: [{ label: 'Astronaut Mascot', href: 'https://www.behance.net/andyhoanghieu' }]
  },
  {
    label: 'Development & Motion',
    links: [{ label: 'Andy Hoang Hieu', href: 'https://andyhoanghieu.framer.ai' }]
  }
] as const;

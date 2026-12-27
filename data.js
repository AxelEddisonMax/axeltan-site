/* ════════════════════════════════════════════════════════════════
   data.js — EVERYTHING you want to change is in this one file.
   Edit the text between the quotes ' ' and save. Pictures go in the
   img/ folder: put your picture there with the same file name and
   it replaces the placeholder automatically.
   ════════════════════════════════════════════════════════════════ */
var SITE = {

  /* ── HOME: the big words that appear when you scroll down a little ── */
  welcome: ['Welcome', 'to my', 'Website'],

  /* ── ABOUT ME ── */
  about: {
    hi: "Hi, I'm",
    name: 'Axel Tan',
    chinese: '狐狸哥',
    socialButton: 'Social media',          // clicking it jumps straight to Contact
    text: "Currently studying cybersecurity while working part-time as a swimming coach. Axel also do tiktok content and live streams every Friday.",
    projectButton: 'View Projects',
    projectLink: 'https://github.com/AxelEddisonMax',   
    photo: 'img/about1.png',               // main picture (furry)
    photoHover: 'img/about2.png'          // picture inside the small circle that follows the mouse (sniper)
  },

  /* ── GAMES I PLAY (left list). Add or delete { } lines freely.
     icon = a picture (game1.jpg ...). The letter badge flips to your picture when the mouse is over it. ── */
  gamesTitle: 'Games I Play',
  games: [
    { title: 'Operation One',       sub: 'Roblox',          tag: 'Shooter', icon: 'img/game1.png' },
    { title: 'Entry Point: Freelancer Cut',     sub: 'Roblox',      tag: 'Shooter', icon: 'img/game2.png' },
    { title: 'Violence District',   sub: 'Roblox',    tag: 'Survival', icon: 'img/game3.png' },
    { title: 'Guts & Blackpowder',        sub: 'Roblox',    tag: 'Shooter', icon: 'img/game4.jpg' },
    { title: 'Honor of Kings', sub: 'Mobile',   tag: 'MOBA', icon: 'img/game5.png' },
    { title: 'GTA V',     sub: 'Open World',   tag: 'PC', icon: 'img/game6.png' }
  ],

  /* ── EXPERIENCE (right list) ── */
  experienceTitle: 'Experience',
  experience: [
    { title: 'Foundation in IT',     sub: 'Multimedia University',          tag: 'Study',   year: '2026', icon: 'img/exp1.jpg' },
    { title: 'Swimming Coach',       sub: 'Teaching swimming lessons',             tag: 'Work',    year: '2026', icon: 'img/exp2.png' },
    { title: 'Website Design',       sub: 'Coding gigs and personal websites',     tag: 'Freelance', year: '2026', icon: 'img/exp3.png' },
    { title: 'Content Creator',      sub: 'Fursuit videos on TikTok',              tag: 'Creator', year: '2026', icon: 'img/exp4.jpg' }
  ],

  /* ── GALLERY FOLDERS (About page). Click a folder to open it, then click a picture to go to Portfolio ── */
  folders: [
    { key: 'art',  title: 'My Art' },
    { key: 'suit', title: 'Fursuit' }
  ],

  /* ── PORTFOLIO = Fan art (+ your own art and fursuit tabs) ── */
  portfolioTitle: 'Portfolio',
  tabs: [
    { key: 'fan',  label: 'Fan Art' },
    { key: 'art',  label: 'My Art' },
    { key: 'suit', label: 'Fursuit' }
  ],
  items: {
    /* Fan art: title, artist, platform (button text), link (artist's page), img, desc */
    fan: [
      { title: 'The Scenery of Aurora Borealis', artist: 'Edwolf', platform: 'Linktree', link: 'https://linktr.ee/Edwolfdao', img: 'fansart/art1.jpg', desc: 'cold winter day in Norway where Aurora is beautiful and Axel loves it' },
      { title: 'AxelOwO',     artist: 'Alfredoesart', platform: 'Instagram', link: 'https://www.instagram.com/alfredoesart/?hl=en', img: 'fansart/art2.jpg', desc: 'OwO' },
      { title: 'AxelFanart',     artist: 'Alfredoesart', platform: 'Instagram', link: 'https://www.instagram.com/alfredoesart/?hl=en', img: 'fansart/art3.jpg', desc: 'None' },
      { title: 'Kouhai Axel',     artist: 'iyuix06', platform: 'Twitter / X', link: 'https://x.com/iYuix06', img: 'fansart/art4.jpg', desc: 'Axel fox drawn doing the kitsune sign / gesture' },
      { title: 'Axel taking a break',     artist: 'Kai', platform: 'TikTok', link: 'https://www.tiktok.com/@kailovemoon?_r=1&_t=ZS-9CV5fi0OvF1', img: 'fansart/art5.jpg', desc: 'Axel drinking his favourite drink "Kopi Peng"' },
      { title: 'Iced Coffee Break',    artist: 'Sample Artist 5', platform: 'Instagram', link: 'https://www.instagram.com/', img: 'fansart/art6.jpg', desc: 'Sample text: Axel with his favourite iced coffee.' }
    ],
    /* My art / Fursuit: title, desc, img */
    art: [
      { title: 'Artwork 1', desc: '', img: 'art/art1.jpg' },
      { title: 'Artwork 2', desc: '', img: 'art/art2.jpg' },
      { title: 'Artwork 3', desc: '', img: 'art/art3.jpg' },
      { title: 'Artwork 4', desc: '', img: 'art/art4.jpg' },
      { title: 'Artwork 5', desc: '', img: 'art/art5.jpg' },
      { title: 'Artwork 6', desc: '', img: 'art/art6.jpg' }
    ],
    suit: [
      { title: 'Fursuit 1', desc: 'Axel usually wear fursuits like doom seek revenge', img: 'fursuit/fursuit1.jpg' },
      { title: 'Fursuit 2', desc: 'Oh! Group photo from Furtech.', img: 'fursuit/fursuit2.jpg' },
      { title: 'Fursuit 3', desc: 'Wuff!', img: 'fursuit/fursuit3.jpg' },
      { title: 'Fursuit 4', desc: 'BFF~ brother fursuit forever', img: 'fursuit/fursuit4.jpg' },
      { title: 'Fursuit 5', desc: 'Kimi is friend', img: 'fursuit/fursuit5.jpg' },
      { title: 'Fursuit 6', desc: 'Furtech Group photo strike again!', img: 'fursuit/fursuit6.jpg' }
    ]
  },

  /* ── the photos that fly from far to near under the portfolio (up to 9, change the pictures) ── */
  momentsTitle: 'Moments',
  moments: ['img/moment1.jpg', 'img/moment2.jpg', 'img/moment3.jpg', 'img/moment4.jpg', 'img/moment5.jpg', 'img/moment6.jpg', 'img/moment7.jpg', 'img/moment8.jpg', 'img/moment9.jpg'],

  /* ── CONTACT ── */
  contactTitle: 'Contact Me',
  contact: [
    { name: 'Discord',  handle: '_axeltan',            link: 'https://discord.gg/mDkd5TjB28',                     icon: 'discord',  color: '#5865F2' },
    { name: 'Roblox',   handle: 'profile 1108341430',  link: 'https://www.roblox.com/users/1108341430/profile',   icon: 'roblox',   color: '#e53935' },
    { name: 'Facebook', handle: 'AxelFurrylover',      link: 'https://www.facebook.com/AxelFurrylover',           icon: 'facebook', color: '#1877F2' },
    { name: 'TikTok',   handle: '@axeltan2008',        link: 'https://www.tiktok.com/@axeltan2008',               icon: 'tiktok',   color: '#111111' }
  ],
  contactPhoto: 'img/me.png',

  /* ── 3 BOXES above Find Me / Comments. Edit the text inside the quotes. ── */
  infoBoxes: [
    { icon: '🐾', title: 'Fursuit Rules', items: [
      'Please ask before you hug me or take a photo.',
      'No pulling the tail, ears or head.',
      'Videos are welcome, just ask first.',
      'Keep it friendly and family safe.'
    ] },
    { icon: '🦊', title: 'About Axel Tan', items: [
      'Hi, I am Axel Tan 狐狸哥 from Malaysia.',
      'I love fursuitting, do content for everyone to enjoy and share my passion on making website and coding.',
      'I also play games and swim.',
      'Come say hi on Discord or TikTok!'
    ] },
    { icon: '🤝', title: 'Collab & Photos', items: [
      'Want a photo or video together? Message me.',
      'Artists, share me your fan art about me, I will post it on my website.',
      'I usually reply within a few days.'
    ] }
  ],

  /* ── COMMENTS: visitors write a message and everyone can read it ──
     Paste your Firebase Realtime Database address below (see README.txt, step by step).
     While it is empty the comments only work on your own device (demo mode). */
  firebaseUrl: 'https://axelwebsite-e0d8d-default-rtdb.asia-southeast1.firebasedatabase.app/',

  footer: '© 2026 Axel Tan'
};

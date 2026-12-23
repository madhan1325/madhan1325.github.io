/* ======================================================================
   YOUR WORK. One entry per poster on the wall.

   at    where it hangs on desktop: [first column, first row, columns wide, rows tall]
         on a 24-column wall. Phones ignore this and stack two across.
   tilt  degrees of rotation.   wide: true = full width on phones.

   Each section opens with the painting assets/art/<id>.svg. Its "prop" is the small
   drawing beside the posters, and the section's own "at" is where that drawing stands.

   A film poster ("art") is drawn by the site: a still printed in a few inks,
   with a title on top. Its look lives in css/site.css under .p-<id>.
     still   image in assets/, or yt: a YouTube id to use that video's thumbnail
     inks    dark to light, the colours the still is printed in
     lines   the title, one entry per line
   A film poster with "layers" is built from artwork in assets/img/films, back to front.
   A name that starts with a dot is a shape drawn in css/site.css, and .shape>picture puts a picture inside it.
   '.slats' is a turning billboard with the three pictures in tri.webp, stacked top to bottom.
     mark    a drawn title from assets/img/films, used instead of the typed one
     cut     true = the drawn title is coloured by css/site.css
     over    true = the title sits on the artwork instead of above the credit line
     own     true = the original thumbnail is the artwork, so the title goes in the bar below it
   A bill (no "art") shows a cover exactly as you made it.

   clip  short silent loop that plays on hover.
   What a click does:  yt = plays the YouTube video,  sound = plays that video
   file with sound,  url = opens Instagram,  large = shows the artwork big.
   ====================================================================== */
window.WALL = [
  {
    id: 'films', title: 'Films and music', prop: 'projector', at: [1, 1, 8, 4], rows: 21,
    items: [
      { id: 'd50', art: true, own: true, at: [9, 1, 16, 10], tilt: .5, wide: true, yt: '4NvPfahWTLQ',
        layers: ['d50-bg', 'd50'], lines: ['D50'], kind: 'Dhanush mashup', by: 'Red Box' },
      { id: 'storm', art: true, at: [1, 5, 8, 10], tilt: -1, wide: true, yt: 'ltdwPz6Q2S4',
        layers: ['storm-hall', 'storm-rush', 'storm-man'], mark: 't-storm', lines: ['Silent', 'Storm'], kind: 'Short film', by: 'Red Box' },
      { id: 'split', art: true, at: [9, 11, 8, 11], tilt: -.6, yt: 'AlZs3LU30IM', list: 'PLc5baTa0m9c8fi4nf8kYr3dpCZzYCcfx6', clip: 'clips/split.mp4',
        layers: ['.rip>rip-a', '.rip two>rip-b'], mark: 't-split', cut: true, lines: ['Split'], kind: 'Short film', by: 'Outbox Studios' },
      { id: 'poova', art: true, at: [1, 15, 8, 7], tilt: .8, clip: 'clips/poova.mp4', sound: 'clips/poova-sound.mp4',
        layers: ['poova', '.bloom', '.bloom two'], lines: ['Poova Pola'], kind: 'Lyrical video' },
      { id: 'montage', art: true, at: [17, 11, 8, 6], tilt: .7, wide: true, sound: 'clips/montage-sound.mp4',
        layers: ['.slats'], lines: ['Montages'], kind: 'Portraits and places' },
      { id: 'under', art: true, at: [17, 17, 8, 5], tilt: -.6, wide: true, yt: 'fJf0jXhr3oo',
        layers: ['wall-off', 'wall-on', '.dusk', 'under-man'], mark: 'ug-title', lines: ['Underground Methods'], kind: 'Vlog', by: 'Red Box' }
    ]
  },
  {
    id: 'motion', title: 'Motion and product', prop: 'auto', at: [8, 1, 17, 3], rows: 23, stencil: [15, 17, 10, 6],
    items: [
      { id: 'doocti', art: true, own: true, at: [1, 1, 7, 13], tilt: .8, clip: 'clips/doocti.mp4', sound: 'clips/doocti-sound.mp4',
        layers: ['doocti'], lines: ['Doocti'], kind: 'Reel' },
      { id: 'chatops', art: true, at: [8, 4, 10, 9], tilt: -.7, wide: true, still: 'img/chatops.webp', clip: 'clips/chatops.mp4', sound: 'clips/chatops-sound.mp4',
        inks: ['#0b2b4a', '#0a7d86', '#7fd6c2', '#ffffff'], lines: ['ChatOps', '.Health'], kind: 'Product demo' },
      { id: 'tevatel-reel-01', at: [18, 4, 7, 12], tilt: 1, title: 'Tevatel AI chatbot', url: 'https://www.instagram.com/reel/DdEMpOxNUjJ/', alt: 'Tevatel AI chatbot reel: a robot beside chat replies' },
      { id: 'tevatel-reel-02', at: [1, 14, 8, 10], tilt: -.9, title: 'Tevatel brand reel', url: 'https://www.instagram.com/reel/DgHc8BnTaeR/', alt: 'Tevatel reel: a man facing the Tevatel office at dusk' },
      { id: 'tevatel-reel-03', at: [9, 13, 6, 11], tilt: .6, title: 'Tevatel contact centre', url: 'https://www.instagram.com/reel/De_hlUct0oK/', alt: 'Tevatel reel: agents with headsets in a busy contact centre' }
    ]
  },
  {
    id: 'reels', title: 'Reels', prop: 'boat', at: [1, 1, 10, 3], rows: 21, space: [1, 15, 6, 7],
    items: [
      { id: 'influencers-reel-01', at: [1, 4, 6, 11], tilt: -1, title: 'Auto / Rapido Sambavangal', by: 'microdramatv', url: 'https://www.instagram.com/reel/DOLqmFJkvwi/', alt: 'Reel cover: Auto / Rapido Sambavangal, a man on a phone call' },
      { id: 'brands-reel-03', at: [7, 4, 5, 9], tilt: 1.2, title: 'Correcta irukkum!', by: 'VOW', url: 'https://www.instagram.com/reel/DKeJnDjyEjn/', alt: 'Reel cover: a man in yellow pointing at the VOW app' },
      { id: 'brands-reel-02', at: [12, 1, 5, 9], tilt: -.7, title: '10,000+ couples ah?', by: 'VOW', url: 'https://www.instagram.com/reel/DLKcpZgR69L/', alt: 'Reel cover: 10,000+ couples ah?' },
      { id: 'brands-reel-01', at: [17, 1, 4, 7], tilt: .9, title: 'Procrastinating', by: 'Ravi_Unscripted', url: 'https://www.instagram.com/reel/DJeJGmUyGKX/', alt: 'Reel cover: Ravi in front of a Procrastinating illustration' },
      { id: 'influencers-reel-02', at: [21, 1, 4, 7], tilt: -1.2, title: 'Micro drama', by: 'microdramatv', url: 'https://www.instagram.com/reel/DOQrhIoEoWQ/', alt: 'Reel cover: a man in a blue shirt making an OK sign' },
      { id: 'models-reel-02', at: [7, 13, 5, 9], tilt: -1, title: 'Portrait reel', by: 'Chapter 5', url: 'https://www.instagram.com/reel/DSSEwo3kzf7/', alt: 'Reel cover: a woman in lavender reading in a field' },
      { id: 'models-reel-01', at: [12, 10, 5, 10], tilt: .7, title: 'Fashion reel', by: 'Chapter 5', url: 'https://www.instagram.com/reel/Ddtgb2xCWwb/', alt: 'Reel cover: a woman in a yellow kurta on red stone steps' },
      { id: 'models-reel-03', at: [17, 8, 8, 14], tilt: -.5, title: 'Saree portrait', by: 'Chapter 5', url: 'https://www.instagram.com/reel/DSfQtmDk9Tf/', alt: 'Reel cover: a woman in a red saree looking over her shoulder' }
    ]
  },
  {
    id: 'design', title: 'Posters and carousels', prop: 'paints', at: [1, 1, 7, 4], rows: 24,
    items: [
      { id: 'tevatel-dec23', at: [16, 1, 9, 12], tilt: -.6, title: 'One panel for patient calls', by: 'Tevatel carousel', large: true, more: 'https://www.instagram.com/p/DhSsXLUk33r/', alt: 'Carousel cover: One panel for patient calls, with the Doocti bird mascot in a headset' },
      { id: 'tevatel-dec14', at: [8, 2, 8, 11], tilt: .7, title: 'Insurance renewals with AI', by: 'Tevatel poster', large: true, more: 'https://www.instagram.com/p/Dg7ajJ0Nrtc/', alt: 'Poster: Insurance renewals with AI, a man relaxing on a bean bag with a laptop' },
      { id: 'tevatel-dec02', at: [16, 13, 9, 12], tilt: .6, title: 'Calls keep coming', by: 'Tevatel carousel', large: true, more: 'https://www.instagram.com/p/DgchTcVkwGn/', alt: 'Carousel cover: Calls keep coming. Customers keep leaving. A worried man holding two ringing phones' },
      { id: 'tevatel-nov30', at: [1, 5, 7, 10], tilt: -1, title: 'Smart communication', by: 'Tevatel poster', large: true, more: 'https://www.instagram.com/p/DgXXaYpE1Lp/', alt: 'Poster: Smart communication for a smarter business, two people reaching for a WhatsApp cube' },
      { id: 'tevatel-nov27', at: [8, 13, 8, 11], tilt: -.8, title: 'Patient engagement', by: 'Tevatel poster', large: true, more: 'https://www.instagram.com/p/DgPml-fk67t/', alt: 'Poster: AI-powered patient engagement, a clinic chat on a phone' },
      { id: 'tevatel-carousel-01', at: [1, 15, 7, 10], tilt: .9, title: 'Busy lines', by: 'Tevatel carousel', large: true, more: 'https://www.instagram.com/p/Df89DPBk52s/', alt: 'Carousel cover: When lines are busy, patients call elsewhere' }
    ]
  }
];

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
   A name that starts with a dot is a shape drawn in css/site.css.
     over    true = the title sits on the artwork instead of above the credit line
   A bill (no "art") shows a cover exactly as you made it.

   clip  short silent loop that plays on hover.
   What a click does:  yt = plays the YouTube video,  sound = plays that video
   file with sound,  url = opens Instagram,  large = shows the artwork big.
   ====================================================================== */
window.WALL = [
  {
    id: 'films', title: 'Films and music', prop: 'projector', at: [1, 1, 8, 4], rows: 26,
    items: [
      { id: 'split', art: true, at: [9, 1, 7, 12], tilt: -.6, yt: 'AlZs3LU30IM', list: 'PLc5baTa0m9c8fi4nf8kYr3dpCZzYCcfx6',
        layers: ['split-b', 'split-a', '.cutline'], lines: ['Split'], kind: 'Short film', by: 'Outbox Studios' },
      { id: 'd50', art: true, at: [16, 1, 9, 12], tilt: .8, wide: true, yt: '4NvPfahWTLQ',
        layers: ['.rays', '.big', 'd50'], lines: ['D50'], kind: 'Dhanush mashup', by: 'Red Box' },
      { id: 'storm', art: true, at: [1, 5, 8, 10], tilt: -1, wide: true, yt: 'ltdwPz6Q2S4',
        layers: ['storm', '.rain', '.bolt'], over: true, lines: ['Silent', 'Storm'], kind: 'Short film', by: 'Red Box' },
      { id: 'under', art: true, at: [1, 15, 8, 12], tilt: .7, yt: 'fJf0jXhr3oo',
        layers: ['.rings', 'under'], lines: ['Underground', 'Methods'], kind: 'Vlog with L1 Gaming Café', by: 'Red Box' },
      { id: 'montage', art: true, at: [9, 13, 8, 6], tilt: .6, wide: true, clip: 'clips/montage.mp4', sound: 'clips/montage-sound.mp4',
        layers: ['.strip-a', '.strip-b'], over: true, lines: ['Montages'], kind: 'Portraits and places' },
      { id: 'poova', art: true, at: [9, 19, 8, 8], tilt: -.9, wide: true, clip: 'clips/poova.mp4', sound: 'clips/poova-sound.mp4',
        layers: ['poova', '.bloom', '.bloom two'], lines: ['Poova Pola'], kind: 'Lyrical video' },
      { id: 'wedding', art: true, at: [17, 13, 8, 14], tilt: .5, wide: true, clip: 'clips/wedding.mp4', sound: 'clips/wedding-sound.mp4',
        layers: ['wedding', '.garland'], lines: ['Wedding', 'Montage'], kind: 'Wedding film' }
    ]
  },
  {
    id: 'motion', title: 'Motion and product', prop: 'auto', at: [10, 1, 15, 3], rows: 22, stencil: [15, 17, 10, 6],
    items: [
      { id: 'thaka', art: true, at: [1, 1, 9, 12], tilt: .8, wide: true, still: 'img/thaka-red.webp', clip: 'clips/thaka.mp4', sound: 'clips/thaka-sound.mp4',
        inks: ['#2a0508', '#c1121f', '#ff7a00', '#ffe14a'], lines: ['Thika', 'Thaka', 'Thaka'], kind: 'Typography reel' },
      { id: 'chatops', art: true, at: [10, 4, 8, 9], tilt: -.7, wide: true, still: 'img/chatops.webp', clip: 'clips/chatops.mp4', sound: 'clips/chatops-sound.mp4',
        inks: ['#0b2b4a', '#0a7d86', '#7fd6c2', '#ffffff'], lines: ['ChatOps', '.Health'], kind: 'Product demo' },
      { id: 'tevatel-reel-01', at: [18, 4, 7, 12], tilt: 1, title: 'Tevatel AI chatbot', url: 'https://www.instagram.com/reel/DdEMpOxNUjJ/', alt: 'Tevatel AI chatbot reel: a robot beside chat replies' },
      { id: 'tevatel-reel-02', at: [1, 13, 8, 10], tilt: -.9, title: 'Tevatel brand reel', url: 'https://www.instagram.com/reel/DgHc8BnTaeR/', alt: 'Tevatel reel: a man facing the Tevatel office at dusk' },
      { id: 'tevatel-reel-03', at: [9, 13, 6, 10], tilt: .6, title: 'Tevatel contact centre', url: 'https://www.instagram.com/reel/De_hlUct0oK/', alt: 'Tevatel reel: agents with headsets in a busy contact centre' }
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
    id: 'design', title: 'Posters and carousels', prop: 'paints', at: [1, 1, 8, 4], rows: 21,
    items: [
      { id: 'tevatel-carousel-02', at: [9, 1, 7, 9], tilt: .7, title: 'WhatsApp message types', by: 'Tevatel carousel', large: true, more: 'https://www.instagram.com/p/DcSnvtME7Td/', alt: 'Carousel cover: 4 WhatsApp message types that move businesses forward' },
      { id: 'tevatel-poster-01', at: [16, 1, 9, 12], tilt: -.6, title: 'Click to call', by: 'Tevatel poster', large: true, alt: 'Poster: Your next lead is one click away' },
      { id: 'tevatel-poster-03', at: [1, 5, 8, 10], tilt: -1.1, title: 'Waiting for calls?', by: 'Tevatel poster', large: true, alt: 'Poster: Waiting for calls? A figure leaning on a giant green handset' },
      { id: 'tevatel-carousel-01', at: [9, 10, 7, 9], tilt: -.8, title: 'Busy lines', by: 'Tevatel carousel', large: true, more: 'https://www.instagram.com/p/Df89DPBk52s/', alt: 'Carousel cover: When lines are busy, patients call elsewhere' },
      { id: 'tevatel-poster-02', at: [1, 15, 7, 7], tilt: .9, title: 'WhatsApp API', by: 'Tevatel poster', large: true, alt: 'Poster: Transform your communication with WhatsApp API' },
      { id: 'tevatel-carousel-03', at: [17, 13, 8, 8], tilt: 1, title: 'AI voice agents', by: 'Tevatel carousel', large: true, alt: 'Carousel cover: Still handling every customer call manually?' }
    ]
  }
];

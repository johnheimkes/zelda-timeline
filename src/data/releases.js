// The release-order page: every game from the story timeline, plus official remakes and
// remasters (text-only cards), in the order each first came out, grouped into one section per
// run of releases on the same console. When the series moves to another console and later
// comes back, the console gets a second section with the same colors.
// Each section maps to a Vuetify theme of the same id (see src/plugins/vuetify.js).
// Game summaries come from the story timeline in timeline.js, matched by slug. Remakes and
// remasters carry their own summary. Ports, re-releases and enhanced editions aren't listed.
// Dates are each game's earliest release anywhere, from its English Wikipedia infobox.

import { eras } from './timeline'

const palettes = {
  nes: { background: '#140f11', surface: '#23191c', primary: '#ef6a5f', secondary: '#d8d2ca', glow: '#8f2b25' },
  snes: { background: '#110f1b', surface: '#1d1a31', primary: '#ab9ff5', secondary: '#e8c870', glow: '#56459f' },
  gameboy: { background: '#0e130b', surface: '#182114', primary: '#aed257', secondary: '#dbe6a8', glow: '#56742a' },
  n64: { background: '#0b101d', surface: '#141c34', primary: '#ffcc4d', secondary: '#7fb0ff', glow: '#2f56b8' },
  gbc: { background: '#09141a', surface: '#11242b', primary: '#46d6cc', secondary: '#ff9fb8', glow: '#1b8780' },
  gba: { background: '#0e0f1e', surface: '#181a36', primary: '#8d97ff', secondary: '#ffcf70', glow: '#4249b5' },
  gamecube: { background: '#130d1c', surface: '#211633', primary: '#d48bff', secondary: '#ffb35c', glow: '#7036a8' },
  wii: { background: '#0c1218', surface: '#16202b', primary: '#bfe3ff', secondary: '#8fd0ff', glow: '#3e7299' },
  ds: { background: '#14100b', surface: '#241c14', primary: '#ffa25e', secondary: '#c4d4e4', glow: '#9a5a26' },
  '3ds': { background: '#170c11', surface: '#28161e', primary: '#ff6f8a', secondary: '#ffd37a', glow: '#a12f4a' },
  wiiu: { background: '#0a140f', surface: '#13241b', primary: '#6fe39c', secondary: '#bfe3ff', glow: '#2a8a5a' },
  switch: { background: '#0a1219', surface: '#12212d', primary: '#45cbff', secondary: '#ff7468', glow: '#1f78a8' },
  switch2: { background: '#160c16', surface: '#261627', primary: '#f07bdc', secondary: '#7fe0ff', glow: '#9a2f8a' },
}

const sections = [
  {
    id: 'nes',
    title: 'Nintendo Entertainment System',
    subtitle: '1986 to 1987',
    blurb:
      "Where it all started. Both games launched first in Japan on the Famicom Disk System, then came to the NES on cartridges with a battery so you could save your quest.",
    games: [
      ['the-legend-of-zelda', 'February 21, 1986', 'Japan'],
      ['zelda-ii', 'January 14, 1987', 'Japan'],
    ],
  },
  {
    id: 'snes',
    title: 'Super Nintendo',
    subtitle: '1991',
    blurb:
      'A Link to the Past brought the Light and Dark Worlds, and set the pattern for overworlds and dungeons that the series followed for years.',
    games: [['a-link-to-the-past', 'November 21, 1991', 'Japan']],
  },
  {
    id: 'gameboy',
    title: 'Game Boy',
    subtitle: '1993',
    blurb: 'The series goes portable for the first time, on a small black-and-white screen.',
    games: [['links-awakening', 'June 6, 1993', 'Japan']],
  },
  {
    id: 'n64',
    title: 'Nintendo 64',
    subtitle: '1998',
    blurb:
      'The jump to 3D. Targeting, a day and night cycle, and an ocarina whose songs still turn up across the series.',
    games: [['ocarina-of-time', 'November 21, 1998', 'Japan']],
  },
  {
    id: 'gbc',
    title: 'Game Boy Color',
    subtitle: '1998',
    blurb: "Three weeks after Ocarina of Time, Link's Awakening came back in color.",
    games: [
      {
        kind: 'Remaster',
        of: 'links-awakening',
        slug: 'links-awakening-dx',
        title: "Link's Awakening DX",
        date: 'December 12, 1998',
        region: 'Japan',
        summary:
          'The Game Boy original in full color, with a new optional dungeon built around colors and photos to collect from a camera shop.',
      },
    ],
  },
  {
    id: 'n64-return',
    palette: 'n64',
    title: 'Nintendo 64',
    subtitle: '2000, back on the console',
    blurb:
      "Majora's Mask reused Ocarina of Time's engine and many of its faces for a darker, stranger story.",
    games: [['majoras-mask', 'April 27, 2000', 'Japan']],
  },
  {
    id: 'gbc-return',
    palette: 'gbc',
    title: 'Game Boy Color',
    subtitle: '2001, back on the handheld',
    blurb:
      'Two games released on the same day, made by Capcom’s Flagship studio. A password from one carries your progress into the other.',
    games: [['oracle-games', 'February 27, 2001', 'Japan']],
  },
  {
    id: 'gba',
    title: 'Game Boy Advance',
    subtitle: '2002',
    blurb:
      'Four Swords came packaged with A Link to the Past and was built for friends playing together over link cables.',
    games: [['four-swords', 'December 2, 2002', 'North America']],
  },
  {
    id: 'gamecube',
    title: 'GameCube',
    subtitle: '2002 to 2004',
    blurb:
      'A cel-shaded ocean in The Wind Waker, then four Links at once, with Game Boy Advance systems as controllers for multiplayer.',
    games: [
      ['the-wind-waker', 'December 13, 2002', 'Japan'],
      ['four-swords-adventures', 'March 18, 2004', 'Japan'],
    ],
  },
  {
    id: 'gba-return',
    palette: 'gba',
    title: 'Game Boy Advance',
    subtitle: '2004, back on the handheld',
    blurb: 'One more handheld adventure, again made by Flagship, and the origin story of the Four Sword.',
    games: [['minish-cap', 'November 4, 2004', 'Japan']],
  },
  {
    id: 'wii',
    title: 'Wii',
    subtitle: '2006',
    blurb:
      'Twilight Princess launched alongside the Wii in North America and used its pointer to aim. The GameCube version followed a few weeks later.',
    games: [['twilight-princess', 'November 19, 2006', 'North America', 'Also on GameCube']],
  },
  {
    id: 'ds',
    title: 'Nintendo DS',
    subtitle: '2007 to 2009',
    blurb: 'A sea voyage and a railway adventure, both played almost entirely with the stylus.',
    games: [
      ['phantom-hourglass', 'June 23, 2007', 'Japan'],
      ['spirit-tracks', 'December 7, 2009', 'North America'],
    ],
  },
  {
    id: '3ds',
    title: 'Nintendo 3DS',
    subtitle: '2011',
    blurb: 'The first Zelda on the 3DS was Ocarina of Time, remastered in stereoscopic 3D.',
    games: [
      {
        kind: 'Remaster',
        of: 'ocarina-of-time',
        slug: 'ocarina-of-time-3d',
        title: 'Ocarina of Time 3D',
        date: 'June 16, 2011',
        region: 'Japan and Europe',
        summary:
          'Ocarina of Time with new graphics, items managed on the touch screen and aiming by tilting the system. It also includes the rearranged Master Quest dungeons.',
      },
    ],
  },
  {
    id: 'wii-return',
    palette: 'wii',
    title: 'Wii',
    subtitle: '2011, back on the console',
    blurb: 'Skyward Sword needed Wii MotionPlus, so your sword followed the swing of your arm.',
    games: [['skyward-sword', 'November 18, 2011', 'Europe']],
  },
  {
    id: 'wiiu',
    title: 'Wii U',
    subtitle: '2013',
    blurb: "The series' first game in high definition was a remaster of The Wind Waker.",
    games: [
      {
        kind: 'Remaster',
        of: 'the-wind-waker',
        slug: 'the-wind-waker-hd',
        title: 'The Wind Waker HD',
        date: 'September 20, 2013',
        region: 'North America',
        summary:
          'The Wind Waker in high definition, with a faster sail, a shorter Triforce quest and the GamePad as a map and item screen.',
      },
    ],
  },
  {
    id: '3ds-return',
    palette: '3ds',
    title: 'Nintendo 3DS',
    subtitle: '2013 to 2015, back on the handheld',
    blurb:
      'A return to the Hyrule of A Link to the Past, a remake of Majora’s Mask and a three-player co-op game.',
    games: [
      ['a-link-between-worlds', 'November 22, 2013', 'North America and Europe'],
      {
        kind: 'Remake',
        of: 'majoras-mask',
        slug: 'majoras-mask-3d',
        title: "Majora's Mask 3D",
        date: 'February 13, 2015',
        region: 'North America and Europe',
        summary:
          "Majora's Mask with new graphics and a reworked save system, with more places to save your progress without resetting the three days.",
      },
      ['tri-force-heroes', 'October 22, 2015', 'Japan'],
    ],
  },
  {
    id: 'wiiu-return',
    palette: 'wiiu',
    title: 'Wii U',
    subtitle: '2016, back on the console',
    blurb:
      'Twilight Princess in high definition. Breath of the Wild came to the Wii U the next year, on the same day as the Switch version.',
    games: [
      {
        kind: 'Remaster',
        of: 'twilight-princess',
        slug: 'twilight-princess-hd',
        title: 'Twilight Princess HD',
        date: 'March 4, 2016',
        region: 'North America and Europe',
        summary:
          'Twilight Princess in high definition. A Wolf Link amiibo, included in some bundles, unlocks a new dungeon called the Cave of Shadows.',
      },
    ],
  },
  {
    id: 'switch',
    title: 'Nintendo Switch',
    subtitle: '2017 to 2024',
    blurb:
      'Breath of the Wild launched with the Switch and rebuilt the series around open exploration. The Switch also got a remake of Link’s Awakening and an HD Skyward Sword.',
    games: [
      ['breath-of-the-wild', 'March 3, 2017', null, 'Also on Wii U'],
      {
        kind: 'Remake',
        of: 'links-awakening',
        slug: 'links-awakening-2019',
        title: "Link's Awakening",
        date: 'September 20, 2019',
        summary:
          "Link's Awakening rebuilt in a toy-like style, with new Chamber Dungeons you assemble from rooms of the dungeons you've cleared.",
      },
      {
        kind: 'Remaster',
        of: 'skyward-sword',
        slug: 'skyward-sword-hd',
        title: 'Skyward Sword HD',
        date: 'July 16, 2021',
        summary:
          'Skyward Sword in high definition, with the option to swing the sword with the right stick instead of motion controls, plus autosave.',
      },
      ['tears-of-the-kingdom', 'May 12, 2023'],
      ['echoes-of-wisdom', 'September 26, 2024'],
    ],
  },
  {
    id: 'switch2',
    title: 'Nintendo Switch 2',
    subtitle: '2026',
    blurb: 'Ocarina of Time, remade for the Nintendo Switch 2.',
    games: [
      {
        kind: 'Remake',
        of: 'ocarina-of-time',
        slug: 'ocarina-of-time-2026',
        title: 'Ocarina of Time',
        date: 'November 5, 2026',
        summary: 'A remake of the 1998 game for the Nintendo Switch 2.',
      },
    ],
  },
]

const storyGames = new Map(eras.flatMap((era) => era.games).map((g) => [g.slug, g]))

const releasedOn = (date, region) => (region ? `${date} in ${region}` : date)

export const consoles = sections.map(({ palette, games, ...section }) => ({
  ...section,
  colors: palettes[palette ?? section.id],
  games: games.map((entry) => {
    // A remake or remaster: a text-only card, labeled with the game it's based on.
    if (!Array.isArray(entry)) {
      const { date, region, of, ...remake } = entry
      const original = storyGames.get(of)
      if (!original) throw new Error(`releases.js: no game with slug "${of}" in timeline.js`)
      return {
        ...remake,
        year: Number(date.slice(-4)),
        released: releasedOn(date, region),
        label: `${remake.kind} of ${original.title}`,
      }
    }
    const [slug, date, region, also] = entry
    const game = storyGames.get(slug)
    if (!game) throw new Error(`releases.js: no game with slug "${slug}" in timeline.js`)
    // `released` is shown under the year, and as the card subtitle on phones.
    return { ...game, released: releasedOn(date, region), also }
  }),
}))

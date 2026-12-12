export const pages = {
  story: {
    path: '/',
    file: 'index.html',
    title: 'Hyrule Chronicle',
    description:
      'A fan-made guide to the official Legend of Zelda chronology: every mainline game from Skyward Sword to Tears of the Kingdom, across all three branches.',
    ogTitle: 'The Legend of Zelda Timeline',
    ogDescription:
      'Every mainline Zelda game, from Skyward Sword to Tears of the Kingdom, across all three branches of the official timeline.',
  },
  release: {
    path: '/release-order/',
    file: 'release-order/index.html',
    title: 'Release Order | Hyrule Chronicle',
    description:
      'Every mainline Legend of Zelda game in the order it came out, from the NES in 1986 to the Nintendo Switch 2, grouped by console, with remakes and remasters.',
    ogTitle: 'The Legend of Zelda in Release Order',
    ogDescription:
      'Every mainline Zelda game in the order it came out, from the NES in 1986 to the Nintendo Switch 2, grouped by console, with remakes and remasters.',
  },
}

export const pageForPath = (path) =>
  path.replace(/\/+$/, '') === pages.release.path.replace(/\/+$/, '') ? 'release' : 'story'

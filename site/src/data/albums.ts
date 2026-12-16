export interface Track {
  title: string;
  file: string;
}

export interface Album {
  id: string;
  title: string;
  year: string;
  lineup: string;
  tracks: Track[];
}

export const albums: Album[] = [
  {
    id: 'for-friends-only',
    title: 'For Friends Only',
    year: '1984',
    lineup: 'Joe · Erwin · Harald · Helmut',
    tracks: [
      { title: 'Cheating Ladies',     file: '/audio/for-friends-only/01-07-cheating-ladies.mp3' },
      { title: 'Waiting for the Train', file: '/audio/for-friends-only/04-08-waiting-for-the-train.mp3' },
      { title: 'Big Black Chevrolet',  file: '/audio/for-friends-only/08-09-big-black-chevrolet.mp3' },
      { title: '20th Century Lover',   file: '/audio/for-friends-only/11-10-20th-century-lover.mp3' },
      { title: 'Boogie Man',           file: '/audio/for-friends-only/06-11-boogie-man.mp3' },
    ],
  },
  {
    id: 'but-we-like-it',
    title: '...but we like it',
    year: '1992',
    lineup: 'Joe · Erwin · Arno · Walter · Ebby',
    tracks: [
      { title: 'Coming Back',           file: '/audio/but-we-like-it/01-01-coming-back.mp3' },
      { title: 'Sitting by the Fire',   file: '/audio/but-we-like-it/03-02-sitting-by-the-fire.mp3' },
      { title: 'Really Got a Feeling',  file: '/audio/but-we-like-it/04-03-really-got-a-feeling.mp3' },
      { title: 'Just Another Day',      file: '/audio/but-we-like-it/06-04-just-another-day.mp3' },
      { title: 'Take My Hand',          file: '/audio/but-we-like-it/09-05-take-my-hand.mp3' },
    ],
  },
  {
    id: 'fiawabrunnerisch',
    title: 'Fiawabrunnerisch',
    year: '1990er',
    lineup: 'Joe · Erwin · Arno · Walter · Ebby',
    tracks: [
      { title: 'Brauna Zucka',           file: '/audio/fiawabrunnerisch/01-21-brauna-zucka.mp3' },
      { title: 'Warum? Wieso? Weshalb?', file: '/audio/fiawabrunnerisch/02-22-warum-wieso-weshalb.mp3' },
      { title: 'Kloane Prinzessin',      file: '/audio/fiawabrunnerisch/03-23-kloane-prinzessin.mp3' },
      { title: 'Wuidseelodasaitn',       file: '/audio/fiawabrunnerisch/06-24-wuidseelodasaitn.mp3' },
    ],
  },
  {
    id: 'bajo-2-4-u',
    title: 'BAJO 2 4 U',
    year: '2000er',
    lineup: 'Babsi · Joe',
    tracks: [
      { title: 'Strong Enough', file: '/audio/bajo-2-4-u/01-strong-enough.mp3' },
      { title: 'No Love',       file: '/audio/bajo-2-4-u/08-06-no-love.mp3' },
    ],
  },
  {
    id: 'asphalt2-live',
    title: 'Asphalt#2',
    year: '2009',
    lineup: 'Live in der Gerberei · 20. Mai 2009',
    tracks: [
      { title: 'Too Many People',  file: '/audio/asphalt2-live/07-31-too-many-people-live.mp3' },
      { title: 'Love Sneaking Up', file: '/audio/asphalt2-live/35-35-love-sneaking-up-live.mp3' },
    ],
  },
  {
    id: 'gerberei-live',
    title: 'Gerberei Live',
    year: '2009',
    lineup: 'Live in der Gerberei',
    tracks: [
      { title: 'Country Boy',  file: '/audio/gerberei-live/09-33-country-boy-live.mp3' },
      { title: 'Coming Back',  file: '/audio/gerberei-live/03-34-coming-back-live.mp3' },
    ],
  },
];

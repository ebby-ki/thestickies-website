export interface Track {
  title: string;
  file: string;
  description?: string;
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
      { title: 'Cheating Ladies',       file: '/audio/for-friends-only/01-07-cheating-ladies.mp3',       description: 'Es ist das erste Stück auf der LP „For Friends Only" der Sticky Fingers, die wir 1984 aufgenommen haben. Es war damals eine der ersten Langspielplatten einer Rockband in Tirol. Die Besetzung: Joe (Liachtei) singt und spielt Gitarre, Erwin Raffler ist ebenfalls für Gesang und Gitarre verantwortlich, Harald Lanzinger ist der Bassist und Helmut Pletzenauer bearbeitet das Schlagzeug.' },
      { title: 'Waiting for the Train', file: '/audio/for-friends-only/04-08-waiting-for-the-train.mp3', description: 'Eine Akustikgitarrennummer und eine der Eigenkompositionen, die öfter im Radio auf Ö3 gelaufen ist. Man hat mich immer ganz aufgeregt angerufen, wenn\'s gerade zu hören war. Es ist eine meiner ältesten Eigenkompositionen (Anfang 80er) und deshalb im Original auf unserer LP „For Friends Only" zu finden.' },
      { title: 'Big Black Chevrolet',   file: '/audio/for-friends-only/08-09-big-black-chevrolet.mp3',   description: 'In diesem Song schimpfe ich im Text über reiche Schönlinge.' },
      { title: '20th Century Lover',    file: '/audio/for-friends-only/11-10-20th-century-lover.mp3',    description: 'Diesen Song habe ich mehr oder weniger für Erwin geschrieben und er singt ihn einfach genial.' },
      { title: 'Boogie Man',            file: '/audio/for-friends-only/06-11-boogie-man.mp3',            description: 'Ein typischer Sticky Fingers Song mit Slide-Gitarre und Mundharmonika von unserer LP „For Friends Only".' },
    ],
  },
  {
    id: 'but-we-like-it',
    title: '...but we like it',
    year: '1992',
    lineup: 'Joe · Kurt · Arno · Peter · Ebby',
    tracks: [
      { title: 'Coming Back',          file: '/audio/but-we-like-it/01-01-coming-back.mp3',          description: 'Dieses Stück ist von der CD „…but we like it!" aus den 90ern und wurde in folgender Besetzung eingespielt: Joe (Liachtei) – Gesang und Gitarre, Peter Neubauer - Synthi, Arno Schwaiger - Bass und Ebby - drums. Erwin Raffler singt die 2. Stimme(n) dazu und Kurt Wieser steuert ein Solo bei.' },
      { title: 'Sitting by the Fire',  file: '/audio/but-we-like-it/03-02-sitting-by-the-fire.mp3',  description: 'Die Idee ist nach einem Abend am Kaminfeuer entstanden und es ist deshalb letzten Endes doch ein „Lovesong" geworden.' },
      { title: 'Really Got a Feeling', file: '/audio/but-we-like-it/04-03-really-got-a-feeling.mp3', description: 'Ein rock \'n\'rolliger Sticky Fingers Song.' },
      { title: 'Just Another Day',     file: '/audio/but-we-like-it/06-04-just-another-day.mp3',     description: 'Eines meiner typischen Akustikgitarrenstücke mit umgestimmter Gitarre. Es erzählt vom Stress eines Arbeitstages, speziell nach Konzertabenden. Die fantastische 2. Stimme ist von Erwin.' },
      { title: 'Take My Hand',         file: '/audio/but-we-like-it/09-05-take-my-hand.mp3',         description: 'Eine Eigenkomposition, die genau so gut von den „Stones" sein könnte. Es ist auch von der CD „… but we like it!". Bei diesem Stück sitzt Walter Graf am Schlagzeug.' },
    ],
  },
  {
    id: 'fiawabrunnerisch',
    title: 'Fiawabrunnerisch',
    year: '1990er',
    lineup: 'Joe · Kurt · Peter · Rainer · Ebby · Peter (Zuckasax) · Tiger (Prinzessinbass) · Murks (2. Prinzessinsolo)',
    tracks: [
      { title: 'Brauna Zucka',           file: '/audio/fiawabrunnerisch/01-21-brauna-zucka.mp3',           description: 'Alle kennen natürlich das Original von den Stones. Es ist eine Jagger/Richards Komposition und es war einfach einmal eine Idee, es im Fiawabrunner Dialekt zu singen. Hier hört man Joe (Liachtei) mit Gesang und Gitarre, Rainer am Bass, Ebby am Schlagzeug und „Pedro Pedale" am Sax!' },
      { title: 'Warum? Wieso? Weshalb?', file: '/audio/fiawabrunnerisch/02-22-warum-wieso-weshalb.mp3', description: 'Eine meiner schönsten Eigenkompositionen, die auch zum Nachdenken anregt! Man hört die wunderschöne Stimme von Babsi Pletzenauer (Fischer) und im Mittelteil gibt\'s ein Soloduell zwischen mir (Liachtei) und Kurt Wieser.' },
      { title: 'Kloane Prinzessin',      file: '/audio/fiawabrunnerisch/03-23-kloane-prinzessin.mp3',      description: 'Eine „Chuck Berry" Nummer, typisch für die „Klebrigen Finger", wird hier im Dialekt gesungen. Peter Neubauer spielt Klavier und Markus Niedermoser steuert ein Solo bei.' },
      { title: 'Wuidseelodasaitn',       file: '/audio/fiawabrunnerisch/06-24-wuidseelodasaitn.mp3',       description: 'Das ist der Versuch eines Akustikgitarrenstückes von Jimmy Page. Ich kann mich noch gut erinnern, dass es beim Aufnehmen ziemlich kalt war und deshalb die „Sticky Fingers" nicht ganz so geschmeidig spielten, noch dazu gehörte Fingerpicking sowieso nie zu meinen Stärken. Nach 3 – 4 Versuchen habe ich aufgegeben, den kurzen Versuch dann aber trotzdem auf der CD „Fiawabrunnerisch" veröffentlicht.' },
    ],
  },
  {
    id: 'bajo-2-4-u',
    title: 'BAJO 2 4 U',
    year: '2000er',
    lineup: 'Babsi · Joe',
    tracks: [
      { title: 'Strong Enough', file: '/audio/bajo-2-4-u/01-strong-enough.mp3', description: 'Babsi Pletzenauer (Fischer) spielt am Bass und singt ein Stück von Sheryl Crow. "Are you strong enough to be her man?"' },
      { title: 'No Love',       file: '/audio/bajo-2-4-u/08-06-no-love.mp3',    description: 'Dieses etwas traurige Liebeslied ist von der BaJo-CD „2 4 U". Bitte genießen sie eines meiner besseren Solis im Mittelteil und besonders die Engelsstimmen von Babsi Pletzenauer (Fischer) und Simone Prosser beim Refrain.' },
    ],
  },
  {
    id: 'asphalt2-live',
    title: 'ASPHALT#2',
    year: '2009 – Live in der Alten Gerberei · 20. Mai 2009',
    lineup: 'Joe · Elli · Lizzy · Andy · Ebby',
    tracks: [
      { title: 'Too Many People',  file: '/audio/asphalt2-live/07-31-too-many-people-live.mp3',  description: 'Diese Eigenkomposition würde irgendwie zur Coronakrise passen, wurde aber schon lange vorher von uns komponiert und live gespielt. Die Hauptstimme wird von „Elli" gesungen, die diesen Song super interpretiert.' },
      { title: 'Love Sneaking Up', file: '/audio/asphalt2-live/35-35-love-sneaking-up-live.mp3', description: 'Eine Tom Snow/Jimmy Scott Komposition, die ich von Bonnie Raitt kenne, und mit der wir oft unsere Konzerte angefangen haben. Ich treffe mit der Slidegitarre – weil\'s eben live ist – leider manche Töne nicht ganz genau, aber wegen der fantastischen Stimme von Lizzy ist der Song trotzdem hörenswert.' },
      { title: 'Country Boy',      file: '/audio/gerberei-live/09-33-country-boy-live.mp3',      description: 'Eine typische „Liachtei" Eigenkomposition aus den 90er Jahren in einer Liveversion und vom Thema her aktueller denn je. Das Original wäre auf der CD „… but we like it!" mit Mundharmonika und Slide zu finden. Ich hoffe ihr habt sie zuhause?!' },
      { title: 'Coming Back',      file: '/audio/gerberei-live/03-34-coming-back-live.mp3',      description: 'Unsere Eigenkomposition ist hier einmal live zu hören.' },
    ],
  },
];

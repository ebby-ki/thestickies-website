export interface Member {
  name: string;
  role: string;
  period: string;
}

export const members: Member[] = [
  { name: 'Joe Lichtmannegger',   role: 'Gesang, Gitarre',    period: '1981–' },
  { name: 'Erwin Raffler',        role: 'Gesang, Gitarre',    period: '1981–' },
  { name: 'Harald Lanzinger',     role: 'Bass',               period: '1981–1980er' },
  { name: 'Helmut Pletzenauer',   role: 'Schlagzeug',         period: '1981–1980er' },
  { name: 'Pletzer Mich',         role: 'Bass',               period: '1980er' },
  { name: 'Schwaiger Arno',       role: 'Bass',               period: '1990er' },
  { name: 'Graf Walter',          role: 'Schlagzeug',         period: '1990er' },
  { name: 'Wieser Kurt',          role: 'Gitarre',            period: '1990er' },
  { name: 'Neubauer Peter',       role: 'Synthesizer',        period: '1990er' },
  { name: 'Ebbrecht Erich (Ebby)', role: 'Schlagzeug',       period: '1990er–2000er' },
  { name: 'Batural Kaan',         role: 'Bass',               period: '2000er' },
  { name: 'Pletzenauer Babsi',    role: 'Bass',               period: '2000er–' },
  { name: 'Gerlinde',             role: 'Gesang',             period: '2000er–' },
  { name: 'Lizzy',                role: 'Gesang',             period: '2000er–' },
  { name: 'Tina',                 role: 'Gesang',             period: '2000er–' },
  { name: 'Mariko',               role: 'Gesang',             period: '2000er–' },
];

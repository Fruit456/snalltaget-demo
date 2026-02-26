export interface RoutePoint {
  name: string;
  x: number;
  y: number;
}

export interface TrainRoute {
  id: string;
  name: string;
  color: string;
  points: RoutePoint[];
}

export const trainRoutes: TrainRoute[] = [
  {
    id: 'stockholm-kopenhamn',
    name: 'Stockholm – Köpenhamn',
    color: '#E50000',
    points: [
      { name: 'Stockholm', x: 370, y: 155 },
      { name: 'Norrköping', x: 345, y: 195 },
      { name: 'Malmö', x: 275, y: 305 },
      { name: 'Köpenhamn', x: 260, y: 315 },
    ],
  },
  {
    id: 'stockholm-berlin',
    name: 'Stockholm – Berlin',
    color: '#D4A853',
    points: [
      { name: 'Stockholm', x: 370, y: 155 },
      { name: 'Malmö', x: 275, y: 305 },
      { name: 'Köpenhamn', x: 260, y: 315 },
      { name: 'Hamburg', x: 225, y: 380 },
      { name: 'Berlin', x: 275, y: 405 },
    ],
  },
  {
    id: 'stockholm-are',
    name: 'Stockholm – Åre',
    color: '#4A90D9',
    points: [
      { name: 'Stockholm', x: 370, y: 155 },
      { name: 'Sundsvall', x: 380, y: 80 },
      { name: 'Östersund', x: 320, y: 55 },
      { name: 'Åre', x: 290, y: 50 },
    ],
  },
  {
    id: 'malmo-oslo',
    name: 'Malmö – Oslo',
    color: '#2ECC71',
    points: [
      { name: 'Malmö', x: 275, y: 305 },
      { name: 'Göteborg', x: 250, y: 240 },
      { name: 'Oslo', x: 225, y: 175 },
    ],
  },
  {
    id: 'stockholm-osterrike',
    name: 'Stockholm – Österrike',
    color: '#9B59B6',
    points: [
      { name: 'Stockholm', x: 370, y: 155 },
      { name: 'Malmö', x: 275, y: 305 },
      { name: 'Hamburg', x: 225, y: 380 },
      { name: 'München', x: 250, y: 460 },
      { name: 'Salzburg', x: 275, y: 470 },
    ],
  },
];

export const cities: RoutePoint[] = [
  { name: 'Stockholm', x: 370, y: 155 },
  { name: 'Malmö', x: 275, y: 305 },
  { name: 'Göteborg', x: 250, y: 240 },
  { name: 'Oslo', x: 225, y: 175 },
  { name: 'Köpenhamn', x: 260, y: 315 },
  { name: 'Berlin', x: 275, y: 405 },
  { name: 'Hamburg', x: 225, y: 380 },
  { name: 'Åre', x: 290, y: 50 },
  { name: 'Östersund', x: 320, y: 55 },
  { name: 'Salzburg', x: 275, y: 470 },
];

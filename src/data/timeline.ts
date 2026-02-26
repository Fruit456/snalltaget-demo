export interface TimelineEvent {
  year: number;
  title: string;
  description: string;
  highlight?: boolean;
}

export const timelineEvents: TimelineEvent[] = [
  {
    year: 2006,
    title: 'Allt börjar med en liggvagn',
    description: 'En skadad liggvagn i Luleå leder till köpet av tio vagnar. Ett nytt tågbolag föds.',
  },
  {
    year: 2007,
    title: 'Första tåget rullar',
    description: 'Den 31 januari avgår det första tåget Göteborg–Stockholm–Åre i samband med Alpina VM. Utmanartåget utmanar SJ:s monopol.',
    highlight: true,
  },
  {
    year: 2009,
    title: 'Konkurrens på spåren',
    description: 'Riksdagen öppnar för konkurrenståg på helger. Den 3 juli rullar vi ut från Stockholm C mot Malmö – på minuten.',
  },
  {
    year: 2010,
    title: 'Total avreglering',
    description: 'SJ:s monopol avskaffas helt. Vi etablerar tätare tidtabell och priserna på sträckan Malmö–Stockholm sjunker med 50 kr.',
    highlight: true,
  },
  {
    year: 2012,
    title: 'Berlin – här kommer vi!',
    description: 'Vi startar sommar- och vårtrafik till Berlin, en av Europas mest spännande städer.',
  },
  {
    year: 2013,
    title: 'Snälltåget blir till',
    description: 'Vi byter namn från Veolia Transport till Snälltåget – ett varumärke som speglar vilka vi är.',
    highlight: true,
  },
  {
    year: 2018,
    title: 'Renoverade vagnar',
    description: 'Nyrenoverade sittvagnar och restaurangvagnar rullar ut i trafik mellan Malmö och Stockholm.',
  },
  {
    year: 2021,
    title: 'Nattåg till Berlin via Köpenhamn',
    description: 'Premiär för linjen Stockholm–Malmö–København–Hamburg–Berlin. Snälltåget kommer till Danmark!',
    highlight: true,
  },
  {
    year: 2022,
    title: 'EUs längsta nattåg',
    description: 'Ny linje Malmö–Salzburg – ca 170 mil och EUs längsta nattågslinje. Vi fyller 15 år!',
    highlight: true,
  },
  {
    year: 2024,
    title: 'Köpenhamn–Stockholm',
    description: 'Snälltåget startar dagtåg på sträckan Köpenhamn–Stockholm.',
  },
  {
    year: 2025,
    title: 'Internationell expansion',
    description: 'Vi går med i AJC för internationella tågresenärer. Rethmann Gruppe tar över aktiemajoriteten i vår ägare Transdev.',
  },
  {
    year: 2026,
    title: 'Nya horisonter',
    description: 'Dagtåg till Hamburg och Oslo. Snälltåget fortsätter växa och knyta ihop Skandinavien med Europa.',
    highlight: true,
  },
];

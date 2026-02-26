const newsItems = [
  'NYHET! Raka spåret till Oslo – dagliga avgångar från 15 juni 2026',
  'NYHET! Dagtåg Stockholm–Hamburg från 4 maj 2026',
  'Boka ditt nattåg till Berlin redan idag',
  'Snälltåget till Vasaloppet den 1 mars',
];

const separator = ' ● ';

export function NewsBanner() {
  const content = newsItems.join(separator);
  const fullBlock = content + separator;
  const duplicatedContent = fullBlock + fullBlock;

  return (
    <div className="group w-full overflow-hidden bg-snall-red py-3">
      <div
        className="flex whitespace-nowrap text-sm font-medium text-white animate-marquee group-hover:pause-marquee"
        style={{ width: 'max-content' }}
      >
        <span className="inline-block px-4">{duplicatedContent}</span>
      </div>
    </div>
  );
}

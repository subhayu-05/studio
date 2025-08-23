
'use client';

import Image from 'next/image';

const logos = [
  { name: 'Tech Innovators Magazine', src: 'https://placehold.co/150x50.png', hint: 'magazine logo' },
  { name: 'Future of Work Summit', src: 'https://placehold.co/150x50.png', hint: 'summit logo' },
  { name: 'AI Weekly Podcast', src: 'https://placehold.co/150x50.png', hint: 'podcast logo' },
  { name: 'EdTech Today', src: 'https://placehold.co/150x50.png', hint: 'blog logo' },
  { name: 'CareerDevs Conference', src: 'https://placehold.co/150x50.png', hint: 'conference logo' },
];

export function AsFeaturedIn() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <h2 className="text-center text-lg font-semibold leading-8 text-muted-foreground animate-on-scroll">
          As featured in
        </h2>
        <div className="mx-auto mt-10 grid max-w-lg grid-cols-2 items-center gap-x-8 gap-y-10 sm:max-w-xl sm:grid-cols-3 lg:mx-0 lg:max-w-none lg:grid-cols-5 animate-on-scroll" style={{animationDelay: '0.2s'}}>
          {logos.map((logo) => (
            <Image
              key={logo.name}
              className="col-span-1 max-h-12 w-full object-contain"
              src={logo.src}
              alt={logo.name}
              width={158}
              height={48}
              data-ai-hint={logo.hint}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

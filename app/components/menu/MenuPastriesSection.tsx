import ScallopBorder from '~/components/ui/ScallopBorder';
import type {Location} from './LocationToggle';
import {MenuItemCard} from './shared';

type PastryItem = {name: string; price: string; image: string; tag?: string};

// Year-round pastries — identical at both Greenville and Seneca.
const sharedPastries: PastryItem[] = [
  {
    name: 'Cinnamon roll',
    price: '$3.15',
    image: '/menu-images/shared/year-round/cinnamon-roll.png',
    tag: 'Tues & Sat only',
  },
  {
    name: 'Chocolate chip cookie',
    price: '$3.15',
    image: '/menu-images/shared/year-round/choc-chip-cookie.png',
  },
  {
    name: 'GF banana chocolate chip loaf',
    price: '$3.15',
    image: '/menu-images/shared/year-round/gf-choc-banana-loaf.png',
  },
];

const pastryItems: Record<Location, PastryItem[]> = {
  greenville: [...sharedPastries],
  seneca: [...sharedPastries],
};

export default function MenuPastriesSection({location}: {location: Location}) {
  const items = pastryItems[location];

  return (
    <>
      <div className="bg-[#f0f2ea] rotate-180">
        <ScallopBorder color="#e4ceb4" />
      </div>

      <div className="bg-[#e4ceb4] rounded-b-[32px] ">
        <section className="px-6 md:px-16 max-w-screen-xl mx-auto py-16 md:py-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-semibold text-black">
              Year-Round Goodies
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {items.map((item) => (
              <MenuItemCard
                key={item.name}
                name={item.name}
                price={item.price}
                image={item.image}
                tag={item.tag}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

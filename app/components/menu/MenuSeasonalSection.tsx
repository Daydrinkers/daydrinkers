import type {Location} from './LocationToggle';
import {MenuItemCard} from './shared';

type SeasonalMenuItem = {
  name: string;
  price: string;
  image: string;
  tag?: string;
};

// Shared winter seasonal items — offered at both Greenville and Seneca.
const sharedItems: SeasonalMenuItem[] = [
  {
    name: 'Bacon brie roll',
    price: '$3.15',
    image: '/menu-images/shared/winter-26/bacon-brie-roll.png',
  },
  {
    name: 'Cranberry orange scone',
    price: '$3.15',
    image: '/menu-images/shared/winter-26/cranberry-orange-scone.png',
  },
  {
    name: 'Gingerbread muffin',
    price: '$3.15',
    image: '/menu-images/shared/winter-26/gingerbread-muffin.png',
  },
  {
    name: 'Apple cream cheese danish',
    price: '$3.15',
    image: '/menu-images/shared/winter-26/apple-cream-cheese-danish.png',
  },
];

const seasonalItems: Record<Location, SeasonalMenuItem[]> = {
  greenville: [...sharedItems],
  seneca: [
    ...sharedItems,
    {
      name: 'GF sweet potato loaf',
      price: '$3.15',
      image: '/menu-images/seneca/winter-26/gf-sweet-potato-load.png',
    },
    {
      name: 'Oatmeal creampie',
      price: '$3.15',
      image: '/menu-images/seneca/winter-26/oatmeal-creampie.png',
    },
  ],
};

export default function MenuSeasonalSection({location}: {location: Location}) {
  const items = seasonalItems[location];

  return (
    <section className="bg-[#f0f2ea] px-6 md:px-16 max-w-screen-xl mx-auto py-16 md:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-semibold text-black">
          Seasonal Selections
        </h2>
        <p className="text-base text-black mt-2">
          Baked fresh and made to disappear.
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-12">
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
  );
}

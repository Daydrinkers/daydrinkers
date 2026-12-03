import {useState} from 'react';
import type {MetaFunction} from 'react-router';
import MenuHeroSection from '~/components/menu/MenuHeroSection';
import MenuSeasonalSection from '~/components/menu/MenuSeasonalSection';
import MenuPastriesSection from '~/components/menu/MenuPastriesSection';
import MenuDrinksSection from '~/components/menu/MenuDrinksSection';
import MenuCollageSection from '~/components/menu/MenuCollageSection';
import LocationToggle, {type Location} from '~/components/menu/LocationToggle';

export const meta: MetaFunction = () => {
  return [{title: 'Daydrinkers | Menu'}];
};

export default function MenuPage() {
  const [location, setLocation] = useState<Location>('greenville');

  return (
    <div className="min-h-screen bg-[#f0f2ea]">
      <MenuHeroSection />
      <MenuDrinksSection />
      {/* <MenuSummerDrinksSection /> */}

      {/* Pastries — location-specific, chosen via the toggle below */}
      <div className="bg-[#f0f2ea] text-center px-6 pt-16 md:pt-24">
        <h2 className="text-4xl md:text-5xl font-bold text-black">Pastries</h2>
      </div>
      <LocationToggle location={location} onLocationChange={setLocation} />
      <MenuSeasonalSection location={location} />
      <MenuPastriesSection location={location} />
      {/* <MenuGrabAndGoSection location={location} /> */}
      <MenuCollageSection />
    </div>
  );
}

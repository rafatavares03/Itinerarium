'use client'

import { use } from 'react';
import { useBusLines } from '../hooks/useBusLines';
import BusLineCard from '../components/busLineCard';
import { useCity } from '../hooks/useCity';
import UserNav from '../components/userNav';
import Link from 'next/link';

export default function City({
  params
}: {
  params: Promise<{cityId: string}>
}) {
  const { cityId } = use(params);
  const {city, loading: cityLoading} = useCity(cityId);
  const {busLines, setBusLines, loading} = useBusLines(parseInt(cityId));

  return (
    <>
      <div className="grid grid-cols-5 auto-rows-auto w-7xl mx-auto py-5 gap-6">
        {busLines.map(busLine => (
          <Link href={`/${cityId}/${busLine.codigo}`} key={busLine.id}>
            <BusLineCard busLine={busLine}/>
          </Link>
        ))}
      </div>
    </>
  );
}
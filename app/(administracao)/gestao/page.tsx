'use client'

import { useSession } from "next-auth/react";
import CityManager from "../_components/cityManager";

export default function City() {
  const { data: session, status } = useSession();
  const cityId = session?.user?.city;
  
  return (
      <CityManager cityId={cityId}/>
  );
}
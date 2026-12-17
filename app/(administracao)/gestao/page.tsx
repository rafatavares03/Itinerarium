'use client'

import { useSession } from "next-auth/react";
import CityManager from "../_components/cityManager";

export default function City() {
  const { data: session, status } = useSession();
  const cityId = session?.user?.city;

  if (status === "loading") {
    return <p>Carregando...</p>;
  }

  if (status === "unauthenticated" || !session?.user?.city) {
    return <p>Não foi possível exibir sua cidade.</p>;
  }
  
  return (
      <CityManager cityId={cityId}/>
  );
}
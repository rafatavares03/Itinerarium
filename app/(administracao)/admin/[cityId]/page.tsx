'use client'

import { use } from "react";
import CityManager from "../../_components/cityManager";

export default function City({
  params,
}: {
  params: Promise<{cityId: string}>
}) {
  const {cityId} = use(params);
  return (
    <CityManager cityId={cityId}/>
  );
}
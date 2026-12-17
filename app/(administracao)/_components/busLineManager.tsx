"use client"

import { useActionState, useEffect, useState } from "react";
import Form from "next/form"
import { CidadeDetails } from "@/types/cidade";
import { Ponto } from "@/types/ponto";
import { createBusLineAction, CreateBusLineState } from "../../actions/busLineActions";
import { BusLineBasic } from "@/types/busLine";
import GoBackButton from "@/app/components/goBackButton";
import BusRouteManager from "./busRouteManager";
import BusScheduleManager from "./busScheduleManager";
import LineCommentsList from "./lineCommentsList";
import BusLineMenu from "./busLineMenu";

export enum Options {
  basic = "Informações básicas",
  routes = "Trajetos",
  schedules = "Horários",
  comments = "Comentários",
}

const initialState: CreateBusLineState = {
  success: false
};

export default function BusLineManager({
  city,
  line,
  busStops,
  onBackClick
}: {
  city: CidadeDetails | null,
  line: BusLineBasic | null,
  busStops: Ponto[],
  onBackClick: () => void
}) {
  const [state, createBusLine, isPending] = useActionState(createBusLineAction, initialState);
  const [busLine, setBusLine] = useState<BusLineBasic>({
    id: line?.id ?? -1,
    codigo: line?.codigo ?? "",
    origem: line?.origem ?? "",
    destino: line?.destino ?? "",
    cidade_id: line?.cidade_id ?? city?.id ?? -1,
    tarifa: line?.tarifa ?? "",
  });
  const [selectedOption, setSelectedOption] = useState<Options>(Options.basic);
  const labelStyle = "font-semibold mr-3";
  const inputStyle = "bg-space-indigo-700 outline-0 text-white text-sm py-1 px-3 rounded-md";
  const buttonStyle = "py-1 bg-icy-aqua-400 rounded-md text-space-indigo-700 font-semibold cursor-pointer w-2xs";

  if(!city) return <></>

  useEffect(() => {
    if (state.success && state.data) {
      setBusLine(state.data)
    }
}, [state]);

  return (
    <>
      <div className="w-7xl">

        <GoBackButton onClick={onBackClick} style="size-[30px] text-icy-aqua-500">
          <span className="font-semibold font-display">Voltar</span>
        </GoBackButton>
      </div>
      <div className="w-full h-130 flex items-center relative mt-3">
        <BusLineMenu 
          selectedOption={selectedOption} 
          onSelect={(option) => setSelectedOption(option)}
          hasLineId={line !== null}
        />
        <div className="flex-1 px-5 h-full">
          {selectedOption === Options.basic &&

            <Form action={createBusLine} className="flex flex-col justify-center items-center h-120 gap-5">
              <div className="flex gap-3 w-3xl items-center py-3 border-2 border-space-indigo-700 p-10 rounded-lg">
                <input type="hidden" name="city" value={busLine.cidade_id}/>
                <input type="hidden" name="id" value={busLine.id} />
                <div className="flex flex-col gap-2">
                  <div>
                    <label htmlFor="code" className={labelStyle}>Código</label>
                    <input type="text" name="code" id="code" value={busLine.codigo}
                    onChange={(e) => setBusLine((prev) => ({...prev, codigo: e.target.value}))} 
                    className={inputStyle + " text-end"}
                    />
                  </div>
                  <div className="flex">
                    <label htmlFor="fare" className={labelStyle}>Tarifa</label>
                    <input type="text" name="fare" id="fare" inputMode="decimal" placeholder="0,00" value={busLine.tarifa}
                      onChange={(e) => setBusLine(prev => ({...prev, tarifa: e.target.value}))}
                      className={inputStyle + " text-end"}
                      />
                  </div>
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <div className="flex-1 flex">
                    <label htmlFor="origin" className={labelStyle}>Origem</label>
                    <input type="text" name="origin" id="origin" value={busLine.origem} 
                      onChange={(e)=> setBusLine(prev => ({...prev, origem: e.target.value}))} 
                      className={inputStyle + " flex-1"}
                    />
                  </div> 
                  <div className="flex-1 flex">
                    <label htmlFor="destination" className={labelStyle}>Destino</label>
                    <input type="text" name="destination" id="destination" value={busLine.destino} 
                      onChange={(e)=> setBusLine(prev => ({...prev, destino: e.target.value}))} 
                      className={inputStyle + " flex-1"}
                      />
                  </div>
                </div>
              </div>
              <button type="submit" className={buttonStyle}>Salvar</button>
            </Form>
          }
          {selectedOption === Options.routes &&
            <div className="py-5">
              <BusRouteManager
                bounds={city.enquadramento}
                busLine={busLine.id}
                city={busLine.cidade_id}
                origin={busLine.origem}
                destination={busLine.destino}
                busStops={busStops}
                />
            </div>
          }
          {selectedOption === Options.schedules &&
            <div className="py-5">
              <BusScheduleManager
                line={busLine.id}
                origin={busLine.origem}
                destination={busLine.destino}
              />
            </div>
          }
          {line && selectedOption === Options.comments &&
            <div  className="pb-5">
              <LineCommentsList lineId={busLine.id}/>
            </div>
          }
        </div>
      </div>
    </>
  )
}
import Header from "./components/header";
import CityCards from "./components/cityCards";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header cityId={undefined}/>
      <div className="h-[calc(100vh-80px)] relative px-20">
        <Image src="/images/banner.jpg" alt="Banner" fill loading="eager"/>
          <div className="absolute inset-0 bg-black/65"></div>
          <div className="relative z-10 w-2xl h-full flex flex-col justify-end py-10 gap-5">
            <h1 className="font-title text-white text-7xl italic">Itinerar.io</h1>
            <p className="text-gray-200">Encontre linhas de ônibus, consulte trajetos, horários e descubra como chegar ao seu destino. 
              Tudo o que você precisa para se locomover pela cidade com mais facilidade e praticidade.
            </p>
            <Link href={"/login"}>Área de gerenciamento</Link>
          </div>
      </div>
      <div className="py-20">
        <CityCards/>
      </div>
    </>
  );
}

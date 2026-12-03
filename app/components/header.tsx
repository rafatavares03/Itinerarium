import { getCityBasicInfoAction } from "../actions/cityActions";
import Link from "next/link";
import UserNav from "./userNav";
import { FaArrowAltCircleLeft } from "react-icons/fa";
import { auth } from "@/auth";

export default async function Header({
  cityId,
}: {
  cityId?: string | undefined,
}) {
  const session = await auth()
  const user = session?.user ?? null;
  const isAuthenticated = !!session?.user;
  const cityUser = session?.user.city ?? undefined;
  const id = parseInt(cityId ?? cityUser ?? '');
  const data = Number.isNaN(id) ? null : await getCityBasicInfoAction(id);
  const city = data?.data ?? null;
  let basePath = "/";
  if(isAuthenticated && user.role !== "USER") {
    basePath += (user.role === "ADMIN") ? "admin/" : "gestao/";
  }
  
  return (
    <header className="w-full h-[80px] bg-space-indigo-700 flex items-center px-6">
      <div className="w-full h-[80px] bg-space-indigo-700 grid grid-cols-3 grid-rows-1">
        {!isAuthenticated && (user.role === "ADMIN") &&
          <div className="flex justify-start items-center">
            <Link href={`${basePath}`} className="flex justify-start items-center gap-2">
              <FaArrowAltCircleLeft className="size-[30px] text-icy-aqua-400" /> 
              <span className="text-icy-aqua-100">Voltar às cidades</span>
            </Link>
          </div>
        }
        {city && 
        <div className="flex justify-center items-center col-start-2">
            <Link href={`${basePath}${(isAuthenticated && user.role === "ADMIN_MUN") ? '' : city.id}`}
              className="text-center text-dusty-grape-100 text-2xl flex-1 font-bold font-title">
                {`${city?.nome} - ${city?.uf}`}
            </Link>
          </div>
        }
        {isAuthenticated &&
          <div className="flex justify-end items-center col-start-3">
            <UserNav user={user}/>
          </div>
        }
      </div>
    </header>
  )
}
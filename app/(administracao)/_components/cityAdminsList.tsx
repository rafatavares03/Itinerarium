'use client';

import { useCityAdmins } from '@/app/hooks/useCityAdmins';
import { useState } from 'react';
import Modal from '../../components/modal';
import RegisterForm from '../../components/auth/registerForm';
import { IoIosCloseCircle } from 'react-icons/io';
import { MdDeleteForever } from "react-icons/md";
import { deleteUserAction } from '@/app/actions/userActions';
import { User } from '@/types/user';
import { CiCirclePlus } from "react-icons/ci";

export default function CityAdminsList({
  cityId
}: {
  cityId: string
}) {
  const { admins, loading, error } = useCityAdmins(cityId);
  const [modal, setModal] = useState(false);

  async function handleDelete(admin: User) {
    const res = await deleteUserAction(admin);

    if (!res.success) {
      return;
    }
}

  if (loading) return <p>Carregando administradores...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="flex flex-col justify-center items-center p-5 border-2 w-4xl rounded-md bg-white">
      {admins.length === 0 ? (
        <p>Nenhum administrador encontrado.</p>
      ) : (
        <ul className="bg-space-ndigo-800 w-full h-96">
          {admins.map((admin) => (
            <li key={admin.id} className="p-2 flex justify-between items-center border-b-2 border-dusty-grape-100">
              <span className="font-semibold gap-3">{admin.name}</span>
              <span className="text-sm text-gray-500">{admin.email}</span>
              <button type="button" onClick={() => handleDelete(admin)} className="text-red-500">
                <MdDeleteForever className="size-[25px]"/>
              </button>
            </li>
          ))}
        </ul>
      )}
      <button type="button" 
        className="px-3 py-1 bg-icy-aqua-700 text-white font-semibold flex items-center gap-1 rounded-md"
        onClick={() => setModal(true)}
      >
        <CiCirclePlus className='size-[25px]'/>
        Adicionar
      </button>
      <Modal open={modal}>
        <div className="relative">
          <IoIosCloseCircle className="absolute cursor-pointer size-[30px] top-px right-px" onClick={() => setModal(false)}/>
          <RegisterForm cityId={cityId}/>
        </div>
      </Modal>
    </div>
  );
}
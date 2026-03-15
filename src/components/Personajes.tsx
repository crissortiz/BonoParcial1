"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";

const BgColorHouses = {
    Gryffindor: 'bg-[#740001] text-white',
    Slytherin: 'bg-[#1A472A] text-white',
    Ravenclaw: 'bg-[#0E1A40] text-white',
    Hufflepuff: 'bg-[#FFD800] text-black',
    NoHouse: 'bg-[#D1D5DB] text-black',
}


export default function Personajes({ personajes }: { personajes: any[] }) {
    const params = useParams();
    const lang = params.lang;
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {personajes.map((personaje) => {
                const casaClass = BgColorHouses[personaje.house as keyof typeof BgColorHouses] || BgColorHouses.NoHouse;
                return (
                    <Link
                        key={personaje.id}
                        href={`/${lang}/personaje/${personaje.id}`}
                        className=''>
                        <div
                            className={`border p-4 rounded-lg shadow-md flex flex-col items-center transition-transform hover:scale-105 ${casaClass}`}
                        >
                            <h3 className="font-bold text-lg mb-2">{personaje.name}</h3>
                            <div className="relative w-full h-64 mb-2">
                                <Image
                                    alt={personaje.name}
                                    src={personaje.image || 'https://via.placeholder.com/150'}
                                    fill
                                    className="object-cover rounded-md border border-white/20"
                                />
                            </div>

                        </div>
                    </Link>
                );
            })}
        </div>
    );
}
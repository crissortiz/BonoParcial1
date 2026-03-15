import Image from "next/image";
import { getDictionary, type Locale } from '../../app/[lang]/directorios'


const BorderColorHouses = {
    Gryffindor: 'border-[#740001]',
    Slytherin: 'border-[#1A472A]',
    Ravenclaw: 'border-[#0E1A40]',
    Hufflepuff: 'border-[#FFD800]',
    NoHouse: 'border-[#D1D5DB]',
}

export default async function PersonajeDetalle({ params, personaje }: { params: Promise<{ lang: string, id: string }>, personaje: any }) {
    const { lang, id } = await params
    const dict = await getDictionary(lang as Locale)
    const colorBorde = BorderColorHouses[personaje.house as keyof typeof BorderColorHouses] || BorderColorHouses.NoHouse;


    return (

        <div className="container mx-auto p-10">
            <h1 className="bg-header-hp-yellow text-2xl flex flex-col items-center py-10 px-4">{personaje.name}</h1>
            <div className={`grid grid-cols-2 gap-1 border-2 shadow-2xl ${colorBorde}`}>


                <div className="p-8 flex flex-col justify-center text-white">


                    <div className="space-y-4 text-lg">
                        <p>{dict.products.House} : {personaje.house || 'Sin casa'}</p>
                        <p>{dict.products.Gender} : {personaje.gender}</p>
                        <p>{dict.products.Wand} : {personaje.wand.core}</p>
                        <p>{dict.products.Wood} : {personaje.wand.wood}</p>
                        <p>{dict.products.Length} : {personaje.wand.length}</p>
                    </div>
                </div>
                <div className="relative h-[500px]">
                    <Image
                        alt={personaje.name}
                        src={personaje.image || 'https://via.placeholder.com/400x600?text=No+Image'}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>
            </div>
        </div>
    );
}
import { getDictionary, type Locale } from '../../directorios'
import PersonajeDetalle from '@/src/components/personajeDetalle';


export default async function Page({ params }: { params: Promise<{ lang: string, id: string }> }) {
    const { lang, id } = await params
    const dict = await getDictionary(lang as Locale)


    const res = await fetch('https://hp-api.onrender.com/api/characters');
    const personaje = await res.json()

    const personajeSeleccionado = personaje.find((char: any) => char.id === id)

    return (
        <PersonajeDetalle params={params} personaje={personajeSeleccionado} />
    )
}



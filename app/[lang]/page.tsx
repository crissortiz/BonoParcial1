import { getDictionary, type Locale } from './directorios'
import Personajes from '@/src/components/Personajes';

async function primeros12() {
  const res = await fetch('https://hp-api.onrender.com/api/characters');
  const items = await res.json();
  return items.slice(0, 12);
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const dict = await getDictionary(lang as Locale)
  const personajes = await primeros12()

  return (
    <div className='flex flex-col items-center py-10 px-4'>
      <h1 className='bg-header-hp-yellow'>{dict.products.Title}</h1>
      <p className='bg-text-black'>{dict.products.Description}</p>
      <Personajes personajes={personajes} />
    </div>
  )
}



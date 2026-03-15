import Image from "next/image";
import Link from 'next/link';

export default function Header({ lang }: { lang: string }) {
    return (
        <header className='bg-header-hp-yellow flex flex-col items-center py-10 px-4'>
            <Link href={`/${lang}`}>
                <Image src="https://www.clipartmax.com/png/full/71-713336_harry-potter-logo-harry-potter-logo-png.png" alt="Logo" width={100} height={100} />
            </Link>
        </header>
    );
}

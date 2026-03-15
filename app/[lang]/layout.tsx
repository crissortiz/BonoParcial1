import "../globals.css";
import Header from '@/src/components/Header';
import Footer from '@/src/components/Footer';

export default async function LangLayout({ children, params }: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <html lang={lang}>
      <body>
        <Header lang={lang}></Header>
        <main className='bg-main-hp-gray min-h-screen'>
          {children}
        </main>
        <Footer></Footer>
      </body >
    </html >
  );
}

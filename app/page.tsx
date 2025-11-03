import Head from 'next/head';
import Navbar from '../components/Navbar';
import Section from '../components/section';
import About from '../components/about';

export default function Home() {
  return (
    <>
      <Head>
        <title>Karel Felix J - Portofolio</title> 
        <meta name="description" content="Portofolio oleh Karel Felix J." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Navbar />
      <main>
        <Section />
        <About />
      </main>
    </>
  );
}
import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AboutAgencySection from '@/components/sections/AboutAgencySection';

export const metadata: Metadata = {
  title: 'About Us — Local_launchweb',
  description: 'Meet the team behind Local_launchweb. 450+ local businesses launched with guaranteed 14-day delivery.',
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        <AboutAgencySection fullPage />
      </main>
      <Footer />
    </>
  );
}

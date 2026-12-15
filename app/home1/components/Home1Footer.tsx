import Link from 'next/link';
import { Camera, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandLogo from '@/components/branding/BrandLogo';
import {
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  TIKTOK_URL,
  buildWhatsAppUrl,
} from '@/lib/homepage-data';

export default function Home1Footer() {
  return (
    <>
      <footer className="border-t border-white/10 bg-[#060608] pt-16 pb-28 sm:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <Link href="/home1" aria-label="Komukuna Studio" className="inline-block">
                <BrandLogo surface="dark" className="!h-20 !w-32" sizes="128px" />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-[#A19E95]">
                #MomenSempurna BersamaKomukuna. Mengabadikan momen spesial Anda menjadi kenangan fisik dan digital yang elegan.
              </p>
            </div>

            <div>
              <h2 className="home1-mono text-xs uppercase tracking-[0.18em] text-[#D8C39E]">
                Layanan
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A19E95]">
                <li><a href="#layanan" className="hover:text-white">Photobooth Unlimited</a></li>
                <li><a href="#videobooth" className="hover:text-white">Video Booth 360°</a></li>
                <li><a href="#usp" className="hover:text-white">Custom Template</a></li>
                <li><Link href="/portofolio" className="hover:text-white">Arsip Portofolio</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="home1-mono text-xs uppercase tracking-[0.18em] text-[#D8C39E]">
                Kontak
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#A19E95]">
                <li className="flex items-center gap-2.5">
                  <Phone size={15} className="text-[#E85C90]" />
                  <a
                    href={buildWhatsAppUrl('Halo Komukuna, saya mau tanya jadwal & pricelist.')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail size={15} className="text-[#D8C39E]" />
                  <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-white">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin size={15} className="text-[#D8C39E]" />
                  <span>Jombang &amp; Mojokerto, Indonesia</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="home1-mono text-xs uppercase tracking-[0.18em] text-[#D8C39E]">
                Ikuti Kami
              </h2>
              <div className="mt-4 flex gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Komukuna Studio"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F2EB] transition-colors hover:border-[#E85C90] hover:bg-[#E85C90]"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Komukuna Studio"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F2EB] transition-colors hover:border-[#D8C39E] hover:text-[#D8C39E]"
                >
                  <Camera size={18} />
                </a>
              </div>
              <p className="home1-mono mt-3 text-xs text-[#A19E95]">@komukunastudio</p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A19E95] sm:flex-row">
            <p>&copy; {new Date().getFullYear()} Komukuna Studio. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/kebijakan-privasi" className="hover:text-white">Kebijakan Privasi</Link>
              <Link href="/syarat-ketentuan" className="hover:text-white">Syarat &amp; Ketentuan</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={buildWhatsAppUrl('Halo Komukuna, saya mau cek jadwal & pricelist Photobooth / Video 360.')}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="CHAT WA"
        aria-label="Chat WhatsApp Komukuna"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115]/95 px-5 py-3 text-xs font-semibold text-[#F5F2EB] shadow-2xl backdrop-blur-md transition-transform duration-150 hover:border-[#E85C90] active:scale-[0.97]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-[#09090B]">
          <MessageCircle size={14} />
        </span>
        <span>Chat Admin</span>
      </a>
    </>
  );
}

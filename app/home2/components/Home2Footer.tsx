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

export default function Home2Footer() {
  return (
    <>
      <footer className="bg-[#1B1715] pt-16 pb-28 text-[#F6F2EA] sm:pb-16">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <div>
              <Link href="/home2" aria-label="Komukuna Studio" className="inline-block">
                <BrandLogo surface="dark" className="!h-20 !w-32" sizes="128px" />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-[#C9C1B4]">
                #MomenSempurna BersamaKomukuna. Mengabadikan momen terindah Anda menjadi kenangan cetak &amp; digital yang abadi.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C39E]">
                Layanan
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#C9C1B4]">
                <li><a href="#layanan" className="hover:text-white">Photobooth Unlimited</a></li>
                <li><a href="#videobooth" className="hover:text-white">Video Booth 360°</a></li>
                <li><a href="#usp" className="hover:text-white">Custom Template</a></li>
                <li><Link href="/portofolio" className="hover:text-white">Arsip Portofolio</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C39E]">
                Kontak
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#C9C1B4]">
                <li className="flex items-center gap-2.5">
                  <Phone size={15} className="text-[#D8C39E]" />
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
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D8C39E]">
                Ikuti Kami
              </h2>
              <div className="mt-4 flex gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Komukuna Studio"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F6F2EA] transition-colors hover:border-[#8E244D] hover:bg-[#8E244D]"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Komukuna Studio"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F6F2EA] transition-colors hover:border-[#D8C39E] hover:text-[#D8C39E]"
                >
                  <Camera size={18} />
                </a>
              </div>
              <p className="mt-3 text-xs text-[#C9C1B4]">@komukunastudio</p>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#C9C1B4] sm:flex-row">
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
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#E2D9C8] bg-[#FDFBF7] px-5 py-3 text-xs font-semibold text-[#1C1917] shadow-xl transition-transform duration-150 hover:border-[#8E244D] active:scale-[0.97]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-white">
          <MessageCircle size={14} />
        </span>
        <span>Chat Admin</span>
      </a>
    </>
  );
}

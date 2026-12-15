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
      <footer className="border-t border-white/10 bg-[#09090C] pt-14 pb-24 sm:pb-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <Link href="/home1" aria-label="Komukuna Studio" className="inline-block">
                <BrandLogo surface="dark" className="!h-16 !w-28 sm:!h-20 sm:!w-32" sizes="128px" />
              </Link>
              <p className="mt-4 text-sm leading-relaxed text-[#A7A3B2]">
                #MomenSempurna BersamaKomukuna. Mengabadikan momen spesial Anda menjadi kenangan fisik dan digital yang abadi.
              </p>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F596BA]">
                Layanan
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[#A7A3B2]">
                <li><a href="#layanan" className="hover:text-white">Photobooth Unlimited</a></li>
                <li><a href="#videobooth" className="hover:text-white">Video Booth 360°</a></li>
                <li><a href="#usp" className="hover:text-white">Custom Template</a></li>
                <li><Link href="/portofolio" className="hover:text-white">Arsip Portofolio</Link></li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F596BA]">
                Kontak
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-[#A7A3B2]">
                <li className="flex items-center gap-2.5">
                  <Phone size={15} className="shrink-0 text-[#E85C90]" />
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
                  <Mail size={15} className="shrink-0 text-[#B695F5]" />
                  <a href={`mailto:${CONTACT_EMAIL}`} className="break-all hover:text-white">
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <MapPin size={15} className="shrink-0 text-[#B695F5]" />
                  <span>Jombang &amp; Mojokerto, Indonesia</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-[#F596BA]">
                Ikuti Kami
              </h2>
              <div className="mt-4 flex gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Komukuna Studio"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#E85C90] hover:bg-[#E85C90]"
                >
                  <Instagram size={18} />
                </a>
                <a
                  href={TIKTOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok Komukuna Studio"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#5D2E8E] hover:bg-[#5D2E8E]"
                >
                  <Camera size={18} />
                </a>
              </div>
              <p className="mt-3 text-xs text-[#A7A3B2]">@komukunastudio</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#A7A3B2] sm:flex-row">
            <p>&copy; {new Date().getFullYear()} Komukuna Studio. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/kebijakan-privasi" className="hover:text-white">Kebijakan Privasi</Link>
              <Link href="/syarat-ketentuan" className="hover:text-white">Syarat &amp; Ketentuan</Link>
            </div>
          </div>
        </div>
      </footer>

      <a
        href={buildWhatsAppUrl('Halo Komukuna, saya mau cek jadwal & pricelist Photobooth / Video 360.')}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="CHAT WA"
        aria-label="Chat WhatsApp Komukuna"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#16161C]/95 px-4 py-2.5 text-xs font-semibold text-white shadow-2xl backdrop-blur-md transition-transform duration-150 hover:border-[#E85C90] active:scale-[0.97]"
      >
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#25D366] text-[#0F0F0F]">
          <MessageCircle size={14} />
        </span>
        <span>Chat Admin</span>
      </a>
    </>
  );
}

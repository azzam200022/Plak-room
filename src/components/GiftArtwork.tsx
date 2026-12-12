import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Sparkles, X } from 'lucide-react';
import type { GiftItem, GiftPreferences } from '../types';
import { Avatar } from './Avatar';

function sanitizeDisplayMediaUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes('..') || /[\s\\]/.test(trimmed)) return null;
  if (/^\/(uploads|assets|src\/assets)\/[a-zA-Z0-9_.\-\/]+$/.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return null;
  }
  return null;
}

export function GiftSvg({
  giftId,
  imageUrl,
  alt,
  className = 'w-12 h-12',
}: {
  giftId: string;
  imageUrl?: string;
  alt?: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, '');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [imageUrl]);

  const safeImageUrl = sanitizeDisplayMediaUrl(imageUrl);
  if (safeImageUrl && !imgFailed) {
    return (
      <img
        src={safeImageUrl}
        alt={alt || giftId}
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`${className} rounded-xl object-contain`}
      />
    );
  }

  switch (giftId) {
    case 'rose':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FB7185" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#F43F5E" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-petal`} x1="20" y1="12" x2="58" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDA4AF" />
              <stop offset="45%" stopColor="#F43F5E" />
              <stop offset="100%" stopColor="#9F1239" />
            </linearGradient>
            <linearGradient id={`${uid}-stem`} x1="40" y1="40" x2="40" y2="70" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#065F46" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          <path d="M40 68V42" stroke={`url(#${uid}-stem)`} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M40 56C31 56 26 50 26 44C32 44 38 48 40 56Z" fill="#10B981" />
          <path d="M40 51C48 51 53 46 53 41C47 41 42 44 40 51Z" fill="#059669" />
          <path
            d="M40 13C29 13 22 21 23 31C24 40 31 45 40 45C49 45 56 40 57 31C58 21 51 13 40 13Z"
            fill={`url(#${uid}-petal)`}
          />
          <path
            d="M27 25C30 18 36 16 42 18C47 20 51 25 49 32C47 38 39 40 33 37C27 34 25 29 27 25Z"
            fill="#FB7185"
            fillOpacity="0.65"
          />
          <path
            d="M34 23C37 20 43 20 45 24C47 28 43 33 38 32C34 31 32 26 34 23Z"
            fill="#FFE4E6"
            fillOpacity="0.7"
          />
          <circle cx="31" cy="21" r="2" fill="#FFF1F2" fillOpacity="0.85" />
        </svg>
      );

    case 'coffee':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-brass`} x1="20" y1="20" x2="58" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="45%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          {/* Steam */}
          <path d="M52 25C52 21 55 19 54 15" stroke="#FDE68A" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.75" />
          <path d="M58 26C58 22 60 20 60 17" stroke="#FCD34D" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.55" />
          {/* Arabic Dallah */}
          <path
            d="M28 24C28 20 35 20 35 24L38 35C41 39 42 48 39 56C36 62 24 62 21 56C18 48 19 39 22 35L28 24Z"
            fill={`url(#${uid}-brass)`}
            stroke="#FEF3C7"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          {/* Dallah Spout */}
          <path d="M37 36C44 33 48 26 49 21C46 27 42 30 36 32" fill={`url(#${uid}-brass)`} />
          {/* Dallah Handle */}
          <path d="M22 35C14 35 12 48 20 51" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
          {/* Dallah Finial */}
          <path d="M31.5 14L34 20H29L31.5 14Z" fill="#FDE68A" />
          {/* Finjan Cup */}
          <path
            d="M46 46H64L61 58C60 61 50 61 49 58L46 46Z"
            fill="#1F2937"
            stroke="#FBBF24"
            strokeWidth="1.8"
          />
          <ellipse cx="55" cy="46" rx="9" ry="2.2" fill="#78350F" stroke="#FDE68A" strokeWidth="1" />
        </svg>
      );

    case 'oud':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#B45309" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-wood`} x1="16" y1="30" x2="54" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F59E0B" />
              <stop offset="50%" stopColor="#92400E" />
              <stop offset="100%" stopColor="#451A03" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          {/* Neck & Pegbox */}
          <path d="M41 37L61 17" stroke="#78350F" strokeWidth="6" strokeLinecap="round" />
          <path d="M41 37L61 17" stroke="#FDE68A" strokeOpacity="0.4" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M58 14L67 20" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          {/* Oud Body */}
          <ellipse
            cx="32"
            cy="49"
            rx="16"
            ry="19"
            transform="rotate(42 32 49)"
            fill={`url(#${uid}-wood)`}
            stroke="#FBBF24"
            strokeWidth="1.8"
          />
          {/* Sound Hole Rosette */}
          <circle cx="34" cy="47" r="6" fill="#111827" stroke="#FCD34D" strokeWidth="1.6" />
          <circle cx="34" cy="47" r="3" stroke="#F59E0B" strokeOpacity="0.65" strokeWidth="1" strokeDasharray="2 1.5" />
          {/* Bridge */}
          <path d="M21 53L28 60" stroke="#FDE68A" strokeWidth="2.4" strokeLinecap="round" />
          {/* Strings */}
          <path d="M24 56L60 17M25.5 57.5L61.5 18.5" stroke="#FEF3C7" strokeOpacity="0.8" strokeWidth="0.9" />
        </svg>
      );

    case 'mic_gold':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-gold`} x1="26" y1="12" x2="54" y2="52" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="35%" stopColor="#FBBF24" />
              <stop offset="80%" stopColor="#B45309" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          <rect x="30" y="14" width="20" height="33" rx="10" fill={`url(#${uid}-gold)`} stroke="#FEF3C7" strokeWidth="1.4" />
          {/* Grille pattern */}
          <path d="M33 22H47M32 27H48M33 32H47" stroke="#78350F" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
          {/* Specular highlight */}
          <rect x="34" y="18" width="3" height="18" rx="1.5" fill="#FFFBEB" fillOpacity="0.55" />
          {/* Cradle & Stand */}
          <path d="M23 36C23 45.3888 30.6112 53 40 53C49.3888 53 57 45.3888 57 36" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
          <path d="M40 53V64M29 64H51" stroke="#F59E0B" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'falcon':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-wing`} x1="12" y1="16" x2="66" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="45%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#064E3B" />
            </linearGradient>
            <linearGradient id={`${uid}-crest`} x1="34" y1="18" x2="54" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          {/* Left & Right Swept Wings */}
          <path d="M10 26L33 24L40 36L20 42L10 26Z" fill={`url(#${uid}-wing)`} stroke="#A7F3D0" strokeWidth="1.2" />
          <path d="M70 20L46 24L41 38L62 40L70 20Z" fill={`url(#${uid}-wing)`} stroke="#A7F3D0" strokeWidth="1.2" />
          {/* Body & Tail */}
          <path d="M32 30L48 30L45 55L40 65L35 55L32 30Z" fill="#065F46" stroke="#6EE7B7" strokeWidth="1.3" />
          {/* Golden Falcon Head & Beak */}
          <path d="M34 25C34 18 46 18 46 25L43 34H37L34 25Z" fill={`url(#${uid}-crest)`} />
          <path d="M40 24L45 27L40 30Z" fill="#F59E0B" />
          <circle cx="38" cy="23.5" r="1.5" fill="#05060A" />
        </svg>
      );

    case 'crown':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="48%" r="50%">
              <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#B45309" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-gold`} x1="16" y1="20" x2="64" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="30%" stopColor="#FCD34D" />
              <stop offset="70%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#78350F" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          {/* Inner velvet dome */}
          <path d="M22 50C24 34 32 28 40 28C48 28 56 34 58 50H22Z" fill="#7F1D1D" />
          {/* Sculpted Gold Crown */}
          <path
            d="M15 53L18 26L30 39L40 19L50 39L62 26L65 53H15Z"
            fill={`url(#${uid}-gold)`}
            stroke="#FEF3C7"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <rect x="15" y="55" width="50" height="7" rx="3.5" fill={`url(#${uid}-gold)`} stroke="#FEF3C7" strokeWidth="1.2" />
          {/* Jewels */}
          <circle cx="40" cy="17" r="3.2" fill="#FEF3C7" />
          <circle cx="18" cy="24" r="2.4" fill="#FDE68A" />
          <circle cx="62" cy="24" r="2.4" fill="#FDE68A" />
          <path d="M40 37L44 43L40 49L36 43L40 37Z" fill="#10B981" stroke="#A7F3D0" strokeWidth="1" />
          <circle cx="27" cy="45" r="2.4" fill="#F43F5E" />
          <circle cx="53" cy="45" r="2.4" fill="#38BDF8" />
        </svg>
      );

    case 'supercar':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0369A1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-body`} x1="10" y1="30" x2="70" y2="55" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="40%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          {/* Ground shadow */}
          <ellipse cx="40" cy="57" rx="30" ry="4" fill="#020617" fillOpacity="0.7" />
          {/* Hypercar Chassis */}
          <path
            d="M10 47L17 37L32 29L51 30L64 38L71 45L68 51H12L10 47Z"
            fill={`url(#${uid}-body)`}
            stroke="#BAE6FD"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Canopy Glass */}
          <path d="M27 37L36 30.5H49L56 37H27Z" fill="#0F172A" stroke="#7DD3FC" strokeOpacity="0.6" strokeWidth="1" />
          {/* Headlight Glow */}
          <path d="M62 42L69 44" stroke="#E0F2FE" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M13 43L18 42" stroke="#F43F5E" strokeWidth="2.2" strokeLinecap="round" />
          {/* Alloy Wheels */}
          <circle cx="24" cy="50" r="7" fill="#090D16" stroke="#BAE6FD" strokeWidth="2" />
          <circle cx="24" cy="50" r="2.8" fill="#38BDF8" />
          <circle cx="56" cy="50" r="7" fill="#090D16" stroke="#BAE6FD" strokeWidth="2" />
          <circle cx="56" cy="50" r="2.8" fill="#38BDF8" />
        </svg>
      );

    case 'kiss':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#EC4899" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#BE185D" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-heart`} x1="16" y1="18" x2="62" y2="62" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F9A8D4" />
              <stop offset="45%" stopColor="#EC4899" />
              <stop offset="100%" stopColor="#9D174D" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          <path
            d="M40 62C40 62 16 47 16 30C16 22 22 17 29 17C34 17 38 20 40 24C42 20 46 17 51 17C58 17 64 22 64 30C64 47 40 62 40 62Z"
            fill={`url(#${uid}-heart)`}
            stroke="#FCE7F3"
            strokeWidth="1.4"
          />
          <circle cx="28" cy="27" r="3.2" fill="#FFF1F2" fillOpacity="0.65" />
          <path d="M55 15L57 19L61 21L57 23L55 27L53 23L49 21L53 19L55 15Z" fill="#FDE68A" />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#6D28D9" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-star`} x1="16" y1="14" x2="64" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="45%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />
          <path
            d="M40 11L47.8 27.6L66 30.1L52.8 42.8L56 61L40 52.3L24 61L27.2 42.8L14 30.1L32.2 27.6L40 11Z"
            fill={`url(#${uid}-star)`}
            stroke="#FEF9C3"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M40 15L40 50M20 31L59 31" stroke="#FFFBEB" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      );

    default: {
      const MOTIF_CONFIG: Record<
        string,
        { primary: string; secondary: string; shape: 'gem' | 'cup' | 'orb' | 'wing' | 'vehicle' | 'crown' | 'music' | 'flame' | 'heart' | 'castle' }
      > = {
        tea_mint: { primary: '#34D399', secondary: '#065F46', shape: 'cup' },
        spark_heart: { primary: '#FB7185', secondary: '#9F1239', shape: 'heart' },
        clap_hands: { primary: '#FBBF24', secondary: '#B45309', shape: 'flame' },
        dates_bowl: { primary: '#D97706', secondary: '#78350F', shape: 'cup' },
        jasmine_garland: { primary: '#E879F9', secondary: '#86198F', shape: 'orb' },
        sweet_box: { primary: '#F59E0B', secondary: '#92400E', shape: 'gem' },
        lantern_small: { primary: '#FCD34D', secondary: '#B45309', shape: 'flame' },
        candy_cane: { primary: '#F472B6', secondary: '#9D174D', shape: 'heart' },
        blue_balloon: { primary: '#38BDF8', secondary: '#0369A1', shape: 'orb' },
        music_note: { primary: '#A78BFA', secondary: '#5B21B6', shape: 'music' },
        bouquet_spring: { primary: '#FB7185', secondary: '#BE123C', shape: 'heart' },
        incense_smoke: { primary: '#F59E0B', secondary: '#78350F', shape: 'flame' },
        butterfly_glow: { primary: '#2DD4BF', secondary: '#0F766E', shape: 'wing' },
        silver_ring: { primary: '#E2E8F0', secondary: '#475569', shape: 'gem' },
        perfume_oud: { primary: '#C084FC', secondary: '#6B21A8', shape: 'gem' },
        tambourine: { primary: '#FB923C', secondary: '#9A3412', shape: 'music' },
        headphones_pro: { primary: '#38BDF8', secondary: '#1E3A8A', shape: 'music' },
        velvet_rose: { primary: '#F43F5E', secondary: '#881337', shape: 'heart' },
        mabkhara: { primary: '#F59E0B', secondary: '#78350F', shape: 'cup' },
        crystal_cup: { primary: '#22D3EE', secondary: '#0E7490', shape: 'cup' },
        violin_classic: { primary: '#A855F7', secondary: '#581C87', shape: 'music' },
        magic_lamp: { primary: '#FBBF24', secondary: '#92400E', shape: 'flame' },
        desert_moon: { primary: '#818CF8', secondary: '#312E81', shape: 'orb' },
        golden_key: { primary: '#F59E0B', secondary: '#92400E', shape: 'gem' },
        pearl_shell: { primary: '#67E8F9', secondary: '#155E75', shape: 'orb' },
        gold_watch: { primary: '#FBBF24', secondary: '#92400E', shape: 'orb' },
        gold_compass: { primary: '#F59E0B', secondary: '#78350F', shape: 'orb' },
        gold_crescent: { primary: '#FDE047', secondary: '#A16207', shape: 'crown' },
        gold_trophy: { primary: '#FBBF24', secondary: '#92400E', shape: 'cup' },
        arabian_horse: { primary: '#F59E0B', secondary: '#78350F', shape: 'wing' },
        gold_harp: { primary: '#FCD34D', secondary: '#B45309', shape: 'music' },
        gold_sword: { primary: '#FBBF24', secondary: '#78350F', shape: 'wing' },
        fireworks_gold: { primary: '#FB923C', secondary: '#9A3412', shape: 'flame' },
        gold_chest: { primary: '#FBBF24', secondary: '#78350F', shape: 'gem' },
        gold_phoenix: { primary: '#F97316', secondary: '#9A3412', shape: 'wing' },
        sun_medallion: { primary: '#FDE047', secondary: '#B45309', shape: 'orb' },
        blue_diamond: { primary: '#38BDF8', secondary: '#0369A1', shape: 'gem' },
        diamond_ring: { primary: '#7DD3FC', secondary: '#0284C7', shape: 'gem' },
        diamond_heart: { primary: '#F472B6', secondary: '#9D174D', shape: 'heart' },
        crystal_chariot: { primary: '#38BDF8', secondary: '#075985', shape: 'vehicle' },
        sapphire_crown: { primary: '#818CF8', secondary: '#3730A3', shape: 'crown' },
        diamond_swan: { primary: '#E0F2FE', secondary: '#0284C7', shape: 'wing' },
        emerald_crest: { primary: '#34D399', secondary: '#065F46', shape: 'gem' },
        diamond_wings: { primary: '#67E8F9', secondary: '#0E7490', shape: 'wing' },
        neon_guitar: { primary: '#C084FC', secondary: '#6B21A8', shape: 'music' },
        royal_throne: { primary: '#A78BFA', secondary: '#4C1D95', shape: 'crown' },
        starlight_dome: { primary: '#38BDF8', secondary: '#1E3A8A', shape: 'castle' },
        diamond_phoenix: { primary: '#22D3EE', secondary: '#155E75', shape: 'wing' },
        golden_yacht: { primary: '#38BDF8', secondary: '#0369A1', shape: 'vehicle' },
        private_jet: { primary: '#E0F2FE', secondary: '#0284C7', shape: 'wing' },
        helicopter_vip: { primary: '#F59E0B', secondary: '#92400E', shape: 'vehicle' },
        royal_train: { primary: '#D97706', secondary: '#78350F', shape: 'vehicle' },
        space_shuttle: { primary: '#A855F7', secondary: '#4C1D95', shape: 'flame' },
        floating_island: { primary: '#10B981', secondary: '#065F46', shape: 'castle' },
        golden_dragon: { primary: '#F59E0B', secondary: '#991B1B', shape: 'wing' },
        royal_castle: { primary: '#C084FC', secondary: '#581C87', shape: 'castle' },
        celestial_planet: { primary: '#38BDF8', secondary: '#312E81', shape: 'orb' },
        imperial_fleet: { primary: '#FBBF24', secondary: '#78350F', shape: 'vehicle' },
        sovereign_empire: { primary: '#FDE047', secondary: '#92400E', shape: 'castle' },
      };

      const cfg = MOTIF_CONFIG[giftId] ?? {
        primary: '#FBBF24',
        secondary: '#78350F',
        shape: 'castle',
      };

      return (
        <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
          <defs>
            <radialGradient id={`${uid}-bg`} cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor={cfg.primary} stopOpacity="0.38" />
              <stop offset="100%" stopColor={cfg.secondary} stopOpacity="0" />
            </radialGradient>
            <linearGradient id={`${uid}-grad`} x1="16" y1="16" x2="64" y2="64" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFBEB" />
              <stop offset="38%" stopColor={cfg.primary} />
              <stop offset="100%" stopColor={cfg.secondary} />
            </linearGradient>
          </defs>
          <circle cx="40" cy="40" r="36" fill={`url(#${uid}-bg)`} />

          {cfg.shape === 'gem' && (
            <>
              <path
                d="M24 22H56L66 36L40 64L14 36L24 22Z"
                fill={`url(#${uid}-grad)`}
                stroke="#FFFBEB"
                strokeOpacity="0.7"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path d="M14 36H66M24 22L32 36L40 64L48 36L56 22" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.2" />
            </>
          )}

          {cfg.shape === 'cup' && (
            <>
              <path
                d="M22 26H58L52 54C50 59 30 59 28 54L22 26Z"
                fill={`url(#${uid}-grad)`}
                stroke="#FEF3C7"
                strokeWidth="1.5"
              />
              <path d="M56 32C64 32 64 45 54 46" stroke={cfg.primary} strokeWidth="3" strokeLinecap="round" />
              <path d="M29 61H51" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
              <path d="M36 19C36 15 39 14 38 11M44 19C44 15 47 14 46 11" stroke="#FEF3C7" strokeOpacity="0.75" strokeWidth="1.8" strokeLinecap="round" />
            </>
          )}

          {cfg.shape === 'heart' && (
            <>
              <path
                d="M40 63C40 63 15 47 15 30C15 21 21 16 29 16C34 16 38 19 40 24C42 19 46 16 51 16C59 16 65 21 65 30C65 47 40 63 40 63Z"
                fill={`url(#${uid}-grad)`}
                stroke="#FFF1F2"
                strokeWidth="1.5"
              />
              <circle cx="28" cy="27" r="3" fill="#FFFFFF" fillOpacity="0.65" />
            </>
          )}

          {cfg.shape === 'music' && (
            <>
              <circle cx="27" cy="54" r="9" fill={`url(#${uid}-grad)`} stroke="#FEF3C7" strokeWidth="1.3" />
              <circle cx="53" cy="48" r="9" fill={`url(#${uid}-grad)`} stroke="#FEF3C7" strokeWidth="1.3" />
              <path d="M34 52V22L60 17V46" stroke={cfg.primary} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M34 29L60 24" stroke="#FEF3C7" strokeOpacity="0.75" strokeWidth="2.5" />
            </>
          )}

          {cfg.shape === 'wing' && (
            <>
              <path d="M10 28L34 24L40 38L19 44L10 28Z" fill={`url(#${uid}-grad)`} stroke="#FFFBEB" strokeWidth="1.2" />
              <path d="M70 24L46 24L40 38L61 44L70 24Z" fill={`url(#${uid}-grad)`} stroke="#FFFBEB" strokeWidth="1.2" />
              <path d="M35 28L40 16L45 28L40 62L35 28Z" fill={cfg.primary} stroke="#FEF3C7" strokeWidth="1.2" />
            </>
          )}

          {cfg.shape === 'vehicle' && (
            <>
              <ellipse cx="40" cy="58" rx="28" ry="4" fill="#020617" fillOpacity="0.65" />
              <path
                d="M12 46L22 33L46 29L66 38L70 48L14 50L12 46Z"
                fill={`url(#${uid}-grad)`}
                stroke="#FFFBEB"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <path d="M26 36L35 31H49L56 36H26Z" fill="#0F172A" stroke="#E0F2FE" strokeOpacity="0.7" strokeWidth="1" />
              <circle cx="25" cy="51" r="6" fill="#090D16" stroke="#FEF3C7" strokeWidth="2" />
              <circle cx="55" cy="51" r="6" fill="#090D16" stroke="#FEF3C7" strokeWidth="2" />
            </>
          )}

          {cfg.shape === 'crown' && (
            <>
              <path
                d="M15 54L19 25L31 39L40 18L49 39L61 25L65 54H15Z"
                fill={`url(#${uid}-grad)`}
                stroke="#FEF3C7"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <rect x="16" y="56" width="48" height="6" rx="3" fill={cfg.primary} stroke="#FEF3C7" strokeWidth="1.2" />
              <circle cx="40" cy="17" r="3" fill="#FFFBEB" />
            </>
          )}

          {cfg.shape === 'flame' && (
            <>
              <path
                d="M41 12C41 12 58 26 58 43C58 55 49 64 40 64C30 64 22 55 22 43C22 32 30 23 36 19C35 26 38 30 41 31C39 24 41 12 41 12Z"
                fill={`url(#${uid}-grad)`}
                stroke="#FEF3C7"
                strokeWidth="1.4"
                strokeLinejoin="round"
              />
              <circle cx="40" cy="48" r="6" fill="#FFFBEB" fillOpacity="0.7" />
            </>
          )}

          {cfg.shape === 'orb' && (
            <>
              <circle cx="40" cy="40" r="21" fill={`url(#${uid}-grad)`} stroke="#FEF3C7" strokeWidth="1.5" />
              <ellipse cx="40" cy="40" rx="29" ry="8" transform="rotate(-18 40 40)" stroke="#FFFBEB" strokeOpacity="0.65" strokeWidth="1.8" />
              <circle cx="33" cy="33" r="4" fill="#FFFFFF" fillOpacity="0.6" />
            </>
          )}

          {cfg.shape === 'castle' && (
            <>
              <rect x="16" y="34" width="7" height="27" rx="1" fill={cfg.secondary} stroke="#FDE68A" strokeWidth="1" />
              <path d="M16 34L19.5 27L23 34H16Z" fill={cfg.primary} />
              <rect x="57" y="34" width="7" height="27" rx="1" fill={cfg.secondary} stroke="#FDE68A" strokeWidth="1" />
              <path d="M57 34L60.5 27L64 34H57Z" fill={cfg.primary} />
              <path d="M27 36C27 24 34 18 40 16C46 18 53 24 53 36H27Z" fill={`url(#${uid}-grad)`} stroke="#FEF3C7" strokeWidth="1.2" />
              <path d="M40 10V16" stroke="#FEF3C7" strokeWidth="1.8" strokeLinecap="round" />
              <circle cx="40" cy="10" r="1.8" fill="#FEF3C7" />
              <rect x="22" y="36" width="36" height="25" rx="2" fill={`url(#${uid}-grad)`} stroke="#FEF3C7" strokeWidth="1.2" />
              <path d="M34 61V48C34 44.6863 36.6863 42 40 42C43.3137 42 46 44.6863 46 48V61H34Z" fill="#07080D" stroke="#FDE68A" strokeWidth="1.2" />
              <rect x="13" y="61" width="54" height="3.5" rx="1.75" fill="#FDE68A" fillOpacity="0.7" />
            </>
          )}
        </svg>
      );
    }
  }
}

import type { ActiveComboBanner, ActiveVipShowcase } from '../utils/giftQueue';
import { scheduleGiftSfx } from '../utils/giftAudio';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  gravity: number;
  rotation: number;
  vr: number;
  isRibbon: boolean;
}

function ComboBannerAudioEffect({
  banner,
  preferences,
}: {
  banner: ActiveComboBanner;
  preferences: GiftPreferences;
}) {
  useEffect(() => {
    return scheduleGiftSfx(
      banner.soundEffect,
      banner.soundPeakDelayMs,
      preferences,
      banner.comboCount
    );
  }, [
    banner.key,
    banner.comboTick,
    banner.soundEffect,
    banner.soundPeakDelayMs,
    banner.comboCount,
    preferences.sfxMuted,
    preferences.sfxVolume,
  ]);

  return null;
}

export function GiftCelebrationOverlay({
  activeVip,
  activeBanners,
  vipQueueCount = 0,
  preferences,
  drawerOpen: _drawerOpen = false,
  onSkipVip,
}: {
  activeVip: ActiveVipShowcase | null;
  activeBanners: ActiveComboBanner[];
  vipQueueCount?: number;
  preferences: GiftPreferences;
  drawerOpen?: boolean;
  onSkipVip?: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Sync VIP video mute/volume & autoplay fallback when a video gift is active
  useEffect(() => {
    const el = videoRef.current;
    if (!el || !activeVip?.videoUrl) return;
    el.muted = preferences.sfxMuted;
    el.volume = Math.max(0, Math.min(1, preferences.sfxVolume));
    const playPromise = el.play();
    if (playPromise) {
      playPromise.catch(() => {
        if (videoRef.current) {
          videoRef.current.muted = true;
          void videoRef.current.play().catch(() => {});
        }
      });
    }
  }, [
    activeVip?.event.id,
    activeVip?.startedAt,
    activeVip?.videoUrl,
    preferences.sfxMuted,
    preferences.sfxVolume,
  ]);

  // Sync VIP SFX to animation peak & render particles when effects are enabled
  useEffect(() => {
    if (!activeVip) return;

    const cancelSfx = activeVip.videoUrl
      ? () => {}
      : scheduleGiftSfx(
          activeVip.soundEffect,
          activeVip.soundPeakDelayMs,
          preferences,
          activeVip.event.quantity
        );

    const osReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas || activeVip.videoUrl || preferences.reducedEffects || osReducedMotion) {
      return cancelSfx;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return cancelSfx;

    const dpr = 1;
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const palette = [
      activeVip.event.gift.accentHex,
      '#FDE68A',
      '#FBBF24',
      '#FFFFFF',
      activeVip.event.gift.tier === 'royal' || activeVip.event.gift.tier === 'luxury' ? '#38BDF8' : '#FB7185',
    ];

    const particles: Particle[] = [];
    const spawnBurst = (cx: number, cy: number, count: number, speedScale = 1) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = (2.4 + Math.random() * 6.8) * speedScale;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          size: 2.5 + Math.random() * 4.5,
          color: palette[Math.floor(Math.random() * palette.length)],
          alpha: 1,
          decay: 0.011 + Math.random() * 0.012,
          gravity: 0.085,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.2,
          isRibbon: Math.random() > 0.58,
        });
      }
    };

    const w = window.innerWidth;
    const h = window.innerHeight;
    const isTopTier = activeVip.event.gift.tier === 'royal' || activeVip.event.gift.tier === 'luxury';
    const baseCount = isTopTier ? 72 : 48;
    spawnBurst(w / 2, h * 0.42, baseCount, 1.15);

    const timer1 = window.setTimeout(() => spawnBurst(w * 0.34, h * 0.34, 38, 0.95), 420);
    const timer2 = isTopTier
      ? window.setTimeout(() => spawnBurst(w * 0.66, h * 0.34, 38, 0.95), 780)
      : undefined;

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.988;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        if (p.isRibbon) {
          ctx.fillRect(-p.size * 1.1, -p.size * 0.35, p.size * 2.2, p.size * 0.7);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      if (particles.length > 0) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelSfx();
      cancelAnimationFrame(rafId);
      clearTimeout(timer1);
      if (timer2) clearTimeout(timer2);
      window.removeEventListener('resize', resize);
    };
  }, [
    activeVip?.event.id,
    activeVip?.startedAt,
    activeVip?.videoUrl,
    activeVip?.soundEffect,
    activeVip?.soundPeakDelayMs,
    activeVip?.event.quantity,
    activeVip?.event.gift.accentHex,
    activeVip?.event.gift.tier,
    preferences.reducedEffects,
    preferences.sfxMuted,
    preferences.sfxVolume,
  ]);

  const tierTitle =
    activeVip?.event.gift.tier === 'royal' ||
    activeVip?.event.gift.tier === 'luxury' ||
    activeVip?.event.gift.tier === 'diamond' ||
    activeVip?.event.gift.tier === 'vip'
      ? 'هدية ملكية فاخرة'
      : 'إهداء مميز';

  const durationSec = activeVip ? Math.max(1, activeVip.durationMs / 1000) : 4.5;

  const getVipMedallionInitial = () => {
    if (!activeVip || preferences.reducedEffects) {
      return { scale: 0.9, opacity: 0 };
    }
    if (activeVip.motionType === 'soar_arc') {
      return { x: 180, y: 70, scale: 0.45, opacity: 0, rotate: 14 };
    }
    if (activeVip.motionType === 'royal_descend') {
      return { y: -110, scale: 0.4, opacity: 0, rotate: -6 };
    }
    return { scale: 0.3, y: 45, opacity: 0, rotate: -14 };
  };

  return (
    <>
      {/* Full-Screen Phone-Viewport Transparent-Blend Video Layer (sits over lower chat-takeover stage while glowing softly beneath top mics) */}
      <AnimatePresence>
        {activeVip?.videoUrl && (
          <motion.div
            key={`vip-video_${activeVip.event.id}_${activeVip.startedAt}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none fixed inset-0 m-auto z-[65] flex h-full w-full max-w-[430px] items-center justify-center overflow-hidden pt-[220px] pb-[112px] mix-blend-screen md:h-[min(860px,calc(100dvh-2rem))] md:rounded-[2.25rem]"
          >
            <video
              ref={videoRef}
              key={`${activeVip.videoUrl}_${activeVip.startedAt}`}
              src={activeVip.videoUrl}
              autoPlay
              playsInline
              muted={preferences.sfxMuted}
              preload="auto"
              onEnded={() => onSkipVip?.()}
              data-testid="vip-gift-video"
              className="pointer-events-none w-full aspect-video scale-[1.16] brightness-[0.78] contrast-[1.85] saturate-125 [mask-image:linear-gradient(to_bottom,transparent_0%,black_14%,black_86%,transparent_100%)]"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="pointer-events-none fixed inset-0 m-auto z-[70] h-full w-full max-w-[430px] overflow-hidden md:h-[min(860px,calc(100dvh-2rem))] md:rounded-[2.25rem]"
        aria-live="polite"
      >
        {/* Headless light-gift SFX cues (gifts render directly inside the room chat stream) */}
        {activeBanners.map((banner) => (
          <ComboBannerAudioEffect
            key={banner.key}
            banner={banner}
            preferences={preferences}
          />
        ))}

        {/* Lane B: Non-blocking VIP Cinematic Showcase */}
        <AnimatePresence>
          {activeVip && (
            <motion.div
              key={`${activeVip.event.id}_${activeVip.startedAt}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              role="status"
              aria-live="polite"
              data-testid="gift-celebration-banner"
              className="pointer-events-none absolute inset-0 overflow-hidden bg-transparent px-4"
            >
              {/* Particle Canvas (disabled automatically for video gifts or reducedEffects mode) */}
              {!activeVip.videoUrl && !preferences.reducedEffects && (
                <canvas
                  ref={canvasRef}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                />
              )}

              {/* Lower-Stage Spotlight Cone (keeps top mics bright & crisp while illuminating the gift takeover zone) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-[256px] bottom-[108px]"
                style={{
                  background: `radial-gradient(circle at 50% 42%, ${activeVip.event.gift.accentHex}2A 0%, rgba(245,158,11,0.10) 34%, transparent 72%)`,
                }}
              />

              {/* Optional Skip & Queue Pill (only the button captures pointer events) */}
              <div className="pointer-events-none absolute bottom-[116px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
                {vipQueueCount > 0 && (
                  <span className="rounded-xl border border-amber-300/40 bg-[#131029]/95 px-3 py-2 text-xs font-semibold text-amber-200 backdrop-blur-md shadow-lg">
                    <span className="font-mono-num">+{vipQueueCount}</span> في الطابور
                  </span>
                )}
                {onSkipVip && (
                  <button
                    type="button"
                    onClick={onSkipVip}
                    data-testid="skip-vip-gift-btn"
                    aria-label="تخطي العرض السينمائي"
                    className="pointer-events-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-amber-200/20 bg-[#161230]/95 px-3.5 py-1.5 text-xs font-medium text-slate-100 shadow-lg backdrop-blur-md hover:bg-[#211C42]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>تخطي العرض</span>
                  </button>
                )}
              </div>

              {activeVip.videoUrl ? (
                /* Full-Screen Phone Video HUD: sits cleanly inside the chat-takeover stage below top mics */
                <>
                  <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08, duration: 0.3 }}
                    className="pointer-events-none absolute top-[274px] left-1/2 z-20 inline-flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-amber-300/40 bg-[#131029]/95 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-amber-200 shadow-lg backdrop-blur-md"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                    <span>{activeVip.event.gift.name}</span>
                    {activeVip.event.quantity > 1 && (
                      <span className="font-mono-num text-white">×{activeVip.event.quantity}</span>
                    )}
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span className="text-amber-300">
                      <span className="font-mono-num">
                        +{activeVip.event.totalCoins.toLocaleString('en-US')}
                      </span>{' '}
                      عملة
                    </span>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.35 }}
                    className="studio-panel pointer-events-none absolute bottom-[164px] left-1/2 z-20 w-[calc(100%-2rem)] -translate-x-1/2 overflow-hidden rounded-2xl p-3 shadow-[0_16px_38px_rgba(4,2,15,0.92)] backdrop-blur-md"
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <Avatar
                          src={activeVip.event.senderAvatar}
                          name={activeVip.event.senderName}
                          size="sm"
                        />
                        <div className="min-w-0 text-right">
                          <p className="text-[10px] text-slate-400">المُهدي</p>
                          <p className="truncate text-xs font-bold text-white">
                            {activeVip.event.senderName}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col items-center px-1.5">
                        <span className="text-[10px] font-semibold text-amber-400">أهدى إلى</span>
                        <div className="mt-1 h-0.5 w-full bg-gradient-to-l from-amber-500/20 via-amber-400 to-amber-500/20" />
                      </div>

                      <div className="flex items-center gap-2 min-w-0">
                        <div className="min-w-0 text-left">
                          <p className="text-[10px] text-slate-400">المُستلم</p>
                          <p className="truncate text-xs font-bold text-amber-300">
                            {activeVip.event.recipientName}
                          </p>
                        </div>
                        <Avatar
                          src={activeVip.event.recipientAvatar}
                          name={activeVip.event.recipientName}
                          size="sm"
                          isSpeaking
                        />
                      </div>
                    </div>

                    <motion.div
                      initial={{ scaleX: 1 }}
                      animate={{ scaleX: 0 }}
                      transition={{ duration: durationSec, ease: 'linear' }}
                      className="mt-2.5 h-0.5 w-full origin-right bg-gradient-to-l from-amber-500 via-amber-300 to-amber-500"
                    />
                  </motion.div>
                </>
              ) : (
                /* Standard VIP Medallion Stage: fills the chat-takeover zone cleanly below top mics */
                <div className="pointer-events-none absolute inset-x-0 top-[266px] bottom-[162px] z-10 flex flex-col items-center justify-center px-4 text-center">
                  {/* Tier Ribbon */}
                  <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.08, duration: 0.3 }}
                    className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-[#0A0D16]/95 px-3.5 py-1 text-[11px] font-semibold tracking-wide text-amber-300 shadow-lg"
                  >
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tierTitle}</span>
                    <span aria-hidden="true" className="text-slate-500">·</span>
                    <span className="text-amber-400">
                      <span className="font-mono-num">
                        +{activeVip.event.totalCoins.toLocaleString('en-US')}
                      </span>{' '}
                      عملة
                    </span>
                  </motion.div>

                  {/* Expanding Shockwave + Choreographed Gift Medallion */}
                  <div className="relative flex h-44 w-44 items-center justify-center">
                    {!preferences.reducedEffects && (
                      <>
                        <motion.div
                          initial={{ scale: 0.4, opacity: 0.85 }}
                          animate={{ scale: 1.5, opacity: 0 }}
                          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-4 rounded-full border-2"
                          style={{ borderColor: activeVip.event.gift.accentHex }}
                          aria-hidden="true"
                        />
                        <motion.div
                          initial={{ scale: 0.7, opacity: 0.65 }}
                          animate={{ scale: 1.32, opacity: 0 }}
                          transition={{ duration: 1.35, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-6 rounded-full border border-amber-300/60"
                          aria-hidden="true"
                        />
                      </>
                    )}

                    <motion.div
                      initial={getVipMedallionInitial()}
                      animate={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: activeVip.motionType === 'soar_arc' ? 190 : 220,
                        damping: 18,
                      }}
                      className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-gradient-to-b from-white/[0.12] to-[#0B0D14]/95 shadow-[0_24px_80px_-12px_rgba(245,158,11,0.45)]"
                    >
                      {!preferences.reducedEffects && (
                        <motion.div
                          initial={{ x: '-140%' }}
                          animate={{ x: '240%' }}
                          transition={{ duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="pointer-events-none absolute inset-0 w-1/2 skew-x-[-22deg] bg-gradient-to-r from-transparent via-white/25 to-transparent"
                          aria-hidden="true"
                        />
                      )}
                      <GiftSvg
                        giftId={activeVip.event.gift.id}
                        imageUrl={activeVip.event.gift.imageUrl}
                        alt={activeVip.event.gift.name}
                        className="h-28 w-28 drop-shadow-2xl"
                      />
                    </motion.div>
                  </div>

                  {/* Gift Title & Multiplier */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.16, duration: 0.32 }}
                    className="mt-1.5 flex items-center justify-center gap-2.5"
                  >
                    <h2 className="font-display text-2xl font-extrabold text-white drop-shadow">
                      {activeVip.event.gift.name}
                    </h2>
                    {activeVip.event.quantity > 1 && (
                      <span className="font-mono-num rounded-xl border border-amber-400/40 bg-amber-500/25 px-2.5 py-0.5 text-base font-bold text-amber-300">
                        ×{activeVip.event.quantity}
                      </span>
                    )}
                  </motion.div>

                  {/* Sender -> Recipient Spotlight Card */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.24, duration: 0.32 }}
                    className="studio-panel relative mt-3 w-full max-w-md overflow-hidden rounded-2xl p-3.5 shadow-[0_16px_38px_rgba(0,0,0,0.9)]"
                  >
                    <div className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2 min-w-0">
                        <Avatar
                          src={activeVip.event.senderAvatar}
                          name={activeVip.event.senderName}
                          size="sm"
                        />
                        <div className="min-w-0 text-right">
                          <p className="text-[10px] text-slate-400">المُهدي</p>
                          <p className="truncate text-xs font-bold text-white">
                            {activeVip.event.senderName}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col items-center px-1.5">
                        <span className="text-[10px] font-semibold text-amber-400">أهدى إلى</span>
                        <div className="mt-1 h-0.5 w-full bg-gradient-to-l from-amber-500/20 via-amber-400 to-amber-500/20" />
                      </div>

                      <div className="flex items-center gap-2 min-w-0">
                        <div className="min-w-0 text-left">
                          <p className="text-[10px] text-slate-400">المُستلم</p>
                          <p className="truncate text-xs font-bold text-amber-300">
                            {activeVip.event.recipientName}
                          </p>
                        </div>
                        <Avatar
                          src={activeVip.event.recipientAvatar}
                          name={activeVip.event.recipientName}
                          size="sm"
                          isSpeaking
                        />
                      </div>
                    </div>

                    {/* Cinematic Progress Line */}
                    <motion.div
                      initial={{ scaleX: 1 }}
                      animate={{ scaleX: 0 }}
                      transition={{ duration: durationSec, ease: 'linear' }}
                      className="mt-2.5 h-0.5 w-full origin-right bg-gradient-to-l from-amber-500 via-amber-300 to-amber-500"
                    />
                  </motion.div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export function GiftTierLabel(tier: GiftItem['tier']): string {
  if (tier === 'royal' || tier === 'luxury' || tier === 'diamond' || tier === 'vip') {
    return 'ملكية';
  }
  if (tier === 'featured' || tier === 'gold' || tier === '3d' || tier === 'medium' || tier === 'signature') {
    return 'مميزة';
  }
  return 'عادية';
}

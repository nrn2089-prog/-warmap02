/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MapData } from '../types';

export const MAPS_DATA: MapData[] = [
  {
    id: 'world',
    nameAr: 'خريطة العالم التكتيكية',
    nameEn: 'Tactical World Map',
    countries: [
      { code: 'us', nameAr: 'الولايات المتحدة', nameEn: 'United States', capitalAr: 'واشنطن', capitalEn: 'Washington D.C.', x: 25, y: 38, flagEmoji: '🇺🇸', color: '#1e3a8a' },
      { code: 'ru', nameAr: 'الاتحاد السوفيتي / روسيا', nameEn: 'Soviet Union / Russia', capitalAr: 'موسكو', capitalEn: 'Moscow', x: 62, y: 25, flagEmoji: '🇷🇺', color: '#991b1b' },
      { code: 'cn', nameAr: 'الصين', nameEn: 'China', capitalAr: 'بكين', capitalEn: 'Beijing', x: 74, y: 40, flagEmoji: '🇨🇳', color: '#b91c1c' },
      { code: 'gb', nameAr: 'المملكة المتحدة', nameEn: 'United Kingdom', capitalAr: 'لندن', capitalEn: 'London', x: 45, y: 28, flagEmoji: '🇬🇧', color: '#0369a1' },
      { code: 'de', nameAr: 'ألمانيا', nameEn: 'Germany', capitalAr: 'برلين', capitalEn: 'Berlin', x: 49, y: 29, flagEmoji: '🇩🇪', color: '#0f172a' },
      { code: 'fr', nameAr: 'فرنسا', nameEn: 'France', capitalAr: 'باريس', capitalEn: 'Paris', x: 47, y: 32, flagEmoji: '🇫🇷', color: '#1d4ed8' },
      { code: 'jp', nameAr: 'اليابان', nameEn: 'Japan', capitalAr: 'طوكيو', capitalEn: 'Tokyo', x: 83, y: 38, flagEmoji: '🇯🇵', color: '#be123c' },
      { code: 'eg', nameAr: 'مصر', nameEn: 'Egypt', capitalAr: 'القاهرة', capitalEn: 'Cairo', x: 55, y: 48, flagEmoji: '🇪🇬', color: '#854d0e' },
      { code: 'sa', nameAr: 'المملكة العربية السعودية', nameEn: 'Saudi Arabia', capitalAr: 'الرياض', capitalEn: 'Riyadh', x: 58, y: 52, flagEmoji: '🇸🇦', color: '#166534' },
      { code: 'tr', nameAr: 'تركيا', nameEn: 'Turkey', capitalAr: 'أنقرة', capitalEn: 'Ankara', x: 55, y: 40, flagEmoji: '🇹🇷', color: '#c2410c' },
      { code: 'in', nameAr: 'الهند', nameEn: 'India', capitalAr: 'نيودلهي', capitalEn: 'New Delhi', x: 69, y: 48, flagEmoji: '🇮🇳', color: '#ea580c' },
      { code: 'br', nameAr: 'البرازيل', nameEn: 'Brazil', capitalAr: 'برازيليا', capitalEn: 'Brasilia', x: 38, y: 70, flagEmoji: '🇧🇷', color: '#15803d' },
    ]
  },
  {
    id: 'europe',
    nameAr: 'مسرح العمليات الأوروبي',
    nameEn: 'European Theater of Operations',
    countries: [
      { code: 'de', nameAr: 'ألمانيا', nameEn: 'Germany', capitalAr: 'برلين', capitalEn: 'Berlin', x: 44, y: 46, flagEmoji: '🇩🇪', color: '#0f172a' },
      { code: 'fr', nameAr: 'فرنسا', nameEn: 'France', capitalAr: 'باريس', capitalEn: 'Paris', x: 28, y: 56, flagEmoji: '🇫🇷', color: '#1d4ed8' },
      { code: 'gb', nameAr: 'بريطانيا العظمى', nameEn: 'Great Britain', capitalAr: 'لندن', capitalEn: 'London', x: 20, y: 38, flagEmoji: '🇬🇧', color: '#0369a1' },
      { code: 'ru', nameAr: 'الاتحاد السوفيتي', nameEn: 'Soviet Union', capitalAr: 'موسكو', capitalEn: 'Moscow', x: 82, y: 28, flagEmoji: '🇷🇺', color: '#991b1b' },
      { code: 'it', nameAr: 'إيطاليا', nameEn: 'Italy', capitalAr: 'روما', capitalEn: 'Rome', x: 43, y: 72, flagEmoji: '🇮🇹', color: '#15803d' },
      { code: 'pl', nameAr: 'بولندا', nameEn: 'Poland', capitalAr: 'وارسو', capitalEn: 'Warsaw', x: 56, y: 44, flagEmoji: '🇵🇱', color: '#be123c' },
      { code: 'ua', nameAr: 'أوكرانيا', nameEn: 'Ukraine', capitalAr: 'كييف', capitalEn: 'Kyiv', x: 68, y: 46, flagEmoji: '🇺🇦', color: '#a16207' },
      { code: 'es', nameAr: 'إسبانيا', nameEn: 'Spain', capitalAr: 'مدريد', capitalEn: 'Madrid', x: 12, y: 76, flagEmoji: '🇪🇸', color: '#b91c1c' },
      { code: 'tr', nameAr: 'تركيا', nameEn: 'Turkey', capitalAr: 'إسطنبول', capitalEn: 'Istanbul', x: 74, y: 78, flagEmoji: '🇹🇷', color: '#be123c' },
      { code: 'se', nameAr: 'السويد', nameEn: 'Sweden', capitalAr: 'ستوكهولم', capitalEn: 'Stockholm', x: 46, y: 20, flagEmoji: '🇸🇪', color: '#0369a1' },
    ]
  },
  {
    id: 'middle-east',
    nameAr: 'مسرح الشرق الأوسط والوطن العربي',
    nameEn: 'Middle East Theater',
    countries: [
      { code: 'sa', nameAr: 'السعودية', nameEn: 'Saudi Arabia', capitalAr: 'الرياض', capitalEn: 'Riyadh', x: 65, y: 64, flagEmoji: '🇸🇦', color: '#166534' },
      { code: 'eg', nameAr: 'مصر', nameEn: 'Egypt', capitalAr: 'القاهرة', capitalEn: 'Cairo', x: 26, y: 54, flagEmoji: '🇪🇬', color: '#854d0e' },
      { code: 'sy', nameAr: 'سوريا', nameEn: 'Syria', capitalAr: 'دمشق', capitalEn: 'Damascus', x: 42, y: 32, flagEmoji: '🇸🇾', color: '#b91c1c' },
      { code: 'iq', nameAr: 'العراق', nameEn: 'Iraq', capitalAr: 'بغداد', capitalEn: 'Baghdad', x: 54, y: 36, flagEmoji: '🇮🇶', color: '#0f172a' },
      { code: 'jo', nameAr: 'الأردن', nameEn: 'Jordan', capitalAr: 'عمان', capitalEn: 'Amman', x: 38, y: 44, flagEmoji: '🇯🇴', color: '#047857' },
      { code: 'tr', nameAr: 'تركيا', nameEn: 'Turkey', capitalAr: 'أنقرة', capitalEn: 'Ankara', x: 39, y: 12, flagEmoji: '🇹🇷', color: '#991b1b' },
      { code: 'ir', nameAr: 'إيران', nameEn: 'Iran', capitalAr: 'طهران', capitalEn: 'Tehran', x: 76, y: 30, flagEmoji: '🇮🇷', color: '#15803d' },
      { code: 'ye', nameAr: 'اليمن', nameEn: 'Yemen', capitalAr: 'صنعاء', capitalEn: 'Sanaa', x: 62, y: 88, flagEmoji: '🇾🇪', color: '#be123c' },
      { code: 'ae', nameAr: 'الإمارات', nameEn: 'UAE', capitalAr: 'أبوظبي', capitalEn: 'Abu Dhabi', x: 80, y: 66, flagEmoji: '🇦🇪', color: '#047857' },
      { code: 'kw', nameAr: 'الكويت', nameEn: 'Kuwait', capitalAr: 'الكويت', capitalEn: 'Kuwait City', x: 64, y: 46, flagEmoji: '🇰🇼', color: '#4338ca' },
    ]
  },
  {
    id: 'asia',
    nameAr: 'مسرح العمليات الآسيوي',
    nameEn: 'Asian Theater of Operations',
    countries: [
      { code: 'cn', nameAr: 'الصين', nameEn: 'China', capitalAr: 'بكين', capitalEn: 'Beijing', x: 48, y: 48, flagEmoji: '🇨🇳', color: '#b91c1c' },
      { code: 'jp', nameAr: 'اليابان', nameEn: 'Japan', capitalAr: 'طوكيو', capitalEn: 'Tokyo', x: 84, y: 38, flagEmoji: '🇯🇵', color: '#be123c' },
      { code: 'ru', nameAr: 'روسيا السيبيرية', nameEn: 'Siberian Russia', capitalAr: 'نوفوسيبيرسك', capitalEn: 'Novosibirsk', x: 42, y: 15, flagEmoji: '🇷🇺', color: '#991b1b' },
      { code: 'in', nameAr: 'الهند', nameEn: 'India', capitalAr: 'نيودلهي', capitalEn: 'New Delhi', x: 28, y: 68, flagEmoji: '🇮🇳', color: '#ea580c' },
      { code: 'vn', nameAr: 'فيتنام', nameEn: 'Vietnam', capitalAr: 'هانوي', capitalEn: 'Hanoi', x: 55, y: 72, flagEmoji: '🇻🇳', color: '#be123c' },
      { code: 'kp', nameAr: 'كوريا الشمالية', nameEn: 'North Korea', capitalAr: 'بيونغ يانغ', capitalEn: 'Pyongyang', x: 69, y: 42, flagEmoji: '🇰🇵', color: '#991b1b' },
      { code: 'kr', nameAr: 'كوريا الجنوبية', nameEn: 'South Korea', capitalAr: 'سول', capitalEn: 'Seoul', x: 71, y: 45, flagEmoji: '🇰🇷', color: '#1d4ed8' },
      { code: 'pk', nameAr: 'باكستان', nameEn: 'Pakistan', capitalAr: 'إسلام آباد', capitalEn: 'Islamabad', x: 19, y: 60, flagEmoji: '🇵🇰', color: '#166534' },
    ]
  },
  {
    id: 'africa',
    nameAr: 'مسرح العمليات الأفريقي',
    nameEn: 'African Theater',
    countries: [
      { code: 'eg', nameAr: 'مصر', nameEn: 'Egypt', capitalAr: 'القاهرة', capitalEn: 'Cairo', x: 76, y: 16, flagEmoji: '🇪🇬', color: '#854d0e' },
      { code: 'ly', nameAr: 'ليبيا', nameEn: 'Libya', capitalAr: 'طرابلس', capitalEn: 'Tripoli', x: 58, y: 18, flagEmoji: '🇱🇾', color: '#166534' },
      { code: 'dz', nameAr: 'الجزائر', nameEn: 'Algeria', capitalAr: 'الجزائر', capitalEn: 'Algiers', x: 38, y: 18, flagEmoji: '🇩🇿', color: '#15803d' },
      { code: 'sd', nameAr: 'السودان', nameEn: 'Sudan', capitalAr: 'الخرطوم', capitalEn: 'Khartoum', x: 74, y: 32, flagEmoji: '🇸🇩', color: '#047857' },
      { code: 'ng', nameAr: 'نيجيريا', nameEn: 'Nigeria', capitalAr: 'أبوجا', capitalEn: 'Abuja', x: 48, y: 46, flagEmoji: '🇳🇬', color: '#15803d' },
      { code: 'za', nameAr: 'جنوب أفريقيا', nameEn: 'South Africa', capitalAr: 'بريتوريا', capitalEn: 'Pretoria', x: 64, y: 88, flagEmoji: '🇿🇦', color: '#0369a1' },
      { code: 'et', nameAr: 'إثيوبيا', nameEn: 'Ethiopia', capitalAr: 'أديس أبابا', capitalEn: 'Addis Ababa', x: 80, y: 40, flagEmoji: '🇪🇹', color: '#b45309' },
      { code: 'ma', nameAr: 'المغرب', nameEn: 'Morocco', capitalAr: 'الرباط', capitalEn: 'Rabat', x: 22, y: 18, flagEmoji: '🇲🇦', color: '#991b1b' },
    ]
  },
  {
    id: 'americas',
    nameAr: 'مسرح الأمريكيتين',
    nameEn: 'Americas Theater',
    countries: [
      { code: 'us', nameAr: 'الولايات المتحدة', nameEn: 'United States', capitalAr: 'واشنطن', capitalEn: 'Washington D.C.', x: 40, y: 36, flagEmoji: '🇺🇸', color: '#1e3a8a' },
      { code: 'ca', nameAr: 'كندا', nameEn: 'Canada', capitalAr: 'أوتاوا', capitalEn: 'Ottawa', x: 44, y: 18, flagEmoji: '🇨🇦', color: '#b91c1c' },
      { code: 'mx', nameAr: 'المكسيك', nameEn: 'Mexico', capitalAr: 'مكسيكو سيتي', capitalEn: 'Mexico City', x: 28, y: 52, flagEmoji: '🇲🇽', color: '#047857' },
      { code: 'br', nameAr: 'البرازيل', nameEn: 'Brazil', capitalAr: 'برازيليا', capitalEn: 'Brasilia', x: 68, y: 72, flagEmoji: '🇧🇷', color: '#15803d' },
      { code: 'ar', nameAr: 'الأرجنتين', nameEn: 'Argentina', capitalAr: 'بوينس آيرس', capitalEn: 'Buenos Aires', x: 58, y: 88, flagEmoji: '🇦🇷', color: '#0284c7' },
      { code: 'co', nameAr: 'كولومبيا', nameEn: 'Colombia', capitalAr: 'بوغوتا', capitalEn: 'Bogota', x: 46, y: 60, flagEmoji: '🇨🇴', color: '#ca8a04' },
      { code: 've', nameAr: 'فنزويلا', nameEn: 'Venezuela', capitalAr: 'كاراكاس', capitalEn: 'Caracas', x: 52, y: 58, flagEmoji: '🇻🇪', color: '#1d4ed8' },
    ]
  }
];

// Polygonal border representations to render beautiful tactical map outlines in React!
// These coordinates are normalized (0 - 100) and represent beautiful abstract regions for GIS styling.
export const REGION_POLYGONS: { [mapId: string]: { points: string; label: string; color: string }[] } = {
  world: [
    { points: '5,10 12,12 28,15 35,28 28,48 10,48 5,30', label: 'North America', color: 'rgba(59, 130, 246, 0.04)' },
    { points: '25,52 38,58 45,72 38,90 28,88 22,65', label: 'South America', color: 'rgba(16, 185, 129, 0.04)' },
    { points: '40,15 48,15 54,20 56,35 48,42 42,28', label: 'Europe', color: 'rgba(139, 92, 246, 0.04)' },
    { points: '35,48 48,45 54,58 64,68 55,88 42,85 35,60', label: 'Africa', color: 'rgba(245, 158, 11, 0.04)' },
    { points: '58,10 88,12 95,25 90,45 74,52 64,48 56,28', label: 'Northern Asia & Siberia', color: 'rgba(239, 68, 68, 0.04)' },
    { points: '50,45 62,45 68,54 58,62 52,54', label: 'Middle East', color: 'rgba(20, 184, 166, 0.04)' },
    { points: '72,74 88,72 90,85 80,92 72,84', label: 'Australia', color: 'rgba(236, 72, 153, 0.04)' },
  ],
  europe: [
    { points: '5,10 25,12 28,25 15,22', label: 'Iceland', color: 'rgba(59, 130, 246, 0.03)' },
    { points: '12,28 22,32 25,48 15,48 10,38', label: 'British Isles', color: 'rgba(3, 105, 161, 0.05)' },
    { points: '22,48 38,44 45,46 45,58 35,64 24,62 18,52', label: 'Western Europe', color: 'rgba(29, 78, 216, 0.04)' },
    { points: '40,64 45,64 48,78 42,84 38,76', label: 'Italian Peninsula', color: 'rgba(21, 128, 61, 0.04)' },
    { points: '45,38 58,40 68,42 70,58 55,62 45,58', label: 'Central Europe', color: 'rgba(109, 40, 217, 0.04)' },
    { points: '68,20 85,22 95,34 98,62 76,64 68,48', label: 'Eastern European Plains', color: 'rgba(153, 27, 27, 0.05)' },
    { points: '35,10 52,12 50,30 42,32 35,22', label: 'Scandinavia', color: 'rgba(3, 105, 161, 0.04)' },
    { points: '5,68 18,72 16,88 5,82', label: 'Iberia', color: 'rgba(185, 28, 28, 0.04)' },
  ],
  'middle-east': [
    { points: '15,10 48,10 50,22 35,25 15,20', label: 'Anatolia', color: 'rgba(153, 27, 27, 0.03)' },
    { points: '48,22 75,25 82,38 72,48 55,42 48,30', label: 'Mesopotamia & Persia', color: 'rgba(21, 128, 61, 0.04)' },
    { points: '32,45 42,42 48,55 64,58 78,68 70,88 52,86 38,70 32,58', label: 'Arabian Peninsula', color: 'rgba(22, 101, 52, 0.05)' },
    { points: '5,35 25,35 26,58 12,68 5,55', label: 'Nile Delta & Eastern Egypt', color: 'rgba(133, 77, 14, 0.05)' },
    { points: '28,30 38,30 42,45 32,45', label: 'Levant', color: 'rgba(185, 28, 28, 0.04)' },
  ],
  asia: [
    { points: '10,10 88,10 92,30 75,34 60,30 38,28', label: 'Siberian Sector', color: 'rgba(153, 27, 27, 0.04)' },
    { points: '35,34 65,34 70,52 58,58 45,55 35,46', label: 'East Asia Plains', color: 'rgba(185, 28, 28, 0.05)' },
    { points: '18,54 35,54 38,72 26,78 16,68', label: 'Indian Subcontinent', color: 'rgba(234, 88, 12, 0.04)' },
    { points: '52,58 64,62 60,78 48,74', label: 'Indochina Peninsula', color: 'rgba(190, 18, 60, 0.04)' },
    { points: '75,34 85,34 88,48 78,48', label: 'Japanese Archipelago', color: 'rgba(190, 18, 60, 0.04)' },
  ],
  africa: [
    { points: '15,10 48,10 44,22 15,22', label: 'North Africa / Maghreb', color: 'rgba(21, 128, 61, 0.04)' },
    { points: '48,10 85,12 80,26 44,22', label: 'Sahara / Libya & Egypt', color: 'rgba(133, 77, 14, 0.04)' },
    { points: '12,22 45,24 45,44 28,52 12,38', label: 'West Africa', color: 'rgba(4, 120, 87, 0.04)' },
    { points: '45,24 85,26 88,48 68,54 45,44', label: 'Central Africa & Horn', color: 'rgba(180, 83, 9, 0.04)' },
    { points: '42,54 75,48 85,68 70,92 50,90 42,72', label: 'Southern Africa', color: 'rgba(3, 105, 161, 0.04)' },
  ],
  americas: [
    { points: '5,10 92,12 85,32 55,36 15,32', label: 'Canadian Shield', color: 'rgba(185, 28, 28, 0.03)' },
    { points: '12,32 80,34 78,54 28,48 12,42', label: 'United States Mainland', color: 'rgba(30, 58, 138, 0.04)' },
    { points: '18,48 38,52 35,68 22,58', label: 'Mexico & Central America', color: 'rgba(4, 120, 87, 0.04)' },
    { points: '38,58 78,56 88,78 72,95 48,92 38,72', label: 'South American Continent', color: 'rgba(21, 128, 61, 0.05)' },
  ]
};

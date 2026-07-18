/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, Truck, Plane, Ship, ShieldAlert, Zap, 
  TrendingUp, Type, Award, ChevronDown, ChevronRight, Sparkles 
} from 'lucide-react';
import { TRANSLATIONS, ElementType } from '../types';
import { TACTICAL_PNG_ASSETS } from './MapCanvas';

interface ElementLibraryProps {
  onAddElement: (type: ElementType, subType: string, label: string) => void;
  lang: 'ar' | 'en';
  isDarkMode?: boolean;
  onDragStateChange?: (isDragging: boolean) => void;
}

interface AssetGroup {
  id: string;
  nameAr: string;
  nameEn: string;
  icon: any;
  items: {
    subType: string;
    type: ElementType;
    labelAr: string;
    labelEn: string;
    emoji: string;
    color: string;
  }[];
}

export default function ElementLibrary({ 
  onAddElement, 
  lang, 
  isDarkMode = true,
  onDragStateChange
}: ElementLibraryProps) {
  const [activeCategory, setActiveCategory] = useState<string>('troops');

  const categories: AssetGroup[] = [
    {
      id: 'troops',
      nameAr: 'القوات البرية والمشاة',
      nameEn: 'Ground Troops',
      icon: Users,
      items: [
        { subType: 'soldier', type: 'troop', labelAr: 'فرقة مشاة عسكرية', labelEn: 'Infantry Squad', emoji: '🪖', color: '#ef4444' },
        { subType: 'infantry', type: 'troop', labelAr: 'قوات عاصفة خاصة (SAS)', labelEn: 'Special Forces (SF)', emoji: '🥷', color: '#3b82f6' },
        { subType: 'sniper', type: 'troop', labelAr: 'قناص النخبة التكتيكي', labelEn: 'Tactical Sniper', emoji: '🎯', color: '#10b981' },
      ]
    },
    {
      id: 'vehicles',
      nameAr: 'المدرعات والدبابات',
      nameEn: 'Vehicles & Armor',
      icon: Truck,
      items: [
        { subType: 'abrams', type: 'vehicle', labelAr: 'دبابة Abrams M1A2', labelEn: 'Abrams M1A2 Tank', emoji: '🚜', color: '#166534' },
        { subType: 't90', type: 'vehicle', labelAr: 'دبابة T-90 الروسية', labelEn: 'T-90 Russian Tank', emoji: '🚜', color: '#0f172a' },
        { subType: 'leopard2a7', type: 'vehicle', labelAr: 'دبابة Leopard 2A7', labelEn: 'Leopard 2A7 Tank', emoji: '🚜', color: '#0369a1' },
        { subType: 'apc', type: 'vehicle', labelAr: 'مدرعة همر M1151 APC', labelEn: 'Humvee Armor', emoji: '🚛', color: '#854d0e' },
        { subType: 'truck', type: 'vehicle', labelAr: 'شاحنة إمداد عسكري', labelEn: 'Logistics Truck', emoji: '🚚', color: '#854d0e' },
      ]
    },
    {
      id: 'planes',
      nameAr: 'القوات الجوية والمسيرات',
      nameEn: 'Air Force',
      icon: Plane,
      items: [
        { subType: 'fighter_jet', type: 'plane', labelAr: 'مقاتلة F-22 Raptor', labelEn: 'F-22 Raptor Jet', emoji: '✈️', color: '#be123c' },
        { subType: 'f35_lightning', type: 'plane', labelAr: 'مقاتلة الشبح F-35', labelEn: 'F-35 Stealth Jet', emoji: '✈️', color: '#1e293b' },
        { subType: 'bomber', type: 'plane', labelAr: 'قاذفة الشبح B-2 Spirit', labelEn: 'B-2 Spirit Bomber', emoji: '🛩️', color: '#1e293b' },
        { subType: 'helicopter', type: 'plane', labelAr: 'مروحية AH-64 Apache', labelEn: 'AH-64 Apache Heli', emoji: '🚁', color: '#c2410c' },
        { subType: 'ka52_alligator', type: 'plane', labelAr: 'مروحية كيموف Ka-52', labelEn: 'Ka-52 Alligator Heli', emoji: '🚁', color: '#be123c' },
      ]
    },
    {
      id: 'navy',
      nameAr: 'القوات البحرية',
      nameEn: 'Navy Forces',
      icon: Ship,
      items: [
        { subType: 'destroyer', type: 'navy', labelAr: 'مدمرة Arleigh Burke', labelEn: 'Navy Destroyer', emoji: '🚢', color: '#0f172a' },
        { subType: 'carrier', type: 'navy', labelAr: 'حاملة طائرات Nimitz', labelEn: 'Aircraft Carrier', emoji: '🛳️', color: '#1d4ed8' },
        { subType: 'submarine_stealth', type: 'navy', labelAr: 'غواصة نووية تسلل', labelEn: 'Stealth Nuclear Sub', emoji: '🤿', color: '#047857' },
      ]
    },
    {
      id: 'missiles',
      nameAr: 'الصواريخ والمدفعية',
      nameEn: 'Missiles & Artillery',
      icon: ShieldAlert,
      items: [
        { subType: 'missile', type: 'missile', labelAr: 'صاروخ باليستي عابر', labelEn: 'Ballistic Missile', emoji: '🚀', color: '#ca8a04' },
        { subType: 'mlrs', type: 'missile', labelAr: 'راجمة صواريخ MLRS', labelEn: 'Artillery MLRS', emoji: '💥', color: '#991b1b' },
      ]
    },
    {
      id: 'effects',
      nameAr: 'المؤثرات والبيئة',
      nameEn: 'Cinematic Effects',
      icon: Zap,
      items: [
        { subType: 'explosion', type: 'effect', labelAr: 'انفجار قتالي مدمر', labelEn: 'Explosion Boom', emoji: '🔥', color: '#ef4444' },
        { subType: 'smoke', type: 'effect', labelAr: 'سحابة دخان كثيفة', labelEn: 'Battle Smoke', emoji: '💨', color: '#cbd5e1' },
        { subType: 'fire', type: 'effect', labelAr: 'كتلة لهب مستمر', labelEn: 'Active Fire', emoji: '🌋', color: '#f97316' },
      ]
    },
    {
      id: 'arrows',
      nameAr: 'الأسهم التكتيكية',
      nameEn: 'Tactical Arrows',
      icon: TrendingUp,
      items: [
        { subType: 'attack_arrow', type: 'arrow', labelAr: 'سهم هجوم جبهة', labelEn: 'Attack Vector', emoji: '🏹', color: '#ef4444' },
        { subType: 'retreat_arrow', type: 'arrow', labelAr: 'سهم انسحاب تكتيكي', labelEn: 'Retreat Vector', emoji: '↩️', color: '#3b82f6' },
        { subType: 'naval_arrow', type: 'arrow', labelAr: 'سهم مناورة بحرية', labelEn: 'Naval Curve', emoji: '🌊', color: '#0284c7' },
        { subType: 'air_arrow', type: 'arrow', labelAr: 'سهم قصف جوي', labelEn: 'Air Strike path', emoji: '🌪️', color: '#eab308' },
      ]
    },
    {
      id: 'text',
      nameAr: 'النصوص والخطوط',
      nameEn: 'Typography',
      icon: Type,
      items: [
        { subType: 'text', type: 'text', labelAr: 'عنوان تكتيكي حُر', labelEn: 'Label Overlay', emoji: '📝', color: '#ffffff' },
      ]
    }
  ];

  const handleDragStart = (e: React.DragEvent, item: any) => {
    localStorage.setItem('dragged_library_item', JSON.stringify(item));
    e.dataTransfer.setData('application/json', JSON.stringify(item));
    if (onDragStateChange) {
      onDragStateChange(true);
    }
  };

  const handleDragEnd = () => {
    if (onDragStateChange) {
      onDragStateChange(false);
    }
  };

  return (
    <div className={`w-full h-full p-4 font-sans flex flex-col justify-between transition-colors`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      
      <div>
        {/* Header Title */}
        <div className={`flex items-center gap-2 border-b pb-3 mb-4 ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
          <Award className={`w-5 h-5 ${isDarkMode ? 'text-red-500' : 'text-red-600'}`} />
          <h3 className={`text-xs font-bold font-mono uppercase ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
            {TRANSLATIONS.elementsLibrary[lang]}
          </h3>
        </div>

        {/* Categories Tab Selector */}
        <div className={`space-y-1 max-h-36 overflow-y-auto mb-4 border-b pb-3 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`w-full flex items-center justify-between px-3 py-2 text-xs rounded-lg font-bold transition-all cursor-pointer ${
                  isActive 
                    ? (isDarkMode ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-red-50 border border-red-200 text-red-600') 
                    : (isDarkMode ? 'hover:bg-white/5 text-white/60 hover:text-white' : 'hover:bg-black/5 text-slate-700 hover:text-black')
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span>{lang === 'ar' ? cat.nameAr : cat.nameEn}</span>
                </div>
                {isActive ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>

        {/* Display Active Category Assets */}
        <div className="space-y-2 max-h-64 overflow-y-auto">
          <span className={`block text-[10px] font-mono uppercase tracking-widest font-bold ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
            {lang === 'ar' ? 'اسحب العنصر إلى الخريطة أو اضغط للإضافة' : 'Drag or click to place'}
          </span>

          <div className="grid grid-cols-1 gap-2">
            {categories.find(c => c.id === activeCategory)?.items.map((item, idx) => (
              <div
                key={idx}
                draggable
                onDragStart={(e) => handleDragStart(e, item)}
                onDragEnd={handleDragEnd}
                onClick={() => onAddElement(item.type, item.subType, lang === 'ar' ? item.labelAr : item.labelEn)}
                className={`p-3 rounded-xl border cursor-grab active:cursor-grabbing flex items-center justify-between transition-all group hover:scale-[1.01] ${
                  isDarkMode 
                    ? 'bg-black/40 border-white/5 hover:border-white/20 hover:bg-white/5 text-slate-200' 
                    : 'bg-slate-50 border-black/5 hover:border-black/15 hover:bg-black/5 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {TACTICAL_PNG_ASSETS[item.subType] ? (
                    <div className="w-10 h-10 p-1 rounded-xl bg-slate-200/50 dark:bg-white/5 border border-black/5 dark:border-white/10 flex items-center justify-center shrink-0 shadow-sm transition-all group-hover:bg-slate-300/60 dark:group-hover:bg-white/10">
                      <img 
                        src={TACTICAL_PNG_ASSETS[item.subType]} 
                        alt={item.labelEn}
                        className="w-full h-full object-contain filter drop-shadow select-none group-hover:scale-115 transition-transform duration-300"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <span className="text-xl filter drop-shadow select-none group-hover:scale-110 transition-transform">
                      {item.emoji}
                    </span>
                  )}
                  <div>
                    <h4 className={`text-xs font-bold ${isDarkMode ? 'text-slate-200' : 'text-[#1C1C1E]'}`}>
                      {lang === 'ar' ? item.labelAr : item.labelEn}
                    </h4>
                    <span className={`text-[9px] font-mono uppercase ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                      {item.type.toUpperCase()} / {item.subType.toUpperCase()}
                    </span>
                  </div>
                </div>

                <div className={`opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                  isDarkMode ? 'bg-white/10 text-slate-300' : 'bg-black/10 text-slate-700'
                }`}>
                  + ADD
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Tip helper at the bottom */}
      <div className={`border-t pt-4 mt-6 ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
        <div className={`p-2.5 rounded-lg border flex items-start gap-2 ${
          isDarkMode ? 'bg-black/20 border-white/5' : 'bg-slate-100/50 border-black/5'
        }`}>
          <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
          <p className={`text-[9px] leading-normal ${isDarkMode ? 'text-white/40' : 'text-black/50'}`}>
            {lang === 'ar' 
              ? 'تلميح: كل المعدات العسكرية مثل المشاة والدبابات والمسيرات والطائرات الحربية مرسومة بمتجهات فائقة الدقة والوضوح (png/svg).' 
              : 'Tip: All tactical military assets like divisions and interceptor warplanes are rendered in high-resolution vector (PNG/SVG) quality.'}
          </p>
        </div>
      </div>

    </div>
  );
}

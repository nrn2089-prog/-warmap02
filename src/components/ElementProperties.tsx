/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BoardElement, TRANSLATIONS } from '../types';
import { 
  Settings, Trash2, Shield, Layers, 
  Clock, Type, ToggleLeft, ToggleRight 
} from 'lucide-react';

interface ElementPropertiesProps {
  element: BoardElement | null;
  onUpdateElement: (id: string, updates: Partial<BoardElement>) => void;
  onDeleteElement: (id: string) => void;
  onAddKeyframe: (id: string) => void;
  onDeleteKeyframe: (elementId: string, kfId: string) => void;
  currentTime: number;
  lang: 'ar' | 'en';
  isDarkMode?: boolean;
  isSelectingTarget?: boolean;
  setIsSelectingTarget?: (val: boolean) => void;
}

export default function ElementProperties({
  element,
  onUpdateElement,
  onDeleteElement,
  onAddKeyframe,
  onDeleteKeyframe,
  currentTime,
  lang,
  isDarkMode = true,
  isSelectingTarget = false,
  setIsSelectingTarget
}: ElementPropertiesProps) {
  if (!element) {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center text-center p-6 font-sans transition-colors ${
        isDarkMode ? 'bg-[#0F0F11] text-slate-500' : 'bg-[#F5F5F7] text-slate-600'
      }`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        <Settings className="w-10 h-10 mb-2 opacity-30 animate-spin" />
        <p className="text-xs">
          {lang === 'ar' 
            ? 'اضغط على أي جندي، دبابة، طائرة، أو علم لتعديل الخصائص وإضافة الحركة تلو الأخرى.' 
            : 'Select any troop, vehicle, warplane, or arrow on the map to modify properties.'}
        </p>
      </div>
    );
  }

  return (
    <div className={`w-full h-full flex flex-col justify-between p-4 font-sans max-h-[80vh] overflow-y-auto transition-colors ${
      isDarkMode ? 'bg-[#0F0F11] text-white border-l border-white/10' : 'bg-[#F5F5F7] text-[#1C1C1E] border-l border-black/10'
    }`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      
      <div className="space-y-5">
        
        {/* Title */}
        <div className={`flex justify-between items-center border-b pb-3 ${
          isDarkMode ? 'border-white/10' : 'border-black/10'
        }`}>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-red-500 animate-pulse" />
            <h3 className={`text-sm font-extrabold uppercase ${
              isDarkMode ? 'text-amber-400' : 'text-amber-600'
            }`}>
              {TRANSLATIONS.propertiesPanel[lang]}
            </h3>
          </div>
          
          <button
            onClick={() => onDeleteElement(element.id)}
            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
              isDarkMode 
                ? 'bg-red-500/10 text-red-400 hover:bg-red-600 hover:text-white' 
                : 'bg-red-50 text-red-600 hover:bg-red-500 hover:text-white'
            }`}
            title={TRANSLATIONS.delete[lang]}
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Labels & Names */}
        <div className="space-y-1.5">
          <label className={`block text-[11px] font-bold uppercase ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {lang === 'ar' ? 'تسمية العنصر العسكري' : 'Tactical Label'}
          </label>
          <input
            type="text"
            placeholder={TRANSLATIONS.labelPlaceholder[lang]}
            value={element.label}
            onChange={(e) => onUpdateElement(element.id, { label: e.target.value })}
            className={`w-full px-3 py-2 text-xs rounded-xl border outline-none font-sans transition-all ${
              isDarkMode 
                ? 'border-white/10 bg-black/40 text-white focus:border-red-500' 
                : 'border-black/10 bg-white text-[#1C1C1E] focus:border-red-500 shadow-sm'
            }`}
          />
        </div>

        {/* Lifespan appearance */}
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className={`text-[10px] font-bold uppercase flex items-center gap-1 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              <Clock className="w-3 h-3 text-emerald-500" />
              <span>{TRANSLATIONS.appearanceTime[lang]}</span>
            </label>
            <input
              type="number"
              step="0.5"
              min="0"
              value={element.startTime}
              onChange={(e) => onUpdateElement(element.id, { startTime: Number(e.target.value) })}
              className={`w-full px-3 py-1.5 text-xs rounded-lg border text-center font-mono transition-all ${
                isDarkMode 
                  ? 'border-white/10 bg-black/40 text-emerald-400 focus:border-red-500' 
                  : 'border-black/10 bg-white text-emerald-600 focus:border-red-500 shadow-sm'
              }`}
            />
          </div>

          <div className="space-y-1">
            <label className={`text-[10px] font-bold uppercase flex items-center gap-1 ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}>
              <Clock className="w-3 h-3 text-red-500" />
              <span>{TRANSLATIONS.disappearanceTime[lang]}</span>
            </label>
            <input
              type="number"
              step="0.5"
              min="0.5"
              value={element.endTime}
              onChange={(e) => onUpdateElement(element.id, { endTime: Number(e.target.value) })}
              className={`w-full px-3 py-1.5 text-xs rounded-lg border text-center font-mono transition-all ${
                isDarkMode 
                  ? 'border-white/10 bg-black/40 text-red-400 focus:border-red-500' 
                  : 'border-black/10 bg-white text-red-600 focus:border-red-500 shadow-sm'
              }`}
            />
          </div>
        </div>

        {/* Color Palette Picker */}
        <div className="space-y-1.5">
          <label className={`block text-[11px] font-bold uppercase ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {lang === 'ar' ? 'لون الفرقة العسكرية' : 'Camo / Team Color'}
          </label>
          <div className="flex gap-2 flex-wrap">
            {[
              { hex: '#ef4444', name: 'Red Force' },
              { hex: '#3b82f6', name: 'Blue Force' },
              { hex: '#166534', name: 'Forest/Green' },
              { hex: '#ca8a04', name: 'Desert/Yellow' },
              { hex: '#a855f7', name: 'Purple' },
              { hex: '#f97316', name: 'Orange' },
              { hex: '#ffffff', name: 'Neutral/White' },
              { hex: '#0f172a', name: 'Stealth/Black' },
            ].map((col) => (
              <button
                key={col.hex}
                onClick={() => onUpdateElement(element.id, { color: col.hex })}
                style={{ backgroundColor: col.hex }}
                className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${
                  element.color === col.hex 
                    ? (isDarkMode ? 'border-amber-400 scale-115 shadow-lg' : 'border-amber-500 scale-115 shadow-lg') 
                    : 'border-transparent hover:scale-105'
                }`}
                title={col.name}
              ></button>
            ))}
          </div>
        </div>

        {/* Transforms */}
        <div className={`space-y-4 border-t pt-4 ${
          isDarkMode ? 'border-white/10' : 'border-black/10'
        }`}>
          <h4 className={`text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            <Layers className="w-3.5 h-3.5" />
            <span>{lang === 'ar' ? 'الأبعاد والتحولات المادية' : 'Transforms & Scales'}</span>
          </h4>

          {/* Size Multiplier */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold font-mono">
              <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>{lang === 'ar' ? 'الحجم والنسبة' : 'Size Scale'}</span>
              <span className="text-red-500">{element.size}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3"
              step="0.1"
              value={element.size}
              onChange={(e) => onUpdateElement(element.id, { size: Number(e.target.value) })}
              className="w-full accent-red-600 cursor-pointer"
            />
          </div>

          {/* Rotation Angle */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold font-mono">
              <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>{lang === 'ar' ? 'دوران العنصر' : 'Rotation Angle'}</span>
              <span className="text-amber-500">{element.rotation}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              step="5"
              value={element.rotation}
              onChange={(e) => onUpdateElement(element.id, { rotation: Number(e.target.value) })}
              className="w-full accent-amber-500 cursor-pointer"
            />
          </div>

          {/* Opacity */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold font-mono">
              <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>{lang === 'ar' ? 'الشفافية' : 'Opacity Factor'}</span>
              <span className="text-emerald-500">{Math.round(element.opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={element.opacity}
              onChange={(e) => onUpdateElement(element.id, { opacity: Number(e.target.value) })}
              className="w-full accent-emerald-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Conditional Fields based on Element Types */}
        
        {/* Tactical Arrow options */}
        {element.type === 'arrow' && (
          <div className={`space-y-4 border-t pt-4 p-3 rounded-2xl border transition-all ${
            isDarkMode ? 'bg-black/20 border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <h4 className="text-[11px] font-extrabold text-red-500 uppercase tracking-wider flex items-center gap-1.5">
              <span>🏹 {lang === 'ar' ? 'خصائص السهم التكتيكي' : 'Arrow Vectors'}</span>
            </h4>

            {/* Arrow Type */}
            <div className="space-y-1.5">
              <label className={`block text-[10px] font-bold uppercase ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {lang === 'ar' ? 'نمط السهم' : 'Maneuver Type'}
              </label>
              <select
                value={element.arrowType || 'attack'}
                onChange={(e) => onUpdateElement(element.id, { arrowType: e.target.value as any })}
                className={`w-full px-3 py-1.5 text-xs rounded-lg border outline-none ${
                  isDarkMode 
                    ? 'border-white/10 bg-[#161618] text-white' 
                    : 'border-black/10 bg-white text-[#1C1C1E]'
                }`}
              >
                <option value="attack">{TRANSLATIONS.arrowTypeAttack[lang]}</option>
                <option value="retreat">{TRANSLATIONS.arrowTypeRetreat[lang]}</option>
                <option value="naval">{TRANSLATIONS.arrowTypeNaval[lang]}</option>
                <option value="air">{TRANSLATIONS.arrowTypeAir[lang]}</option>
              </select>
            </div>

            {/* Line Style */}
            <div className="space-y-1.5">
              <label className={`block text-[10px] font-bold uppercase ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {lang === 'ar' ? 'شكل الخط العسكري' : 'Vector Line Style'}
              </label>
              <select
                value={element.arrowStyle || 'solid'}
                onChange={(e) => onUpdateElement(element.id, { arrowStyle: e.target.value as any })}
                className={`w-full px-3 py-1.5 text-xs rounded-lg border outline-none ${
                  isDarkMode 
                    ? 'border-white/10 bg-[#161618] text-white' 
                    : 'border-black/10 bg-white text-[#1C1C1E]'
                }`}
              >
                <option value="solid">{lang === 'ar' ? 'متصل صلب' : 'Solid Vector'}</option>
                <option value="dashed">{lang === 'ar' ? 'متقطع خطوط' : 'Dashed'}</option>
                <option value="dotted">{lang === 'ar' ? 'نقاط متكررة' : 'Dotted Flow'}</option>
                <option value="curved">{lang === 'ar' ? 'منحنى انسيابي' : 'Curved Bezier'}</option>
              </select>
            </div>

            {/* Line Width thickness */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold font-mono">
                <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>{lang === 'ar' ? 'سمك السهم' : 'Line Thickness'}</span>
                <span className="text-red-500">{element.lineWidth || 3}px</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                step="1"
                value={element.lineWidth || 3}
                onChange={(e) => onUpdateElement(element.id, { lineWidth: Number(e.target.value) })}
                className="w-full accent-red-500 cursor-pointer"
              />
            </div>

            {/* Coordinates manually */}
            <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
              <div>
                <span className={isDarkMode ? 'block text-slate-500' : 'block text-slate-400'}>START_X: {element.startX ?? element.x}%</span>
                <span className={isDarkMode ? 'block text-slate-500' : 'block text-slate-400'}>START_Y: {element.startY ?? element.y}%</span>
              </div>
              <div>
                <span className={isDarkMode ? 'block text-slate-500' : 'block text-slate-400'}>END_X: {element.endX ?? (element.x + 15)}%</span>
                <span className={isDarkMode ? 'block text-slate-500' : 'block text-slate-400'}>END_Y: {element.endY ?? (element.y + 15)}%</span>
              </div>
            </div>
            
            <p className={`text-[9px] leading-normal ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
              {lang === 'ar' 
                ? 'ملاحظة: يمكنك إزاحة إحداثيات السهم من خلال التلاعب بأرقام البداية والنهاية.' 
                : 'Note: Start and end vector coordinates can be animated.'}
            </p>
          </div>
        )}

        {/* Flag Glass style options */}
        {element.type === 'flag' && (
          <div className={`space-y-3 border-t pt-4 p-3 rounded-2xl border transition-all ${
            isDarkMode ? 'bg-black/20 border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <h4 className={`text-[11px] font-extrabold uppercase tracking-wider ${
              isDarkMode ? 'text-emerald-400' : 'text-emerald-600'
            }`}>
              {TRANSLATIONS.flagStyle[lang]}
            </h4>

            <div className="flex items-center justify-between gap-2 text-xs">
              <span className={isDarkMode ? 'text-slate-300' : 'text-slate-600'}>{TRANSLATIONS.glassEmoji[lang]}</span>
              <button
                onClick={() => onUpdateElement(element.id, { isGlass: !element.isGlass })}
                className="text-emerald-500 cursor-pointer"
              >
                {element.isGlass ? (
                  <ToggleRight className="w-8 h-8 text-emerald-500 cursor-pointer animate-pulse" />
                ) : (
                  <ToggleLeft className="w-8 h-8 text-slate-400 cursor-pointer" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* Custom Text Layer Typography */}
        {element.type === 'text' && (
          <div className={`space-y-4 border-t pt-4 p-3 rounded-2xl border transition-all ${
            isDarkMode ? 'bg-black/20 border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <h4 className="text-[11px] font-extrabold text-red-500 uppercase tracking-wider flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5" />
              <span>{TRANSLATIONS.text[lang]}</span>
            </h4>

            {/* Font Family selector */}
            <div className="space-y-1.5">
              <label className={`block text-[10px] font-bold uppercase ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {lang === 'ar' ? 'نوع الخط السينمائي' : 'Typography Family'}
              </label>
              <select
                value={element.fontFamily || 'Inter'}
                onChange={(e) => onUpdateElement(element.id, { fontFamily: e.target.value })}
                className={`w-full px-3 py-1.5 text-xs rounded-lg border outline-none ${
                  isDarkMode 
                    ? 'border-white/10 bg-[#161618] text-white' 
                    : 'border-black/10 bg-white text-[#1C1C1E]'
                }`}
              >
                <option value="Inter">Inter (Swiss Modern)</option>
                <option value="system-ui">System Default (Responsive)</option>
                <option value="Courier New">Courier Tactical (Teletype Mono)</option>
                <option value="Georgia">Georgia (Vintage Editorial)</option>
              </select>
            </div>

            {/* Font Size */}
            <div className="space-y-1">
              <div className="flex justify-between text-[10px] font-bold font-mono">
                <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>{lang === 'ar' ? 'حجم الخط' : 'Text Font Size'}</span>
                <span className="text-red-500">{element.fontSize || 14}px</span>
              </div>
              <input
                type="range"
                min="10"
                max="32"
                step="1"
                value={element.fontSize || 14}
                onChange={(e) => onUpdateElement(element.id, { fontSize: Number(e.target.value) })}
                className="w-full accent-red-500 cursor-pointer"
              />
            </div>

            {/* Shadow & Glow toggle */}
            <div className="flex justify-between items-center text-xs">
              <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>{lang === 'ar' ? 'ظل عالي التباين' : 'High Contrast Shadow'}</span>
              <button
                onClick={() => onUpdateElement(element.id, { hasShadow: !element.hasShadow })}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold border transition-colors cursor-pointer ${
                  element.hasShadow 
                    ? 'bg-red-500 text-white border-transparent' 
                    : (isDarkMode ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10' : 'bg-slate-100 border-black/10 text-slate-700 hover:bg-black/5')
                }`}
              >
                {element.hasShadow ? 'ACTIVE' : 'OFF'}
              </button>
            </div>

            {/* Custom Glow effect color */}
            <div className="space-y-1">
              <label className={`block text-[10px] font-bold uppercase ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {lang === 'ar' ? 'توهج نيون خلفي' : 'Neon Backlight Glow'}
              </label>
              <select
                value={element.glowColor || ''}
                onChange={(e) => onUpdateElement(element.id, { glowColor: e.target.value })}
                className={`w-full px-3 py-1.5 text-xs rounded-lg border outline-none ${
                  isDarkMode 
                    ? 'border-white/10 bg-[#161618] text-white' 
                    : 'border-black/10 bg-white text-[#1C1C1E]'
                }`}
              >
                <option value="">{lang === 'ar' ? 'بدون توهج' : 'No Glow'}</option>
                <option value="rgba(239, 68, 68, 0.4)">{lang === 'ar' ? 'أحمر قتالي' : 'Tactical Red'}</option>
                <option value="rgba(59, 130, 246, 0.4)">{lang === 'ar' ? 'أزرق تكنولوجي' : 'Cyber Blue'}</option>
                <option value="rgba(245, 158, 11, 0.4)">{lang === 'ar' ? 'توهج ذهبي' : 'Golden Glow'}</option>
              </select>
            </div>
          </div>
        )}

        {/* Combat & Weapons Firing System */}
        {(element.type === 'troop' || element.type === 'vehicle' || element.type === 'plane' || element.type === 'navy' || element.type === 'missile') && (
          <div className={`space-y-4 border-t pt-4 p-3 rounded-2xl border transition-all ${
            isDarkMode ? 'bg-black/20 border-white/5' : 'bg-white border-black/5 shadow-sm'
          }`}>
            <h4 className="text-[11px] font-extrabold text-red-500 uppercase tracking-wider flex items-center gap-1.5">
              <span>💥 {lang === 'ar' ? 'نظام الأسلحة وإطلاق النار' : 'Combat & Weapons Firing'}</span>
            </h4>

            {/* Weapon Type selection */}
            <div className="space-y-1.5">
              <label className={`block text-[10px] font-bold uppercase ${
                isDarkMode ? 'text-slate-400' : 'text-slate-500'
              }`}>
                {lang === 'ar' ? 'السلاح الأساسي النشط' : 'Primary Active Weapon'}
              </label>
              <select
                value={element.weaponType || 'cannon'}
                onChange={(e) => onUpdateElement(element.id, { weaponType: e.target.value })}
                className={`w-full px-3 py-1.5 text-xs rounded-lg border outline-none ${
                  isDarkMode 
                    ? 'border-white/10 bg-[#161618] text-white' 
                    : 'border-black/10 bg-white text-[#1C1C1E]'
                }`}
              >
                <option value="cannon">{lang === 'ar' ? '💥 مدفع ثقيل / قذائف دبابات' : '💥 Heavy Cannon'}</option>
                <option value="missile">{lang === 'ar' ? '🚀 صاروخ تكتيكي موجه' : '🚀 Tactical Rocket'}</option>
                <option value="machine_gun">{lang === 'ar' ? '🔫 رشاش ثقيل متعدد' : '🔫 Heavy Machine Gun'}</option>
                <option value="sniper_rifle">{lang === 'ar' ? '🎯 بندقية قناص تكتيكية' : '🎯 Sniper Rifle'}</option>
                <option value="laser">{lang === 'ar' ? '⚡ شعاع طاقة ليزر' : '⚡ Energy Laser'}</option>
              </select>
            </div>

            {/* Target selection sliders & crosshair selector */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className={`block text-[10px] font-bold uppercase ${
                  isDarkMode ? 'text-slate-400' : 'text-slate-500'
                }`}>
                  {lang === 'ar' ? 'إحداثيات الهدف العسكري' : 'Target Coordinates'}
                </label>
                
                <button
                  onClick={() => {
                    if (setIsSelectingTarget) {
                      setIsSelectingTarget(!isSelectingTarget);
                    }
                  }}
                  className={`px-2 py-0.5 rounded text-[9px] font-bold transition-all cursor-pointer ${
                    isSelectingTarget 
                      ? 'bg-rose-600 text-white animate-pulse' 
                      : (isDarkMode ? 'bg-white/10 text-slate-300 hover:bg-white/20' : 'bg-slate-200 text-slate-800 hover:bg-slate-300')
                  }`}
                >
                  {isSelectingTarget 
                    ? (lang === 'ar' ? '🎯 حدد بالنقرة...' : '🎯 Click Map...')
                    : (lang === 'ar' ? '🎯 حدد هدفاً من الخريطة' : '🎯 Point on Map')}
                </button>
              </div>

              {/* Sliders for manual adjustments */}
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-slate-500">TARGET_X</span>
                    <span className="text-red-400">{(element.weaponTargetX ?? 50)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={element.weaponTargetX ?? 50}
                    onChange={(e) => onUpdateElement(element.id, { weaponTargetX: Number(e.target.value) })}
                    className="w-full accent-red-500 cursor-pointer"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[9px] font-mono">
                    <span className="text-slate-500">TARGET_Y</span>
                    <span className="text-red-400">{(element.weaponTargetY ?? 50)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="1"
                    value={element.weaponTargetY ?? 50}
                    onChange={(e) => onUpdateElement(element.id, { weaponTargetY: Number(e.target.value) })}
                    className="w-full accent-red-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Fire Action triggers */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  const sec = Math.floor(currentTime);
                  const list = element.fireTimelineSec || [];
                  if (!list.includes(sec)) {
                    onUpdateElement(element.id, {
                      fireTimelineSec: [...list, sec],
                      weaponTargetX: element.weaponTargetX ?? 50,
                      weaponTargetY: element.weaponTargetY ?? 50
                    });
                  }
                }}
                className="flex-1 bg-red-650 hover:bg-red-600 text-white font-bold text-xs py-2 px-3 rounded-xl transition-all hover:scale-[1.02] active:scale-95 shadow flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>🔥</span>
                <span>{lang === 'ar' ? 'إطلاق النار وتسجيل الإجراء' : 'Fire & Record Event'}</span>
              </button>

              {element.fireTimelineSec && element.fireTimelineSec.length > 0 && (
                <button
                  onClick={() => {
                    onUpdateElement(element.id, { fireTimelineSec: [] });
                  }}
                  className={`p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300' : 'bg-slate-100 border-black/10 hover:bg-slate-200 text-slate-700'
                  }`}
                  title={lang === 'ar' ? 'مسح سجل الإطلاقات' : 'Clear fire events'}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Fired timeline timestamps */}
            {element.fireTimelineSec && element.fireTimelineSec.length > 0 && (
              <div className="space-y-1.5">
                <span className={`block text-[9px] font-mono uppercase tracking-wider ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                  {lang === 'ar' ? 'سجل طلقات التايم لاين المبرمجة' : 'Programmed Fire Timeline'}
                </span>
                <div className="flex flex-wrap gap-1">
                  {[...element.fireTimelineSec].sort((a,b)=>a-b).map(sec => (
                    <span key={sec} className="bg-red-500/10 text-red-400 font-mono text-[9px] px-1.5 py-0.5 rounded border border-red-500/20">
                      {sec}s
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

      </div>

      {/* Keyframe details list */}
      <div className={`border-t pt-4 mt-6 ${
        isDarkMode ? 'border-white/10' : 'border-black/10'
      }`}>
        <div className="flex justify-between items-center mb-3">
          <span className={`text-[10px] font-mono font-bold uppercase ${
            isDarkMode ? 'text-slate-400' : 'text-slate-500'
          }`}>
            {lang === 'ar' ? 'قائمة الإطارات الرئيسية' : 'Keyframes Nodes'}
          </span>
          <button
            onClick={() => onAddKeyframe(element.id)}
            className="text-[10px] font-mono font-extrabold text-white accent-gradient hover:opacity-95 px-3 py-1 rounded-full cursor-pointer transition-all shadow"
          >
            + ADD NODE
          </button>
        </div>

        {element.keyframes?.length === 0 ? (
          <p className={`text-[10px] leading-normal ${isDarkMode ? 'text-slate-500' : 'text-slate-500'}`}>
            {lang === 'ar' 
              ? 'العنصر ثابت على الخريطة. اضغط لتسجيل حركة عند خط التايم لاين لتوليد مسارات عسكرية ذكية!' 
              : 'Static element. Move playhead and record a keyframe node to create strategic travel routes!'}
          </p>
        ) : (
          <div className="space-y-1.5 max-h-24 overflow-y-auto font-mono text-[10px]">
            {[...element.keyframes].sort((a, b) => a.time - b.time).map((kf) => (
              <div 
                key={kf.id}
                className={`flex justify-between items-center p-1.5 rounded-lg border transition-colors ${
                  isDarkMode 
                    ? 'bg-black/40 border-white/5 text-white' 
                    : 'bg-white border-black/5 text-[#1C1C1E] shadow-sm'
                }`}
              >
                <span className="text-amber-500 font-bold">{kf.time}s</span>
                <span className={isDarkMode ? 'text-slate-400' : 'text-slate-500'}>({kf.x}%, {kf.y}%)</span>
                
                <button
                  onClick={() => onDeleteKeyframe(element.id, kf.id)}
                  className="text-red-500 hover:text-red-400 hover:scale-110 px-1 font-bold text-[9px] cursor-pointer transition-transform"
                  title="Remove Node"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}

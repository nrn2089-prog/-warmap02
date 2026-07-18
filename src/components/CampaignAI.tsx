/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, MessageSquare, Terminal, HelpCircle, Flame, ShieldAlert, Cpu, CheckCircle } from 'lucide-react';
import { Project, TRANSLATIONS } from '../types';

interface CampaignAIProps {
  onCampaignGenerated: (generatedData: Partial<Project>) => void;
  lang: 'ar' | 'en';
}

export default function CampaignAI({ onCampaignGenerated, lang }: CampaignAIProps) {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  // Encouraging and highly professional military telemetry lines shown during Gemini generation
  const telemetryLines = [
    { ar: '📡 الاتصال بالقمر الصناعي التاريخي وتحديد الإحداثيات الجغرافية...', en: '📡 Connecting to historical GIS satellite and mapping coordinate bounds...' },
    { ar: '🤖 خبير المونتاج الحربي يحلل تكتيكات المعركة والتلاحم...', en: '🤖 Military AI production expert is reading battle frontlines & tactics...' },
    { ar: '🗺️ رسم التضاريس والحدود السياسية وبحار مسرح العمليات...', en: '🗺️ Rendering topographical borders, terrains, and maritime bays...' },
    { ar: '🎖️ تموضع الألوية العسكرية، المدرعات، وأعلام الدول الزجاجية...', en: '🎖️ Deploying division brigades, armored tanks, and custom translucent glass flags...' },
    { ar: '🏹 تخطيط مسارات الأسهم القتالية والانسحابات التكتيكية...', en: '🏹 Plotting strategic curves for attacking arrows and tactical maneuvers...' },
    { ar: '🎬 مزامنة خط التايم لاين والمؤثرات الصوتية وهزات الكاميرا السينمائية...', en: '🎬 Stitching CapCut-style timeline tracks, audio booms, and cinematic camera shakes...' },
    { ar: '✨ تجميع المشهد التاريخي عالي الدقة بالكامل...', en: '✨ Finalizing high-fidelity battle rendering configurations...' }
  ];

  // Rotate telemetry lines during loading
  useEffect(() => {
    let interval: any;
    if (isLoading) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % telemetryLines.length);
      }, 3000);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleGenerate = async (selectedPrompt?: string) => {
    const activePrompt = selectedPrompt || prompt;
    if (!activePrompt.trim()) return;

    setIsLoading(true);
    setErrorMsg(null);
    setLoadingStep(0);

    try {
      const response = await fetch('/api/ai/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: activePrompt, language: lang })
      });

      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data.error || 'Server returned an error during simulation generation.');
      }

      // Convert generated elements keyframes to full types if necessary
      const formattedProject: Partial<Project> = {
        name: data.name || (lang === 'ar' ? 'معركة ذكية توليدية' : 'AI Generated Campaign'),
        description: data.description || '',
        mapId: data.mapId || 'middle-east',
        mapStyle: data.mapStyle || 'blueprint',
        cinematicStyle: data.cinematicStyle || 'military',
        duration: data.duration || 30,
        elements: (data.elements || []).map((el: any) => ({
          ...el,
          // Guarantee array formats
          keyframes: (el.keyframes || []).map((kf: any, i: number) => ({
            id: kf.id || `kf_${el.id}_${i}`,
            time: Number(kf.time),
            x: Number(kf.x),
            y: Number(kf.y),
            scale: Number(kf.scale ?? el.size ?? 1),
            rotation: Number(kf.rotation ?? el.rotation ?? 0),
            opacity: Number(kf.opacity ?? el.opacity ?? 1)
          }))
        })),
        phases: data.phases || []
      };

      onCampaignGenerated(formattedProject);
      setPrompt('');
    } catch (err: any) {
      console.error('AI synthesis failure:', err);
      setErrorMsg(err.message || 'An error occurred while calling the Gemini API. Verify your API key in Secrets.');
    } finally {
      setIsLoading(false);
    }
  };

  const presetChips = [
    { labelAr: 'معركة ستالينجراد 1942 ❄️', labelEn: 'Stalingrad WWII ❄️', q: 'WWII Battle of Stalingrad defensive armor push and winter air bombers' },
    { labelAr: 'معركة اليرموك 636 م ⚔️', labelEn: 'Battle of Yarmouk ⚔️', q: 'The Battle of Yarmouk 636 AD Khalid ibn Walid cavalry maneuvers' },
    { labelAr: 'عبور السويس 1973 🚀', labelEn: 'Suez Crossing 1973 🚀', q: 'Suez Canal strategic military crossing 1973 bar lev line engineering bridges' },
    { labelAr: 'معركة واترلو 1815 🏰', labelEn: 'Battle of Waterloo 🏰', q: 'Waterloo campaign Napoleon cavalry vs British infantry defense' },
    { labelAr: 'غزوة بدر الكبرى ⚡', labelEn: 'Ghazwat Badr ⚡', q: 'Battle of Badr 624 AD tactical deployment and troop maneuvers' }
  ];

  return (
    <div className="w-full bg-slate-900 border-l border-slate-800 p-4 text-white font-sans flex flex-col justify-between h-full max-h-[80vh] overflow-y-auto" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      
      <div className="space-y-5">
        
        {/* Header */}
        <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
          <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
          <div>
            <h3 className="text-sm font-extrabold text-amber-400 uppercase">
              {TRANSLATIONS.aiGenerator[lang]}
            </h3>
            <p className="text-[10px] text-slate-400 uppercase font-mono">
              POWERED BY GEMINI 3.5 FLASH
            </p>
          </div>
        </div>

        {/* Informative Help Card */}
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 flex items-start gap-2.5">
          <Terminal className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <p className="text-[10px] text-slate-400 leading-normal">
            {lang === 'ar'
              ? 'توجيه: خبير الإنتاج العسكري الذكي يبني المعركة بشكل حقيقي! اكتب وصفاً حراً، وسيقوم بتوزيع القوات والكتائب، ورسم الأسهم التكتيكية، وإدراج خط زمني تفاعلي بأحداث دقيقة ومؤثرات حية.'
              : 'Our advanced military cartography engine crafts a complete battle layout. It positions armor divisions, plots bezier arrows, schedules sound effect cues, and designs a multi-track CapCut timeline.'}
          </p>
        </div>

        {/* Text prompt area */}
        <div className="space-y-2">
          <textarea
            placeholder={TRANSLATIONS.aiPromptPlaceholder[lang]}
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isLoading}
            className="w-full h-28 px-3 py-2 text-xs rounded-xl border border-slate-800 bg-slate-950 text-white placeholder-slate-500 outline-none focus:border-amber-500 resize-none leading-relaxed"
          ></textarea>

          {/* Preset Buttons */}
          <div className="space-y-1.5">
            <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
              {lang === 'ar' ? 'نماذج وسيناريوهات سريعة للتجربة' : 'Quick Presets'}
            </span>
            <div className="flex flex-wrap gap-1.5">
              {presetChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleGenerate(chip.q)}
                  disabled={isLoading}
                  className="px-2.5 py-1 text-[10px] rounded-lg bg-slate-800/50 hover:bg-slate-800 text-slate-300 border border-slate-800/80 hover:border-slate-700 transition-all active:scale-95 whitespace-nowrap"
                >
                  {lang === 'ar' ? chip.labelAr : chip.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Primary Generate Button or Loading Indicator */}
      <div className="border-t border-slate-800/60 pt-4 mt-6">
        {isLoading ? (
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 text-center space-y-3 shadow-inner">
            <div className="relative w-12 h-12 mx-auto flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border-2 border-amber-500/10 border-t-amber-400 animate-spin"></div>
              <Cpu className="w-5 h-5 text-amber-400" />
            </div>
            
            <p className="text-xs font-bold text-amber-400">
              {lang === 'ar' ? 'جاري بناء التكتيك العسكري...' : 'Synthesizing Battle Tactics...'}
            </p>

            <div className="h-10 flex items-center justify-center px-2">
              <p className="text-[10px] text-slate-400 font-medium leading-normal animate-pulse">
                {lang === 'ar' ? telemetryLines[loadingStep].ar : telemetryLines[loadingStep].en}
              </p>
            </div>

            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
              <div 
                style={{ width: `${((loadingStep + 1) / telemetryLines.length) * 100}%` }}
                className="bg-gradient-to-r from-rose-500 via-amber-500 to-emerald-500 h-full transition-all duration-1000"
              ></div>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {errorMsg && (
              <div className="bg-red-950/20 border border-red-900/40 p-3 rounded-lg flex items-start gap-2 text-red-400 text-[10px] leading-normal text-left">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold">{lang === 'ar' ? 'خطأ في توليد المعركة' : 'Generation Failed'}</p>
                  <p className="mt-0.5 opacity-80">{errorMsg}</p>
                </div>
              </div>
            )}

            <button
              onClick={() => handleGenerate()}
              disabled={!prompt.trim()}
              className={`w-full py-3 text-xs font-extrabold text-slate-950 rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95 ${
                prompt.trim()
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:opacity-90 cursor-pointer'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-900'
              }`}
            >
              <Sparkles className="w-4 h-4 animate-spin text-slate-950" />
              <span>{TRANSLATIONS.aiGenerateBtn[lang]}</span>
            </button>
          </div>
        )}
      </div>

    </div>
  );
}

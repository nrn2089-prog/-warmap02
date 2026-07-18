/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, Search, Globe, Trash2, Copy, Play, Share2, 
  Settings, FolderKanban, Shield, Sparkles, MapPin, 
  Clock, HardDrive, Eye, ArrowRightLeft, FileUp, FileDown, 
  Laptop, Moon, Sun, Languages, Star
} from 'lucide-react';
import { Project, TRANSLATIONS } from '../types';

interface DashboardScreenProps {
  projects: Project[];
  onCreateNew: (mapId: Project['mapId']) => void;
  onOpenProject: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
  onDuplicateProject: (projectId: string) => void;
  onImportProject: (e: React.ChangeEvent<HTMLInputElement>) => void;
  lang: 'ar' | 'en';
  setLang: (lang: 'ar' | 'en') => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

export default function DashboardScreen({
  projects,
  onCreateNew,
  onOpenProject,
  onDeleteProject,
  onDuplicateProject,
  onImportProject,
  lang,
  setLang,
  isDarkMode,
  setIsDarkMode
}: DashboardScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [selectedRegion, setSelectedRegion] = useState<Project['mapId']>('middle-east');

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const mockTemplates: Partial<Project>[] = [
    {
      id: 'template_stalingrad',
      name: lang === 'ar' ? 'معركة ستالينجراد 1942' : 'Battle of Stalingrad 1942',
      description: lang === 'ar' ? 'أعظم معركة مدرعات ومدفعية في الحرب العالمية الثانية والتحام الجبهات.' : 'Greatest armored and infantry defense on the European theater during WWII.',
      mapId: 'europe',
      mapStyle: 'night-vision',
      cinematicStyle: 'military',
      duration: 30,
      size: '1.2 MB',
      views: 3840
    },
    {
      id: 'template_yarmouk',
      name: lang === 'ar' ? 'معركة اليرموك 636 م' : 'Battle of Yarmouk 636 AD',
      description: lang === 'ar' ? 'العبقرية التكتيكية لخالد بن الوليد ضد جبهة الروم وحصار الفرسان.' : 'The tactical masterpiece of Khalid ibn al-Walid against the Byzantine army.',
      mapId: 'middle-east',
      mapStyle: 'terrain',
      cinematicStyle: 'epic',
      duration: 30,
      size: '850 KB',
      views: 5120
    },
    {
      id: 'template_suez',
      name: lang === 'ar' ? 'عبور قناة السويس 1973' : 'Suez Canal Crossing 1973',
      description: lang === 'ar' ? 'خطة العبور الكبرى لخط بارليف وتشييد الكباري الهندسية واقتحام الدبابات.' : 'The epic strategic engineering crossing of the Bar Lev line with tanks.',
      mapId: 'middle-east',
      mapStyle: 'blueprint',
      cinematicStyle: 'blueprint',
      duration: 30,
      size: '1.5 MB',
      views: 4210
    },
    {
      id: 'template_alamein',
      name: lang === 'ar' ? 'معركة العلمين الثانية 1942' : 'Second Battle of El Alamein 1942',
      description: lang === 'ar' ? 'الصدام التكتيكي بين مونتغمري وروميل في الصحراء الغربية المصرية.' : 'The historic tank clash between Montgomery and Rommel in the Western Desert.',
      mapId: 'africa',
      mapStyle: 'satellite',
      cinematicStyle: 'hollywood',
      duration: 25,
      size: '980 KB',
      views: 2900
    }
  ];

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'bg-[#0A0A0B] text-[#E0E0E0]' : 'bg-[#F5F5F7] text-[#1C1C1E]'}`}>
      {/* Top Banner and Navigation */}
      <header className={`border-b sticky top-0 z-50 transition-colors ${
        isDarkMode ? 'bg-[#0F0F11] border-white/10' : 'bg-white border-black/10'
      }`}>
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap justify-between items-center gap-4">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 accent-gradient rounded-xl flex items-center justify-center text-white shadow-lg shadow-red-500/10">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight bg-gradient-to-r from-[#FF4B2B] to-[#FF416C] bg-clip-text text-transparent">
                {TRANSLATIONS.appName[lang]}
              </h1>
              <p className={`text-[11px] font-mono tracking-wider ${isDarkMode ? 'text-white/40' : 'text-black/50'}`}>
                {TRANSLATIONS.appSub[lang]}
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md mx-2 relative">
            <Search className={`absolute left-3 top-2.5 w-4 h-4 ${isDarkMode ? 'text-white/40' : 'text-black/40'}`} />
            <input
              type="text"
              placeholder={TRANSLATIONS.searchPlaceholder[lang]}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              dir={lang === 'ar' ? 'rtl' : 'ltr'}
              className={`w-full pl-9 pr-4 py-2 text-xs font-mono rounded-lg border outline-none focus:ring-1 focus:ring-red-500 transition-all ${
                isDarkMode 
                  ? 'bg-[#161618] border-white/10 text-white placeholder-white/20' 
                  : 'bg-white border-black/10 text-[#1C1C1E] placeholder-black/30'
              }`}
            />
          </div>

          {/* Settings and Utilities */}
          <div className="flex items-center gap-2">
            
            {/* Import Project */}
            <label className={`cursor-pointer px-3 py-2 rounded-lg text-xs font-mono border flex items-center gap-2 transition-all ${
              isDarkMode 
                ? 'bg-[#161618] border-white/10 text-white/80 hover:bg-white/5 hover:text-white' 
                : 'bg-white border-black/10 text-[#1C1C1E] hover:bg-black/5'
            }`}>
              <FileUp className="w-4 h-4 text-emerald-500" />
              <span>{TRANSLATIONS.importProject[lang]}</span>
              <input
                type="file"
                accept=".json"
                className="hidden"
                onChange={onImportProject}
              />
            </label>

            {/* Dark/Light Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-2 rounded-lg border transition-colors ${
                isDarkMode ? 'bg-[#161618] border-white/10 text-amber-400 hover:bg-white/5' : 'bg-white border-black/10 text-slate-700 hover:bg-black/5'
              }`}
              title={isDarkMode ? 'Light Mode' : 'Dark Mode'}
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className={`px-3 py-2 text-xs font-mono rounded-lg border flex items-center gap-2 transition-colors ${
                isDarkMode ? 'bg-[#161618] border-white/10 text-white/80 hover:bg-white/5' : 'bg-white border-black/10 text-slate-700 hover:bg-black/5'
              }`}
            >
              <Languages className="w-4 h-4 text-red-500" />
              <span>{lang === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Main Action Call */}
            <button
              onClick={() => setShowNewModal(true)}
              className="px-4 py-2 text-xs font-mono font-bold text-white accent-gradient hover:opacity-90 rounded-lg shadow-lg shadow-red-500/20 flex items-center gap-2 transition-all active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{TRANSLATIONS.createNewProject[lang]}</span>
            </button>
          </div>

        </div>
      </header>

      {/* Hero Studio Banner */}
      <section className={`py-12 px-4 border-b map-grid ${isDarkMode ? 'border-white/5' : 'border-black/5 bg-[#EAEAEF]'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex-1" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <div className="inline-flex items-center gap-2 bg-red-500/10 text-red-400 px-3 py-1 rounded-full text-xs font-mono font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>{lang === 'ar' ? 'محرر خرائط ذكي سينمائي بالكامل' : 'AI-POWERED CINEMATIC MAP EDITOR'}</span>
            </div>
            <h2 className={`text-3xl md:text-5xl font-bold tracking-tight mb-4 leading-tight ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {lang === 'ar' 
                ? 'اصنع سيناريوهات الحروب والخرائط التاريخية بجودة سينمائية' 
                : 'Create Historic Battles & Military Tactics with Cinematic Quality'}
            </h2>
            <p className={`text-sm md:text-base mb-6 leading-relaxed max-w-2xl font-sans ${isDarkMode ? 'text-white/60' : 'text-slate-600'}`}>
              {lang === 'ar'
                ? 'منصة متقدمة تدمج خفة برامج التصميم مع قوة التايم لاين الاحترافي. ضع الجيوش والأسلحة، وارسم مسارات الأسهم التكتيكية، وشغل المؤثرات الصوتية والانفجارات، ودع الذكاء الاصطناعي يبني معركتك بالكامل بنقرة واحدة.'
                : 'A state-of-the-art platform blending canvas ease with timeline precision. Deploy assets, draw animated tactical paths, trigger explosions & sound effects, and let our military AI model build complete scenarios.'}
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={() => setShowNewModal(true)}
                className="px-6 py-3 text-xs font-mono font-bold text-white accent-gradient hover:opacity-95 rounded-xl shadow-xl shadow-red-500/20 flex items-center gap-2.5 transition-all hover:scale-[1.02] cursor-pointer"
              >
                <Plus className="w-5 h-5" />
                <span>{lang === 'ar' ? 'ابدأ مشروعاً فارغاً الآن' : 'Start a Blank Canvas'}</span>
              </button>
              
              <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono ${isDarkMode ? 'bg-[#0F0F11]/80 border-white/10 text-white/60' : 'bg-white border-black/10 text-slate-600'}`}>
                <Star className="w-4 h-4 text-red-500 fill-red-500" />
                <span>{lang === 'ar' ? 'ذكاء اصطناعي خبير إنتاج عالي الدقة' : 'MILITARY CINEMA AI PRODUCTION'}</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full max-w-md relative">
            {/* Visual Abstract WarMap Mockup with Glassmorphism */}
            <div className={`w-full aspect-[4/3] rounded-2xl p-6 border shadow-2xl relative overflow-hidden flex flex-col justify-between glass ${
              isDarkMode ? 'border-white/10' : 'bg-white border-black/10 text-slate-800'
            }`}>
              {/* Tactical Grids */}
              <div className="absolute inset-0 grid grid-cols-8 grid-rows-6 opacity-20 pointer-events-none">
                {Array.from({ length: 48 }).map((_, i) => (
                  <div key={i} className="border-r border-b border-red-500/20"></div>
                ))}
              </div>

              {/* Glass Header */}
              <div className="flex justify-between items-center z-10">
                <span className="text-[10px] font-mono tracking-widest text-red-400 uppercase font-bold bg-red-500/10 px-2 py-0.5 rounded-full">
                  SYS_RADAR_ACTIVE
                </span>
                <span className={`text-[10px] font-mono ${isDarkMode ? 'text-white/40' : 'text-slate-500'}`}>
                  JULY 18, 2026
                </span>
              </div>

              {/* Interactive Vector Mock */}
              <div className="my-auto flex flex-col items-center justify-center gap-4 relative z-10">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full bg-red-500/10 blur-xl animate-pulse"></div>
                <div className="text-center">
                  <div className="text-4xl mb-2 font-mono text-white tracking-widest">🛰️</div>
                  <h4 className={`text-base font-bold ${isDarkMode ? 'text-white' : 'text-slate-800'}`}>
                    {lang === 'ar' ? 'غرفة العمليات الاستراتيجية' : 'Strategic Operations Theater'}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1 font-mono">
                    {lang === 'ar' ? 'محرر ثنائي وثلاثي الأبعاد متكامل' : 'INTEGRATED 2D/3D TACTICAL SANDBOX'}
                  </p>
                </div>
              </div>

              {/* Bottom stats */}
              <div className="flex justify-between items-center text-[10px] font-mono text-white/40 z-10 border-t border-white/15 pt-3">
                <span className="text-emerald-500 font-bold">FPS: 60 / WebGL</span>
                <span>UNIT_LOAD: 2,400</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Recent Projects Section */}
        <section className="mb-12" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-2">
              <FolderKanban className="w-5 h-5 text-red-500" />
              <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                {TRANSLATIONS.recentProjects[lang]}
              </h3>
            </div>
            <span className={`text-xs font-mono ${isDarkMode ? 'text-white/40' : 'text-slate-400'}`}>
              {projects.length} {lang === 'ar' ? 'مشاريع جاهزة' : 'SAVED PROJECTS'}
            </span>
          </div>

          {filteredProjects.length === 0 ? (
            <div className={`border border-dashed rounded-xl p-12 text-center ${
              isDarkMode ? 'bg-[#0F0F11]/40 border-white/10' : 'bg-slate-50/50 border-black/10'
            }`}>
              <FolderKanban className="w-12 h-12 text-slate-400 mx-auto mb-4 opacity-50" />
              <h4 className={`text-base font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-700'}`}>
                {TRANSLATIONS.emptyProjects[lang]}
              </h4>
              <p className={`text-xs max-w-md mx-auto mb-6 ${isDarkMode ? 'text-white/40' : 'text-slate-450'}`}>
                {lang === 'ar' 
                  ? 'قم بصناعة سيناريو عسكري بنفسك، أو اضغط زر توليد لكتابة ما ترغب به وسيفعل المحرر السحر.' 
                  : 'Get started by creating a blank workspace or generating one automatically with AI.'}
              </p>
              <button
                onClick={() => setShowNewModal(true)}
                className="px-4 py-2 text-xs font-mono font-bold text-white accent-gradient hover:opacity-90 rounded-lg shadow-md cursor-pointer"
              >
                {TRANSLATIONS.createNewProject[lang]}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProjects.map((p) => (
                <div 
                  key={p.id}
                  className={`group rounded-xl border overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between ${
                    isDarkMode ? 'bg-[#0F0F11] border-white/10' : 'bg-white border-black/10'
                  }`}
                >
                  {/* Mock Thumbnail */}
                  <div className={`aspect-video w-full relative overflow-hidden border-b flex items-center justify-center ${
                    isDarkMode ? 'bg-[#161618] border-white/10' : 'bg-slate-100 border-black/10'
                  }`}>
                    {/* Abstract Grid Layer */}
                    <div className="absolute inset-0 opacity-[0.06] bg-[linear-gradient(to_right,#ef4444_1px,transparent_1px),linear-gradient(to_bottom,#ef4444_1px,transparent_1px)] bg-[size:14px_24px]"></div>
                    <div className="absolute top-2 right-2 bg-red-500/10 text-red-400 text-[9px] font-mono px-2 py-0.5 rounded-full font-bold border border-red-500/20">
                      {p.mapId.toUpperCase()}
                    </div>
                    
                    {/* Stylized Battle Art */}
                    <div className="text-center z-10 px-4">
                      <div className="text-2xl mb-1 filter drop-shadow">⚔️</div>
                      <div className="text-[10px] font-bold font-mono uppercase tracking-wider text-red-500">
                        {p.mapStyle.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className={`text-sm font-bold truncate mb-1 ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
                        {p.name}
                      </h4>
                      <p className={`text-xs line-clamp-2 mb-4 h-8 overflow-hidden ${isDarkMode ? 'text-white/60' : 'text-slate-500'}`}>
                        {p.description || (lang === 'ar' ? 'بدون وصف للمشروع العسكري.' : 'No description provided.')}
                      </p>
                    </div>

                    <div className="space-y-2 border-t pt-3 border-white/5">
                      <div className="flex justify-between items-center text-[10px] font-mono text-white/40">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-amber-500" />
                          <span>{p.updatedAt}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <HardDrive className="w-3 h-3 text-emerald-500" />
                          <span>{p.size}</span>
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-mono text-white/40">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3 text-red-500" />
                          <span>{p.views} {lang === 'ar' ? 'مشاهدة' : 'VIEWS'}</span>
                        </span>
                        <span className="font-mono bg-white/5 border border-white/10 px-1.5 py-0.5 rounded text-[9px] text-[#E0E0E0]">
                          {p.duration}s / 60FPS
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Drawer */}
                  <div className={`p-3 border-t flex items-center justify-between gap-1.5 ${
                    isDarkMode ? 'bg-[#161618] border-white/10' : 'bg-slate-50 border-black/10'
                  }`}>
                    <button
                      onClick={() => onOpenProject(p.id)}
                      className="flex-1 py-1.5 text-xs font-mono font-bold text-white accent-gradient rounded-lg flex items-center justify-center gap-1 shadow-md shadow-red-500/10 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>{TRANSLATIONS.open[lang]}</span>
                    </button>

                    <button
                      onClick={() => onDuplicateProject(p.id)}
                      className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                        isDarkMode ? 'bg-[#0F0F11] border-white/15 text-white/80 hover:bg-white/5' : 'bg-white border-black/10 text-slate-600 hover:bg-black/5'
                      }`}
                      title={TRANSLATIONS.duplicate[lang]}
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={() => onDeleteProject(p.id)}
                      className="p-1.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all cursor-pointer"
                      title={TRANSLATIONS.delete[lang]}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Public Projects & Templates */}
        <section dir={lang === 'ar' ? 'rtl' : 'ltr'}>
          <div className="flex items-center gap-2 mb-6">
            <Globe className="w-5 h-5 text-emerald-500" />
            <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              {TRANSLATIONS.publicProjects[lang]}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockTemplates.map((t) => (
              <div
                key={t.id}
                className={`rounded-xl border overflow-hidden p-5 flex flex-col justify-between shadow-sm relative ${
                  isDarkMode ? 'bg-[#0F0F11] border-white/10' : 'bg-white border-black/10'
                }`}
              >
                {/* Decorative glow */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-red-500/5 blur-2xl rounded-full"></div>
                
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[9px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                      {t.mapId}
                    </span>
                    <span className="text-[9px] text-white/40 font-mono">
                      {t.size}
                    </span>
                  </div>
                  <h4 className={`text-sm font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-850'}`}>
                    {t.name}
                  </h4>
                  <p className={`text-xs mb-4 line-clamp-3 leading-relaxed ${isDarkMode ? 'text-white/60' : 'text-slate-550'}`}>
                    {t.description}
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-white/5 pt-3 mt-2">
                  <span className="text-[10px] font-mono text-white/40 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{t.views?.toLocaleString()}</span>
                  </span>

                  <button
                    onClick={() => onOpenProject(t.id!)}
                    className="px-3 py-1.5 text-[10px] font-mono font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <span>{lang === 'ar' ? 'استخدام كقالب' : 'Use Template'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

      </main>

      {/* New Project Selection Modal */}
      {showNewModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className={`w-full max-w-xl rounded-2xl p-6 shadow-2xl border transition-all glass ${
            isDarkMode ? 'border-white/10 text-white' : 'bg-white border-black/10 text-slate-850'
          }`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            
            <div className="flex justify-between items-center mb-6 border-b pb-4 border-white/5">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <MapPin className="w-5 h-5 text-red-500" />
                <span>{lang === 'ar' ? 'اختر خريطة مسرح العمليات' : 'Select Theater Region'}</span>
              </h3>
              <button 
                onClick={() => setShowNewModal(false)}
                className="text-slate-450 hover:text-white text-xs font-mono font-bold bg-white/5 hover:bg-white/10 px-2 py-1 rounded cursor-pointer border border-white/10"
              >
                ✕
              </button>
            </div>

            <p className={`text-xs mb-4 font-sans ${isDarkMode ? 'text-white/60' : 'text-slate-500'}`}>
              {lang === 'ar'
                ? 'اختر المنطقة الجغرافية التي ترغب برسم المعركة والأسهم عليها. يمكنك لاحقاً استخدام الأداة بالكامل لتوليد العناصر بالذكاء الاصطناعي.'
                : 'Choose the theater coordinates you want to map. You can use the assets and AI models freely afterward.'}
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { id: 'middle-east', labelAr: 'الشرق الأوسط والوطن العربي', labelEn: 'Middle East' },
                { id: 'europe', labelAr: 'القارة الأوروبية', labelEn: 'Europe' },
                { id: 'world', labelAr: 'العالم بالكامل', labelEn: 'World Map' },
                { id: 'asia', labelAr: 'شرق وجنوب آسيا', labelEn: 'Asia Sector' },
                { id: 'africa', labelAr: 'القارة الأفريقية', labelEn: 'Africa Map' },
                { id: 'americas', labelAr: 'الأمريكيتين', labelEn: 'The Americas' },
              ].map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegion(region.id as Project['mapId'])}
                  className={`p-3 rounded-xl border text-xs font-bold text-left transition-all flex flex-col justify-between h-20 cursor-pointer ${
                    selectedRegion === region.id
                      ? 'bg-red-500/10 border-red-500 text-red-400'
                      : isDarkMode ? 'bg-white/5 border-white/10 text-white/80 hover:bg-white/10' : 'bg-slate-50 border-black/10 text-slate-750 hover:bg-slate-100'
                  }`}
                >
                  <span className="text-[10px] font-mono opacity-60">
                    {region.id.toUpperCase()}
                  </span>
                  <span>
                    {lang === 'ar' ? region.labelAr : region.labelEn}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex justify-end gap-3 border-t pt-4 border-white/5">
              <button
                onClick={() => setShowNewModal(false)}
                className={`px-4 py-2 text-xs font-mono rounded-lg cursor-pointer ${
                  isDarkMode ? 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  onCreateNew(selectedRegion);
                  setShowNewModal(false);
                }}
                className="px-5 py-2 text-xs font-mono font-bold text-white accent-gradient hover:opacity-90 rounded-lg shadow-md cursor-pointer"
              >
                {lang === 'ar' ? 'إنشاء وتعديل' : 'Create & Open'}
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Footer */}
      <footer className={`border-t py-6 text-center text-[11px] font-mono mt-12 ${
        isDarkMode ? 'bg-[#0F0F11] border-white/5 text-white/40' : 'bg-slate-50 border-black/5 text-slate-400'
      }`}>
        <p>WarMap Studio AI &copy; 2026. All rights reserved.</p>
        <p className="mt-1 text-[10px] text-red-500/80 font-bold">MADE WITH 💖 FOR MILITARY HISTORY & CINEMATIC CARTOGRAPHY</p>
      </footer>
    </div>
  );
}

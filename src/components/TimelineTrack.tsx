/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { 
  Project, BoardElement, Keyframe, TimelinePhase, TRANSLATIONS 
} from '../types';
import { 
  Play, Pause, Square, ChevronLeft, ChevronRight, 
  Trash2, Plus, Sparkles, Volume2, AudioLines, Award 
} from 'lucide-react';
import { TACTICAL_PNG_ASSETS } from './MapCanvas';

interface TimelineTrackProps {
  project: Project;
  currentTime: number;
  setCurrentTime: (time: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElementLifespan: (id: string, startTime: number, endTime: number) => void;
  onAddKeyframe: (elementId: string) => void;
  onDeleteKeyframe: (elementId: string, kfId: string) => void;
  onDeleteElement: (id: string) => void;
  onAddPhase: (titleAr: string, titleEn: string, time: number) => void;
  onDeletePhase: (id: string) => void;
  lang: 'ar' | 'en';
  isDarkMode?: boolean;
}

export default function TimelineTrack({
  project,
  currentTime,
  setCurrentTime,
  isPlaying,
  setIsPlaying,
  selectedElementId,
  onSelectElement,
  onUpdateElementLifespan,
  onAddKeyframe,
  onDeleteKeyframe,
  onDeleteElement,
  onAddPhase,
  onDeletePhase,
  lang,
  isDarkMode = true
}: TimelineTrackProps) {
  const rulerRef = useRef<HTMLDivElement>(null);
  const [showAddPhaseModal, setShowAddPhaseModal] = useState(false);
  const [newPhaseAr, setNewPhaseAr] = useState('');
  const [newPhaseEn, setNewPhaseEn] = useState('');

  const totalDuration = project.duration;

  // Handle playhead scrubbing
  const handleRulerClick = (e: React.MouseEvent) => {
    if (rulerRef.current) {
      const rect = rulerRef.current.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const percentage = Math.max(0, Math.min(1, clickX / rect.width));
      setCurrentTime(Number((percentage * totalDuration).toFixed(1)));
    }
  };

  // Drag handles for element life timelines (CapCut style)
  const handleTimelineBarDrag = (
    e: React.MouseEvent, 
    el: BoardElement, 
    handleType: 'start' | 'end' | 'move'
  ) => {
    e.stopPropagation();
    onSelectElement(el.id);
    const startX = e.clientX;
    const originalStart = el.startTime;
    const originalEnd = el.endTime;

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (rulerRef.current) {
        const rect = rulerRef.current.getBoundingClientRect();
        const deltaX = moveEvent.clientX - startX;
        const deltaSeconds = (deltaX / rect.width) * totalDuration;

        let newStart = originalStart;
        let newEnd = originalEnd;

        if (handleType === 'start') {
          newStart = Math.max(0, Math.min(originalEnd - 0.5, originalStart + deltaSeconds));
        } else if (handleType === 'end') {
          newEnd = Math.max(originalStart + 0.5, Math.min(totalDuration, originalEnd + deltaSeconds));
        } else if (handleType === 'move') {
          const span = originalEnd - originalStart;
          newStart = Math.max(0, Math.min(totalDuration - span, originalStart + deltaSeconds));
          newEnd = newStart + span;
        }

        onUpdateElementLifespan(el.id, Number(newStart.toFixed(1)), Number(newEnd.toFixed(1)));
      }
    };

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleStep = (amount: number) => {
    setCurrentTime(Math.max(0, Math.min(totalDuration, Number((currentTime + amount).toFixed(1)))));
  };

  return (
    <div className={`w-full p-4 select-none flex flex-col gap-3 font-sans transition-colors ${
      isDarkMode ? 'bg-[#0F0F11] text-white border-t border-white/10' : 'bg-white text-[#1C1C1E] border-t border-black/10'
    }`} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* 1. Timeline Transport HUD controls */}
      <div className={`flex flex-wrap items-center justify-between gap-4 border-b pb-3 ${
        isDarkMode ? 'border-white/10' : 'border-black/10'
      }`}>
        
        {/* Playback Controls */}
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-colors ${
          isDarkMode ? 'bg-[#161618] border-white/10' : 'bg-[#F5F5F7] border-black/10'
        }`}>
          <button
            onClick={() => handleStep(-0.5)}
            className={`p-1 rounded transition-all cursor-pointer ${
              isDarkMode ? 'hover:bg-white/5 text-white/40 hover:text-white' : 'hover:bg-black/5 text-black/40 hover:text-black'
            }`}
            title="Step backward 0.5s"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-2 rounded-lg transition-all cursor-pointer ${
              isPlaying ? 'bg-amber-500 text-slate-950 hover:bg-amber-400' : 'bg-red-600 text-white hover:bg-red-500'
            }`}
            title={isPlaying ? TRANSLATIONS.pause[lang] : TRANSLATIONS.play[lang]}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-slate-950" /> : <Play className="w-4 h-4 fill-white" />}
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentTime(0);
            }}
            className={`p-2 rounded-lg transition-colors cursor-pointer text-red-500 hover:text-red-400 ${
              isDarkMode ? 'hover:bg-white/5' : 'hover:bg-black/5'
            }`}
            title={TRANSLATIONS.stop[lang]}
          >
            <Square className="w-4 h-4 fill-red-500" />
          </button>

          <button
            onClick={() => handleStep(0.5)}
            className={`p-1 rounded transition-all cursor-pointer ${
              isDarkMode ? 'hover:bg-white/5 text-white/40 hover:text-white' : 'hover:bg-black/5 text-black/40 hover:text-black'
            }`}
            title="Step forward 0.5s"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Playhead Time Reader */}
        <div className="flex items-center gap-3">
          <div className={`text-center px-3 py-1 rounded-lg border transition-all ${
            isDarkMode ? 'bg-[#161618] border-white/10' : 'bg-[#F5F5F7] border-black/10'
          }`}>
            <span className={`text-xs font-mono ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>TIME:</span>
            <span className={`text-sm font-extrabold font-mono ml-2 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
              {currentTime.toFixed(1)}s
            </span>
            <span className={`text-xs font-mono ${isDarkMode ? 'text-white/30' : 'text-black/30'}`}> / {totalDuration}s</span>
          </div>

          {/* Add Keyframe btn */}
          {selectedElementId && (
            <button
              onClick={() => onAddKeyframe(selectedElementId)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all border ${
                isDarkMode 
                  ? 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10 hover:text-white' 
                  : 'bg-white border-black/10 text-slate-700 hover:bg-black/5 hover:text-[#1C1C1E]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>{TRANSLATIONS.addKeyframe[lang]}</span>
            </button>
          )}

          {/* Add Phase Marker */}
          <button
            onClick={() => setShowAddPhaseModal(true)}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg flex items-center gap-1 cursor-pointer transition-all border ${
              isDarkMode 
                ? 'bg-red-500/10 border-red-500/20 text-red-400 hover:bg-red-500/20' 
                : 'bg-red-50 border-red-200 text-red-600 hover:bg-red-100'
            }`}
          >
            <Plus className="w-3.5 h-3.5 text-red-500" />
            <span>{lang === 'ar' ? 'حدث عسكري بالتايم لاين' : 'Add Campaign Step'}</span>
          </button>
        </div>

        {/* Simulated Sound Visualizer (CapCut style) */}
        <div className={`hidden lg:flex items-center gap-2 px-4 py-1.5 rounded-xl border transition-all ${
          isDarkMode ? 'bg-white/5 border-white/10 text-slate-400' : 'bg-slate-100/50 border-black/10 text-slate-600'
        }`}>
          <AudioLines className={`w-4 h-4 text-emerald-500 ${isPlaying ? 'animate-bounce' : ''}`} />
          <div className="flex items-center gap-0.5 h-4">
            {Array.from({ length: 12 }).map((_, i) => (
              <div 
                key={i} 
                style={{
                  height: isPlaying ? `${Math.floor(Math.random() * 100)}%` : '20%',
                  transition: 'height 0.15s ease-in-out'
                }}
                className="w-1 bg-gradient-to-t from-emerald-600 to-teal-400 rounded-full"
              ></div>
            ))}
          </div>
          <span className={`text-[10px] font-mono uppercase tracking-wider ml-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            MASTER AUDIO FLOW
          </span>
        </div>

      </div>

      {/* 2. Scrollable timeline tracks (Layers & timing) */}
      <div className="w-full overflow-x-auto select-none max-h-56 overflow-y-auto">
        <div className="min-w-[700px] flex flex-col gap-1.5">
          
          {/* Timeline Time Ruler */}
          <div className={`flex items-center h-8 sticky top-0 z-10 border-b transition-colors ${
            isDarkMode ? 'bg-[#0F0F11] border-white/10' : 'bg-[#F5F5F7] border-black/10'
          }`}>
            {/* Row Header corner */}
            <div className={`w-48 shrink-0 text-[10px] font-mono tracking-widest uppercase px-2 font-bold ${
              isDarkMode ? 'text-white/40' : 'text-black/40'
            }`}>
              TIMELINE LAYERS
            </div>

            {/* Time Ruler Path */}
            <div 
              ref={rulerRef}
              onClick={handleRulerClick}
              className={`flex-1 h-full relative cursor-ew-resize transition-colors ${
                isDarkMode ? 'bg-[#161618]/20 hover:bg-[#161618]/40' : 'bg-slate-100 hover:bg-slate-200/50'
              }`}
            >
              {/* Vertical grids on seconds */}
              {Array.from({ length: totalDuration + 1 }).map((_, sec) => {
                const percent = (sec / totalDuration) * 100;
                const isMajor = sec % 5 === 0;
                return (
                  <div 
                    key={sec} 
                    style={{ left: `${percent}%` }}
                    className="absolute top-0 bottom-0 flex flex-col items-center justify-between"
                  >
                    <div className={`w-[1px] ${
                      isMajor 
                        ? (isDarkMode ? 'h-3 bg-white/20' : 'h-3 bg-black/20') 
                        : (isDarkMode ? 'h-1.5 bg-white/10' : 'h-1.5 bg-black/10')
                    }`}></div>
                    {isMajor && (
                      <span className={`text-[9px] font-mono font-bold mb-0.5 select-none ${
                        isDarkMode ? 'text-white/40' : 'text-black/40'
                      }`}>
                        {sec}s
                      </span>
                    )}
                  </div>
                );
              })}

              {/* Render Historical Phase markers on ruler */}
              {project.phases.map((phase) => {
                const percent = (phase.time / totalDuration) * 100;
                return (
                  <div
                    key={phase.id}
                    style={{ left: `${percent}%` }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentTime(phase.time);
                    }}
                    className="absolute -top-1 -translate-x-1/2 flex flex-col items-center cursor-pointer group z-20"
                    title={lang === 'ar' ? phase.titleAr : phase.titleEn}
                  >
                    <Award className="w-4 h-4 text-amber-500 fill-amber-500/10 hover:scale-115 transition-transform" />
                    {/* Tooltip description */}
                    <div className={`absolute top-5 p-2 rounded-xl shadow-xl hidden group-hover:block z-50 text-xs w-48 text-right font-sans border transition-colors ${
                      isDarkMode ? 'bg-[#0F0F11] border-white/10 text-white' : 'bg-white border-black/10 text-[#1C1C1E]'
                    }`}>
                      <p className="font-bold text-amber-500">
                        {lang === 'ar' ? phase.titleAr : phase.titleEn}
                      </p>
                      <p className={`text-[10px] mt-1 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        {lang === 'ar' ? phase.descriptionAr : phase.descriptionEn}
                      </p>
                    </div>
                  </div>
                );
              })}

              {/* Red sliding playhead marker */}
              <div 
                style={{ left: `${(currentTime / totalDuration) * 100}%` }}
                className="absolute top-0 bottom-0 w-[2px] bg-red-500 z-10 pointer-events-none"
              >
                <div className="w-3 h-3 bg-red-500 rounded-full -translate-x-[5px] -translate-y-[4px] shadow-lg shadow-red-500/50"></div>
              </div>
            </div>
          </div>

          {/* Render Element Rows (CapCut tracks style) */}
          {project.elements.map((el) => {
            const isSelected = el.id === selectedElementId;
            const startPct = (el.startTime / totalDuration) * 100;
            const endPct = (el.endTime / totalDuration) * 100;
            const spanPct = endPct - startPct;

            return (
              <div 
                key={el.id}
                onClick={() => onSelectElement(el.id)}
                className={`flex items-center h-10 border rounded-lg transition-all cursor-pointer ${
                  isSelected 
                    ? (isDarkMode ? 'bg-red-500/10 border-red-500/30 shadow-inner' : 'bg-red-50/70 border-red-200 shadow-inner') 
                    : (isDarkMode ? 'bg-white/5 border-white/5 hover:bg-white/10' : 'bg-slate-50 border-black/5 hover:bg-black/5')
                }`}
              >
                {/* Element Descriptor Left Header */}
                <div className={`w-48 shrink-0 px-3 flex items-center justify-between h-full border-r ${
                  isDarkMode ? 'border-white/10' : 'border-black/10'
                }`}>
                  <div className="flex items-center gap-2 truncate">
                    {TACTICAL_PNG_ASSETS[el.subType] ? (
                      <img 
                        src={TACTICAL_PNG_ASSETS[el.subType]} 
                        alt={el.name}
                        className="w-5 h-5 object-contain select-none filter drop-shadow-sm"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="text-xs">{el.type === 'troop' ? '🪖' : el.type === 'vehicle' ? '🚜' : el.type === 'plane' ? '✈️' : el.type === 'navy' ? '🚢' : el.type === 'arrow' ? '🏹' : '📌'}</span>
                    )}
                    <span className={`text-xs font-bold truncate max-w-[100px] ${isDarkMode ? 'text-white' : 'text-[#1C1C1E]'}`} title={el.label || el.name}>
                      {el.label || el.name}
                    </span>
                  </div>
                  
                  {/* Delete asset from timeline button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteElement(el.id);
                    }}
                    className={`p-1 rounded transition-colors text-slate-500 hover:text-red-500 ${
                      isDarkMode ? 'hover:bg-white/5' : 'hover:bg-black/5'
                    }`}
                    title={TRANSLATIONS.delete[lang]}
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>

                {/* Element Lifespan Interactive Slider Track */}
                <div className="flex-1 h-full relative bg-transparent overflow-hidden">
                  
                  {/* The visual slider bar spanning startTime -> endTime */}
                  <div
                    style={{ left: `${startPct}%`, width: `${spanPct}%` }}
                    onMouseDown={(e) => handleTimelineBarDrag(e, el, 'move')}
                    className={`absolute top-2 bottom-2 rounded-md border flex justify-between items-center cursor-move text-[9px] font-bold px-1 select-none overflow-hidden transition-colors ${
                      isSelected 
                        ? 'accent-gradient border-red-500 text-white shadow shadow-red-500/20' 
                        : (isDarkMode ? 'bg-[#161618] border-white/10 text-white/60' : 'bg-slate-200 border-black/10 text-slate-600')
                    }`}
                  >
                    {/* Left start drag handle */}
                    <div 
                      onMouseDown={(e) => handleTimelineBarDrag(e, el, 'start')}
                      className="w-1.5 h-full bg-white/20 hover:bg-white rounded-l cursor-ew-resize shrink-0"
                    ></div>

                    {/* Middle title text */}
                    <span className="truncate mx-1">
                      {el.startTime}s - {el.endTime}s
                    </span>

                    {/* Right end drag handle */}
                    <div 
                      onMouseDown={(e) => handleTimelineBarDrag(e, el, 'end')}
                      className="w-1.5 h-full bg-white/20 hover:bg-white rounded-r cursor-ew-resize shrink-0"
                    ></div>
                  </div>

                  {/* Render Diamond indicators for Element Motion Keyframes */}
                  {el.keyframes?.map((kf) => {
                    const kfPercent = (kf.time / totalDuration) * 100;
                    return (
                      <div
                        key={kf.id}
                        style={{ left: `${kfPercent}%` }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCurrentTime(kf.time);
                        }}
                        className="absolute top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-amber-400 border border-slate-950 rotate-45 cursor-pointer shadow hover:scale-125 hover:bg-white transition-all z-10"
                        title={`Keyframe at ${kf.time}s`}
                      >
                        {/* Option to delete keyframe on click or double click */}
                        <div className="absolute inset-0 bg-transparent"></div>
                      </div>
                    );
                  })}

                </div>

              </div>
            );
          })}

        </div>
      </div>

      {/* Add Phase Milestone modal */}
      {showAddPhaseModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className={`w-full max-w-md rounded-2xl border p-6 text-right transition-colors shadow-2xl ${
            isDarkMode ? 'bg-[#0F0F11] border-white/10 text-white' : 'bg-white border-black/10 text-[#1C1C1E]'
          }`}>
            
            <h3 className={`text-base font-bold mb-4 border-b pb-2 flex items-center justify-end gap-1.5 ${
              isDarkMode ? 'text-amber-400 border-white/10' : 'text-amber-600 border-black/10'
            }`}>
              <span>{lang === 'ar' ? 'إضافة حدث عسكري على المخطط الزمني' : 'Add Strategic Milestone'}</span>
              <Award className="w-5 h-5" />
            </h3>

            <div className="space-y-4">
              <div>
                <label className={`block text-xs mb-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'ar' ? 'العنوان بالعربية' : 'Title (Arabic)'}
                </label>
                <input
                  type="text"
                  placeholder="مثال: اختراق خطوط العدو"
                  value={newPhaseAr}
                  onChange={(e) => setNewPhaseAr(e.target.value)}
                  className={`w-full px-3 py-2 text-xs rounded border outline-none font-mono ${
                    isDarkMode 
                      ? 'border-white/10 bg-black/40 text-white focus:border-red-500' 
                      : 'border-black/10 bg-slate-50 text-[#1C1C1E] focus:border-red-500'
                  }`}
                />
              </div>

              <div>
                <label className={`block text-xs mb-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'ar' ? 'العنوان بالإنجليزية' : 'Title (English)'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Breakthrough allied lines"
                  value={newPhaseEn}
                  onChange={(e) => setNewPhaseEn(e.target.value)}
                  className={`w-full px-3 py-2 text-xs rounded border outline-none font-mono text-left ${
                    isDarkMode 
                      ? 'border-white/10 bg-black/40 text-white focus:border-red-500' 
                      : 'border-black/10 bg-slate-50 text-[#1C1C1E] focus:border-red-500'
                  }`}
                />
              </div>

              <div className={`text-xs ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                {lang === 'ar' 
                  ? `سيتم إدراج هذا الحدث عند الزمن الحالي: ${currentTime} ثانية.`
                  : `Milestone will trigger at current playhead: ${currentTime}s.`}
              </div>
            </div>

            <div className={`flex justify-end gap-2 border-t pt-4 mt-5 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
              <button
                onClick={() => setShowAddPhaseModal(false)}
                className={`px-4 py-2 text-xs font-mono rounded cursor-pointer ${
                  isDarkMode ? 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {lang === 'ar' ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  if (newPhaseAr && newPhaseEn) {
                    onAddPhase(newPhaseAr, newPhaseEn, currentTime);
                    setNewPhaseAr('');
                    setNewPhaseEn('');
                    setShowAddPhaseModal(false);
                  }
                }}
                className="px-5 py-2 text-xs font-bold font-mono text-white accent-gradient hover:opacity-95 rounded shadow-lg shadow-red-500/10 cursor-pointer transition-all"
              >
                {lang === 'ar' ? 'تأكيد الإضافة' : 'Confirm Step'}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Project, BoardElement, Keyframe, TimelinePhase, 
  TRANSLATIONS, CameraState, ElementType 
} from './types';
import DashboardScreen from './components/DashboardScreen';
import ElementLibrary from './components/ElementLibrary';
import MapCanvas from './components/MapCanvas';
import TimelineTrack from './components/TimelineTrack';
import ElementProperties from './components/ElementProperties';
import CampaignAI from './components/CampaignAI';
import SoundEngine from './components/SoundEngine';
import { 
  ArrowLeft, Save, Undo2, Redo2, Eye, Download, Sparkles, 
  Film, ShieldAlert, CheckCircle, Music, Trash2, Languages,
  Sun, Moon, Volume2, VolumeX, Grid, Camera, Move, Video,
  ZoomIn, Zap, RotateCw
} from 'lucide-react';

// Seeding standard historical military battle projects on first boot
const SEED_PROJECTS: Project[] = [
  {
    id: 'stalingrad',
    name: 'معركة ستالينجراد 1942 | Stalingrad',
    description: 'تحصن الجيش الأحمر السوفيتي داخل أنقاض المدينة وضرب حصار الدبابات الكبرى على فرقة الفيرماخت السادسة الألمانية.',
    createdAt: '2026-07-18',
    updatedAt: '2026-07-18 15:30',
    size: '1.4 MB',
    views: 4890,
    duration: 30,
    mapId: 'europe',
    mapStyle: 'night-vision',
    cinematicStyle: 'military',
    bgMusicId: 'epic_march',
    phases: [
      { id: 'p1', titleAr: 'القصف الجوي الأولي', titleEn: 'Luftwaffe Bombardment', time: 1, descriptionAr: 'طائرات لوفتفافه الألمانية تشن غارات جوية مدمرة لإبادة دفاعات ستالينجراد.', descriptionEn: 'German Luftwaffe heavy bombers obliterate Stalingrad defenses.' },
      { id: 'p2', titleAr: 'الالتحام وحرب الشوارع', titleEn: 'Urban Assault', time: 10, descriptionAr: 'الفرقة السادسة دبابات تتوغل داخل شوارع المدينة واشتباك مع قناصي السوفييت.', descriptionEn: '6th Army Panzers engage in intense urban warfare with Soviet snipers.' },
      { id: 'p3', titleAr: 'عملية أورانوس المعاكسة', titleEn: 'Operation Uranus', time: 20, descriptionAr: 'الجيش الأحمر السوفيتي يطوق القوات الألمانية بحصار مباغت من جبهتين.', descriptionEn: 'Soviet Red Army launches a massive double envelopment to trap Axis forces.' }
    ],
    elements: [
      {
        id: 'soviet_sniper',
        name: 'Soviet Sniper',
        type: 'troop',
        subType: 'sniper',
        label: 'قناصة فاسيلي | Vasily Sniper',
        color: '#ef4444',
        size: 1.2,
        opacity: 1,
        rotation: 0,
        x: 48,
        y: 44,
        startTime: 1,
        endTime: 30,
        keyframes: [
          { id: 'k1', time: 1, x: 48, y: 44, scale: 1.2, rotation: 0, opacity: 1 },
          { id: 'k2', time: 15, x: 55, y: 42, scale: 1.2, rotation: 0, opacity: 1 }
        ]
      },
      {
        id: 'german_panzers',
        name: 'German Panzers',
        type: 'vehicle',
        subType: 'tank',
        label: 'كتيبة دبابات سادسة | 6th Panzer',
        color: '#0f172a',
        size: 1.4,
        opacity: 1,
        rotation: 90,
        x: 35,
        y: 45,
        startTime: 5,
        endTime: 25,
        keyframes: [
          { id: 'k3', time: 5, x: 35, y: 45, scale: 1.4, rotation: 90, opacity: 1 },
          { id: 'k4', time: 18, x: 44, y: 46, scale: 1.4, rotation: 90, opacity: 0.8 }
        ]
      },
      {
        id: 'luftwaffe_bomber',
        name: 'Luftwaffe Bomber',
        type: 'plane',
        subType: 'bomber',
        label: 'غارات جوية | Ju-87 Stuka',
        color: '#eab308',
        size: 1.5,
        opacity: 0.9,
        rotation: 120,
        x: 20,
        y: 30,
        startTime: 1,
        endTime: 12,
        keyframes: [
          { id: 'k5', time: 1, x: 20, y: 30, scale: 1.5, rotation: 120, opacity: 0.9 },
          { id: 'k6', time: 12, x: 50, y: 55, scale: 1.8, rotation: 120, opacity: 0 }
        ]
      },
      {
        id: 'attack_arrow_1',
        name: 'German Attack Vector',
        type: 'arrow',
        subType: 'attack_arrow',
        label: 'محور الاختراق الألماني',
        color: '#be123c',
        size: 1,
        opacity: 1,
        rotation: 0,
        x: 35,
        y: 45,
        startX: 35,
        startY: 45,
        endX: 47,
        endY: 45,
        arrowType: 'attack',
        arrowStyle: 'curved',
        lineWidth: 3,
        startTime: 5,
        endTime: 18,
        keyframes: []
      },
      {
        id: 'soviet_flank_arrow',
        name: 'Soviet Counter Flank',
        type: 'arrow',
        subType: 'attack_arrow',
        label: 'التطويق السوفيتي المعاكس',
        color: '#15803d',
        size: 1,
        opacity: 1,
        rotation: 0,
        x: 48,
        y: 28,
        startX: 48,
        startY: 28,
        endX: 44,
        endY: 46,
        arrowType: 'attack',
        arrowStyle: 'dashed',
        lineWidth: 4,
        startTime: 19,
        endTime: 30,
        keyframes: []
      }
    ]
  },
  {
    id: 'yarmouk',
    name: 'معركة اليرموك 636 م | Battle of Yarmouk',
    description: 'العبقرية العسكرية للصحابي خالد بن الوليد في استدراج كتائب الروم وحصار الفرسان على ضفاف الهاوية وعزل القادة.',
    createdAt: '2026-07-18',
    updatedAt: '2026-07-18 15:30',
    size: '980 KB',
    views: 6100,
    duration: 30,
    mapId: 'middle-east',
    mapStyle: 'terrain',
    cinematicStyle: 'epic',
    bgMusicId: 'epic_march',
    phases: [
      { id: 'p4', titleAr: 'الهجوم الرومي المطبق', titleEn: 'Byzantine Attack', time: 1, descriptionAr: 'قوات الروم تضغط بقوة على ميسرة وميمنة جيش المسلمين.', descriptionEn: 'Heavy Byzantine legions push hard against Muslim flanks.' },
      { id: 'p5', titleAr: 'ثبات الجبهة والتراجع التكتيكي', titleEn: 'Tactical Retreat', time: 12, descriptionAr: 'خالد بن الوليد يوجه ميسرة المسلمين للتراجع وسحب الروم للفخ.', descriptionEn: 'Byzantines are drawn into a tactical pocket by controlled retreat.' },
      { id: 'p6', titleAr: 'صاعقة الفرسان وحصار خالد', titleEn: 'Cavalry Trap Sweep', time: 22, descriptionAr: 'فرسان المسلمين يشنون صاعقة التفافية خاطفة لعزل كتائب مشاة الروم بالكامل.', descriptionEn: 'Khalid ibn al-Walid sweeps his elite cavalry to isolate and route Byzantine infantry.' }
    ],
    elements: [
      {
        id: 'muslim_cavalry',
        name: 'Muslim Cavalry',
        type: 'troop',
        subType: 'infantry',
        label: 'فرسان خالد | Cavalry Elite',
        color: '#166534',
        size: 1.3,
        opacity: 1,
        rotation: 180,
        x: 42,
        y: 32,
        startTime: 1,
        endTime: 30,
        keyframes: [
          { id: 'k7', time: 1, x: 42, y: 32, scale: 1.3, rotation: 180, opacity: 1 },
          { id: 'k8', time: 15, x: 40, y: 44, scale: 1.3, rotation: 180, opacity: 1 },
          { id: 'k9', time: 24, x: 35, y: 43, scale: 1.5, rotation: 270, opacity: 1 }
        ]
      },
      {
        id: 'byzantine_infantry',
        name: 'Byzantine Infantry',
        type: 'troop',
        subType: 'soldier',
        label: 'جبهة الروم الثقيلة | Byzantines',
        color: '#0f172a',
        size: 1.4,
        opacity: 1,
        rotation: 0,
        x: 32,
        y: 45,
        startTime: 1,
        endTime: 30,
        keyframes: [
          { id: 'k10', time: 1, x: 32, y: 45, scale: 1.4, rotation: 0, opacity: 1 },
          { id: 'k11', time: 14, x: 38, y: 44, scale: 1.4, rotation: 0, opacity: 1 },
          { id: 'k12', time: 25, x: 34, y: 44, scale: 1.2, rotation: 0, opacity: 0.6 }
        ]
      },
      {
        id: 'byzantine_arrow',
        name: 'Byzantine Push Vector',
        type: 'arrow',
        subType: 'attack_arrow',
        label: 'الضغط الرومي الأولي',
        color: '#be123c',
        size: 1,
        opacity: 1,
        rotation: 0,
        x: 32,
        y: 45,
        startX: 32,
        startY: 45,
        endX: 38,
        endY: 44,
        arrowType: 'attack',
        arrowStyle: 'solid',
        lineWidth: 3.5,
        startTime: 1,
        endTime: 13,
        keyframes: []
      },
      {
        id: 'khalid_trap_arrow',
        name: 'Cavalry Envelop Arcs',
        type: 'arrow',
        subType: 'attack_arrow',
        label: 'التفاف كتيبة الصاعقة للخيل',
        color: '#15803d',
        size: 1,
        opacity: 1,
        rotation: 0,
        x: 42,
        y: 32,
        startX: 42,
        startY: 32,
        endX: 34,
        endY: 43,
        arrowType: 'attack',
        arrowStyle: 'curved',
        lineWidth: 4,
        startTime: 18,
        endTime: 30,
        keyframes: []
      }
    ]
  }
];

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>('ar');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [activeScreen, setActiveScreen] = useState<'dashboard' | 'editor'>('dashboard');
  
  // Storage states
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Playback control states
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Editor specific states
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [activeSidebarTab, setActiveSidebarTab] = useState<'properties' | 'cinematic' | 'ai' | 'camera'>('ai');
  const [isDraggingLibraryAsset, setIsDraggingLibraryAsset] = useState(false);

  // Undo/Redo Stacks
  const [undoStack, setUndoStack] = useState<Project[]>([]);
  const [redoStack, setRedoStack] = useState<Project[]>([]);

  // Cinematic Camera State
  const [camera, setCamera] = useState<CameraState>({
    zoom: 1,
    panX: 0,
    panY: 0,
    rotation: 0,
    tilt: 0,
    isShaking: false,
    shakeIntensity: 0
  });

  // Export Modal state
  const [showExportModal, setShowExportModal] = useState(false);
  const [exportProgress, setExportProgress] = useState<number | null>(null);
  const [exportRes, setExportRes] = useState<'1080p' | '2k'>('1080p');
  const [exportFps, setExportFps] = useState<30 | 60>(60);

  // Ref tracking current phase/subtitle for text narration overlay
  const [activeSubtitles, setActiveSubtitles] = useState<{ ar: string; en: string } | null>(null);
  const [isSelectingTarget, setIsSelectingTarget] = useState(false);

  const playbackTimerRef = useRef<any>(null);

  // Load projects from LocalStorage or seed defaults on startup
  useEffect(() => {
    const stored = localStorage.getItem('warmap_projects');
    if (stored) {
      try {
        setProjects(JSON.parse(stored));
      } catch (e) {
        setProjects(SEED_PROJECTS);
      }
    } else {
      setProjects(SEED_PROJECTS);
      localStorage.setItem('warmap_projects', JSON.stringify(SEED_PROJECTS));
    }
  }, []);

  // Sync projects state to LocalStorage
  const saveProjectsToStorage = (updatedList: Project[]) => {
    setProjects(updatedList);
    localStorage.setItem('warmap_projects', JSON.stringify(updatedList));
  };

  // Automated History Tracking for Undo/Redo
  const recordHistory = (oldState: Project) => {
    setUndoStack(prev => [...prev, JSON.parse(JSON.stringify(oldState))]);
    setRedoStack([]); // Clear redo on new action
  };

  const handleUndo = () => {
    if (undoStack.length === 0 || !activeProject) return;
    const previous = undoStack[undoStack.length - 1];
    setUndoStack(prev => prev.slice(0, -1));
    setRedoStack(prev => [...prev, JSON.parse(JSON.stringify(activeProject))]);
    setActiveProject(previous);
    
    // Update master project list
    const updated = projects.map(p => p.id === previous.id ? previous : p);
    saveProjectsToStorage(updated);
  };

  const handleRedo = () => {
    if (redoStack.length === 0 || !activeProject) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack(prev => prev.slice(0, -1));
    setUndoStack(prev => [...prev, JSON.parse(JSON.stringify(activeProject))]);
    setActiveProject(next);

    // Update master project list
    const updated = projects.map(p => p.id === next.id ? next : p);
    saveProjectsToStorage(updated);
  };

  // Playback timer simulation
  useEffect(() => {
    if (isPlaying && activeProject) {
      // Start background synthesised music march
      if (!isMuted) {
        SoundEngine.playEpicMarch();
      }

      playbackTimerRef.current = setInterval(() => {
        setCurrentTime(prev => {
          let next = Number((prev + 0.1).toFixed(1));
          if (next >= activeProject.duration) {
            setIsPlaying(false);
            SoundEngine.stopMusic();
            return 0; // Reset or loop
          }
          return next;
        });
      }, 100);
    } else {
      if (playbackTimerRef.current) {
        clearInterval(playbackTimerRef.current);
      }
      SoundEngine.stopMusic();
    }

    return () => {
      if (playbackTimerRef.current) {
        clearInterval(playbackTimerRef.current);
      }
      SoundEngine.stopMusic();
    };
  }, [isPlaying, isMuted, activeProject]);

  // Track coordinates/effects over playhead to trigger dynamic synthesised audio cues & camera shakes
  useEffect(() => {
    if (!activeProject || !isPlaying) return;

    // Trigger explosive booms, jet passes, and tank rumbles at precise seconds matching their startTime!
    activeProject.elements.forEach(el => {
      const matchStart = Math.abs(currentTime - el.startTime) < 0.15;
      if (matchStart) {
        if (el.type === 'effect' && el.subType === 'explosion') {
          SoundEngine.playExplosion();
          // Trigger camera shake
          setCamera(prev => ({ ...prev, isShaking: true, shakeIntensity: 8 }));
          setTimeout(() => {
            setCamera(prev => ({ ...prev, isShaking: false }));
          }, 450);
        } else if (el.type === 'plane') {
          SoundEngine.playJetWhoosh();
        } else if (el.type === 'vehicle' && el.subType === 'tank') {
          SoundEngine.playTankRumble();
        } else if (el.type === 'troop') {
          SoundEngine.playGunshot();
        }
      }
    });

    // Detect Active Milestone Phase to show subtitles
    const currentPhase = [...activeProject.phases]
      .sort((a, b) => b.time - a.time) // latest first
      .find(p => currentTime >= p.time);

    if (currentPhase) {
      setActiveSubtitles({
        ar: currentPhase.descriptionAr,
        en: currentPhase.descriptionEn
      });
    } else {
      setActiveSubtitles(null);
    }

  }, [currentTime, isPlaying, activeProject]);

  // Project managers
  const handleCreateNewProject = (mapId: Project['mapId']) => {
    const newProject: Project = {
      id: `proj_${Date.now()}`,
      name: lang === 'ar' ? 'مشروع تكتيكي جديد' : 'New Tactical Campaign',
      description: lang === 'ar' ? 'قم بصياغة تكتيكات الجيوش والأسلحة التاريخية...' : 'Map custom armies, vectors and milestones...',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0] + ' ' + new Date().toTimeString().slice(0, 5),
      size: '120 KB',
      views: 0,
      duration: 30,
      mapId,
      mapStyle: 'minimal',
      cinematicStyle: 'none',
      bgMusicId: 'epic_march',
      elements: [],
      phases: []
    };

    const list = [newProject, ...projects];
    saveProjectsToStorage(list);
    setActiveProject(newProject);
    setCurrentTime(0);
    setIsPlaying(false);
    setActiveScreen('editor');
  };

  const handleOpenProject = (projectId: string) => {
    const proj = projects.find(p => p.id === projectId);
    if (proj) {
      // If template seed clone it
      if (projectId.startsWith('template_')) {
        const cloned: Project = {
          ...proj,
          id: `cloned_${Date.now()}`,
          name: `${proj.name} (Copy)`,
          createdAt: new Date().toISOString().split('T')[0],
          updatedAt: new Date().toISOString().split('T')[0] + ' ' + new Date().toTimeString().slice(0, 5)
        };
        const list = [cloned, ...projects.filter(p => p.id !== cloned.id)];
        saveProjectsToStorage(list);
        setActiveProject(cloned);
      } else {
        setActiveProject(proj);
      }
      setCurrentTime(0);
      setIsPlaying(false);
      setActiveScreen('editor');
    }
  };

  const handleDeleteProject = (projectId: string) => {
    const list = projects.filter(p => p.id !== projectId);
    saveProjectsToStorage(list);
  };

  const handleDuplicateProject = (projectId: string) => {
    const orig = projects.find(p => p.id === projectId);
    if (orig) {
      const copy: Project = {
        ...orig,
        id: `proj_${Date.now()}`,
        name: `${orig.name} (Copy)`,
        createdAt: new Date().toISOString().split('T')[0],
        updatedAt: new Date().toISOString().split('T')[0] + ' ' + new Date().toTimeString().slice(0, 5)
      };
      saveProjectsToStorage([copy, ...projects]);
    }
  };

  // Import JSON project file
  const handleImportProject = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (parsed && parsed.elements && parsed.mapId) {
          const imported: Project = {
            ...parsed,
            id: `proj_imported_${Date.now()}`,
            createdAt: new Date().toISOString().split('T')[0],
            updatedAt: new Date().toISOString().split('T')[0] + ' ' + new Date().toTimeString().slice(0, 5)
          };
          saveProjectsToStorage([imported, ...projects]);
        }
      } catch (err) {
        alert(lang === 'ar' ? 'ملف المشروع غير صالح.' : 'Invalid project JSON file.');
      }
    };
    reader.readAsText(file);
  };

  // Export current scene as JSON
  const handleExportJson = () => {
    if (!activeProject) return;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(activeProject, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `${activeProject.name.replace(/\s+/g, '_')}_project.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Simulated cinematic CapCut video exporter
  const handleTriggerVideoExport = () => {
    if (!activeProject) return;
    setExportProgress(1);
    
    const interval = setInterval(() => {
      setExportProgress((prev) => {
        if (prev === null) return null;
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setExportProgress(null);
            setShowExportModal(false);
            alert(lang === 'ar' ? 'اكتمل إنتاج الفيديو بنجاح بدقة تكتيكية عالية وجاري تنزيل الملف!' : 'Cinematic Video production complete! Downloading...');
          }, 500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 12) + 4;
      });
    }, 250);
  };

  // App project modifiers
  const updateActiveProject = (updated: Project) => {
    setActiveProject(updated);
    const list = projects.map(p => p.id === updated.id ? updated : p);
    saveProjectsToStorage(list);
  };

  // Add standard military elements to map
  const handleAddElement = (type: ElementType, subType: string, label: string) => {
    if (!activeProject) return;
    recordHistory(activeProject);

    // Coordinate placements around map center
    const x = 50 + (Math.random() * 16 - 8);
    const y = 45 + (Math.random() * 16 - 8);

    const newEl: BoardElement = {
      id: `${subType}_${Date.now()}`,
      name: label,
      type,
      subType,
      label,
      color: type === 'arrow' ? '#be123c' : '#3b82f6',
      size: type === 'arrow' ? 1 : 1.2,
      opacity: 1,
      rotation: 0,
      x,
      y,
      startTime: Math.max(0, currentTime),
      endTime: activeProject.duration,
      keyframes: [],
      ...(type === 'arrow' ? {
        startX: Number(x.toFixed(1)),
        startY: Number(y.toFixed(1)),
        endX: Number((x + 15).toFixed(1)),
        endY: Number((y + 15).toFixed(1)),
        arrowType: 'attack',
        arrowStyle: 'solid',
        lineWidth: 3
      } : {}),
      ...(type === 'flag' ? {
        isGlass: true,
        countryCode: 'sa',
        flagShape: 'square'
      } : {}),
      ...(type === 'text' ? {
        fontFamily: 'Inter',
        fontSize: 14,
        hasShadow: true
      } : {})
    };

    const updatedProject = {
      ...activeProject,
      elements: [...activeProject.elements, newEl]
    };

    updateActiveProject(updatedProject);
    setSelectedElementId(newEl.id);
    setActiveSidebarTab('properties'); // auto expand panel
  };

  const handleDeleteElement = (id: string) => {
    if (!activeProject) return;
    recordHistory(activeProject);

    const updated = {
      ...activeProject,
      elements: activeProject.elements.filter(e => e.id !== id)
    };
    updateActiveProject(updated);
    if (selectedElementId === id) setSelectedElementId(null);
  };

  const handleUpdateElement = (id: string, updates: Partial<BoardElement>) => {
    if (!activeProject) return;
    // Debounce state capturing slightly or record on any update
    const el = activeProject.elements.find(e => e.id === id);
    if (!el) return;

    const updatedElements = activeProject.elements.map(e => {
      if (e.id === id) {
        return { ...e, ...updates };
      }
      return e;
    });

    updateActiveProject({
      ...activeProject,
      elements: updatedElements
    });
  };

  // Modify lifespan timings (CapCut-like drag timelines)
  const handleUpdateElementLifespan = (id: string, startTime: number, endTime: number) => {
    if (!activeProject) return;
    const updated = activeProject.elements.map(e => {
      if (e.id === id) {
        return { ...e, startTime, endTime };
      }
      return e;
    });
    updateActiveProject({
      ...activeProject,
      elements: updated
    });
  };

  // Coordinates drag modifiers
  const handleUpdateElementPosition = (id: string, updates: Partial<BoardElement>) => {
    if (!activeProject) return;
    const el = activeProject.elements.find(e => e.id === id);
    if (!el) return;

    const updatedElements = activeProject.elements.map(e => {
      if (e.id === id) {
        // If playhead matches a keyframe node exactly, update that keyframe!
        const existingKf = e.keyframes?.find(k => k.time === currentTime);
        if (existingKf) {
          const updatedKfs = e.keyframes.map(k => {
            if (k.time === currentTime) {
              return { ...k, x: updates.x ?? k.x, y: updates.y ?? k.y };
            }
            return k;
          });
          return { ...e, keyframes: updatedKfs };
        } else if (e.keyframes && e.keyframes.length > 0) {
          // If we have keyframes but none at the current time, add a new one automatically!
          const newKf: Keyframe = {
            id: `kf_${id}_${Date.now()}`,
            time: currentTime,
            x: updates.x ?? e.x,
            y: updates.y ?? e.y,
            scale: e.size,
            rotation: e.rotation,
            opacity: e.opacity
          };
          return { ...e, keyframes: [...e.keyframes, newKf] };
        }
        
        // Otherwise update basic static position coordinates
        return { ...e, ...updates };
      }
      return e;
    });

    updateActiveProject({
      ...activeProject,
      elements: updatedElements
    });
  };

  // Keyframes operations
  const handleAddKeyframe = (elementId: string) => {
    if (!activeProject) return;
    const el = activeProject.elements.find(e => e.id === elementId);
    if (!el) return;

    recordHistory(activeProject);

    // Check if keyframe already exists at this precise second
    const duplicate = el.keyframes?.some(k => k.time === currentTime);
    if (duplicate) return;

    const newKf: Keyframe = {
      id: `kf_${elementId}_${Date.now()}`,
      time: currentTime,
      x: el.x,
      y: el.y,
      scale: el.size,
      rotation: el.rotation,
      opacity: el.opacity
    };

    const updated = activeProject.elements.map(e => {
      if (e.id === elementId) {
        return {
          ...e,
          keyframes: [...(e.keyframes || []), newKf]
        };
      }
      return e;
    });

    updateActiveProject({
      ...activeProject,
      elements: updated
    });
  };

  const handleDeleteKeyframe = (elementId: string, kfId: string) => {
    if (!activeProject) return;
    recordHistory(activeProject);

    const updated = activeProject.elements.map(e => {
      if (e.id === elementId) {
        return {
          ...e,
          keyframes: (e.keyframes || []).filter(k => k.id !== kfId)
        };
      }
      return e;
    });
    updateActiveProject({
      ...activeProject,
      elements: updated
    });
  };

  // Timeline Phase/Milestone operations
  const handleAddPhase = (titleAr: string, titleEn: string, time: number) => {
    if (!activeProject) return;
    recordHistory(activeProject);

    const newPhase: TimelinePhase = {
      id: `phase_${Date.now()}`,
      titleAr,
      titleEn,
      time,
      descriptionAr: titleAr,
      descriptionEn: titleEn
    };

    const updated = {
      ...activeProject,
      phases: [...activeProject.phases, newPhase]
    };
    updateActiveProject(updated);
  };

  const handleDeletePhase = (id: string) => {
    if (!activeProject) return;
    recordHistory(activeProject);

    const updated = {
      ...activeProject,
      phases: activeProject.phases.filter(p => p.id !== id)
    };
    updateActiveProject(updated);
  };

  // AI Scenario Campaign populator
  const handleCampaignGenerated = (generatedData: Partial<Project>) => {
    if (!activeProject) return;
    recordHistory(activeProject);

    // Merge generated data into existing project, keeping ID
    const merged: Project = {
      ...activeProject,
      name: generatedData.name || activeProject.name,
      description: generatedData.description || activeProject.description,
      mapId: generatedData.mapId || activeProject.mapId,
      mapStyle: generatedData.mapStyle || activeProject.mapStyle,
      cinematicStyle: generatedData.cinematicStyle || activeProject.cinematicStyle,
      duration: generatedData.duration || activeProject.duration,
      elements: generatedData.elements || [],
      phases: generatedData.phases || []
    };

    updateActiveProject(merged);
    setCurrentTime(0);
    setIsPlaying(false);
    setSelectedElementId(null);
    alert(lang === 'ar' ? '✨ نجحت صياغة المعركة بالكامل بالذكاء الاصطناعي بنجاح!' : '✨ Campaign synthesized successfully via Gemini!');
  };

  // Drop library asset from drag and drop
  const handleDropLibraryAsset = (x: number, y: number) => {
    if (!activeProject) return;
    const storedItem = localStorage.getItem('dragged_library_item');
    if (!storedItem) return;

    try {
      const item = JSON.parse(storedItem);
      recordHistory(activeProject);

      const newEl: BoardElement = {
        id: `${item.subType}_${Date.now()}`,
        name: item.labelEn,
        type: item.type,
        subType: item.subType,
        label: lang === 'ar' ? item.labelAr : item.labelEn,
        color: item.color || '#3b82f6',
        size: item.type === 'arrow' ? 1 : 1.2,
        opacity: 1,
        rotation: 0,
        x,
        y,
        startTime: currentTime,
        endTime: activeProject.duration,
        keyframes: [],
        ...(item.type === 'arrow' ? {
          startX: Number(x.toFixed(1)),
          startY: Number(y.toFixed(1)),
          endX: Number((x + 15).toFixed(1)),
          endY: Number((y + 15).toFixed(1)),
          arrowType: 'attack',
          arrowStyle: 'solid',
          lineWidth: 3
        } : {}),
        ...(item.type === 'flag' ? {
          isGlass: true,
          countryCode: 'sa',
          flagShape: 'square'
        } : {})
      };

      const updated = {
        ...activeProject,
        elements: [...activeProject.elements, newEl]
      };
      updateActiveProject(updated);
      setSelectedElementId(newEl.id);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className={`min-h-screen flex flex-col justify-between ${isDarkMode ? 'bg-[#0A0A0B] text-white' : 'bg-[#F5F5F7] text-[#1C1C1E]'}`}>
      
      {/* Conditionally render screens */}
      {activeScreen === 'dashboard' ? (
        <DashboardScreen
          projects={projects}
          onCreateNew={handleCreateNewProject}
          onOpenProject={handleOpenProject}
          onDeleteProject={handleDeleteProject}
          onDuplicateProject={handleDuplicateProject}
          onImportProject={handleImportProject}
          lang={lang}
          setLang={setLang}
          isDarkMode={isDarkMode}
          setIsDarkMode={setIsDarkMode}
        />
      ) : (
        /* Full-featured, immersive CapCut-style map editor */
        <div className="flex-1 flex flex-col h-screen overflow-hidden">
          
          {/* Editor Header Nav */}
          <nav className={`h-14 shrink-0 border-b px-4 flex items-center justify-between gap-4 transition-colors ${
            isDarkMode ? 'bg-[#0F0F11] border-white/10 text-white' : 'bg-white border-black/10 text-[#1C1C1E]'
          }`}>
            
            {/* Left Nav */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setActiveScreen('dashboard');
                }}
                className={`p-2 rounded-lg transition-all ${isDarkMode ? 'hover:bg-white/5 text-slate-300 hover:text-white' : 'hover:bg-black/5 text-slate-600 hover:text-black'}`}
                title="Go back to Dashboard"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className={`h-5 w-[1px] ${isDarkMode ? 'bg-white/10' : 'bg-black/10'}`}></div>

              {/* Active project naming and saving */}
              {activeProject && (
                <div className="text-left">
                  <input
                    type="text"
                    value={activeProject.name}
                    onChange={(e) => updateActiveProject({ ...activeProject, name: e.target.value })}
                    className={`bg-transparent border border-transparent rounded px-2 py-0.5 text-sm font-bold outline-none w-56 truncate transition-all ${
                      isDarkMode 
                        ? 'text-slate-100 hover:bg-white/5 hover:border-white/10 focus:bg-white/5 focus:border-white/10' 
                        : 'text-[#1C1C1E] hover:bg-black/5 hover:border-black/10 focus:bg-black/5 focus:border-black/10'
                    }`}
                  />
                  <p className={`text-[10px] font-mono pl-2 ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                    {activeProject.mapId.toUpperCase()} THEATER // {activeProject.duration}s
                  </p>
                </div>
              )}
            </div>

            {/* Middle Quick Navigation & Undo/Redo */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleUndo}
                disabled={undoStack.length === 0}
                className={`p-2 rounded-lg transition-all ${
                  undoStack.length === 0 
                    ? (isDarkMode ? 'text-white/20 cursor-not-allowed' : 'text-black/20 cursor-not-allowed') 
                    : (isDarkMode ? 'text-slate-300 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-black/5 hover:text-black')
                }`}
                title={TRANSLATIONS.undo[lang]}
              >
                <Undo2 className="w-4 h-4" />
              </button>

              <button
                onClick={handleRedo}
                disabled={redoStack.length === 0}
                className={`p-2 rounded-lg transition-all ${
                  redoStack.length === 0 
                    ? (isDarkMode ? 'text-white/20 cursor-not-allowed' : 'text-black/20 cursor-not-allowed') 
                    : (isDarkMode ? 'text-slate-300 hover:bg-white/5 hover:text-white' : 'text-slate-600 hover:bg-black/5 hover:text-black')
                }`}
                title={TRANSLATIONS.redo[lang]}
              >
                <Redo2 className="w-4 h-4" />
              </button>

              <div className={`h-4 w-[1px] mx-2 ${isDarkMode ? 'bg-white/10' : 'bg-black/10'}`}></div>

              {/* Audio mute switch */}
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-2 rounded-lg transition-all ${
                  isMuted 
                    ? 'text-red-500 hover:bg-red-500/10' 
                    : 'text-emerald-500 hover:bg-emerald-500/10'
                }`}
                title={isMuted ? 'Unmute master sounds' : 'Mute sounds'}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

            {/* Right Action buttons */}
            <div className="flex items-center gap-2">
              
              {/* Clear elements */}
              <button
                onClick={() => {
                  if (activeProject && window.confirm(lang === 'ar' ? 'هل تريد مسح جميع المعدات والأسهم من الخريطة؟' : 'Are you sure you want to clear all elements?')) {
                    recordHistory(activeProject);
                    updateActiveProject({ ...activeProject, elements: [], phases: [] });
                  }
                }}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                  isDarkMode 
                    ? 'border-red-500/20 text-red-400 hover:bg-red-500/10' 
                    : 'border-red-200 text-red-600 hover:bg-red-50'
                }`}
              >
                {TRANSLATIONS.clearAll[lang]}
              </button>

              {/* Export JSON file */}
              <button
                onClick={handleExportJson}
                className={`px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center gap-1 transition-all cursor-pointer ${
                  isDarkMode 
                    ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white' 
                    : 'bg-white border-black/10 text-slate-700 hover:bg-black/5 hover:text-black'
                }`}
                title={TRANSLATIONS.exportJson[lang]}
              >
                <Download className="w-3.5 h-3.5" />
                <span>JSON</span>
              </button>

              {/* Export Cinematic video button */}
              <button
                onClick={() => setShowExportModal(true)}
                className="px-4 py-1.5 rounded-lg accent-gradient text-white font-extrabold text-xs flex items-center gap-1.5 hover:opacity-95 active:scale-95 shadow-md shadow-red-500/10 cursor-pointer transition-all"
              >
                <Film className="w-4 h-4" />
                <span>{TRANSLATIONS.export[lang]}</span>
              </button>

              <div className={`h-5 w-[1px] mx-1 ${isDarkMode ? 'bg-white/10' : 'bg-black/10'}`}></div>

              {/* Lang Toggle */}
              <button
                onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
                className={`px-2 py-1 text-[10px] font-extrabold rounded-md border transition-all cursor-pointer ${
                  isDarkMode 
                    ? 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white' 
                    : 'bg-white border-black/10 text-slate-700 hover:bg-black/5 hover:text-black'
                }`}
              >
                {lang === 'ar' ? 'EN' : 'AR'}
              </button>
            </div>

          </nav>

          {/* Central Workspace: Canvas + Sidebars */}
          <div className={`flex-1 flex overflow-hidden relative ${isDarkMode ? 'bg-[#0A0A0B]' : 'bg-[#F5F5F7]'}`}>
            
            {/* Left Library */}
            <aside className={`w-64 shrink-0 border-r h-full hidden md:block transition-colors ${
              isDarkMode ? 'bg-[#0F0F11] border-white/10' : 'bg-white border-black/10'
            }`}>
              <ElementLibrary
                onAddElement={handleAddElement}
                lang={lang}
                isDarkMode={isDarkMode}
                onDragStateChange={setIsDraggingLibraryAsset}
              />
            </aside>

            {/* Main Interactive Canvas Workspace */}
            <main className="flex-1 h-full relative flex flex-col justify-between">
              {activeProject && (
                <div className="flex-1 w-full relative">
                  <MapCanvas
                    project={activeProject}
                    currentTime={currentTime}
                    selectedElementId={selectedElementId}
                    onSelectElement={setSelectedElementId}
                    onUpdateElementPosition={handleUpdateElementPosition}
                    onAddEffectTrigger={(type, x, y) => {
                      if (type === 'explosion') {
                        handleAddElement('effect', 'explosion', lang === 'ar' ? 'انفجار تكتيكي' : 'Explosion Boom');
                        // Update to clicked pos
                        const lastEl = activeProject.elements[activeProject.elements.length];
                        if (lastEl) {
                          handleUpdateElement(lastEl.id, { x, y });
                        }
                      }
                    }}
                    lang={lang}
                    camera={camera}
                    setCamera={setCamera}
                    isDraggingLibraryAsset={isDraggingLibraryAsset}
                    onDropLibraryAsset={handleDropLibraryAsset}
                    isDarkMode={isDarkMode}
                    isSelectingTarget={isSelectingTarget}
                    setIsSelectingTarget={setIsSelectingTarget}
                  />
                </div>
              )}

              {/* Cinematic Bottom Captions / Subtitles overlay */}
              {activeSubtitles && (
                <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 w-full max-w-2xl px-4 pointer-events-none">
                  <div className={`border px-4 py-3 rounded-2xl shadow-2xl text-center backdrop-blur-md transition-all ${
                    isDarkMode ? 'bg-black/90 text-white border-white/10' : 'bg-white/95 text-[#1C1C1E] border-black/10'
                  }`}>
                    <p className={`text-[10px] font-bold tracking-wider font-mono mb-1 ${isDarkMode ? 'text-red-400' : 'text-red-500'}`}>
                      {lang === 'ar' ? 'أحداث المشهد التاريخي // SUBTITLES' : 'SCENARIO COMMENTARY // SUBTITLES'}
                    </p>
                    <p className="text-xs font-bold leading-relaxed animate-fade-in">
                      {lang === 'ar' ? activeSubtitles.ar : activeSubtitles.en}
                    </p>
                  </div>
                </div>
              )}
            </main>

            {/* Right Side Control Bar Panel */}
            <aside className={`w-80 shrink-0 border-l h-full flex flex-col justify-between transition-colors ${
              isDarkMode ? 'bg-[#0F0F11] border-white/10' : 'bg-white border-black/10'
            }`}>
              
              {/* Header Tabs switcher */}
              <div className={`grid grid-cols-4 h-11 border-b shrink-0 text-[10px] transition-colors ${
                isDarkMode ? 'bg-[#0F0F11] border-white/5' : 'bg-slate-50 border-black/5'
              }`}>
                <button
                  onClick={() => setActiveSidebarTab('ai')}
                  className={`font-mono font-bold transition-all flex items-center justify-center gap-0.5 cursor-pointer ${
                    activeSidebarTab === 'ai' 
                      ? (isDarkMode ? 'bg-white/5 text-amber-400 border-b-2 border-amber-400' : 'bg-white text-amber-600 border-b-2 border-amber-500') 
                      : (isDarkMode ? 'text-white/40 hover:text-white/80' : 'text-black/40 hover:text-black/80')
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'ar' ? 'الذكاء' : 'AI'}</span>
                </button>

                <button
                  onClick={() => setActiveSidebarTab('properties')}
                  className={`font-mono font-bold transition-all flex items-center justify-center gap-0.5 cursor-pointer ${
                    activeSidebarTab === 'properties' 
                      ? (isDarkMode ? 'bg-white/5 text-red-500 border-b-2 border-red-500' : 'bg-white text-red-600 border-b-2 border-red-500') 
                      : (isDarkMode ? 'text-white/40 hover:text-white/80' : 'text-black/40 hover:text-black/80')
                  }`}
                >
                  <Grid className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'ar' ? 'خصائص' : 'Props'}</span>
                </button>

                <button
                  onClick={() => setActiveSidebarTab('cinematic')}
                  className={`font-mono font-bold transition-all flex items-center justify-center gap-0.5 cursor-pointer ${
                    activeSidebarTab === 'cinematic' 
                      ? (isDarkMode ? 'bg-white/5 text-sky-400 border-b-2 border-sky-400' : 'bg-white text-sky-600 border-b-2 border-sky-500') 
                      : (isDarkMode ? 'text-white/40 hover:text-white/80' : 'text-black/40 hover:text-black/80')
                  }`}
                >
                  <Film className="w-3.5 h-3.5 shrink-0" />
                  <span>{lang === 'ar' ? 'فلاتر' : 'Filters'}</span>
                </button>

                <button
                  onClick={() => setActiveSidebarTab('camera')}
                  className={`font-mono font-bold transition-all flex items-center justify-center gap-0.5 cursor-pointer ${
                    activeSidebarTab === 'camera' 
                      ? (isDarkMode ? 'bg-white/5 text-rose-400 border-b-2 border-rose-500' : 'bg-white text-rose-600 border-b-2 border-rose-500') 
                      : (isDarkMode ? 'text-white/40 hover:text-white/80' : 'text-black/40 hover:text-black/80')
                  }`}
                >
                  <Camera className="w-3.5 h-3.5 shrink-0 text-rose-500" />
                  <span className="text-rose-500">{lang === 'ar' ? 'الكاميرا' : 'Camera'}</span>
                </button>
              </div>

              {/* Tab Content Panel */}
              <div className="flex-1 overflow-hidden">
                {activeSidebarTab === 'ai' && (
                  <CampaignAI
                    onCampaignGenerated={handleCampaignGenerated}
                    lang={lang}
                  />
                )}

                {activeSidebarTab === 'properties' && (
                  <ElementProperties
                    element={activeProject?.elements.find(e => e.id === selectedElementId) || null}
                    onUpdateElement={handleUpdateElement}
                    onDeleteElement={handleDeleteElement}
                    onAddKeyframe={handleAddKeyframe}
                    onDeleteKeyframe={handleDeleteKeyframe}
                    currentTime={currentTime}
                    lang={lang}
                    isDarkMode={isDarkMode}
                    isSelectingTarget={isSelectingTarget}
                    setIsSelectingTarget={setIsSelectingTarget}
                  />
                )}

                {activeSidebarTab === 'cinematic' && activeProject && (
                  <div className={`p-4 text-right space-y-4 font-sans max-h-[80vh] overflow-y-auto transition-colors ${
                    isDarkMode ? 'text-white' : 'text-[#1C1C1E]'
                  }`}>
                    <h3 className={`text-xs font-bold font-mono uppercase border-b pb-2 flex items-center justify-end gap-1.5 ${
                      isDarkMode ? 'text-sky-400 border-white/10' : 'text-sky-600 border-black/10'
                    }`}>
                      <span>{TRANSLATIONS.styles[lang]}</span>
                      <Film className="w-4 h-4 text-sky-400" />
                    </h3>

                    {/* Choose active theater map */}
                    <div className="space-y-1.5 border-b pb-4 border-white/5">
                      <label className={`block text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                        {lang === 'ar' ? 'مسرح العمليات الجغرافي' : 'Theater Geography Map'}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'world', nameAr: 'خريطة العالم', nameEn: 'World Map' },
                          { id: 'middle-east', nameAr: 'الشرق الأوسط', nameEn: 'Middle East' },
                          { id: 'europe', nameAr: 'أوروبا', nameEn: 'Europe Map' },
                          { id: 'asia', nameAr: 'آسيا العسكرية', nameEn: 'Asia Sector' },
                          { id: 'africa', nameAr: 'قارة أفريقيا', nameEn: 'Africa Map' },
                          { id: 'americas', nameAr: 'الأمريكتين', nameEn: 'Americas Map' }
                        ].map(m => (
                          <button
                            key={m.id}
                            onClick={() => updateActiveProject({ ...activeProject, mapId: m.id as any })}
                            className={`p-2 rounded-lg border text-xs font-bold text-left transition-colors cursor-pointer ${
                              activeProject.mapId === m.id
                                ? 'bg-red-500/10 border-red-500 text-red-400'
                                : (isDarkMode ? 'bg-[#161618] border-white/10 hover:bg-white/10 text-slate-300' : 'bg-white border-black/10 hover:bg-black/5 text-slate-700')
                            }`}
                          >
                            {lang === 'ar' ? m.nameAr : m.nameEn}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Choose map base style */}
                    <div className="space-y-1.5 pt-2">
                      <label className={`block text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                        {lang === 'ar' ? 'نمط خريطة الطبوغرافيا' : 'Geographic Map Style'}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'minimal', nameAr: 'بسيط أحادي', nameEn: 'Minimal Gray' },
                          { id: 'satellite', nameAr: 'أقمار صناعية', nameEn: 'Satellite Blue' },
                          { id: 'terrain', nameAr: 'تضاريس عسكرية', nameEn: 'Military Terrain' },
                          { id: 'dark', nameAr: 'أسود تكتيكي', nameEn: 'Tactical Dark' },
                          { id: 'vintage', nameAr: 'تاريخية قديمة', nameEn: 'Vintage Sepia' },
                          { id: 'blueprint', nameAr: 'مخطط زرقاء', nameEn: 'Blueprint Grid' }
                        ].map(st => (
                          <button
                            key={st.id}
                            onClick={() => updateActiveProject({ ...activeProject, mapStyle: st.id as any })}
                            className={`p-2 rounded-lg border text-xs font-bold text-left transition-colors cursor-pointer ${
                              activeProject.mapStyle === st.id
                                ? 'bg-sky-500/10 border-sky-500 text-sky-400'
                                : (isDarkMode ? 'bg-[#161618] border-white/10 hover:bg-white/10 text-slate-300' : 'bg-white border-black/10 hover:bg-black/5 text-slate-700')
                            }`}
                          >
                            {lang === 'ar' ? st.nameAr : st.nameEn}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Choose Cinematic Look filter overlays */}
                    <div className={`space-y-1.5 border-t pt-4 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                      <label className={`block text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                        {lang === 'ar' ? 'فلاتر العدسة وتأثيرات المونتاج' : 'Cinematic Color Grading'}
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'none', nameAr: 'طبيعي محايد', nameEn: 'Neutral Look' },
                          { id: 'hollywood', nameAr: 'هوليوود ملحمي', nameEn: 'Hollywood Teal-Orange' },
                          { id: 'military', nameAr: 'عسكري حربي', nameEn: 'Military Desat' },
                          { id: 'vintage', nameAr: 'أفلام قديمة', nameEn: 'Vintage Film' },
                          { id: 'night-vision', nameAr: 'رؤية ليلية 🟢', nameEn: 'Night Vision 🟢' },
                          { id: 'thermal', nameAr: 'حراري بالأشعة 🔴', nameEn: 'Thermal IR 🔴' },
                          { id: 'epic', nameAr: 'وثائقي عالي التباين', nameEn: 'High Contrast' }
                        ].map(st => (
                          <button
                            key={st.id}
                            onClick={() => updateActiveProject({ ...activeProject, cinematicStyle: st.id as any })}
                            className={`p-2 rounded-lg border text-xs font-bold text-left transition-colors cursor-pointer ${
                              activeProject.cinematicStyle === st.id
                                ? 'bg-sky-500/10 border-sky-500 text-sky-400'
                                : (isDarkMode ? 'bg-[#161618] border-white/10 hover:bg-white/10 text-slate-300' : 'bg-white border-black/10 hover:bg-black/5 text-slate-700')
                            }`}
                          >
                            {lang === 'ar' ? st.nameAr : st.nameEn}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Video Duration config */}
                    <div className={`space-y-2 border-t pt-4 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                      <div className="flex justify-between text-xs font-bold">
                        <span className={isDarkMode ? 'text-white/40' : 'text-black/50'}>{lang === 'ar' ? 'المدة الإجمالية للمشروع' : 'Total Duration'}</span>
                        <span className="text-red-500 font-mono">{activeProject.duration}s</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="60"
                        step="5"
                        value={activeProject.duration}
                        onChange={(e) => updateActiveProject({ ...activeProject, duration: Number(e.target.value) })}
                        className="w-full accent-[#FF4B2B] cursor-pointer"
                      />
                    </div>

                  </div>
                )}

                {activeSidebarTab === 'camera' && (
                  <div className={`p-4 text-right space-y-4 font-sans max-h-[85vh] overflow-y-auto transition-colors ${
                    isDarkMode ? 'text-white' : 'text-[#1C1C1E]'
                  }`}>
                    {/* Header */}
                    <h3 className={`text-xs font-bold font-mono uppercase border-b pb-2 flex items-center justify-end gap-1.5 ${
                      isDarkMode ? 'text-rose-400 border-white/10' : 'text-rose-600 border-black/10'
                    }`}>
                      <span>{lang === 'ar' ? 'أدوات الكاميرا السينمائية' : 'Cinematic Camera Tools'}</span>
                      <Camera className="w-4 h-4 text-rose-500" />
                    </h3>

                    {/* Pre-made triggers */}
                    <div className="space-y-2">
                      <label className={`block text-[10px] font-bold uppercase text-right ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                        {lang === 'ar' ? 'مؤثرات الكاميرا الفورية (CapCut Style)' : 'Instant Camera Effects'}
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {/* Zoom In (FlyTo) */}
                        <button
                          onClick={() => {
                            // Smoothly FlyTo earth
                            setCamera(prev => ({
                              ...prev,
                              zoom: 2.2,
                              panX: 0,
                              panY: 0
                            }));
                            SoundEngine.playJetWhoosh();
                          }}
                          className={`w-full p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between transition-all hover:scale-[1.01] cursor-pointer ${
                            isDarkMode 
                              ? 'bg-rose-500/10 border-rose-500/20 hover:border-rose-500/40 text-rose-400' 
                              : 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100'
                          }`}
                        >
                          <span className="font-mono text-[9px] uppercase opacity-60">FLY_TO_GEO</span>
                          <div className="flex items-center gap-1.5">
                            <span>{lang === 'ar' ? 'تقريب سينمائي (Zoom In)' : 'Cinematic Zoom In'}</span>
                            <ZoomIn className="w-4 h-4" />
                          </div>
                        </button>

                        {/* Shake Effect */}
                        <button
                          onClick={() => {
                            // Smoothly shake
                            setCamera(prev => ({
                              ...prev,
                              isShaking: true,
                              shakeIntensity: 8
                            }));
                            SoundEngine.playExplosion();
                            setTimeout(() => {
                              setCamera(prev => ({ ...prev, isShaking: false }));
                            }, 800);
                          }}
                          className={`w-full p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between transition-all hover:scale-[1.01] cursor-pointer ${
                            isDarkMode 
                              ? 'bg-rose-500/10 border-rose-500/20 hover:border-rose-500/40 text-rose-400' 
                              : 'bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100'
                          }`}
                        >
                          <span className="font-mono text-[9px] uppercase opacity-60">SHAKE_BOOM</span>
                          <div className="flex items-center gap-1.5">
                            <span>{lang === 'ar' ? 'اهتزاز تفجيري (Shake)' : 'Explosion Shake'}</span>
                            <Zap className="w-4 h-4" />
                          </div>
                        </button>

                        {/* Reset Zoom */}
                        <button
                          onClick={() => {
                            setCamera({
                              zoom: 1.0,
                              panX: 0,
                              panY: 0,
                              rotation: 0,
                              tilt: 0,
                              isShaking: false,
                              shakeIntensity: 0
                            });
                          }}
                          className={`w-full p-2.5 rounded-xl border text-xs font-bold flex items-center justify-between transition-all hover:scale-[1.01] cursor-pointer ${
                            isDarkMode 
                              ? 'bg-[#161618] border-white/10 hover:bg-white/10 text-slate-300' 
                              : 'bg-slate-100 border-black/10 hover:bg-slate-200 text-slate-700'
                          }`}
                        >
                          <span className="font-mono text-[9px] uppercase opacity-60">RESET_VIEW</span>
                          <div className="flex items-center gap-1.5">
                            <span>{lang === 'ar' ? 'إعادة ضبط المنظور' : 'Reset Camera Angle'}</span>
                            <RotateCw className="w-4 h-4" />
                          </div>
                        </button>
                      </div>
                    </div>

                    {/* Manual Dials & Sliders */}
                    <div className={`space-y-4 border-t pt-4 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                      <label className={`block text-[10px] font-bold uppercase text-right ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                        {lang === 'ar' ? 'أدوات التوجيه اليدوي (Pan & Sliders)' : 'Manual Camera Adjustments'}
                      </label>

                      {/* Directional pad for Pan */}
                      <div className="space-y-2">
                        <span className={`block text-[9px] font-mono uppercase text-right ${isDarkMode ? 'text-white/30' : 'text-black/30'}`}>
                          {lang === 'ar' ? 'تحريك الكاميرا (Pan View)' : 'Pan Viewport'}
                        </span>
                        <div className="flex flex-col items-center gap-1">
                          <button
                            onClick={() => setCamera(p => ({ ...p, panY: p.panY - 60 }))}
                            className={`p-1.5 rounded-lg border text-xs font-bold hover:scale-105 cursor-pointer ${
                              isDarkMode ? 'bg-[#161618] border-white/10 text-white' : 'bg-slate-100 border-black/10 text-slate-700'
                            }`}
                          >
                            ▲
                          </button>
                          <div className="flex gap-4">
                            <button
                              onClick={() => setCamera(p => ({ ...p, panX: p.panX - 60 }))}
                              className={`p-1.5 rounded-lg border text-xs font-bold hover:scale-105 cursor-pointer ${
                                isDarkMode ? 'bg-[#161618] border-white/10 text-white' : 'bg-slate-100 border-black/10 text-slate-700'
                              }`}
                            >
                              ◀
                            </button>
                            <button
                              onClick={() => setCamera(p => ({ ...p, panX: 0, panY: 0 }))}
                              className={`p-1.5 rounded-lg border text-xs font-bold hover:scale-105 cursor-pointer ${
                                isDarkMode ? 'bg-[#161618] border-white/10 text-slate-400' : 'bg-slate-100 border-black/10 text-slate-500'
                              }`}
                            >
                              {lang === 'ar' ? 'توسيط' : 'Center'}
                            </button>
                            <button
                              onClick={() => setCamera(p => ({ ...p, panX: p.panX + 60 }))}
                              className={`p-1.5 rounded-lg border text-xs font-bold hover:scale-105 cursor-pointer ${
                                isDarkMode ? 'bg-[#161618] border-white/10 text-white' : 'bg-slate-100 border-black/10 text-slate-700'
                              }`}
                            >
                              ▶
                            </button>
                          </div>
                          <button
                            onClick={() => setCamera(p => ({ ...p, panY: p.panY + 60 }))}
                            className={`p-1.5 rounded-lg border text-xs font-bold hover:scale-105 cursor-pointer ${
                              isDarkMode ? 'bg-[#161618] border-white/10 text-white' : 'bg-slate-100 border-black/10 text-slate-700'
                            }`}
                          >
                            ▼
                          </button>
                        </div>
                      </div>

                      {/* Zoom level slider */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold font-mono">
                          <span className="text-rose-500">{camera.zoom.toFixed(1)}x</span>
                          <span className={isDarkMode ? 'text-white/40' : 'text-black/50'}>{lang === 'ar' ? 'التقريب (Zoom)' : 'Zoom Level'}</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="4"
                          step="0.1"
                          value={camera.zoom}
                          onChange={(e) => setCamera(p => ({ ...p, zoom: Number(e.target.value) }))}
                          className="w-full accent-rose-500 cursor-pointer"
                        />
                      </div>

                      {/* 3D Tilt slider */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold font-mono">
                          <span className="text-rose-500">{camera.tilt}°</span>
                          <span className={isDarkMode ? 'text-white/40' : 'text-black/50'}>{lang === 'ar' ? 'الميلان ثلاثي الأبعاد (Tilt)' : '3D Camera Tilt'}</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="65"
                          step="5"
                          value={camera.tilt}
                          onChange={(e) => setCamera(p => ({ ...p, tilt: Number(e.target.value) }))}
                          className="w-full accent-rose-500 cursor-pointer"
                        />
                      </div>

                      {/* Rotation slider */}
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] font-bold font-mono">
                          <span className="text-rose-500">{camera.rotation}°</span>
                          <span className={isDarkMode ? 'text-white/40' : 'text-black/50'}>{lang === 'ar' ? 'دوران المنظور (Rotation)' : 'Map Rotation'}</span>
                        </div>
                        <input
                          type="range"
                          min="-180"
                          max="180"
                          step="5"
                          value={camera.rotation}
                          onChange={(e) => setCamera(p => ({ ...p, rotation: Number(e.target.value) }))}
                          className="w-full accent-rose-500 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </aside>

          </div>

          {/* Bottom Timeline track (Layers & timings - CapCut look) */}
          <footer className={`h-64 shrink-0 z-20 border-t transition-colors ${
            isDarkMode ? 'bg-[#0F0F11] border-white/10' : 'bg-white border-black/10'
          }`}>
            {activeProject && (
              <TimelineTrack
                project={activeProject}
                currentTime={currentTime}
                setCurrentTime={setCurrentTime}
                isPlaying={isPlaying}
                setIsPlaying={setIsPlaying}
                selectedElementId={selectedElementId}
                onSelectElement={setSelectedElementId}
                onUpdateElementLifespan={handleUpdateElementLifespan}
                onAddKeyframe={handleAddKeyframe}
                onDeleteKeyframe={handleDeleteKeyframe}
                onDeleteElement={handleDeleteElement}
                onAddPhase={handleAddPhase}
                onDeletePhase={handleDeletePhase}
                lang={lang}
                isDarkMode={isDarkMode}
              />
            )}
          </footer>

        </div>
      )}

      {/* Modern Video Export options Dialog */}
      {showExportModal && activeProject && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className={`w-full max-w-md rounded-2xl border p-6 text-right font-sans shadow-2xl transition-colors ${
            isDarkMode ? 'bg-[#0F0F11] border-white/10 text-white' : 'bg-white border-black/10 text-[#1C1C1E]'
          }`}>
            
            <h3 className={`text-base font-bold mb-4 border-b pb-2 flex items-center justify-end gap-1.5 ${
              isDarkMode ? 'text-amber-400 border-white/10' : 'text-amber-600 border-black/10'
            }`}>
              <span>{lang === 'ar' ? 'تصدير الفيديو التاريخي عالي الدقة' : 'Export Cinematic Video'}</span>
              <Film className="w-5 h-5" />
            </h3>

            {exportProgress !== null ? (
              <div className="space-y-4 py-6 text-center">
                <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-emerald-500/10 border-t-emerald-400 animate-spin"></div>
                  <Film className="w-6 h-6 text-emerald-400 animate-pulse" />
                </div>
                
                <div>
                  <h4 className="text-sm font-bold text-emerald-400">
                    {lang === 'ar' ? 'جاري تصدير المشهد والتحريك والموسيقى...' : 'Rendering elements & synchronizing audio...'}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-1 uppercase">
                    SYS_ENCODING_RENDER_NODE: {exportProgress}%
                  </p>
                </div>

                <div className={`w-full h-2 rounded-full overflow-hidden border ${
                  isDarkMode ? 'bg-black/40 border-white/5' : 'bg-slate-100 border-black/5'
                }`}>
                  <div 
                    style={{ width: `${exportProgress}%` }}
                    className="bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 h-full transition-all"
                  ></div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className={`text-xs leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {lang === 'ar'
                    ? 'اختر الجودة ومعدل الإطارات المناسبين لقنوات اليوتيوب ومنصات التواصل التاريخية والجغرافية.'
                    : 'Choose your desired output resolution and framerate parameters for production platforms.'}
                </p>

                {/* Resolution options */}
                <div className="space-y-1.5">
                  <label className={`block text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                    {lang === 'ar' ? 'دقة شاشة الفيديو (Resolution)' : 'Output Resolution'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: '1080p', label: '1080p Full HD' },
                      { id: '2k', label: '2K Cinematic' },
                    ].map(st => (
                      <button
                        key={st.id}
                        onClick={() => setExportRes(st.id as any)}
                        className={`p-2.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                          exportRes === st.id
                            ? 'bg-red-500/10 border-red-500 text-red-500'
                            : (isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300' : 'bg-white border-black/10 hover:bg-black/5 text-slate-700')
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Framerate options */}
                <div className="space-y-1.5">
                  <label className={`block text-[10px] font-bold uppercase ${isDarkMode ? 'text-white/40' : 'text-black/40'}`}>
                    {lang === 'ar' ? 'معدل الإطارات في الثانية (FPS)' : 'Output Framerate'}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 30, label: '30 FPS Standard' },
                      { id: 60, label: '60 FPS Cinematic' },
                    ].map(st => (
                      <button
                        key={st.id}
                        onClick={() => setExportFps(st.id as any)}
                        className={`p-2.5 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                          exportFps === st.id
                            ? 'bg-red-500/10 border-red-500 text-red-500'
                            : (isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300' : 'bg-white border-black/10 hover:bg-black/5 text-slate-700')
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Export statistics details */}
                <div className={`border p-3 rounded-lg text-left font-mono text-[10px] space-y-1 ${
                  isDarkMode ? 'bg-black/40 border-white/5 text-slate-400' : 'bg-slate-50 border-black/5 text-slate-500'
                }`}>
                  <div>CAMPAIGN_NAME: {activeProject.name}</div>
                  <div>RESOLUTION_BOUND: {exportRes === '1080p' ? '1920x1080' : '2560x1440'}</div>
                  <div>TARGET_BITRATE: 12.4 Mbps</div>
                  <div>RENDER_ENGINE: WEB_CANVAS_GL_PIPELINE</div>
                </div>

                <div className={`flex justify-end gap-2 border-t pt-4 mt-5 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
                  <button
                    onClick={() => setShowExportModal(false)}
                    className={`px-4 py-2 text-xs font-mono rounded cursor-pointer ${
                      isDarkMode ? 'bg-white/5 hover:bg-white/10 text-white/80 border border-white/10' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                  </button>
                  <button
                    onClick={handleTriggerVideoExport}
                    className="px-5 py-2 text-xs font-bold font-mono text-white accent-gradient hover:opacity-95 rounded shadow-lg shadow-red-500/10 cursor-pointer transition-all"
                  >
                    {lang === 'ar' ? 'بدء رندر الفيديو' : 'Start Video Render'}
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

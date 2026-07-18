/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Project, BoardElement, CountryInfo, Keyframe, 
  TRANSLATIONS, CameraState 
} from '../types';
import { MAPS_DATA, REGION_POLYGONS } from '../data/maps';
import { Shield, Sparkles, Navigation, RotateCw, ZoomIn, ZoomOut, AlertCircle } from 'lucide-react';
import SoundEngine from './SoundEngine';

export const REAL_MAP_TEXTURES: { [mapId: string]: string } = {
  world: 'https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Earthmap1000x500compac.jpg/1000px-Earthmap1000x500compac.jpg&w=1200&q=85&output=jpg',
  europe: 'https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Europe_topographic_map_without_borders.png/1000px-Europe_topographic_map_without_borders.png&w=1200&q=85&output=png',
  'middle-east': 'https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Middle_East_topographic_map.png/1000px-Middle_East_topographic_map.png&w=1200&q=85&output=png',
  asia: 'https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Asia_topographic_map.png/1000px-Asia_topographic_map.png&w=1200&q=85&output=png',
  africa: 'https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Africa_topography_map.png/1000px-Africa_topography_map.png&w=1200&q=85&output=png',
  americas: 'https://images.weserv.nl/?url=https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Americas_topography_map.png/1000px-Americas_topography_map.png&w=1200&q=85&output=png'
};

// Also define 100% real live GIS satellite layers from Esri ArcGIS Online
export const ESRI_SATELLITE_TEXTURES: { [mapId: string]: string } = {
  world: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-180,-65,180,82&bboxSR=4326&imageSR=4326&size=1200,600&format=jpg&f=image',
  europe: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-22,34,38,68&bboxSR=4326&imageSR=4326&size=1000,800&format=jpg&f=image',
  'middle-east': 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=18,12,74,44&bboxSR=4326&imageSR=4326&size=1000,800&format=jpg&f=image',
  asia: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=25,5,150,65&bboxSR=4326&imageSR=4326&size=1000,800&format=jpg&f=image',
  africa: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-20,-38,55,38&bboxSR=4326&imageSR=4326&size=1000,1000&format=jpg&f=image',
  americas: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/export?bbox=-160,-58,-32,76&bboxSR=4326&imageSR=4326&size=1000,1000&format=jpg&f=image'
};

// Also define 100% real live GIS Topographic / Terrain layers from Esri ArcGIS Online
export const ESRI_TOPO_TEXTURES: { [mapId: string]: string } = {
  world: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/export?bbox=-180,-65,180,82&bboxSR=4326&imageSR=4326&size=1200,600&format=jpg&f=image',
  europe: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/export?bbox=-22,34,38,68&bboxSR=4326&imageSR=4326&size=1000,800&format=jpg&f=image',
  'middle-east': 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/export?bbox=18,12,74,44&bboxSR=4326&imageSR=4326&size=1000,800&format=jpg&f=image',
  asia: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/export?bbox=25,5,150,65&bboxSR=4326&imageSR=4326&size=1000,800&format=jpg&f=image',
  africa: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/export?bbox=-20,-38,55,38&bboxSR=4326&imageSR=4326&size=1000,1000&format=jpg&f=image',
  americas: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/export?bbox=-160,-58,-32,76&bboxSR=4326&imageSR=4326&size=1000,1000&format=jpg&f=image'
};

export const TACTICAL_PNG_ASSETS: { [subType: string]: string } = {
  // Tanks & Armor
  tank: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/M1A2_Abrams_rendering_transparent_background.png',
  abrams: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/M1A2_Abrams_rendering_transparent_background.png',
  t90: 'https://upload.wikimedia.org/wikipedia/commons/d/df/T-90_tank_drawing.png',
  leopard2a7: 'https://upload.wikimedia.org/wikipedia/commons/1/18/Leopard_2_A5_German_Army_transparent.png',
  apc: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Humvee_military_vehicle_transparent.png',
  stryker: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Humvee_military_vehicle_transparent.png',
  truck: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/Military_cargo_truck_transparent.png',
  
  // Air force
  fighter_jet: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/F-22_Raptor_vector_transparent.png',
  f22_raptor: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/F-22_Raptor_vector_transparent.png',
  f35_lightning: 'https://upload.wikimedia.org/wikipedia/commons/2/25/F-35_Lightning_II_vector_silhouette.png',
  su57_felon: 'https://upload.wikimedia.org/wikipedia/commons/2/25/F-35_Lightning_II_vector_silhouette.png',
  bomber: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/B-2_Spirit_transparent_silhouette.png',
  helicopter: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/AH-64D_Apache_Longbow_transparent.png',
  apache_ah64: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/AH-64D_Apache_Longbow_transparent.png',
  ka52_alligator: 'https://upload.wikimedia.org/wikipedia/commons/9/9f/Kamov_Ka-52_transparent.png',
  
  // Navy
  battleship: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Navy_Destroyer_transparent.png',
  destroyer: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Navy_Destroyer_transparent.png',
  aircraft_carrier: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/USS_Enterprise_topdown_transparent.png',
  carrier: 'https://upload.wikimedia.org/wikipedia/commons/c/c1/USS_Enterprise_topdown_transparent.png',
  submarine: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Submarine_transparent.png',
  submarine_stealth: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Submarine_transparent.png',
  
  // Missiles & Artillery
  missile: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Rocket_transparent_vector.png',
  artillery: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Rocket_Artillery_transparent.png',
  mlrs: 'https://upload.wikimedia.org/wikipedia/commons/c/c0/Rocket_Artillery_transparent.png',
  
  // Soldiers
  soldier: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Soldier_silhouette_transparent.png',
  infantry: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Special_forces_soldier_transparent.png',
  soldier_sf: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Special_forces_soldier_transparent.png',
  sniper: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Sniper_silhouette_transparent.png',
  sniper_elite: 'https://upload.wikimedia.org/wikipedia/commons/d/db/Sniper_silhouette_transparent.png',
  
  // Effects
  explosion: 'https://upload.wikimedia.org/wikipedia/commons/2/23/Explosion_transparent_PNG.png',
  fire: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Fire_transparent_flames.png',
  smoke: 'https://upload.wikimedia.org/wikipedia/commons/0/07/Dense_smoke_transparent_cloud.png'
};

interface MapCanvasProps {
  project: Project;
  currentTime: number;
  selectedElementId: string | null;
  onSelectElement: (id: string | null) => void;
  onUpdateElementPosition: (id: string, updates: Partial<BoardElement>) => void;
  onAddEffectTrigger: (type: string, x: number, y: number) => void;
  lang: 'ar' | 'en';
  camera: CameraState;
  setCamera: React.Dispatch<React.SetStateAction<CameraState>>;
  isDraggingLibraryAsset: boolean;
  onDropLibraryAsset: (x: number, y: number) => void;
  isDarkMode?: boolean;
  isSelectingTarget?: boolean;
  setIsSelectingTarget?: (val: boolean) => void;
}

// Keyframe position interpolator
export function getElementStateAt(element: BoardElement, time: number) {
  if (time < element.startTime || time > element.endTime) {
    return null; // Invisible outside lifespan
  }
  
  if (!element.keyframes || element.keyframes.length === 0) {
    return {
      x: element.x,
      y: element.y,
      scale: element.size,
      rotation: element.rotation,
      opacity: element.opacity
    };
  }

  // Sort keyframes chronologically
  const sorted = [...element.keyframes].sort((a, b) => a.time - b.time);

  // If time is before the first keyframe
  if (time <= sorted[0].time) {
    return {
      x: sorted[0].x,
      y: sorted[0].y,
      scale: sorted[0].scale,
      rotation: sorted[0].rotation,
      opacity: sorted[0].opacity
    };
  }

  // If time is after the last keyframe
  if (time >= sorted[sorted.length - 1].time) {
    return {
      x: sorted[sorted.length - 1].x,
      y: sorted[sorted.length - 1].y,
      scale: sorted[sorted.length - 1].scale,
      rotation: sorted[sorted.length - 1].rotation,
      opacity: sorted[sorted.length - 1].opacity
    };
  }

  // Linear interpolation between the active keyframe interval
  for (let i = 0; i < sorted.length - 1; i++) {
    const k1 = sorted[i];
    const k2 = sorted[i + 1];
    if (time >= k1.time && time <= k2.time) {
      const ratio = (time - k1.time) / (k2.time - k1.time);
      return {
        x: k1.x + (k2.x - k1.x) * ratio,
        y: k1.y + (k2.y - k1.y) * ratio,
        scale: k1.scale + (k2.scale - k1.scale) * ratio,
        rotation: k1.rotation + (k2.rotation - k1.rotation) * ratio,
        opacity: k1.opacity + (k2.opacity - k1.opacity) * ratio
      };
    }
  }

  return {
    x: element.x,
    y: element.y,
    scale: element.size,
    rotation: element.rotation,
    opacity: element.opacity
  };
}

export default function MapCanvas({
  project,
  currentTime,
  selectedElementId,
  onSelectElement,
  onUpdateElementPosition,
  onAddEffectTrigger,
  lang,
  camera,
  setCamera,
  isDraggingLibraryAsset,
  onDropLibraryAsset,
  isDarkMode = true,
  isSelectingTarget = false,
  setIsSelectingTarget
}: MapCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [draggedElementId, setDraggedElementId] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [mapImageError, setMapImageError] = useState(false);

  // Reset image load error state when user switches maps
  useEffect(() => {
    setMapImageError(false);
  }, [project.mapId]);

  // Active Weapons Firing Projectiles & Lasers state
  const [activeProjectiles, setActiveProjectiles] = useState<{
    id: string;
    startX: number;
    startY: number;
    endX: number;
    endY: number;
    progress: number;
    color: string;
    weaponType: string;
  }[]>([]);

  // Track the last fired times to avoid double-triggering during playback ticks
  const lastFiredSecRef = useRef<{ [elementId: string]: { [sec: number]: boolean } }>({});
  const prevTimeRef = useRef(currentTime);

  // Helper to trigger interactive weapon fires
  const triggerWeaponFire = (el: BoardElement) => {
    if (el.weaponTargetX === undefined || el.weaponTargetY === undefined) return;

    const state = getElementStateAt(el, currentTime);
    if (!state) return;

    // Trigger procedural synthesized audio
    const wType = el.weaponType || 'cannon';
    if (wType === 'cannon') {
      SoundEngine.playExplosion();
    } else if (wType === 'missile') {
      SoundEngine.playJetWhoosh();
    } else if (wType === 'machine_gun' || wType === 'sniper_rifle') {
      SoundEngine.playGunshot();
    } else if (wType === 'laser') {
      SoundEngine.playJetWhoosh();
    } else {
      SoundEngine.playGunshot();
    }

    const newProj = {
      id: `proj_${Date.now()}_${Math.random()}`,
      startX: state.x,
      startY: state.y,
      endX: el.weaponTargetX,
      endY: el.weaponTargetY,
      progress: 0,
      color: el.color || '#ef4444',
      weaponType: wType
    };

    setActiveProjectiles(prev => [...prev, newProj]);
  };

  // Run projectile travel animation loops
  useEffect(() => {
    if (activeProjectiles.length === 0) return;

    const interval = setInterval(() => {
      setActiveProjectiles(prev => {
        const next: typeof prev = [];
        for (const p of prev) {
          if (p.progress >= 1) {
            // Projectile hits! Play impact sound, camera shakes, trigger explosion visual effect
            SoundEngine.playExplosion();
            
            setCamera(c => ({ ...c, isShaking: true, shakeIntensity: 7 }));
            setTimeout(() => {
              setCamera(c => ({ ...c, isShaking: false }));
            }, 500);

            onAddEffectTrigger('explosion', p.endX, p.endY);
          } else {
            next.push({
              ...p,
              progress: Math.min(1, p.progress + 0.08)
            });
          }
        }
        return next;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [activeProjectiles, onAddEffectTrigger, setCamera]);

  // Monitor timeline events to auto-fire weapons
  useEffect(() => {
    if (currentTime < prevTimeRef.current) {
      lastFiredSecRef.current = {};
    }
    prevTimeRef.current = currentTime;

    const sec = Math.floor(currentTime);
    project.elements.forEach(el => {
      if (el.fireTimelineSec && el.fireTimelineSec.includes(sec)) {
        if (!lastFiredSecRef.current[el.id]) {
          lastFiredSecRef.current[el.id] = {};
        }
        if (!lastFiredSecRef.current[el.id][sec]) {
          lastFiredSecRef.current[el.id][sec] = true;
          triggerWeaponFire(el);
        }
      }
    });
  }, [currentTime, project.elements]);

  // Load relevant map database
  const activeMap = MAPS_DATA.find(m => m.id === project.mapId) || MAPS_DATA[0];
  const activePolygons = REGION_POLYGONS[project.mapId] || [];

  // Panning and Camera Movement handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (isSelectingTarget && mapRef.current && selectedElementId) {
      e.stopPropagation();
      e.preventDefault();
      const rect = mapRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const xPercent = Number(Math.max(0, Math.min(100, (mouseX / rect.width) * 100)).toFixed(1));
      const yPercent = Number(Math.max(0, Math.min(100, (mouseY / rect.height) * 100)).toFixed(1));
      
      onUpdateElementPosition(selectedElementId, {
        weaponTargetX: xPercent,
        weaponTargetY: yPercent
      });
      if (setIsSelectingTarget) {
        setIsSelectingTarget(false);
      }
      return;
    }

    // Check if clicking directly on a canvas element or if we are dragging
    const target = e.target as HTMLElement;
    if (target.closest('.board-element') || target.closest('.control-btn')) {
      return;
    }
    setIsPanning(true);
    setPanStart({ x: e.clientX - camera.panX, y: e.clientY - camera.panY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setCamera(prev => ({
        ...prev,
        panX: e.clientX - panStart.x,
        panY: e.clientY - panStart.y
      }));
    } else if (draggedElementId && mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect();
      // Account for camera rotation and scale
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;

      // Translate coordinates to percentage values (0 - 100)
      let xPercent = Math.max(0, Math.min(100, (mouseX / rect.width) * 100));
      let yPercent = Math.max(0, Math.min(100, (mouseY / rect.height) * 100));

      onUpdateElementPosition(draggedElementId, {
        x: Number(xPercent.toFixed(1)),
        y: Number(yPercent.toFixed(1))
      });
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
    setDraggedElementId(null);
  };

  // Wheel to Zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomFactor = e.deltaY < 0 ? 1.1 : 0.9;
    setCamera(prev => ({
      ...prev,
      zoom: Math.max(0.5, Math.min(5, prev.zoom * zoomFactor))
    }));
  };

  // Drag over library asset
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const xPercent = Math.max(0, Math.min(100, (mouseX / rect.width) * 100));
      const yPercent = Math.max(0, Math.min(100, (mouseY / rect.height) * 100));
      onDropLibraryAsset(xPercent, yPercent);
    }
  };

  // Element interaction dragging
  const handleElementDragStart = (e: React.MouseEvent, el: BoardElement) => {
    e.stopPropagation();
    onSelectElement(el.id);
    setDraggedElementId(el.id);
  };

  // Double-click to trigger immediate explosion sound/visual effect
  const handleDoubleClickMap = (e: React.MouseEvent) => {
    if (mapRef.current) {
      const rect = mapRef.current.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      const xPercent = (mouseX / rect.width) * 100;
      const yPercent = (mouseY / rect.height) * 100;
      onAddEffectTrigger('explosion', xPercent, yPercent);
    }
  };

  // Preset styles based on selected project aesthetic mapStyle
  const getMapStyleClasses = () => {
    switch (project.mapStyle) {
      case 'blueprint':
        return 'bg-[#001b3a] text-cyan-400 border-cyan-800';
      case 'night-vision':
        return 'bg-[#021502] text-green-400 border-green-900';
      case 'thermal':
        return 'bg-[#0a001a] text-purple-400 border-purple-900';
      case 'dark':
        return 'bg-[#0f172a] text-slate-400 border-slate-800';
      case 'vintage':
        return 'bg-[#f5ebd5] text-amber-900 border-amber-800/30 sepia-[0.35]';
      case 'terrain':
        return 'bg-[#f0f4eb] text-stone-700 border-stone-300';
      case 'satellite':
        return 'bg-[#0c1e28] text-teal-300 border-teal-800';
      case 'minimal':
      default:
        return isDarkMode ? 'bg-[#0A0A0B] text-slate-400 border-white/5' : 'bg-[#F5F5F7] text-slate-700 border-black/5';
    }
  };

  const getMapImageClasses = () => {
    switch (project.mapStyle) {
      case 'satellite':
        return 'opacity-90 mix-blend-normal contrast-[1.1] brightness-[1.02]';
      case 'terrain':
        return 'opacity-85 mix-blend-normal contrast-[1.08] brightness-[0.98]';
      case 'vintage':
        return 'opacity-80 mix-blend-multiply contrast-[0.95] sepia-[0.25]';
      case 'blueprint':
        return 'opacity-45 mix-blend-screen invert brightness-[1.5] contrast-[1.2]';
      case 'night-vision':
        return 'opacity-55 mix-blend-color-dodge brightness-[1.3] contrast-[1.3] saturate-[1.6]';
      case 'thermal':
        return 'opacity-65 mix-blend-difference hue-rotate-[140deg] saturate-[1.8] brightness-[1.1]';
      case 'dark':
        return 'opacity-40 mix-blend-screen brightness-[1.25] contrast-[1.15]';
      case 'minimal':
      default:
        return isDarkMode 
          ? 'opacity-25 mix-blend-screen brightness-[1.1]' 
          : 'opacity-30 mix-blend-multiply contrast-[1.1]';
    }
  };

  const getMapTextureUrl = () => {
    const mapId = project.mapId || 'world';
    if (project.mapStyle === 'satellite') {
      return ESRI_SATELLITE_TEXTURES[mapId] || ESRI_SATELLITE_TEXTURES.world;
    }
    if (project.mapStyle === 'terrain') {
      return ESRI_TOPO_TEXTURES[mapId] || ESRI_TOPO_TEXTURES.world;
    }
    return REAL_MAP_TEXTURES[mapId] || REAL_MAP_TEXTURES.world;
  };

  // Cinematic overlay styles classes
  const getCinematicOverlayStyles = () => {
    switch (project.cinematicStyle) {
      case 'hollywood':
        return 'contrast-[1.12] brightness-[0.98] saturate-[1.15] hue-rotate-[5deg]';
      case 'military':
        return 'saturate-[0.6] sepia-[0.1] brightness-[0.9] border-t-4 border-b-4 border-slate-950';
      case 'vintage':
        return 'contrast-[0.88] brightness-[0.95] sepia-[0.4] saturate-[0.75]';
      case 'night-vision':
        return 'hue-rotate-[100deg] saturate-[1.5] brightness-[1.1] animate-pulse';
      case 'thermal':
        return 'hue-rotate-[-60deg] contrast-[1.4] saturate-[2.0]';
      case 'blueprint':
        return 'brightness-[1.02] contrast-[1.05] hue-rotate-[180deg] saturate-[0.85]';
      case 'epic':
        return 'contrast-[1.25] saturate-[1.2] brightness-[0.95] shadow-2xl';
      default:
        return '';
    }
  };

  return (
    <div 
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onWheel={handleWheel}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      onDoubleClick={handleDoubleClickMap}
      className={`relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing ${getMapStyleClasses()}`}
    >
      {/* Cinematic Overlays (Grids, Scanlines, Vingette, HUD) */}
      <div className={`absolute inset-0 pointer-events-none z-20 ${getCinematicOverlayStyles()}`}>
        {/* Tactical Scanlines & Grain for retro filters */}
        {(project.cinematicStyle === 'night-vision' || project.cinematicStyle === 'vintage') && (
          <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%]"></div>
        )}

        {/* Tactical HUD Target Sight overlay for Military theme */}
        {project.cinematicStyle === 'military' && (
          <div className="absolute inset-0 border-[16px] border-black/40 flex items-center justify-center">
            {/* Crosshair accents */}
            <div className="w-12 h-12 border-l border-t border-rose-500 absolute top-6 left-6"></div>
            <div className="w-12 h-12 border-r border-t border-rose-500 absolute top-6 right-6"></div>
            <div className="w-12 h-12 border-l border-b border-rose-500 absolute bottom-6 left-6"></div>
            <div className="w-12 h-12 border-r border-b border-rose-500 absolute bottom-6 right-6"></div>
            
            {/* Top info rail */}
            <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[10px] font-mono text-rose-500 bg-black/80 px-3 py-1 rounded border border-rose-500/20 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping"></span>
              <span>LIVE FEED // RADAR_GEO_TRACKING_MODE</span>
            </div>
          </div>
        )}

        {/* Blueprint grids for Blueprint style */}
        {project.mapStyle === 'blueprint' && (
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:25px_25px]"></div>
        )}

        {/* Warm Vintage paper texture vignette */}
        {project.mapStyle === 'vintage' && (
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(65,43,12,0.15))] mix-blend-multiply"></div>
        )}
      </div>

      {/* Main Map Viewport (Scales, rotates, pans, tilts in 3D perspective!) */}
      <div
        ref={mapRef}
        style={{
          transform: `translate(${camera.panX}px, ${camera.panY}px) scale(${camera.zoom}) rotate(${camera.rotation}deg) rotateX(${camera.tilt}deg)`,
          transformOrigin: 'center center',
          transition: camera.isShaking ? 'none' : 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
        className={`absolute inset-0 w-full h-full border rounded-xl overflow-hidden transition-all duration-300 shadow-2xl ${
          camera.isShaking ? 'animate-shake' : ''
        } ${getMapStyleClasses()}`}
      >
        {/* Real Topographic GIS Map Background */}
        {!mapImageError ? (
          <img 
            src={getMapTextureUrl()} 
            alt="Topographic Tactical Background"
            referrerPolicy="no-referrer"
            onError={() => setMapImageError(true)}
            className={`absolute inset-0 w-full h-full object-cover pointer-events-none z-0 transition-all duration-500 ${getMapImageClasses()}`}
          />
        ) : (
          /* Beautiful high-tech vector grid fallback when image is blocked or offline */
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0">
            <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,#ef4444_2px,transparent_2px),linear-gradient(to_bottom,#ef4444_2px,transparent_2px)] bg-[size:30px_30px]"></div>
            <div className="text-center px-6">
              <span className="text-xl">📡</span>
              <p className="text-[10px] font-mono text-red-500/80 mt-1 uppercase tracking-widest font-bold">
                {lang === 'ar' ? 'نمط شبكة المتجهات نشط // اتصال محدود' : 'VECTOR GRID ACTIVE // OFFLINE FALLBACK'}
              </p>
            </div>
          </div>
        )}

        {/* Dynamic Abstract Map Background Polygons representing strategic sectors */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-80">
          {activePolygons.map((poly, idx) => (
            <g key={idx}>
              <polygon
                points={poly.points}
                fill={poly.color}
                stroke={project.mapStyle === 'blueprint' ? '#0ea5e9' : (project.mapStyle === 'night-vision' ? '#22c55e' : '#cbd5e1')}
                strokeWidth={project.mapStyle === 'blueprint' ? 0.8 : 0.4}
                strokeDasharray={project.mapStyle === 'blueprint' ? '5,5' : ''}
              />
              {/* Optional region labels */}
              {poly.label && (
                <text
                  x={Number(poly.points.split(' ')[0].split(',')[0]) + 4 + '%'}
                  y={Number(poly.points.split(' ')[0].split(',')[1]) + '%'}
                  fill={project.mapStyle === 'blueprint' ? '#0ea5e9' : (project.mapStyle === 'night-vision' ? '#22c55e' : '#64748b')}
                  className="text-[9px] font-mono tracking-wider opacity-60 uppercase font-bold"
                >
                  {poly.label}
                </text>
              )}
            </g>
          ))}
        </svg>

        {/* Render Floating Capitals & Frosted Glass Flags */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {activeMap.countries.map((country) => {
            const isGlass = project.cinematicStyle !== 'vintage';
            return (
              <div
                key={country.code}
                style={{ left: `${country.x}%`, top: `${country.y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1.5 pointer-events-auto"
              >
                {/* Translucent Glassmorphism Flag or waving emoji */}
                <div 
                  className={`flex items-center gap-1 shadow-lg cursor-pointer transition-all hover:scale-110 active:scale-95 ${
                    isGlass 
                      ? 'backdrop-blur-md bg-white/10 border border-white/25 rounded-xl px-2 py-1 text-white' 
                      : 'bg-amber-100/95 border border-amber-800/40 rounded px-1.5 py-0.5 text-amber-950'
                  }`}
                  title={`${country.nameAr} | ${country.nameEn}`}
                >
                  {/* Flag emoji/icon */}
                  <span className="text-sm select-none">{country.flagEmoji}</span>
                  
                  {/* Glass indicator text */}
                  <span className="text-[10px] font-bold tracking-tight select-none">
                    {lang === 'ar' ? country.nameAr : country.nameEn}
                  </span>
                </div>

                {/* Capital Star Marker */}
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-ping"></span>
                  <span className={`text-[8px] font-mono opacity-85 ${project.mapStyle === 'dark' || project.mapStyle === 'night-vision' ? 'text-slate-300' : 'text-slate-600'}`}>
                    {lang === 'ar' ? country.capitalAr : country.capitalEn}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* SVG Tactical Layer for strategic lines, vectors, and movement paths */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-15">
          {/* Grids calibration symbols */}
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

          {/* Draw movement paths / keyframes connectors for selected element */}
          {project.elements.map((el) => {
            if (el.id !== selectedElementId || el.keyframes.length < 2) return null;
            const sortedKfs = [...el.keyframes].sort((a, b) => a.time - b.time);
            
            // Build SVG path d attribute
            let pathD = `M ${sortedKfs[0].x}% ${sortedKfs[0].y}%`;
            for (let i = 1; i < sortedKfs.length; i++) {
              pathD += ` L ${sortedKfs[i].x}% ${sortedKfs[i].y}%`;
            }

            return (
              <path
                key={`path_${el.id}`}
                d={pathD}
                fill="none"
                stroke={el.color || '#ef4444'}
                strokeWidth="1.5"
                strokeDasharray="4,4"
                className="opacity-70"
              />
            );
          })}

          {/* Render Tactical Arrows */}
          {project.elements.map((el) => {
            if (el.type !== 'arrow' || currentTime < el.startTime || currentTime > el.endTime) return null;
            
            const startX = el.startX ?? el.x;
            const startY = el.startY ?? el.y;
            const endX = el.endX ?? (el.x + 15);
            const endY = el.endY ?? (el.y + 15);

            // Interpolate progress along path based on speed or playback
            const duration = el.endTime - el.startTime;
            const progress = Math.min(1, Math.max(0, (currentTime - el.startTime) / duration));
            
            // Render straight or curved military vectors
            const isCurved = el.arrowStyle === 'curved';
            const dx = endX - startX;
            const dy = endY - startY;
            const midX = startX + dx / 2;
            const midY = startY + dy / 2;
            
            // Shift mid point perpendicular to line for beautiful arches
            const perpX = -dy * 0.15;
            const perpY = dx * 0.15;
            
            const controlX = midX + (isCurved ? perpX : 0);
            const controlY = midY + (isCurved ? perpY : 0);

            // Path string
            const pathD = isCurved
              ? `M ${startX}% ${startY}% Q ${controlX}% ${controlY}% ${endX}% ${endY}%`
              : `M ${startX}% ${startY}% L ${endX}% ${endY}%`;

            // Arrow color styles
            let arrowStroke = el.color || '#ef4444';
            let dashPattern = el.arrowStyle === 'dashed' ? '8,6' : (el.arrowStyle === 'dotted' ? '2,4' : '');

            // Glowing movement flow offsets
            const offset = (currentTime * 45) % 1000;

            return (
              <g key={el.id} className="arrow-element">
                {/* Arrowhead Marker definition */}
                <defs>
                  <marker
                    id={`head_${el.id}`}
                    orient="auto"
                    markerWidth="8"
                    markerHeight="8"
                    refX="5"
                    refY="4"
                  >
                    <path d="M0,1 L7,4 L0,7 Z" fill={arrowStroke} />
                  </marker>
                </defs>

                {/* Pulsing/glow backdrop line */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={arrowStroke}
                  strokeWidth={(el.lineWidth ?? 3) + 4}
                  className="opacity-15 animate-pulse"
                />

                {/* Core flow vector */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={arrowStroke}
                  strokeWidth={el.lineWidth ?? 3}
                  strokeDasharray={dashPattern}
                  style={{
                    strokeDashoffset: -offset,
                    animation: 'flow 20s linear infinite'
                  }}
                  markerEnd={`url(#head_${el.id})`}
                  className="transition-all duration-300"
                />

                {/* Subtitle / Label floating on curve */}
                {el.label && (
                  <text
                    x={`${controlX}%`}
                    y={`${controlY - 3}%`}
                    fill={arrowStroke}
                    textAnchor="middle"
                    className="text-[10px] font-bold tracking-tight bg-slate-900 px-1.5 py-0.5 rounded"
                  >
                    {el.label}
                  </text>
                )}
              </g>
            );
          })}

          {/* Active Weapon Target Reticles & Sights */}
          {project.elements.map((el) => {
            if (el.weaponTargetX === undefined || el.weaponTargetY === undefined) return null;
            if (currentTime < el.startTime || currentTime > el.endTime) return null;

            const state = getElementStateAt(el, currentTime);
            if (!state) return null;

            const isSelected = el.id === selectedElementId;

            return (
              <g key={`target_sight_${el.id}`} className="pointer-events-none opacity-80">
                {/* Dotted target trajectory tracer */}
                <line
                  x1={`${state.x}%`}
                  y1={`${state.y}%`}
                  x2={`${el.weaponTargetX}%`}
                  y2={`${el.weaponTargetY}%`}
                  stroke={isSelected ? '#ef4444' : '#f59e0b'}
                  strokeWidth={isSelected ? '1.5' : '0.8'}
                  strokeDasharray="4,4"
                  className="animate-pulse"
                />

                {/* Rotating target reticle circular ticks */}
                <g className="origin-center">
                  <circle
                    cx={`${el.weaponTargetX}%`}
                    cy={`${el.weaponTargetY}%`}
                    r="12"
                    fill="none"
                    stroke={isSelected ? '#ef4444' : '#f59e0b'}
                    strokeWidth="1"
                    strokeDasharray="4,2"
                    className="animate-spin"
                    style={{ animationDuration: '4s' }}
                  />
                  <circle
                    cx={`${el.weaponTargetX}%`}
                    cy={`${el.weaponTargetY}%`}
                    r="4"
                    fill="none"
                    stroke={isSelected ? '#ef4444' : '#f59e0b'}
                    strokeWidth="1.5"
                  />
                  {/* Outer crosshairs */}
                  <line x1={`${el.weaponTargetX - 1.5}%`} y1={`${el.weaponTargetY}%`} x2={`${el.weaponTargetX - 0.5}%`} y2={`${el.weaponTargetY}%`} stroke={isSelected ? '#ef4444' : '#f59e0b'} strokeWidth="1" />
                  <line x1={`${el.weaponTargetX + 0.5}%`} y1={`${el.weaponTargetY}%`} x2={`${el.weaponTargetX + 1.5}%`} y2={`${el.weaponTargetY}%`} stroke={isSelected ? '#ef4444' : '#f59e0b'} strokeWidth="1" />
                  <line x1={`${el.weaponTargetX}%`} y1={`${el.weaponTargetY - 1.5}%`} x2={`${el.weaponTargetX}%`} y2={`${el.weaponTargetY - 0.5}%`} stroke={isSelected ? '#ef4444' : '#f59e0b'} strokeWidth="1" />
                  <line x1={`${el.weaponTargetX}%`} y1={`${el.weaponTargetY + 0.5}%`} x2={`${el.weaponTargetX}%`} y2={`${el.weaponTargetY + 1.5}%`} stroke={isSelected ? '#ef4444' : '#f59e0b'} strokeWidth="1" />
                </g>

                {/* Tactical Target acquisition HUD label */}
                {isSelected && (
                  <text
                    x={`${el.weaponTargetX}%`}
                    y={`${el.weaponTargetY - 2.5}%`}
                    fill="#ef4444"
                    textAnchor="middle"
                    className="text-[9px] font-mono font-bold tracking-widest bg-black/85 px-1.5 py-0.5 rounded border border-red-500/25"
                  >
                    LOCK_ON // {el.weaponType?.toUpperCase() || 'CANNON'}
                  </text>
                )}
              </g>
            );
          })}

          {/* Active flying physical Projectiles (Bullets, Lasers, Rocket missiles) */}
          {activeProjectiles.map((p) => {
            const currentX = p.startX + (p.endX - p.startX) * p.progress;
            const currentY = p.startY + (p.endY - p.startY) * p.progress;

            if (p.weaponType === 'laser') {
              // High-powered energetic laser beam
              return (
                <g key={p.id}>
                  <line
                    x1={`${p.startX}%`}
                    y1={`${p.startY}%`}
                    x2={`${p.endX}%`}
                    y2={`${p.endY}%`}
                    stroke={p.color}
                    strokeWidth="3"
                    className="opacity-70 animate-pulse"
                  />
                  <line
                    x1={`${p.startX}%`}
                    y1={`${p.startY}%`}
                    x2={`${p.endX}%`}
                    y2={`${p.endY}%`}
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                </g>
              );
            }

            if (p.weaponType === 'missile') {
              // Missile shell with a beautiful smoke tail line
              return (
                <g key={p.id}>
                  {/* Trailing grey smoke cloud vector */}
                  <line
                    x1={`${p.startX}%`}
                    y1={`${p.startY}%`}
                    x2={`${currentX}%`}
                    y2={`${currentY}%`}
                    stroke="rgba(200, 200, 200, 0.45)"
                    strokeWidth="2.5"
                    strokeDasharray="3,3"
                  />
                  {/* The rocket shell bullet */}
                  <circle
                    cx={`${currentX}%`}
                    cy={`${currentY}%`}
                    r="4"
                    fill="#ca8a04"
                    stroke="#ef4444"
                    strokeWidth="1"
                    className="animate-pulse"
                  />
                  {/* Propulsion fire flame glow */}
                  <circle
                    cx={`${currentX - (p.endX - p.startX) * 0.02}%`}
                    cy={`${currentY - (p.endY - p.startY) * 0.02}%`}
                    r="5"
                    fill="#f97316"
                    className="opacity-80 scale-125 blur-[1px]"
                  />
                </g>
              );
            }

            // Standard Bullet / Cannon tracer
            return (
              <g key={p.id}>
                <line
                  x1={`${currentX - (p.endX - p.startX) * 0.03}%`}
                  y1={`${currentY - (p.endY - p.startY) * 0.03}%`}
                  x2={`${currentX}%`}
                  y2={`${currentY}%`}
                  stroke={p.weaponType === 'machine_gun' ? '#eab308' : '#f97316'}
                  strokeWidth={p.weaponType === 'machine_gun' ? '2.5' : '4'}
                  strokeLinecap="round"
                />
                <circle
                  cx={`${currentX}%`}
                  cy={`${currentY}%`}
                  r={p.weaponType === 'machine_gun' ? '1.5' : '2.5'}
                  fill="#ffffff"
                />
              </g>
            );
          })}
        </svg>

        {/* Board Elements Layer (Troops, Vehicles, Planes, Effects, Texts) */}
        <div className="absolute inset-0 z-20">
          {project.elements.map((el) => {
            if (el.type === 'arrow') return null; // SVG handled above
            
            // Get interpolated position, scale, rotation, opacity
            const state = getElementStateAt(el, currentTime);
            if (!state) return null; // invisible at this time

            const isSelected = el.id === selectedElementId;

            return (
              <div
                key={el.id}
                style={{
                  left: `${state.x}%`,
                  top: `${state.y}%`,
                  transform: `translate(-50%, -50%) scale(${state.scale}) rotate(${state.rotation}deg)`,
                  opacity: state.opacity,
                  zIndex: isSelected ? 50 : (el.type === 'effect' ? 45 : (el.type === 'text' ? 40 : 30))
                }}
                onMouseDown={(e) => handleElementDragStart(e, el)}
                className={`absolute board-element transition-shadow duration-150 flex flex-col items-center select-none ${
                  isSelected ? 'ring-2 ring-rose-500 rounded-lg p-1.5 bg-black/40 backdrop-blur' : 'hover:scale-105'
                }`}
              >
                {/* Vector graphics or real PNG depending on type */}
                <div className="relative flex items-center justify-center cursor-pointer">
                  {TACTICAL_PNG_ASSETS[el.subType] ? (
                    <div className="relative">
                      <img 
                        src={TACTICAL_PNG_ASSETS[el.subType]} 
                        alt={el.label || el.name}
                        referrerPolicy="no-referrer"
                        style={{
                          filter: `drop-shadow(0px 12px 10px rgba(0,0,0,0.75))`
                        }}
                        className={`w-14 h-14 object-contain transition-all duration-300 select-none pointer-events-none ${
                          el.type === 'plane' ? 'hover:scale-110' : ''
                        } ${el.subType === 'explosion' ? 'animate-bounce scale-125' : ''}`}
                      />
                      {isSelected && (
                        <div className="absolute -inset-1 border border-rose-500 rounded-full animate-pulse opacity-40"></div>
                      )}
                    </div>
                  ) : (
                    <>
                      {el.type === 'troop' && (
                        <svg className="w-8 h-8 filter drop-shadow-md" viewBox="0 0 24 24" fill={el.color || '#ef4444'}>
                          {/* Helmet/Shield military soldier layout */}
                          <path d="M12,2 C10,2 6,4 6,9 C6,13 10,16 12,18 C14,16 18,13 18,9 C18,4 14,2 12,2 Z" />
                          <circle cx="12" cy="9" r="2.5" fill="#ffffff" />
                          {/* Gun barrel cross */}
                          <rect x="11" y="12" width="2" height="4" fill="#ffffff" />
                        </svg>
                      )}

                      {el.type === 'vehicle' && (
                        <svg className="w-10 h-8 filter drop-shadow-md" viewBox="0 0 24 24" fill={el.color || '#3b82f6'}>
                          {/* Heavy Panzer tank layout */}
                          <rect x="4" y="10" width="16" height="6" rx="2" />
                          <rect x="7" y="6" width="9" height="5" rx="1.5" />
                          {/* Barrel */}
                          <rect x="14" y="7.5" width="8" height="1.8" rx="0.5" />
                          {/* Tread gears */}
                          <circle cx="6" cy="13" r="1.5" fill="#ffffff" />
                          <circle cx="12" cy="13" r="1.5" fill="#ffffff" />
                          <circle cx="18" cy="13" r="1.5" fill="#ffffff" />
                        </svg>
                      )}

                      {el.type === 'plane' && (
                        <svg className="w-10 h-10 filter drop-shadow-md" viewBox="0 0 24 24" fill={el.color || '#eab308'}>
                          {/* Fighter Jet layout */}
                          <path d="M12,2 L14,9 L22,12 L14,13 L15,19 L12,17 L9,19 L10,13 L2,12 L10,9 Z" />
                          {/* Jet trails */}
                          <circle cx="12" cy="12" r="1" fill="#ffffff" />
                        </svg>
                      )}

                      {el.type === 'navy' && (
                        <svg className="w-11 h-8 filter drop-shadow-md" viewBox="0 0 24 24" fill={el.color || '#0284c7'}>
                          {/* Battleship layout */}
                          <path d="M2,14 L20,14 L22,10 L18,8 L4,8 Z" />
                          <rect x="6" y="5" width="8" height="3" fill="#ffffff" />
                          {/* Turret guns */}
                          <line x1="8" y1="6" x2="4" y2="4" stroke="#ffffff" strokeWidth="1.5" />
                          <line x1="12" y1="6" x2="16" y2="4" stroke="#ffffff" strokeWidth="1.5" />
                        </svg>
                      )}

                      {el.type === 'missile' && (
                        <svg className="w-8 h-10 filter drop-shadow-md animate-bounce" viewBox="0 0 24 24" fill={el.color || '#ca8a04'}>
                          {/* Artillery MLRS missile launcher */}
                          <path d="M12,2 L15,8 L15,18 L18,22 L15,20 L12,18 L9,20 L6,22 L9,18 L9,8 Z" />
                        </svg>
                      )}

                      {el.type === 'flag' && (
                        <div className="flex items-center justify-center text-3xl filter drop-shadow animate-wiggle">
                          {el.subType === 'glass_flag' ? (
                            <div className="backdrop-blur-md bg-white/10 border border-white/25 rounded-xl px-2 py-1 shadow-lg text-sm font-bold flex items-center gap-1.5">
                              <span>🏳️</span>
                              <span>{el.label}</span>
                            </div>
                          ) : (
                            <span>🏳️</span>
                          )}
                        </div>
                      )}

                      {el.type === 'text' && (
                        <div 
                          style={{
                            fontFamily: el.fontFamily || 'Inter',
                            fontSize: `${el.fontSize || 14}px`,
                            color: el.color || '#ffffff',
                            textShadow: el.hasShadow ? '2px 2px 4px rgba(0,0,0,0.8)' : 'none',
                            boxShadow: el.glowColor ? `0 0 12px ${el.glowColor}` : 'none'
                          }}
                          className="px-2.5 py-1 rounded bg-black/60 font-bold whitespace-nowrap border border-white/10"
                        >
                          {el.label}
                        </div>
                      )}

                      {el.type === 'effect' && (
                        <div className="relative flex items-center justify-center">
                          {/* Explosion expanding shockwave ring */}
                          {el.subType === 'explosion' && (
                            <div className="w-16 h-16 rounded-full border-4 border-amber-500/80 bg-red-600/30 animate-ping flex items-center justify-center">
                              <div className="w-8 h-8 rounded-full bg-yellow-400 animate-pulse"></div>
                            </div>
                          )}
                          
                          {/* Dense Battle Smoke */}
                          {el.subType === 'smoke' && (
                            <div className="w-12 h-12 rounded-full bg-slate-500/50 filter blur-md animate-pulse"></div>
                          )}

                          {/* Tactical Fire */}
                          {el.subType === 'fire' && (
                            <div className="w-10 h-10 bg-gradient-to-t from-red-600 via-amber-500 to-transparent rounded-full filter blur-sm animate-bounce"></div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Subtitle Label of the military assets */}
                {el.type !== 'text' && el.type !== 'effect' && el.label && (
                  <span className={`text-[10px] font-bold mt-1 px-1.5 py-0.5 rounded shadow whitespace-nowrap ${
                    isSelected ? 'bg-rose-500 text-white' : 'bg-slate-900/80 text-slate-200 border border-slate-700/50'
                  }`}>
                    {el.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Manual zoom/tilt map overlay settings controller */}
      <div className="absolute bottom-4 right-4 z-30 flex items-center gap-1.5 bg-black/80 backdrop-blur border border-slate-800 p-2 rounded-xl">
        <button
          onClick={() => setCamera(prev => ({ ...prev, zoom: Math.min(5, prev.zoom * 1.2) }))}
          className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300"
          title="Zoom In"
        >
          <ZoomIn className="w-4 h-4" />
        </button>
        <button
          onClick={() => setCamera(prev => ({ ...prev, zoom: Math.max(0.5, prev.zoom / 1.2) }))}
          className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300"
          title="Zoom Out"
        >
          <ZoomOut className="w-4 h-4" />
        </button>
        <button
          onClick={() => setCamera(prev => ({ ...prev, rotation: (prev.rotation + 45) % 360 }))}
          className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300"
          title="Rotate Map"
        >
          <RotateCw className="w-4 h-4" />
        </button>
        <button
          onClick={() => setCamera(prev => ({ ...prev, tilt: prev.tilt === 0 ? 35 : 0 }))}
          className="px-2 py-1 text-[9px] font-mono font-bold rounded bg-slate-900 hover:bg-slate-800 text-slate-300"
          title="Toggle 3D perspective tilt view"
        >
          3D
        </button>
        <button
          onClick={() => setCamera({ zoom: 1, panX: 0, panY: 0, rotation: 0, tilt: 0, isShaking: false, shakeIntensity: 0 })}
          className="px-2 py-1 text-[9px] font-mono font-bold rounded bg-rose-950 hover:bg-rose-900 text-rose-400"
          title="Reset Camera view"
        >
          RESET
        </button>
      </div>

      {/* Targeting active instruction banner */}
      {isSelectingTarget && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-40 bg-rose-600 border border-rose-500/30 text-white font-bold text-xs px-6 py-2 rounded-full shadow-lg flex items-center gap-2 animate-bounce">
          <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
          <span>
            {lang === 'ar' 
              ? '🎯 حدد هدفاً عسكرياً من خلال النقر مباشرة على الخريطة!' 
              : '🎯 Select military target by clicking directly on the map!'}
          </span>
        </div>
      )}

      {/* Instructions Overlay */}
      <div className="absolute top-4 left-4 z-30 pointer-events-none text-left">
        <div className="bg-black/85 backdrop-blur border border-slate-800/80 p-2.5 rounded-xl flex items-center gap-2 max-w-xs">
          <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
          <p className="text-[10px] text-slate-400 font-medium leading-normal">
            {lang === 'ar' 
              ? 'توجيه: اسحب العناصر لتحريكها. التمرير للتكبير. اسحب الخريطة للتحرك. نقرتين لإحداث تفجير في أي إحداثي!'
              : 'Tip: Drag elements to place them. Scroll to zoom. Drag map to pan. Double-click to detonate anywhere!'}
          </p>
        </div>
      </div>
    </div>
  );
}

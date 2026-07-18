/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ElementType = 'troop' | 'vehicle' | 'plane' | 'navy' | 'missile' | 'effect' | 'text' | 'arrow' | 'flag';

export interface Keyframe {
  id: string;
  time: number; // in seconds
  x: number;
  y: number;
  scale: number;
  rotation: number;
  opacity: number;
}

export interface BoardElement {
  id: string;
  name: string;
  type: ElementType;
  subType: string; // e.g. 'tank', 'soldier', 'explosion', etc.
  label: string; // Text shown under or on the element
  color: string; // Hex color or pre-defined palette
  size: number; // base size scale multiplier (0.5 to 3)
  opacity: number; // 0 to 1
  rotation: number; // 0 to 360
  x: number; // standard X coordinate (0-100% of map)
  y: number; // standard Y coordinate (0-100% of map)
  
  // Arrow properties
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
  arrowType?: 'attack' | 'retreat' | 'naval' | 'air';
  arrowStyle?: 'solid' | 'dashed' | 'dotted' | 'curved';
  lineWidth?: number;

  // Flag properties
  countryCode?: string;
  isGlass?: boolean;
  flagShape?: 'square' | 'circle' | 'shield' | 'floating';

  // Text properties
  fontFamily?: string;
  fontSize?: number;
  glowColor?: string;
  hasShadow?: boolean;
  typingSpeed?: number;

  // Weapons & Combat features
  weaponType?: string; // e.g., 'cannon', 'missile', 'machine_gun', 'sniper_rifle', 'torpedo', 'laser'
  weaponTargetX?: number; // target X coordinate on map (0-100)
  weaponTargetY?: number; // target Y coordinate on map (0-100)
  fireTimelineSec?: number[]; // list of timeline seconds when it automatically shoots!

  // Timeline life window
  startTime: number; // when it appears (seconds)
  endTime: number; // when it disappears (seconds)
  
  // CapCut-style motion path keyframes
  keyframes: Keyframe[];
}

export interface TimelinePhase {
  id: string;
  titleAr: string;
  titleEn: string;
  time: number; // timeline trigger timestamp (seconds)
  descriptionAr: string;
  descriptionEn: string;
}

export interface CameraState {
  zoom: number; // zoom factor (0.5 to 5)
  panX: number; // offset in px
  panY: number; // offset in px
  rotation: number; // degrees
  tilt: number; // tilt/perspective degrees
  isShaking: boolean;
  shakeIntensity: number;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  size: string;
  views: number;
  duration: number; // max video timeline duration (default 30s)
  mapId: 'world' | 'europe' | 'asia' | 'africa' | 'middle-east' | 'americas';
  mapStyle: 'minimal' | 'satellite' | 'terrain' | 'dark' | 'vintage' | 'blueprint' | 'thermal' | 'night-vision';
  cinematicStyle: 'none' | 'hollywood' | 'military' | 'vintage' | 'night-vision' | 'thermal' | 'blueprint' | 'epic';
  elements: BoardElement[];
  phases: TimelinePhase[];
  bgMusicId: string; // id of background orchestral score
}

export interface CountryInfo {
  code: string;
  nameAr: string;
  nameEn: string;
  capitalAr: string;
  capitalEn: string;
  x: number; // capital center X (%)
  y: number; // capital center Y (%)
  flagEmoji: string;
  color: string;
}

export interface MapData {
  id: string;
  nameAr: string;
  nameEn: string;
  countries: CountryInfo[];
  svgUrl?: string; // fallback
}

// Translation Dictionary Shape
export interface TranslationDict {
  [key: string]: {
    ar: string;
    en: string;
  };
}

export const TRANSLATIONS: TranslationDict = {
  appName: { ar: 'وار ماب ستوديو AI', en: 'WarMap Studio AI' },
  appSub: { ar: 'محرر خرائط عسكرية وسينمائية ذكي', en: 'Cinematic Military Map Studio' },
  dashboard: { ar: 'لوحة التحكم', en: 'Dashboard' },
  createNewProject: { ar: 'مشروع جديد', en: 'New Project' },
  recentProjects: { ar: 'المشاريع الأخيرة', en: 'Recent Projects' },
  publicProjects: { ar: 'القوالب والمشاريع العامة', en: 'Templates & Public Projects' },
  searchPlaceholder: { ar: 'ابحث عن مشروع أو معركة تاريخية...', en: 'Search projects or historical battles...' },
  lastModified: { ar: 'آخر تعديل', en: 'Last modified' },
  createdDate: { ar: 'تاريخ الإنشاء', en: 'Created date' },
  size: { ar: 'الحجم', en: 'Size' },
  views: { ar: 'المشاهدات', en: 'Views' },
  open: { ar: 'فتح المحرر', en: 'Open Editor' },
  share: { ar: 'مشاركة', en: 'Share' },
  delete: { ar: 'حذف', en: 'Delete' },
  duplicate: { ar: 'نسخ', en: 'Duplicate' },
  editor: { ar: 'محرر الخرائط', en: 'Map Editor' },
  elementsLibrary: { ar: 'مكتبة العناصر', en: 'Asset Library' },
  propertiesPanel: { ar: 'خصائص العنصر', en: 'Properties Panel' },
  timeline: { ar: 'مخطط زمني (Timeline)', en: 'Timeline Track' },
  troops: { ar: 'القوات البرية', en: 'Ground Troops' },
  vehicles: { ar: 'المركبات والمدرعات', en: 'Vehicles & Armor' },
  planes: { ar: 'القوات الجوية', en: 'Air Force' },
  navy: { ar: 'القوات البحرية', en: 'Navy Force' },
  missiles: { ar: 'الصواريخ والمدفعية', en: 'Missiles & Artillery' },
  effects: { ar: 'المؤثرات والبيئة', en: 'Cinematic Effects' },
  arrows: { ar: 'الأسهم التكتيكية', en: 'Tactical Arrows' },
  flags: { ar: 'أعلام الدول والزجاج', en: 'Glass Flags' },
  text: { ar: 'النصوص والخطوط', en: 'Typography' },
  camera: { ar: 'الكاميرا السينمائية', en: 'Cinematic Camera' },
  styles: { ar: 'الأنماط السينمائية', en: 'Cinematic Filters' },
  aiGenerator: { ar: 'توليد بالذكاء الاصطناعي', en: 'AI Campaign Generator' },
  sounds: { ar: 'المؤثرات الصوتية', en: 'Audio Library' },
  export: { ar: 'تصدير الفيديو', en: 'Export Video' },
  undo: { ar: 'تراجع', en: 'Undo' },
  redo: { ar: 'إعادة', en: 'Redo' },
  play: { ar: 'تشغيل', en: 'Play' },
  pause: { ar: 'إيقاف', en: 'Pause' },
  stop: { ar: 'إيقاف كامل', en: 'Stop' },
  addKeyframe: { ar: 'إضافة إطار رئيسي', en: 'Add Keyframe' },
  duration: { ar: 'المدة (ثواني)', en: 'Duration (sec)' },
  zoom: { ar: 'تقريب الكاميرا', en: 'Camera Zoom' },
  rotate: { ar: 'تدوير الخريطة', en: 'Map Rotation' },
  tilt: { ar: 'إمالة الخريطة (3D)', en: 'Perspective Tilt' },
  shake: { ar: 'اهتزاز سينمائي', en: 'Cinematic Shake' },
  clearAll: { ar: 'مسح الكل', en: 'Clear All' },
  aiPromptPlaceholder: { ar: 'اكتب سيناريو عسكري، مثال: "إنشاء فيديو تكتيكي عن معركة ستالينجراد بحرب الطائرات والدبابات وتحرك الجيوش"...', en: 'Type battle scenario: "WWII Battle of Stalingrad with tank movements and air support"...' },
  aiGenerateBtn: { ar: 'توليد المعركة بالكامل بالذكاء الاصطناعي ✨', en: 'Generate Complete Battle via AI ✨' },
  generatingCampaign: { ar: 'يقوم خبير الإنتاج الحربي بتصميم الخريطة، القوات، الأعلام المتحركة والأسهم...', en: 'War Production expert is drafting map, forces, glass flags & animated arrows...' },
  saveSuccess: { ar: 'تم الحفظ التلقائي بنجاح', en: 'Auto-saved successfully' },
  emptyProjects: { ar: 'لا توجد مشاريع حالياً. اضغط "مشروع جديد" للبدء!', en: 'No projects found. Click "New Project" to start!' },
  importProject: { ar: 'استيراد مشروع', en: 'Import Project' },
  exportJson: { ar: 'تصدير كملف مشروع', en: 'Export Project File' },
  exportSuccess: { ar: 'تم تصدير المشهد بنجاح!', en: 'Scene exported successfully!' },
  flagStyle: { ar: 'نمط العلم', en: 'Flag Style' },
  glassEmoji: { ar: 'علم زجاجي شفاف', en: 'Glass Translucent Flag' },
  standardEmoji: { ar: 'علم تقليدي ثلاثي الأبعاد', en: 'Standard 3D Flag' },
  arrowTypeAttack: { ar: 'سهم هجوم جبهة', en: 'Frontline Attack' },
  arrowTypeRetreat: { ar: 'سهم انسحاب تكتيكي', en: 'Tactical Retreat' },
  arrowTypeNaval: { ar: 'سهم مناورة بحرية', en: 'Naval Maneuver' },
  arrowTypeAir: { ar: 'سهم قصف جوي', en: 'Air Bombardment' },
  speed: { ar: 'السرعة', en: 'Speed' },
  layerOrder: { ar: 'ترتيب الطبقات', en: 'Layer Order (Z-Index)' },
  appearanceTime: { ar: 'زمن الظهور', en: 'Show Time' },
  disappearanceTime: { ar: 'زمن الاختفاء', en: 'Hide Time' },
  labelPlaceholder: { ar: 'تسمية العنصر (مثال: الفرقة الرابعة)...', en: 'Asset Label (e.g., 4th Panzer Division)...' },
  aiExpertTitle: { ar: 'خبير الإنتاج الحربي والسينمائي الذكي', en: 'Military Cinema AI Expert' },
};

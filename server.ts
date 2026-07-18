/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON
app.use(express.json());

// Initialize Google GenAI on the server
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// AI Campaign Generator API Endpoint
app.post('/api/ai/generate', async (req, res) => {
  try {
    const { prompt, language = 'ar' } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: 'Prompt is required' });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: 'Gemini API Key is not configured. Please add GEMINI_API_KEY in Settings > Secrets.' 
      });
    }

    const systemInstruction = `
You are a world-renowned, elite Military Tactical Production Expert, battle director, and strategic map designer.
Your mission is to generate a comprehensive, highly realistic, and visually exciting tactical battle map and CapCut-style timeline based on the user's request.
Always act with the voice of an authoritative, high-end scenario director who designs realistic military troop dispersion and maneuvers.

Guidelines for designing the battle simulation:
1. Choose an appropriate mapId ('world', 'europe', 'asia', 'africa', 'middle-east', 'americas').
2. Set a beautiful aesthetic theme ('minimal', 'satellite', 'terrain', 'dark', 'vintage', 'blueprint', 'thermal', 'night-vision') and cinematic overlay ('hollywood', 'military', 'vintage', 'night-vision', 'thermal', 'blueprint', 'epic').
3. Populate BoardElements representing forces (red team vs blue team, Axis vs Allies, etc.) using authentic historical and modern equipment names:
   - Troops: Infantry units, special forces squads, tactical snipers (subTypes: 'soldier', 'infantry', 'sniper')
   - Vehicles: Real main battle tanks and armored support. You must prefer authentic equipment types for the subTypes:
     * 'abrams' (M1A2 Abrams)
     * 't90' (T-90 Russian)
     * 'leopard2a7' (Leopard 2A7)
     * 'apc' (Humvee/APC armored)
     * 'truck' (Logistics/supply truck)
   - Planes: Air superiority jets and helicopters. Prefer authentic equipment subtypes:
     * 'fighter_jet' (F-22 Raptor)
     * 'f35_lightning' (F-35 Stealth Jet)
     * 'bomber' (B-2 Spirit Bomber)
     * 'helicopter' (AH-64 Apache)
     * 'ka52_alligator' (Ka-52 Alligator)
   - Navy: Naval vessels. Prefer:
     * 'destroyer' (Arleigh Burke Destroyer)
     * 'carrier' (Nimitz Class Aircraft Carrier)
     * 'submarine_stealth' (Nuclear Stealth Submarine)
   - Missiles: Missiles and rocket launchers. Prefer:
     * 'mlrs' (MLRS Rocket Artillery)
     * 'missile' (Ballistic missile)
   - Text elements: Title overlays, labels of locations or directions (subType: 'text')
   - Arrow elements: Draw tactical arrows depicting military maneuver movements. They must have start coordinates (startX, startY) and end coordinates (endX, endY) between 0 and 100 representing percentage coordinates on the canvas map.
     * arrowType: 'attack' | 'retreat' | 'naval' | 'air'
     * arrowStyle: 'solid' | 'dashed' | 'dotted' | 'curved'
   - Flags: Place transparent glass flags (type: 'flag', subType: 'glass_flag') at strategic capitals or regions with correct ISO country codes (e.g., 'de' for Germany, 'ru' for Russia, 'us' for USA, 'gb' for Britain, 'fr' for France, 'it' for Italy, 'jp' for Japan, 'eg' for Egypt, 'sy' for Syria, 'sa' for Saudi Arabia, 'tr' for Turkey).
4. Create smooth movement animation by specifying 'keyframes' for moving troops/vehicles/planes! For example, if a tank starts at (30, 40) at time 2, add keyframes at time 5 to move to (45, 42), and time 10 to (60, 45).
5. Add dramatic visual effects like explosions ('explosion'), smoke ('smoke'), and fire ('fire') precisely when and where battles occur (e.g. at the destination endX/endY of an attacking military arrow at the specific timeline timestamp when the strike is delivered).
6. Create 3 to 6 distinct sequential chronological 'phases' spanning from 0 to 30 seconds. Provide titles and descriptions in both Arabic (titleAr/descriptionAr) and English (titleEn/descriptionEn) summarizing the historical developments.
7. Ensure clean coordinate mapping so elements are spread out logically, facing each other in realistic frontlines (e.g. Red forces attacking from East, Blue defending in the West).
    `;

    const userPrompt = `Generate a complete cinematic military tactical battle mapping for: "${prompt}". Provide elegant labels, strategic coordinates, animated army movements, arrows, explosions, and chronological phases.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          required: ['name', 'description', 'mapId', 'mapStyle', 'cinematicStyle', 'duration', 'elements', 'phases'],
          properties: {
            name: {
              type: Type.STRING,
              description: 'The historical battle or campaign name (bilingual: e.g. "معركة ستالينجراد | Battle of Stalingrad")'
            },
            description: {
              type: Type.STRING,
              description: 'A summary description of the military scenario (Arabic or bilingual)'
            },
            mapId: {
              type: Type.STRING,
              enum: ['world', 'europe', 'asia', 'africa', 'middle-east', 'americas'],
              description: 'The regional map to load for this scenario'
            },
            mapStyle: {
              type: Type.STRING,
              enum: ['minimal', 'satellite', 'terrain', 'dark', 'vintage', 'blueprint', 'thermal', 'night-vision'],
              description: 'Visual map theme style'
            },
            cinematicStyle: {
              type: Type.STRING,
              enum: ['none', 'hollywood', 'military', 'vintage', 'night-vision', 'thermal', 'blueprint', 'epic'],
              description: 'Cinematic camera filter / look overlay'
            },
            duration: {
              type: Type.INTEGER,
              description: 'Duration of the total battle video timeline in seconds (e.g. 30)'
            },
            elements: {
              type: Type.ARRAY,
              description: 'Military forces, labels, transparent flags, attack arrows, and visual effects',
              items: {
                type: Type.OBJECT,
                required: ['id', 'name', 'type', 'subType', 'label', 'color', 'size', 'x', 'y', 'startTime', 'endTime'],
                properties: {
                  id: { type: Type.STRING, description: 'Unique element ID (e.g. "tank_allied_1")' },
                  name: { type: Type.STRING, description: 'Brief internal descriptive name' },
                  type: { 
                    type: Type.STRING, 
                    enum: ['troop', 'vehicle', 'plane', 'navy', 'missile', 'effect', 'text', 'arrow', 'flag'] 
                  },
                  subType: { type: Type.STRING, description: 'e.g. "tank", "soldier", "fighter_jet", "explosion", "glass_flag", "attack_arrow"' },
                  label: { type: Type.STRING, description: 'User-facing text label (e.g. "الفرقة المدرعة الرابعة" or "Red Army")' },
                  color: { type: Type.STRING, description: 'Hex color (e.g. "#ef4444" for red team, "#3b82f6" for blue team, "#eab308" for yellow)' },
                  size: { type: Type.NUMBER, description: 'Scale multiplier, e.g. 1.2' },
                  x: { type: Type.NUMBER, description: 'Starting X coordinate as percentage (0-100)' },
                  y: { type: Type.NUMBER, description: 'Starting Y coordinate as percentage (0-100)' },
                  
                  // Arrow-specific
                  startX: { type: Type.NUMBER, description: 'Arrow launch X position percentage (0-100)' },
                  startY: { type: Type.NUMBER, description: 'Arrow launch Y position percentage (0-100)' },
                  endX: { type: Type.NUMBER, description: 'Arrow target X position percentage (0-100)' },
                  endY: { type: Type.NUMBER, description: 'Arrow target Y position percentage (0-100)' },
                  arrowType: { 
                    type: Type.STRING, 
                    enum: ['attack', 'retreat', 'naval', 'air'],
                    description: 'The design look of the strategic vector'
                  },
                  arrowStyle: {
                    type: Type.STRING,
                    enum: ['solid', 'dashed', 'dotted', 'curved']
                  },
                  
                  // Flag-specific
                  countryCode: { type: Type.STRING, description: 'ISO country code for the flag emoji/look' },
                  isGlass: { type: Type.BOOLEAN, description: 'Whether it is a beautiful glass translucent flag' },
                  
                  // Text-specific
                  fontSize: { type: Type.NUMBER },
                  glowColor: { type: Type.STRING },
                  
                  // Weapons & Combat specific
                  weaponType: { 
                    type: Type.STRING, 
                    description: 'The type of weapon to shoot: "cannon", "missile", "machine_gun", "sniper_rifle", "laser"'
                  },
                  weaponTargetX: { type: Type.NUMBER, description: 'The absolute X target coordinate percentage (0-100) for weapon impact' },
                  weaponTargetY: { type: Type.NUMBER, description: 'The absolute Y target coordinate percentage (0-100) for weapon impact' },
                  fireTimelineSec: { 
                    type: Type.ARRAY, 
                    items: { type: Type.INTEGER },
                    description: 'Chronological timeline seconds when this unit fires its weapon (e.g., [4, 12, 22])'
                  },

                  // Lifespan
                  startTime: { type: Type.INTEGER, description: 'Seconds when element becomes visible' },
                  endTime: { type: Type.INTEGER, description: 'Seconds when element disappears (should be up to duration)' },
                  
                  // Keyframe movements over time
                  keyframes: {
                    type: Type.ARRAY,
                    description: 'Movement vectors for animating forces along paths',
                    items: {
                      type: Type.OBJECT,
                      required: ['id', 'time', 'x', 'y', 'scale', 'rotation', 'opacity'],
                      properties: {
                        id: { type: Type.STRING },
                        time: { type: Type.NUMBER, description: 'Timestamp of keyframe in seconds' },
                        x: { type: Type.NUMBER, description: 'Target X position percentage (0-100)' },
                        y: { type: Type.NUMBER, description: 'Target Y position percentage (0-100)' },
                        scale: { type: Type.NUMBER, description: 'Scale at keyframe' },
                        rotation: { type: Type.NUMBER, description: 'Rotation in degrees' },
                        opacity: { type: Type.NUMBER, description: 'Opacity factor' }
                      }
                    }
                  }
                }
              }
            },
            phases: {
              type: Type.ARRAY,
              description: 'The historical timeline milestones (at least 3 phases)',
              items: {
                type: Type.OBJECT,
                required: ['id', 'titleAr', 'titleEn', 'time', 'descriptionAr', 'descriptionEn'],
                properties: {
                  id: { type: Type.STRING },
                  titleAr: { type: Type.STRING, description: 'Milestone name in Arabic' },
                  titleEn: { type: Type.STRING, description: 'Milestone name in English' },
                  time: { type: Type.NUMBER, description: 'Seconds when this phase is triggered on the timeline (e.g. 5)' },
                  descriptionAr: { type: Type.STRING, description: 'Detailed historical commentary in Arabic' },
                  descriptionEn: { type: Type.STRING, description: 'Detailed historical commentary in English' }
                }
              }
            }
          }
        }
      }
    });

    const parsedData = JSON.parse(response.text || '{}');
    return res.json(parsedData);

  } catch (error: any) {
    console.error('Error generating AI battle maps:', error);
    return res.status(500).json({ 
      error: error.message || 'An error occurred while generating the campaign scenario.' 
    });
  }
});

// Configure Vite middleware in development or static hosting in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WarMap Studio AI server is running on http://localhost:${PORT}`);
  });
}

startServer();

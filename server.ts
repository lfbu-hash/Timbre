import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Helper to safely initialize GoogleGenAI with telemetry headers
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// Procedural fallbacks in case the GEMINI_API_KEY is missing, ensuring a beautiful, robust experience
const FALLBACK_PRESETS: Record<string, {
  title: string;
  sensoryDescription: string;
  colors: { hex: string; name: string; description: string; contrastBadge: string }[];
  hardwareSpecs: { part: string; specification: string }[];
}> = {
  "ebony_draft": {
    title: "Ebony Draft Resonance",
    sensoryDescription: "A deep, dense, light-absorbing tone modeled on century-old Madagascar ebony wood. The low-end partials are massive, weighted, and stable, while the treble has an crystalline, glass-like sharpness that slowly decays.",
    colors: [
      { hex: "#2A1700", name: "From the 1924 Ebony Draft", description: "Deeply saturated dark umber of mineral-stained heartwood.", contrastBadge: "AAA" },
      { hex: "#472A00", name: "Resonant Heartwood", description: "Slightly warmer brown highlighting the dense grain of aged spruce/ebony joinery.", contrastBadge: "AAA" },
      { hex: "#C5831F", name: "Aged Varnish Glow", description: "The translucent bronze amber of multiple thin lacquered layers catching direct workshop light.", contrastBadge: "AA" },
      { hex: "#FFB95E", name: "Sunlight Spruce", description: "The pale golden glow of seasoned Alpine spruce, aged naturally under late afternoon workshop rays.", contrastBadge: "AAA" },
      { hex: "#FFDDB7", name: "Pale Rosin Dust", description: "A powdery, cream-colored bone tone representing the residue left by a hard horsehair bow.", contrastBadge: "AAA" }
    ],
    hardwareSpecs: [
      { part: "Soundboard Wood", specification: "Acoustically matched AAA Sitka Spruce, dried and sound-aged for 25 years." },
      { part: "Ribs & Bracing", specification: "Split-wood European Spruce bracings with scalloped hand-carved fan layout." },
      { part: "Lacquering Technique", specification: "Traditional French Polish French varnish applied in 15 ultra-thin layers with natural pumice micro-abrasives." },
      { part: "String Setup", specification: "Custom hand-wound bronze strings with low-frequency high-tension cores." }
    ]
  },
  "cedar_echo": {
    title: "Cedar Echo Resonance",
    sensoryDescription: "Warm, soft, and highly immediate. The acoustic shadow of a western red cedar top. High frequencies are mellowed out, giving a smoky, intimate singer-songwriter cabinet tone that instantly projects.",
    colors: [
      { hex: "#3A211D", name: "Volcanic Red Cedar", description: "Stained heartwood showing reddish hue under dry workshop oil.", contrastBadge: "AAA" },
      { hex: "#5C3D2E", name: "Toasted Chestnut", description: "Intermediate warmth that absorbs ambient light and diffuse sound.", contrastBadge: "AAA" },
      { hex: "#A8704D", name: "Sienna Amber", description: "Golden cinnabar tone that emphasizes physical volume and rich hand finish.", contrastBadge: "AA" },
      { hex: "#D6A06B", name: "Vibrating Nickel", description: "Semi-muted brass and nickel shine resembling seasoned frets and keys.", contrastBadge: "AAA" },
      { hex: "#F3DCB3", name: "Parchment Spruce", description: "Soft cream with pinkish undertones representing natural untreated soundboard edges.", contrastBadge: "AAA" }
    ],
    hardwareSpecs: [
      { part: "Soundboard Wood", specification: "Western Red Cedar (Thuja plicata) with tight grain spacing (22 lines per inch)." },
      { part: "Binding Material", specification: "Curly Maple bindings accented by dark mahogany purfling lines." },
      { part: "Tailpiece & Pegs", specification: "African Snakewood tuning pegs carved with traditional vintage slot-head style." },
      { part: "Varnish Formula", specification: "Hydrocarbon-free Copal & Amber seed oil varnish formulation." }
    ]
  },
  "brass_core": {
    title: "Brass Core Resonance",
    sensoryDescription: "Bright, metallic, and sharp with an incredibly long sustain sequence. The sound is full of complex mid-range frequencies, reminiscent of brass tuning pegs, steel strings, and resonance cavities bouncing sound against hard polished maple.",
    colors: [
      { hex: "#1F1D1A", name: "Oxidized Cast Iron", description: "Heavy industrial black acting as the anchor point of acoustic stability.", contrastBadge: "AAA" },
      { hex: "#453D32", name: "Smoky Antique Brass", description: "Muted golden-brown with metallic undertones modeling machine gears.", contrastBadge: "AAA" },
      { hex: "#9E7B45", name: "Polished Ore Glow", description: "Warm, reflective brass tone reflecting physical knobs and plates.", contrastBadge: "AA" },
      { hex: "#D4A35C", name: "Solfège Golden Gilt", description: "Vibrant yellow-gold capturing the high tension of wire and chime.", contrastBadge: "AAA" },
      { hex: "#F9E4B7", name: "Melted Rosin Amber", description: "Glistening pale beeswax yellow, highly translucent and smooth.", contrastBadge: "AAA" }
    ],
    hardwareSpecs: [
      { part: "Back & Sides", specification: "Hard Rock Sugar Maple (Acer saccharum) with tight horizontal wild flame patterning." },
      { part: "Bridge Plate", specification: "Solid brass insert coupled directly to a hand-split Ebony block." },
      { part: "Machine Heads", specification: "Custom hand-polished solid brass gear tuners with 18:1 precision gear ratio." },
      { part: "Fretwire Alloy", specification: "Evo Gold copper-alloy extra-hard frets for bright percussive attacks." }
    ]
  },
  "mahogany_grain": {
    title: "Mahogany Grain Resonance",
    sensoryDescription: "Punchy, balanced, and dry. Emphasizes fundamental frequencies without complex overtone clutter. Perfect for blues and folk, highlighting the warm mid-range woody growl of Honduras Mahogany.",
    colors: [
      { hex: "#231812", name: "Burnt Toasted Coffee", description: "The exceptionally dark pore-filler tone used on raw mahogany backwood.", contrastBadge: "AAA" },
      { hex: "#4A291A", name: "Honduran Cinnamon", description: "Rich, reddish brown with active copper-bronze chatoyancy.", contrastBadge: "AAA" },
      { hex: "#854C28", name: "Varnish Sienna Honey", description: "Semi-sweet deep amber capturing the warmth of natural resin glues.", contrastBadge: "AA" },
      { hex: "#BD814E", name: "Cinnamon dust", description: "A dry woody tan mirroring the interior structural kerfing and lining wood.", contrastBadge: "AAA" },
      { hex: "#E9C093", name: "Fresh Wood Shaving", description: "Extremely pale mahogany shavings under warm incandescent workspace bulbs.", contrastBadge: "AAA" }
    ],
    hardwareSpecs: [
      { part: "Back & Sides", specification: "Genuine Old-Growth Honduran Mahogany (Swietenia macrophylla) from managed reserves." },
      { part: "Neck Construction", specification: "One-piece mahogany neck with dual-action steel truss rod and ebony reinforcements." },
      { part: "Saddle & Nut", specification: "Unbleached fossilized mammoth ivory for efficient resonance transition." },
      { part: "Fretboard Wood", specification: "Dense East Indian Rosewood (Dalbergia latifolia), high oil content, smooth satin finish." }
    ]
  }
};

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middlewares
  app.use(express.json());

  // API Route to call the Gemini API on the server
  app.post("/api/tune", async (req, res) => {
    try {
      const { prompt, temperature, density, epoch } = req.body;

      if (!prompt || typeof prompt !== "string") {
        return res.status(400).json({ error: "Sensory description prompt is required." });
      }

      const client = getGeminiClient();

      if (!client) {
        // Safe procedural fallback if no key is supplied
        const queryLower = prompt.toLowerCase();
        let fallbackKey = "ebony_draft";
        
        if (queryLower.includes("cedar") || queryLower.includes("warm") || queryLower.includes("soft")) {
          fallbackKey = "cedar_echo";
        } else if (queryLower.includes("brass") || queryLower.includes("metal") || queryLower.includes("wire") || queryLower.includes("bright")) {
          fallbackKey = "brass_core";
        } else if (queryLower.includes("mahogany") || queryLower.includes("blues") || queryLower.includes("wood") || queryLower.includes("dry")) {
          fallbackKey = "mahogany_grain";
        }

        // Adjust slightly based on tuning pegs as a magical touch
        const originalPreset = FALLBACK_PRESETS[fallbackKey];
        // Create copies of colors with adjusted hexes slightly for organic simulation
        const adjustedColors = originalPreset.colors.map((c, idx) => {
          // Adjust hex slightly based on temperature or density values
          let hex = c.hex;
          try {
            let r = parseInt(hex.substring(1, 3), 16);
            let g = parseInt(hex.substring(3, 5), 16);
            let b = parseInt(hex.substring(5, 7), 16);
            
            // Temperature increases warmth (reds), density darkens, epoch shifts tint
            r = Math.min(255, Math.max(0, Math.round(r + (temperature - 0.5) * 20)));
            g = Math.min(255, Math.max(0, Math.round(g + (epoch - 0.5) * 15)));
            b = Math.min(255, Math.max(0, Math.round(b - (density - 0.5) * 30)));
            
            hex = `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`.toUpperCase();
          } catch (_) {
            // Keep original hex if any parse fail
          }
          return { ...c, hex };
        });

        return res.json({
          source: "procedural_engine",
          title: originalPreset.title,
          sensoryDescription: `${originalPreset.sensoryDescription} [Generated procedurally based on user environment parameters: Temp ${Math.round(temperature * 100)}%, Density ${Math.round(density * 100)}%, Epoch ${Math.round(epoch * 100)}%]`,
          colors: adjustedColors,
          hardwareSpecs: originalPreset.hardwareSpecs,
          notice: "Using the luthier design engine fallback. Configure standard GEMINI_API_KEY in Secrets for real generative translation."
        });
      }

      // If we have a Gemini Client, query gemini-3.5-flash with a structured strict schema
      const luthierPrompt = `You are an artisan master luthier and sensory acoustician.
The user has described the resonance they want to achieve for their custom instrument:
"${prompt}"

Tuning parameters provided by the luthier:
- Carbon/Wood Temperature: ${temperature} (0.0 means cold/metallic, 1.0 means warm/saturated)
- Sensory Density: ${density} (0.0 means hollow/light, 1.0 means dense/heavy)
- Historical Epoch: ${epoch} (0.0 means futuristic/synthetic, 1.0 means ancient/vintage)

Generate a highly specific visual acoustic palette of 5 distinct colors. For each color, provide:
1. A valid 6-character hex color code (e.g. #FFB95E) representing the tone. Use colors inspired by high-end wood grain, shellacs, varnishes, copper wire, aged ivory, oxides, paper patina, or rosin.
2. A beautiful, romantic, technical name (e.g., "Aged French Polish", "Rosin Dust", "1924 Ebony Core").
3. A sensory explanation of what wood, metal, or workshop element this color represents.
4. An accessibility contrast rating ("AAA", "AA", or "A") evaluated when layered on a dark charcoal (#131311) canvas.

Also provide:
- A title capturing the sonic character.
- A beautiful, rich 2-3 sentence narrative describing the environmental acoustics and resonant frequency profiles of this instrument.
- 4 customized mechanical hardware specifications (e.g. soundboard wood type, binding style, varnish mix, string core formulation) matching the sound.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: luthierPrompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "A high-end artisan title for the resonance profile" },
              sensoryDescription: { type: Type.STRING, description: "Sensory luthier narrative about the instrument's sound profile" },
              colors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    hex: { type: Type.STRING, description: "A valid hexadecimal string beginning with '#' (e.g. #D4A352)" },
                    name: { type: Type.STRING, description: "A romantic and technical name for the color" },
                    description: { type: Type.STRING, description: "Detailed sensory explanation of the wood, material or process modeled by this color" },
                    contrastBadge: { type: Type.STRING, description: "The contrast recommendation for dark backdrop reading, e.g. 'AA' or 'AAA'" }
                  },
                  required: ["hex", "name", "description", "contrastBadge"]
                }
              },
              hardwareSpecs: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    part: { type: Type.STRING, description: "Name of the part, e.g. Soundboard Spruce, Rosin Type, Backwood Timber" },
                    specification: { type: Type.STRING, description: "Artisanal detail or grain selection specifications" }
                  },
                  required: ["part", "specification"]
                }
              }
            },
            required: ["title", "sensoryDescription", "colors", "hardwareSpecs"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response from Gemini API");
      }

      const parsedJSON = JSON.parse(responseText);
      return res.json({
        source: "gemini_api",
        title: parsedJSON.title,
        sensoryDescription: parsedJSON.sensoryDescription,
        colors: parsedJSON.colors,
        hardwareSpecs: parsedJSON.hardwareSpecs
      });

    } catch (error: any) {
      console.error("Error in api/tune endpoint:", error);
      res.status(500).json({ error: error?.message || "Internal Luthier Engine Error." });
    }
  });

  // Setup Vite Dev server as a middleware, or serve built assets in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production asset serving
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Luthier workbench server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

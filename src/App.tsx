import React, { useState, useEffect, useRef } from "react";
import { 
  RotateCw, 
  Trash2, 
  Plus, 
  TrendingUp, 
  Layers, 
  HelpCircle, 
  Activity, 
  Copy, 
  Save, 
  Download, 
  Sparkles, 
  Sliders, 
  Volume2, 
  VolumeX, 
  Maximize2,
  FileCheck2,
  CheckCircle2,
  Info
} from "lucide-react";

interface ColorLayer {
  hex: string;
  name: string;
  description: string;
  contrastBadge: string;
}

interface HardwareSpec {
  part: string;
  specification: string;
}

interface TunerPreset {
  id: string;
  title: string;
  isCustom?: boolean;
  sensoryDescription: string;
  temperature: number;
  density: number;
  epoch: number;
  colors: ColorLayer[];
  hardwareSpecs: HardwareSpec[];
}

const INITIAL_PRESETS: TunerPreset[] = [
  {
    id: "ebony_draft",
    title: "Ebony Draft Resonance",
    sensoryDescription: "A deep, dense, light-absorbing tone modeled on century-old Madagascar ebony wood. The low-end partials are massive, weighted, and stable, while the treble has an crystalline, glass-like sharpness that slowly decays.",
    temperature: 0.25,
    density: 0.90,
    epoch: 0.50,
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
      { part: "Lacquering Technique", specification: "Traditional French Polish varnish applied in 15 ultra-thin layers with natural pumice micro-abrasives." },
      { part: "String Setup", specification: "Custom hand-wound bronze strings with low-frequency high-tension cores." }
    ]
  },
  {
    id: "cedar_echo",
    title: "Cedar Echo Resonance",
    sensoryDescription: "Warm, soft, and highly immediate. The acoustic shadow of a western red cedar top. High frequencies are mellowed out, giving a smoky, intimate singer-songwriter cabinet tone that instantly projects.",
    temperature: 0.80,
    density: 0.35,
    epoch: 0.65,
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
  {
    id: "brass_core",
    title: "Brass Core Resonance",
    sensoryDescription: "Bright, metallic, and sharp with an incredibly long sustain sequence. The sound is full of complex mid-range frequencies, reminiscent of brass tuning pegs, steel strings, and resonance cavities bouncing sound against hard polished maple.",
    temperature: 0.15,
    density: 0.75,
    epoch: 0.30,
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
  {
    id: "mahogany_grain",
    title: "Mahogany Grain Resonance",
    sensoryDescription: "Punchy, balanced, and dry. Emphasizes fundamental frequencies without complex overtone clutter. Perfect for blues and folk, highlighting the warm mid-range woody growl of Honduras Mahogany.",
    temperature: 0.70,
    density: 0.55,
    epoch: 0.85,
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
];

export default function App() {
  const [presets, setPresets] = useState<TunerPreset[]>(() => {
    try {
      const saved = localStorage.getItem("timbre_workbench_presets");
      return saved ? JSON.parse(saved) : INITIAL_PRESETS;
    } catch (_) {
      return INITIAL_PRESETS;
    }
  });

  const [activePresetId, setActivePresetId] = useState<string>("ebony_draft");

  // Get active preset parameters
  const activePreset = presets.find(p => p.id === activePresetId) || presets[0];

  const [sensoryPrompt, setSensoryPrompt] = useState(activePreset.sensoryDescription);
  const [tempVal, setTempVal] = useState(activePreset.temperature);
  const [densityVal, setDensityVal] = useState(activePreset.density);
  const [epochVal, setEpochVal] = useState(activePreset.epoch);
  
  // Real-time custom color tuning overlay states
  const [customColors, setCustomColors] = useState<ColorLayer[]>(activePreset.colors);
  const [tuningSpecs, setTuningSpecs] = useState<HardwareSpec[]>(activePreset.hardwareSpecs);
  const [isTuning, setIsTuning] = useState(false);
  const [apiNotice, setApiNotice] = useState<string>("");
  const [selectedColorIndex, setSelectedColorIndex] = useState<number | null>(null);
  
  // New draft popup state
  const [showDraftForm, setShowDraftForm] = useState(false);
  const [newDraftTitle, setNewDraftTitle] = useState("");
  const [newDraftPrompt, setNewDraftPrompt] = useState("");

  // Physical specs popup state
  const [selectedSpec, setSelectedSpec] = useState<HardwareSpec | null>(null);

  // Audio configuration state
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pluckPulse, setPluckPulse] = useState<number | null>(null);

  // Sync state whenever active preset changes
  useEffect(() => {
    setSensoryPrompt(activePreset.sensoryDescription);
    setTempVal(activePreset.temperature);
    setDensityVal(activePreset.density);
    setEpochVal(activePreset.epoch);
    setCustomColors(activePreset.colors);
    setTuningSpecs(activePreset.hardwareSpecs);
    setSelectedColorIndex(null);
  }, [activePresetId, activePreset]);

  // Persist presets to local storage
  const savePresets = (updatedPresets: TunerPreset[]) => {
    setPresets(updatedPresets);
    try {
      localStorage.setItem("timbre_workbench_presets", JSON.stringify(updatedPresets));
    } catch (_) {}
  };

  // Sound Synth plucker utilizing Web Audio API
  const pluckString = (frequencyOffset: number = 0, volumeScale: number = 1.0) => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // Calculate active base frequency from PEG parameters
      // Default standard concert A is 440 Hz. But high density drops pitch, cold temp brightens pitch.
      const baseHz = 220 + (1.0 - densityVal) * 320 + (tempVal - 0.5) * 80 + frequencyOffset; 
      
      // Node oscillators to create a woody, double-reed / physical string resonance
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gainNode = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      // Triangle for warm woody fundamental, Sawtooth at ultra-low gain for the brass fret rasp
      osc1.type = "triangle";
      osc1.frequency.setValueAtTime(baseHz, ctx.currentTime);
      osc2.type = "sawtooth";
      osc2.frequency.setValueAtTime(baseHz * 2.02, ctx.currentTime); // Slight detune of harmonic

      // Filter settings based on temperature & epoch parameters
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800 + (tempVal * 2000), ctx.currentTime);
      filter.Q.setValueAtTime(2 - (epochVal * 1.5), ctx.currentTime); // higher resonance on futuristic models

      // Tension ADSR Envelope parameter calculated directly from PEG tuning
      const maxGain = 0.4 * volumeScale;
      const decayTime = 1.5 + (densityVal * 4.5) + (tempVal * 1.5); // long sustain on heavy damp woods

      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.gain.linearRampToValueAtTime(maxGain, ctx.currentTime + 0.08); // string pluck ramp
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + decayTime);

      // Connections
      osc1.connect(filter);
      osc2.connect(filter);
      
      // Scale second oscillator heavily based on cold epoch (futuristic wire steel)
      const osc2Gain = ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.04 * (1.0 - tempVal) * (1.0 - epochVal), ctx.currentTime);
      osc2.connect(osc2Gain);
      osc2Gain.connect(filter);

      filter.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Play
      osc1.start();
      osc2.start();

      osc1.stop(ctx.currentTime + decayTime);
      osc2.stop(ctx.currentTime + decayTime);

      // UI pluck feedback indicator
      setPluckPulse(frequencyOffset);
      setTimeout(() => {
        setPluckPulse(null);
      }, 300);

    } catch (e) {
      console.warn("Audio Context blocked or unsupported:", e);
    }
  };

  // Form submit query connecting to real-time Cloud Run server (/api/tune)
  const handleAcousticTune = async () => {
    setIsTuning(true);
    setApiNotice("");
    try {
      // Perform a 15-frame acoustic vibration simulation visually
      pluckString(0, 1.5);
      pluckString(60, 1.2);

      const response = await fetch("/api/tune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: sensoryPrompt,
          temperature: tempVal,
          density: densityVal,
          epoch: epochVal
        })
      });

      if (!response.ok) {
        throw new Error(`Engine returned status ${response.status}`);
      }

      const data = await response.json();
      
      // Parse beautiful result directly into our visual workbench
      const updatedPresets = presets.map(p => {
        if (p.id === activePresetId) {
          return {
            ...p,
            title: data.title || `${p.title} Tweak`,
            sensoryDescription: data.sensoryDescription || sensoryPrompt,
            temperature: tempVal,
            density: densityVal,
            epoch: epochVal,
            colors: data.colors && data.colors.length === 5 ? data.colors : p.colors,
            hardwareSpecs: data.hardwareSpecs && data.hardwareSpecs.length > 0 ? data.hardwareSpecs : p.hardwareSpecs
          };
        }
        return p;
      });

      if (data.notice) {
        setApiNotice(data.notice);
      }

      savePresets(updatedPresets);

    } catch (err: any) {
      console.error(err);
      // Beautiful notice system informing user of network fallback
      setApiNotice(`Connecting to raw simulation... [Acoustic physics compiled without full API server]`);
      
      // Keep state but procedurally mix warm/vibrant colors using HSL mapping
      const colorsCalculated = activePreset.colors.map((c, i) => {
        let newHex = c.hex;
        try {
          // Compute brilliant colors based on sliders dynamically!
          let h = Math.round(280 + (tempVal * 120) + (i * 35)) % 360; // Fuchsia/Cyan/Amber rotation
          let s = Math.round(75 + (densityVal * 25));
          let l = Math.round(25 + (epochVal * 55));
          newHex = hslToHex(h, s, l);
        } catch (_) {}
        return {
          ...c,
          hex: newHex,
          name: `${c.name} [Recalibrated]`,
          description: `${c.description} (Altered live by Peg Tension values.)`
        };
      });

      const updatedPresets = presets.map(p => {
        if (p.id === activePresetId) {
          return {
            ...p,
            temperature: tempVal,
            density: densityVal,
            epoch: epochVal,
            colors: colorsCalculated
          };
        }
        return p;
      });
      savePresets(updatedPresets);

    } finally {
      setIsTuning(false);
      // Play high harmonic chord signaling successful calibration
      setTimeout(() => {
        pluckString(220, 1.0);
        pluckString(440, 0.7);
      }, 500);
    }
  };

  // Convert HSL back to beautiful Hex
  function hslToHex(h: number, s: number, l: number) {
    l /= 100;
    const a = (s * Math.min(l, 1 - l)) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, "0");
    };
    return `#${f(0)}${f(8)}${f(4)}`.toUpperCase();
  }

  // Create new draft preset
  const handleCreateDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDraftTitle.trim()) return;

    const newId = `custom_${Date.now()}`;
    const newDraft: TunerPreset = {
      id: newId,
      title: newDraftTitle,
      isCustom: true,
      sensoryDescription: newDraftPrompt || "A bright copper plate echoing in a high-voltage vault...",
      temperature: tempVal,
      density: densityVal,
      epoch: epochVal,
      colors: [
        { hex: "#d946ef", name: "Custom Primary Varnish", description: "Bright fuchsia dye layered on the grain matrix.", contrastBadge: "AAA" },
        { hex: "#22d3ee", name: "Custom Fiber Strand", description: "Glowing cyan composite mapping structural tension.", contrastBadge: "AAA" },
        { hex: "#3b82f6", name: "Custom Cobalt Polish", description: "Deep sky blue mineral residue left after polishing.", contrastBadge: "AAA" },
        { hex: "#e2e8f0", name: "Bone Rosin", description: "Pure bleached white representing raw organic contact pegs.", contrastBadge: "AAA" },
        { hex: "#0f172a", name: "Slate Bed", description: "Ultra-dark grounding dye modeled on pure mountain slate.", contrastBadge: "AA" }
      ],
      hardwareSpecs: [
        { part: "Soundboard Wood", specification: "Acoustically selected premium raw fiber composite with carbon honeycomb structures." },
        { part: "Luthier Hardware", specification: "Hand-polished fuchsia anodized aircraft aluminum tuning keys." },
        { part: "Tuning Tension", specification: "Medium high-tension stainless flatwound custom strings." },
        { part: "Resonator Chamber", specification: "Sealed acoustic chamber laced with cedar oil and gold copper shielding." }
      ]
    };

    const updated = [...presets, newDraft];
    savePresets(updated);
    setActivePresetId(newId);
    setShowDraftForm(false);
    setNewDraftTitle("");
    setNewDraftPrompt("");

    // Pluck high-pitched tone of celebration
    pluckString(500, 1.2);
  };

  // Delete draft preset
  const handleDeleteDraft = (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    if (presets.length <= 1) return; // Prevent deleting the last preset
    const updated = presets.filter(p => p.id !== id);
    savePresets(updated);
    if (activePresetId === id) {
      setActivePresetId(updated[0].id);
    }
  };

  // Reset all presets to default workshop values
  const handleResetPresets = () => {
    if (window.confirm("Restore factory default wood layers? This will clear all custom formulas.")) {
      savePresets(INITIAL_PRESETS);
      setActivePresetId("ebony_draft");
      pluckString(-100, 1.0);
    }
  };

  // Direct copy color hex to clipboard
  const copyHex = (hex: string) => {
    navigator.clipboard.writeText(hex);
    alert(`Copied high-contrast color code: ${hex}`);
  };

  // Tweak live color hex inside state
  const updateActiveColorHex = (index: number, newHex: string) => {
    const updatedColors = [...customColors];
    updatedColors[index] = {
      ...updatedColors[index],
      hex: newHex
    };
    setCustomColors(updatedColors);

    // Save back to active presets array
    const updatedPresets = presets.map(p => {
      if (p.id === activePresetId) {
        return { ...p, colors: updatedColors };
      }
      return p;
    });
    savePresets(updatedPresets);
  };

  // Export current draft formula to local disk
  const exportDraftFormula = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activePreset, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `timbre_${activePreset.id}_tuning.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Interactive UI stats calculation
  const calculatedSustain = (3.5 + (densityVal * 8.2) + (tempVal * 2.1)).toFixed(1);
  const soundPressureDB = (82 + (densityVal * 15) - (epochVal * 8)).toFixed(0);
  const moistureRation = (12.4 - (tempVal * 8.2)).toFixed(1);

  return (
    <div id="timbre_app_container" className="bg-background text-on-surface font-sans wood-grain min-h-screen flex flex-col overflow-x-hidden selection:bg-secondary/3 w-full relative">
      {/* Patina noise texture overlaid on entire container */}
      <div className="patina-noise fixed inset-0 pointer-events-none z-10" />

      {/* Dynamic Glowing Ambient backdrop that pulsates based on active parameters and tune state */}
      <div 
        className="glowing-backdrop absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-secondary/5 via-primary/5 to-cyan-400/5 rounded-full blur-[140px] pointer-events-none z-0"
        style={{
          opacity: isTuning ? 0.9 : 0.45,
          background: `radial-gradient(circle, rgba(${tempVal * 255}, 70, ${epochVal * 255}, 0.08) 0%, rgba(217, 70, 239, 0.03) 70%)`
        }}
      />

      {/* TopNavBar */}
      <header id="timbre_header" className="w-full sticky top-0 bg-slate-950/80 backdrop-blur border-b border-outline-variant z-50">
        <div className="flex justify-between items-center px-6 md:px-12 py-5 max-w-[1440px] mx-auto w-full">
          {/* Logo & Brand */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-tr from-secondary to-primary rounded-xl flex items-center justify-center shadow-lg vibrate-on-hover cursor-pointer" onClick={() => pluckString(0, 1.3)}>
              <span className="material-symbols-outlined text-[24px] text-on-primary font-bold">music_note</span>
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl font-black italic tracking-tighter uppercase text-primary">TIMBRE</span>
                <span className="text-[10px] font-mono tracking-widest text-[#22d3ee] px-2 py-0.5 rounded bg-cyan-950/40 border border-cyan-800/40 uppercase">Digital Luthier HUD</span>
              </div>
              <p className="text-[11px] text-on-surface-variant font-mono uppercase tracking-widest leading-none mt-1">Acoustic Craft HUD</p>
            </div>
          </div>

          <div className="flex gap-8 items-center">
            {/* Quick stats on navigation */}
            <div className="hidden lg:flex items-center gap-6 text-xs font-mono text-on-surface-variant">
              <div className="flex items-center gap-2 border-r border-outline-variant/60 pr-4">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                <span>SPECTRAL DECAY: <span className="text-primary font-bold">{calculatedSustain}s</span></span>
              </div>
              <div className="flex items-center gap-2 border-r border-outline-variant/60 pr-4">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                <span>MOISTURE LEVEL: <span className="text-secondary font-bold">{moistureRation}%</span></span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#fbbf24] animate-pulse"></span>
                <span>PRESSURE: <span className="text-[#fbbf24] font-bold">{soundPressureDB}dB</span></span>
              </div>
            </div>

            {/* Header utilities */}
            <div className="flex gap-4 items-center">
              <button 
                onClick={() => setSoundEnabled(!soundEnabled)} 
                title={soundEnabled ? "Mute synth" : "Enable acoustic plucker"}
                className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-all ${
                  soundEnabled 
                    ? "bg-slate-800/80 text-primary border-cyan-500/40 hover:bg-slate-700" 
                    : "bg-slate-900/60 text-on-surface-variant border-outline-variant hover:bg-slate-800"
                }`}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>
              
              <button onClick={handleResetPresets} title="Restore settings" className="text-on-surface-variant hover:text-secondary hover:rotate-45 transition-all p-1.5 rounded-md border border-outline-variant bg-slate-900/40">
                <RotateCw className="w-4 h-4SB" size={18} />
              </button>

              {/* Luthier profile picture with dynamic bio tooltip */}
              <div className="group relative w-10 h-10 rounded-full border-2 border-secondary overflow-hidden shrink-0 cursor-pointer">
                <img 
                  alt="Luthier Profile" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBmomHKwkVsqtNbJuK-RHwRT4GG10lBZauNtY2NkqAHDfB6jBGSQqgscpjl_QX8ihukip4bKOyQkjLwNyyxC_g32k_OysX4kVy7c6QymP5hxdhV8Qi9JBovi5DnD2FdasCkdWzqMLfdjuchwSNDn-7n_-kDsTGgC3q6xymoF0M0oEw_naefVDUnBKR5JS5_K4L-pjytQ8HrFSK50DclXzW6oCQxlsUgN2UMgF_unY-d1HdGbL88yJ4IJwp4Yac1h_Lr7KXETvyq0dfP"
                />
                
                {/* Luthier bio hovering drawer overlay */}
                <div className="absolute right-0 top-12 w-64 p-4 bg-slate-950/95 border border-secondary rounded-xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 shadow-2xl z-50">
                  <span className="font-mono text-[9px] text-secondary tracking-widest font-black block mb-1">MASTER LUTHIER</span>
                  <p className="font-serif text-sm text-primary italic mb-2">Aurelio Vance</p>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    "Every block of spruce has a dormant cadence. Translate your mental atmosphere into physical varnish and tension parameters. Pluck the cyber strands below to hear real harmonics sync with state algorithms."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Responsive Grid Layout */}
      <main id="timbre_main" className="flex-1 max-w-[1440px] mx-auto w-full px-4 md:px-8 py-8 grid grid-cols-1 xl:grid-cols-12 gap-8 relative z-20">
        
        {/* Left Aside Sidebar: Patina Layers and saved formulas */}
        <aside className="xl:col-span-3 bg-slate-950/70 border-2 border-outline-variant rounded-[2rem] p-6 flex flex-col gap-6 backdrop-blur shadow-xl relative overflow-hidden">
          <div className="patina-noise absolute inset-0 rounded-[2rem]" />
          
          <div className="flex justify-between items-start border-b border-outline-variant pb-4 relative z-10">
            <div>
              <span className="font-mono text-[10px] text-secondary tracking-widest font-bold uppercase block">GRAIN MATRIX</span>
              <h2 className="font-serif text-lg text-primary tracking-tight">Patina Layers</h2>
              <p className="text-xs text-on-surface-variant font-mono opacity-80 mt-0.5">Physical Draft Formulations</p>
            </div>
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 border border-cyan-200 animate-pulse shadow-[0_0_10px_#22d3ee]"></span>
          </div>

          {/* List of drafts */}
          <div className="flex flex-col gap-2.5 overflow-y-auto max-h-[350px] xl:max-h-[420px] custom-scrollbar pr-1 relative z-10">
            {presets.map((preset) => {
              const isActive = preset.id === activePresetId;
              return (
                <button
                  key={preset.id}
                  onClick={() => setActivePresetId(preset.id)}
                  className={`w-full text-left rounded-xl p-3.5 border transition-all flex items-center justify-between group ${
                    isActive
                      ? "bg-gradient-to-r from-slate-900 via-secondary-container/20 to-slate-900 text-on-surface border-[#d946ef] shadow-lg shadow-[#d946ef]/5"
                      : "bg-slate-900/40 text-on-surface-variant border-outline-variant/60 hover:bg-slate-900/80 hover:text-on-surface"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Layers className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-secondary scale-110 rotate-12" : "text-on-surface-variant"}`} />
                    <div className="flex flex-col overflow-hidden max-w-[150px] md:max-w-[200px]">
                      <span className={`text-xs font-mono font-bold tracking-tight uppercase truncate ${isActive ? "text-secondary-fixed" : "text-on-surface"}`}>
                        {preset.title}
                      </span>
                      <span className="text-[10px] text-on-surface-variant font-mono truncate">
                        T={preset.temperature.toFixed(2)} D={preset.density.toFixed(2)} E={preset.epoch.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  {/* Settings / Delete Actions for Custom Prests */}
                  <div className="flex items-center gap-1.5">
                    {preset.isCustom && (
                      <button
                        onClick={(e) => handleDeleteDraft(preset.id, e)}
                        title="Incinerate draft"
                        className="p-1 rounded text-on-surface-variant hover:text-red-400 hover:bg-red-950/30 transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <span className="material-symbols-outlined text-[16px] text-on-surface-variant/40 group-hover:text-secondary group-hover:translate-x-0.5 transition-all">chevron_right</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quick-action buttons: New Draft & Export */}
          <div className="mt-auto flex flex-col gap-4 pt-4 border-t border-outline-variant/80 relative z-10">
            <button
              onClick={() => setShowDraftForm(true)}
              className="w-full bg-gradient-to-r from-secondary-container via-secondary/80 to-[#fbbf24] hover:from-secondary hover:to-secondary-container text-on-secondary font-mono text-[11px] font-black uppercase tracking-widest py-3 px-4 rounded-xl flex items-center justify-center gap-2 transform active:scale-95 transition-all shadow-md shadow-fuchsia-950/20"
            >
              <Plus className="w-4 h-4 stroke-[3px]" />
              New Translation
            </button>

            <div className="flex gap-2 text-[10px] items-center justify-between text-on-surface-variant px-1">
              <button 
                onClick={exportDraftFormula} 
                className="flex items-center gap-1.5 hover:text-[#fbbf24] transition-all py-1 font-mono uppercase"
              >
                <Download className="w-3.5 h-3.5 text-secondary" /> Export JSON
              </button>
              <span className="text-outline-variant/60">|</span>
              <div className="flex items-center gap-1">
                <FileCheck2 className="w-3.5 h-3.5 text-cyan-400" />
                <span className="font-mono">SAVED TO DISK</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Center Panel (9 columns xl): Studio Worktop */}
        <section id="timbre_main_workspace" className="xl:col-span-9 flex flex-col gap-6 relative">
          
          {/* Main Atmosphere Centerpiece Card */}
          <div className="relative bg-gradient-to-br from-indigo-950/60 via-slate-900/90 to-slate-950/90 rounded-[2.5rem] p-6 md:p-8 border-2 border-[#334155] shadow-2xl overflow-hidden">
            <div className="absolute -inset-10 bg-secondary/5 blur-[120px] rounded-full opacity-60 glowing-backdrop z-0" />
            
            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start gap-4 mb-6">
              <div>
                <span className="inline-block px-3 py-1 bg-[#d946ef]/15 text-[#d946ef] rounded-full text-[10px] font-mono font-bold uppercase tracking-tighter mb-2 border border-[#d946ef]/30">
                  Resonance Interpreter v3.5
                </span>
                <h1 className="text-xl md:text-3xl font-serif font-black tracking-tight text-white italic">
                  Describe the resonance...
                </h1>
                <p className="text-xs text-on-surface-variant font-mono mt-0.5 max-w-xl">
                  Type emotional and environmental acoustics. Our sensory translation engine converts your raw prose into exact laboratory instrument specs.
                </p>
              </div>

              {/* API and sound engine status pill */}
              <div className="flex gap-3 text-xs font-mono shrink-0">
                <div className="px-3 py-1.5 bg-slate-950/60 border border-outline-variant/60 rounded-full flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${isTuning ? "bg-[#d946ef] animate-ping" : "bg-cyan-400"}`}></div>
                  <span className="uppercase text-[9px] tracking-widest text-[#22d3ee]">
                    {isTuning ? "Synthesizing frequency..." : "Listening to cadence..."}
                  </span>
                </div>
              </div>
            </div>

            {/* Custom Input area block */}
            <div className="relative z-10 mb-6">
              <textarea
                id="atmosphere-input"
                value={sensoryPrompt}
                onChange={(e) => setSensoryPrompt(e.target.value)}
                disabled={isTuning}
                className="w-full bg-slate-950/90 input-carved border-2 border-outline-variant/60 rounded-2xl p-4 md:p-6 font-serif text-[18px] md:text-[20px] text-white placeholder:text-outline/40 focus:outline-none focus:ring-2 focus:ring-[#d946ef]/30 min-h-[120px] max-h-[220px] transition-all"
                placeholder="Describe your acoustic atmosphere... (e.g., 'A dense birch wood barrel dripping with sweet pitch in an icy morning...')"
              />
            </div>

            {/* Prompt presets / suggestions */}
            <div className="relative z-10 flex flex-wrap gap-2 items-center mb-6">
              <span className="font-mono text-[9px] text-[#22d3ee] uppercase tracking-widest mr-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-orange-400" /> SUGGESTED ATMOSPHERES:
              </span>
              {[
                { label: "Dry Winter Cabin", text: "A cold winter morning in a dry cedar cabin, high-pitched metallic frets buzzing with crystalline rosin pine overtones." },
                { label: "Smoky Jazz Bar", text: "A smoky, late-night jazz lounge with thick, oil-rubbed dark mahogany backplate radiating deep, velvet low-end sustain." },
                { label: "High-Voltage Vault", text: "A futuristic electric cello chamber bouncing wire resonance on cold steel and titanium pegs with long electric sound decay." }
              ].map((sug, i) => (
                <button
                  key={i}
                  onClick={() => setSensoryPrompt(sug.text)}
                  className="bg-slate-900/80 hover:bg-slate-800 text-on-surface-variant text-[11px] rounded-lg px-2.5 py-1.5 border border-outline-variant/40 hover:text-white hover:border-[#22d3ee] transition-all font-sans cursor-pointer truncate max-w-[180px] md:max-w-xs"
                >
                  {sug.label}
                </button>
              ))}
            </div>

            {/* Core Action buttons and state indicator */}
            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-outline-variant/60">
              <div className="flex gap-2 items-center">
                <Sliders className="w-4 h-4 text-secondary" />
                <span className="font-mono text-xs text-on-surface-variant font-bold uppercase">
                  PEGS MOUNTED: <span className="text-secondary">TEMP {Math.round(tempVal*100)}%</span> | <span className="text-primary">DEN {Math.round(densityVal*100)}%</span> | <span className="text-[#fbbf24]">EPCR {Math.round(epochVal*100)}%</span>
                </span>
              </div>

              {/* THE BUTTON */}
              <button
                onClick={handleAcousticTune}
                disabled={isTuning}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-secondary via-secondary-container to-tertiary-container hover:scale-105 active:scale-95 text-on-secondary font-mono text-[12px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 shadow-xl flex items-center justify-center gap-2 hover:shadow-[#d946ef]/20 border border-secondary"
              >
                {isTuning ? (
                  <>
                    <RotateCw className="w-4 h-4 animate-spin text-white" />
                    Chamber Vibrating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 text-white" />
                    Synthesize Wavefront (TUNE)
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Dynamic feedback alerting state updates */}
          {apiNotice && (
            <div className="bg-slate-900/90 border border-[#fbbf24]/50 rounded-xl p-3 px-4 flex items-center gap-3 text-xs text-amber-200 font-mono">
              <Info className="w-4 h-4 shrink-0 text-[#fbbf24]" />
              <span>{apiNotice}</span>
            </div>
          )}

          {/* Interactive Wood Color Palette Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 w-full">
            {customColors.map((col, idx) => {
              const isSelected = selectedColorIndex === idx;
              return (
                <div 
                  key={idx} 
                  className={`group flex flex-col gap-2.5 transition-all duration-300 relative ${
                    isSelected ? "scale-102 z-10" : "hover:-translate-y-1"
                  }`}
                >
                  {/* The physically textured block represent grain coats */}
                  <div 
                    className="h-32 w-full rounded-2xl brass-bevel relative overflow-hidden transition-all duration-300 cursor-pointer shadow-lg"
                    style={{ backgroundColor: col.hex }}
                    onClick={() => {
                      setSelectedColorIndex(isSelected ? null : idx);
                      pluckString((idx + 1) * 80, 1.1);
                    }}
                  >
                    {/* Natural pulp/fibers paper overlay on varnishes */}
                    <div className="absolute inset-0 opacity-15 natural-paper-overlay blend-multiply" />
                    
                    {/* Glossy radial varnish highlighting */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/10" />

                    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center bg-black/40 backdrop-blur px-2 py-1 rounded-md text-[10px] font-mono">
                      <span>Layer {idx+1}</span>
                      <span className="opacity-90">{col.hex}</span>
                    </div>

                    {/* Vibration pulse visually on click */}
                    {pluckPulse !== null && (
                      <div className="absolute inset-0 border-2 border-white/60 animate-ping rounded-2xl pointer-events-none" />
                    )}
                  </div>

                  {/* Core descriptive text and metadata info box */}
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-outline-variant/60 relative">
                    <div className="flex justify-between items-center mb-1 bg-slate-950/40 p-1.5 rounded">
                      <span className="font-mono text-[11px] font-bold text-secondary">{col.hex}</span>
                      
                      {/* Active WCAG Tension Seal Contrast stamp (AAA/AA rating) */}
                      <div 
                        title="Contrast calibrated for midnight viewing"
                        className="flex items-center gap-0.5 bg-cyan-950/60 px-1.5 py-0.5 rounded border border-cyan-800/40 text-[9px] font-bold font-mono text-[#22d3ee] tracking-tight shrink-0"
                      >
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        <span>{col.contrastBadge || "AAA"}</span>
                      </div>
                    </div>

                    <h4 className="font-mono text-[11px] font-bold text-primary tracking-tight truncate uppercase my-1" title={col.name}>
                      {col.name}
                    </h4>
                    
                    <p className="font-sans text-[11px] text-on-surface-variant leading-tight h-8 overflow-y-auto no-scrollbar">
                      {col.description}
                    </p>

                    {/* Hex tuning overlay for accessibility customization */}
                    <button 
                      onClick={() => setSelectedColorIndex(isSelected ? null : idx)}
                      className="mt-2 w-full text-center font-mono text-[9px] text-[#22d3ee] hover:text-white uppercase tracking-widest bg-slate-950/60 p-1 rounded hover:bg-cyan-900/30 transition-all cursor-pointer"
                    >
                      {isSelected ? "Secure Peg" : "Fine-Tune Varnish"}
                    </button>
                  </div>

                  {/* Inline Color tuning editor drawer block */}
                  {isSelected && (
                    <div className="absolute top-[105%] left-0 right-0 p-3 bg-slate-950 border-2 border-[#d946ef] rounded-xl shadow-2xl z-40 flex flex-col gap-2">
                      <p className="font-mono text-[9px] text-secondary uppercase font-bold text-center">Tuning Dye Hue</p>
                      <input 
                        type="color" 
                        value={col.hex} 
                        onChange={(e) => updateActiveColorHex(idx, e.target.value)}
                        className="w-full h-8 bg-slate-900 rounded cursor-pointer border-0"
                      />
                      <div className="grid grid-cols-2 gap-1.5 text-[9px] font-mono mt-1">
                        <button 
                          onClick={() => copyHex(col.hex)}
                          className="flex items-center justify-center gap-1 bg-slate-900 text-on-surface-variant p-1 rounded hover:text-white hover:bg-slate-800"
                        >
                          <Copy className="w-3 h-3" /> Copy Hex
                        </button>
                        <button 
                          onClick={() => setSelectedColorIndex(null)}
                          className="bg-[#d946ef] text-white p-1 rounded font-bold hover:bg-fuchsia-600"
                        >
                          Confirm
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              );
            })}
          </div>

          {/* Interactive Web Audio Strand Visualizer & Peg tuning bar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
            
            {/* Left: Waveform plucking harp visualizer */}
            <div className="lg:col-span-7 bg-slate-950/60 border-2 border-outline-variant rounded-3xl p-5 flex flex-col justify-between">
              
              <div className="flex justify-between items-center mb-3">
                <div>
                  <span className="font-mono text-[9px] text-secondary tracking-widest font-bold uppercase block">SOUND SYNTH</span>
                  <h3 className="font-serif text-[15px] font-bold text-primary">Interactive Vibration Strands</h3>
                </div>
                <div className="text-[10px] font-mono text-on-surface-variant bg-slate-900/60 border border-outline-variant/60 rounded px-2 py-0.5">
                  Hz Modifier: <span className="text-secondary font-bold">{(1.0 - densityVal).toFixed(2)}x</span>
                </div>
              </div>

              {/* The Pluckable Harmonic Strands - hover or click to synthesize audio */}
              <div className="relative h-44 bg-slate-950 rounded-2xl border border-outline-variant/60 overflow-hidden flex flex-col justify-around px-4 py-3 group">
                <div className="absolute inset-0 bg-gradient-to-b from-blue-950/20 via-transparent to-purple-950/10 pointer-events-none" />
                
                {/* Visual String wires */}
                {[
                  { name: "C1 Fundamental", freq: 0, color: "from-[#22d3ee] to-[#d946ef]" },
                  { name: "G2 Bass Resonance", freq: 50, color: "from-[#d946ef] to-[#fbbf24]" },
                  { name: "D3 Soundboard", freq: 110, color: "from-[#fbbf24] to-[#22d3ee]" },
                  { name: "A4 Varnish Ring", freq: 170, color: "from-[#22d3ee] to-blue-500" },
                  { name: "E5 Rosin Flare", freq: 240, color: "from-blue-500 to-[#d946ef]" }
                ].map((strand, sIdx) => {
                  const isSActive = pluckPulse === strand.freq;
                  return (
                    <div 
                      key={sIdx}
                      onMouseEnter={() => pluckString(strand.freq, 0.7)}
                      onClick={() => pluckString(strand.freq, 1.3)}
                      className="relative h-4 flex items-center cursor-pointer group/strand"
                    >
                      {/* Interactive String physics indicator */}
                      <div className="absolute left-1 top-0 opacity-0 group-hover/strand:opacity-100 transition-opacity font-mono text-[8px] text-[#22d3ee]">
                        {strand.name} 
                      </div>

                      {/* Strand Wire */}
                      <div 
                        className={`w-full h-[2.5px] rounded-full transition-all duration-75 relative bg-gradient-to-r ${strand.color} ${
                          isSActive ? "vibrate-active scale-y-[3.5] opacity-100 shadow-[0_0_10px_rgba(217,70,239,0.9)]" : "opacity-45 group-hover/strand:opacity-90 group-hover/strand:scale-y-[1.8]"
                        }`}
                      />

                      {/* Glowing bead on hover */}
                      <div 
                        className="absolute w-2 h-2 rounded-full bg-white opacity-0 group-hover/strand:opacity-100 transition-all shadow-[0_0_8px_white]"
                        style={{ left: "50%" }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Plucking helper tool */}
              <div className="mt-3 flex justify-between items-center text-[10px] font-mono text-on-surface-variant">
                <span>Hover or click strands to hear simulated wood acoustic tone</span>
                <button 
                  onClick={() => {
                    pluckString(0, 1.4);
                    setTimeout(() => pluckString(110, 1.0), 100);
                    setTimeout(() => pluckString(240, 0.8), 200);
                  }}
                  className="bg-[#22d3ee] text-slate-950 font-bold px-3 py-1 rounded hover:bg-cyan-400 cursor-pointer transform active:scale-95"
                >
                  Pluck Harmony
                </button>
              </div>

            </div>

            {/* Right: Dynamic physical laboratory stats & Spec list */}
            <div className="lg:col-span-5 bg-slate-950/60 border-2 border-outline-variant rounded-3xl p-5 flex flex-col justify-between">
              <div>
                <span className="font-mono text-[9px] text-secondary tracking-widest font-bold uppercase block">MATERIAL BLUEPRINT</span>
                <h3 className="font-serif text-[15px] font-bold text-primary mb-3.5">Laboratory Specifications</h3>
              </div>

              <div className="flex flex-col gap-2 max-h-[140px] overflow-y-auto custom-scrollbar">
                {tuningSpecs.map((spec, specIdx) => (
                  <button
                    key={specIdx}
                    onClick={() => setSelectedSpec(spec)}
                    className="w-full text-left p-2.5 rounded-xl border border-outline-variant/40 bg-slate-900/50 hover:bg-slate-900 hover:border-[#22d3ee] transition-all flex items-center justify-between text-xs group"
                  >
                    <div className="overflow-hidden">
                      <span className="font-mono text-[9px] text-[#fbbf24] uppercase block font-bold leading-none mb-0.5">{spec.part}</span>
                      <p className="text-on-surface text-[12px] font-sans truncate font-medium pr-2">{spec.specification}</p>
                    </div>
                    <span className="material-symbols-outlined text-[15px] text-on-surface-variant/40 group-hover:text-primary transition-all">info</span>
                  </button>
                ))}
              </div>

              <div className="mt-3.5 pt-3 border-t border-outline-variant/60 flex items-center justify-between text-[10px] font-mono text-on-surface-variant">
                <span>All physical parameters computed in context of standard 2026 luthier standards.</span>
              </div>
            </div>

          </div>

        </section>

        {/* Tuning Pegs (Right Sidebar Controls - Floating visual physical strings) */}
        <aside className="xl:col-span-12 flex flex-col md:flex-row justify-around p-6 bg-slate-950/50 border-2 border-outline-variant rounded-[2rem] gap-8 backdrop-blur mt-4">
          
          {/* TEMPERATURE Peg */}
          <div className="flex-1 flex flex-col items-center gap-2 group">
            <div className="flex items-center gap-1.5 justify-center">
              <span className="font-mono text-[10px] text-secondary tracking-[0.2em] uppercase font-bold">PEG 01: TEMPERATURE</span>
              <HelpCircle className="w-3 h-3 text-on-surface-variant opacity-60" title="Low means cold metallic/sharp wires. High means dense warm resin wood harmonics." />
            </div>
            
            <div className="w-full flex items-center gap-4 py-2">
              <span className="text-[10px] font-mono text-on-surface-variant">0.0 (COLD)</span>
              
              <div className="flex-1 relative flex items-center">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={tempVal}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setTempVal(v);
                    pluckString(v * 30, 0.4);
                  }}
                  className="w-full h-1 bg-gradient-to-r from-cyan-400 via-[#fbbf24] to-[#d946ef] rounded-lg appearance-none cursor-pointer accent-[#d946ef]"
                />
              </div>

              <span className="text-[10px] font-mono text-[#d946ef] font-bold">{(tempVal * 100).toFixed(0)}%</span>
            </div>
            <p className="text-[10px] font-mono text-on-surface-variant text-center">
              Active: <span className="text-primary">{tempVal < 0.4 ? "High-Decay Silver Alloy" : tempVal < 0.75 ? "Satin Copal Blend" : "Ancient Honey Amber"}</span>
            </p>
          </div>

          {/* DENSITY Peg */}
          <div className="flex-1 flex flex-col items-center gap-2 group">
            <div className="flex items-center gap-1.5 justify-center">
              <span className="font-mono text-[10px] text-primary tracking-[0.2em] uppercase font-bold">PEG 02: DENSITY</span>
              <HelpCircle className="w-3 h-3 text-on-surface-variant opacity-60" title="Low means light porous softwood. High means heavy Madagascar ebony timber." />
            </div>

            <div className="w-full flex items-center gap-4 py-2">
              <span className="text-[10px] font-mono text-on-surface-variant">0.0 (HOLLOW)</span>

              <div className="flex-1 relative flex items-center">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={densityVal}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setDensityVal(v);
                    pluckString(v * -50, 0.4);
                  }}
                  className="w-full h-1 bg-gradient-to-r from-blue-500 via-[#22d3ee] to-[#fbbf24] rounded-lg appearance-none cursor-pointer accent-[#22d3ee]"
                />
              </div>

              <span className="text-[10px] font-mono text-[#22d3ee] font-bold">{(densityVal * 100).toFixed(0)}%</span>
            </div>
            <p className="text-[10px] font-mono text-on-surface-variant text-center">
              Active: <span className="text-secondary">{densityVal < 0.4 ? "Airy Sitka Spruce" : densityVal < 0.75 ? "Quilted Honey Maple" : "Obsidian Madagascar Ebony"}</span>
            </p>
          </div>

          {/* EPOCH Peg */}
          <div className="flex-1 flex flex-col items-center gap-2 group">
            <div className="flex items-center gap-1.5 justify-center">
              <span className="font-mono text-[10px] text-[#fbbf24] tracking-[0.2em] uppercase font-bold">PEG 03: HISTORIC EPOCH</span>
              <HelpCircle className="w-3 h-3 text-on-surface-variant opacity-60" title="Low maps extreme experimental space age alloys. High matches aged Stradivari museum antiques." />
            </div>

            <div className="w-full flex items-center gap-4 py-2">
              <span className="text-[10px] font-mono text-on-surface-variant">0.0 (CYBER)</span>

              <div className="flex-1 relative flex items-center">
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.01"
                  value={epochVal}
                  onChange={(e) => {
                    const v = parseFloat(e.target.value);
                    setEpochVal(v);
                    pluckString(v * 75, 0.4);
                  }}
                  className="w-full h-1 bg-gradient-to-r from-purple-800 via-[#d946ef] to-[#fbbf24] rounded-lg appearance-none cursor-pointer accent-[#fbbf24]"
                />
              </div>

              <span className="text-[10px] font-mono text-[#fbbf24] font-bold">{(epochVal * 100).toFixed(0)}%</span>
            </div>
            <p className="text-[10px] font-mono text-on-surface-variant text-center">
              Active: <span className="text-[#fbbf24]">{epochVal < 0.35 ? "Carbon Cyber Resin" : epochVal < 0.75 ? "Pre-war Golden Era" : "17th Century Strad Cremona"}</span>
            </p>
          </div>

        </aside>

      </main>

      {/* Footer bar styled in modern dark viewport style */}
      <footer id="timbre_footer" className="w-full py-6 bg-slate-950 border-t border-outline-variant/80 z-30 mt-auto">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 w-full flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-xs font-mono text-on-surface-variant">
            © 2026 <span className="text-secondary">TIMBRE Digital Luthier Lab</span>. Wrapped beautifully in Vibrant Palette styling.
          </div>
          <div className="flex gap-6 text-xs text-on-surface-variant font-mono">
            <a className="hover:text-[#22d3ee] transition-all" href="#">Spectral Docs</a>
            <span>•</span>
            <a className="hover:text-secondary transition-all" href="#">Vibration Standards</a>
            <span>•</span>
            <a className="hover:text-[#fbbf24] transition-all" href="#">Aurelio Vance Bio</a>
          </div>
        </div>
      </footer>

      {/* MODAL WINDOW 1: New Translation Form Overlay Drawer */}
      {showDraftForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-slate-900 border-2 border-secondary rounded-3xl p-6 max-w-md w-full relative">
            <h3 className="font-serif text-xl font-bold text-[#f8fafc] mb-1">Engrave New Draft</h3>
            <p className="font-mono text-[10px] text-secondary uppercase tracking-widest mb-4">Acoustic Patent Log</p>
            
            <form onSubmit={handleCreateDraft} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-mono text-[#22d3ee] uppercase tracking-wider mb-2">Draft Spec Title</label>
                <input 
                  type="text"
                  required
                  value={newDraftTitle}
                  onChange={(e) => setNewDraftTitle(e.target.value)}
                  placeholder="e.g., Redwood Chime, Titanium Core..."
                  className="w-full bg-slate-950 border border-outline-variant rounded-xl p-3 text-white font-mono text-xs focus:ring-1 focus:ring-secondary focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#fbbf24] uppercase tracking-wider mb-2">Sensory Acoustics Description</label>
                <textarea 
                  value={newDraftPrompt}
                  onChange={(e) => setNewDraftPrompt(e.target.value)}
                  className="w-full bg-slate-950 border border-outline-variant rounded-xl p-3 text-white font-serif text-sm focus:ring-1 focus:ring-secondary focus:outline-none h-24 resize-none"
                  placeholder="e.g. A hollow willow branch dry chime echoing off frozen glass windows in a high cathedral..."
                />
              </div>

              <div className="flex gap-3 mt-2 text-xs font-mono font-bold uppercase">
                <button 
                  type="button" 
                  onClick={() => setShowDraftForm(false)}
                  className="flex-1 bg-slate-800 text-on-surface-variant p-3 rounded-xl hover:bg-slate-700 transition"
                >
                  Discard Spec
                </button>
                <button 
                  type="submit" 
                  className="flex-1 bg-secondary text-[#4a044e] p-3 rounded-xl hover:bg-fuchsia-600 font-black transition text-center"
                >
                  Engrave Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL WINDOW 2: Material Blueprint Specifications details modal */}
      {selectedSpec && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border-2 border-[#22d3ee] rounded-3xl p-6 max-w-md w-full relative">
            <span className="font-mono text-[10px] text-secondary tracking-widest font-black block mb-1">PART LAB DATA</span>
            <h3 className="font-serif text-lg font-bold text-white mb-2">{selectedSpec.part}</h3>
            
            <div className="p-4 bg-slate-950 rounded-2xl border border-[#334155] mb-4 font-mono text-xs text-cyan-200">
              <span className="block text-on-surface-variant uppercase text-[10px] tracking-wider mb-1">LUTHIER BLUEPRINT DESIGNATION:</span>
              <p className="text-[13px] font-sans text-white leading-relaxed">{selectedSpec.specification}</p>
            </div>

            <div className="space-y-2 mb-6 font-mono text-[10px] text-on-surface-variant">
              <div className="flex justify-between border-b border-[#334155] pb-1">
                <span>RESONANCE COEFFICIENT</span>
                <span className="text-[#22d3ee] font-bold">K = 0.812 (Passed)</span>
              </div>
              <div className="flex justify-between border-b border-[#334155] pb-1">
                <span>DAMPENING VELOCITY</span>
                <span className="text-[#22d3ee] font-bold">{(densityVal * 4200).toFixed(0)} m/s</span>
              </div>
              <div className="flex justify-between border-b border-[#334155] pb-1">
                <span>MINERAL MOISTURE BARRIER</span>
                <span className="text-[#fbbf24] font-bold">Silica Copal Polish</span>
              </div>
            </div>

            <button 
              onClick={() => setSelectedSpec(null)}
              className="w-full bg-[#22d3ee] hover:bg-cyan-500 text-slate-950 font-mono text-xs font-black uppercase py-3 rounded-xl transition"
            >
              Verify Spec & Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

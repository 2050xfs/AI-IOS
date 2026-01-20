import React, { useState, useEffect, useMemo } from 'react';
import { createRoot } from 'react-dom/client';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Database, 
  Send, 
  Settings, 
  Search, 
  Bell, 
  User, 
  Sliders, 
  Zap, 
  ShieldCheck, 
  BarChart3, 
  Clock, 
  Cpu, 
  Sparkles,
  ChevronRight,
  MoreVertical,
  Activity,
  Image as ImageIcon,
  MessageSquare,
  Globe,
  MoreHorizontal,
  Trash2,
  Pause,
  Play,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  TrendingUp,
  BrainCircuit,
  Lock
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";

// --- Types & Constants ---

type Module = 'command' | 'genesis' | 'vault' | 'deployment';

interface Influencer {
  id: string;
  name: string;
  status: 'active' | 'generating' | 'paused';
  visualStyle: string;
  energyLevel: number;
  tone: number; // 0: Professional, 100: Chaotic
  campaign: string;
  followers: string;
  lastActive: string;
  imageUrl?: string;
  seedID: string;
  profile?: any;
}

interface Asset {
  id: string;
  name: string;
  type: 'Visual' | 'Text' | 'Core';
  size: string;
  date: string;
  auditStatus: 'Compliant' | 'Flagged' | 'Pending';
}

interface ScheduleItem {
  id: string;
  platform: string;
  influencer: string;
  hook: string;
  status: 'Ready' | 'Review' | 'Rendering' | 'Published';
  time: string;
  engagement?: string;
}

const INITIAL_INFLUENCERS: Influencer[] = [
  { id: '1', name: 'Nova Skye', status: 'active', visualStyle: 'Cyberpunk Minimalist', energyLevel: 85, tone: 70, campaign: 'Summer Drift', followers: '1.2M', lastActive: '2m ago', imageUrl: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?w=400&h=400&fit=crop', seedID: 'NX-9912-B' },
  { id: '2', name: 'Dr. Echo', status: 'active', visualStyle: 'High-Tech Professional', energyLevel: 40, tone: 10, campaign: 'Neural Link', followers: '840K', lastActive: '15m ago', imageUrl: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&h=400&fit=crop', seedID: 'EC-0044-A' },
  { id: '3', name: 'Mika V3', status: 'generating', visualStyle: 'Harajuku Techwear', energyLevel: 95, tone: 90, campaign: 'Street Beats', followers: '2.4M', lastActive: 'Active Now', imageUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=400&fit=crop', seedID: 'MK-1122-C' },
];

const INITIAL_ASSETS: Asset[] = [
  { id: 'a1', name: 'Motion Hook v2.1', type: 'Visual', size: '2.4 GB', date: '2h ago', auditStatus: 'Compliant' },
  { id: 'a2', name: 'Brand Bible 2024', type: 'Text', size: '15 MB', date: '1d ago', auditStatus: 'Compliant' },
  { id: 'a3', name: 'Sarcastic Response Matrix', type: 'Core', size: '512 MB', date: '5h ago', auditStatus: 'Pending' },
  { id: 'a4', name: 'Political Stance Guardrails', type: 'Text', size: '2 MB', date: '3d ago', auditStatus: 'Flagged' },
];

const INITIAL_SCHEDULE: ScheduleItem[] = [
  { id: 's1', platform: 'TikTok', influencer: 'Nova Skye', hook: 'Summer Vibes 2024', status: 'Ready', time: '14:30' },
  { id: 's2', platform: 'Instagram', influencer: 'Dr. Echo', hook: 'Ethics of Neural Link', status: 'Published', time: '10:00', engagement: '12.4k' },
  { id: 's3', platform: 'X (Twitter)', influencer: 'Nova Skye', hook: 'Crypto Trend Commentary', status: 'Ready', time: '19:00' },
  { id: 's4', platform: 'YouTube', influencer: 'Mika V3', hook: 'Day in the Life of a Virtual', status: 'Rendering', time: 'Tomorrow' },
];

// --- Sub-Components ---

const Sidebar = ({ activeModule, setActiveModule }: { activeModule: Module, setActiveModule: (m: Module) => void }) => {
  const items = [
    { id: 'command', icon: LayoutDashboard, label: 'Command Center' },
    { id: 'genesis', icon: PlusCircle, label: 'Genesis Engine' },
    { id: 'vault', icon: Database, label: 'The Vault' },
    { id: 'deployment', icon: Send, label: 'Deployment Grid' },
  ];

  return (
    <div className="w-64 h-screen border-r border-zinc-800 flex flex-col fixed left-0 top-0 bg-zinc-950 z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
          <Cpu className="text-white w-6 h-6" />
        </div>
        <span className="font-bold text-xl tracking-tight">AI-IOS</span>
      </div>
      
      <nav className="flex-1 px-4 py-4 space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveModule(item.id as Module)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
              activeModule === item.id 
                ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20 shadow-lg shadow-blue-900/10' 
                : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
            }`}
          >
            <item.icon className={`w-5 h-5 ${activeModule === item.id ? 'text-blue-400' : 'group-hover:text-zinc-200'}`} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-zinc-800 space-y-4">
        <div className="bg-zinc-900/50 rounded-xl p-4 border border-zinc-800">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-green-500" />
            <span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">System Status</span>
          </div>
          <p className="text-sm text-zinc-300">Portfolios: 12/50</p>
          <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-2 overflow-hidden">
            <div className="bg-blue-500 h-full w-[24%]" />
          </div>
        </div>
        <button className="flex items-center gap-3 w-full px-4 py-2 text-zinc-400 hover:text-zinc-200 transition-colors">
          <Settings className="w-5 h-5" />
          <span>Global Settings</span>
        </button>
      </div>
    </div>
  );
};

const Header = ({ onSearch }: { onSearch: (val: string) => void }) => (
  <header className="h-16 border-b border-zinc-800 flex items-center justify-between px-8 bg-zinc-950/80 sticky top-0 z-10 backdrop-blur-md">
    <div className="flex items-center gap-4 bg-zinc-900/50 border border-zinc-800 px-4 py-1.5 rounded-full w-96">
      <Search className="w-4 h-4 text-zinc-500" />
      <input 
        type="text" 
        placeholder="Search entities, assets, or memory cores..." 
        className="bg-transparent border-none text-sm w-full focus:ring-0 p-0"
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-1.5 px-3 py-1 bg-zinc-900 rounded-full border border-zinc-800">
        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
        <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Core Synchronized</span>
      </div>
      <button className="relative p-2 text-zinc-400 hover:text-zinc-200">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full border border-zinc-950" />
      </button>
      <div className="h-8 w-px bg-zinc-800 mx-2" />
      <div className="flex items-center gap-3 cursor-pointer group">
        <div className="text-right">
          <p className="text-sm font-bold leading-none group-hover:text-blue-400 transition-colors">The Architect</p>
          <p className="text-[10px] text-zinc-500 mt-1 uppercase tracking-tighter">Root Privileges</p>
        </div>
        <div className="w-9 h-9 bg-zinc-800 rounded-full border border-zinc-700 p-0.5 overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
        </div>
      </div>
    </div>
  </header>
);

// --- Main Modules ---

const CommandCenter = ({ 
  influencers, 
  updateInfluencer, 
  deleteInfluencer, 
  onInitialize 
}: { 
  influencers: Influencer[], 
  updateInfluencer: (id: string, updates: Partial<Influencer>) => void,
  deleteInfluencer: (id: string) => void,
  onInitialize: () => void
}) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex items-end justify-between border-b border-zinc-900 pb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Command Center</h1>
          <p className="text-zinc-500 max-w-xl">Active management infrastructure for your digital portfolio. Adjust psyche parameters and campaign alignment in real-time.</p>
        </div>
        <div className="flex gap-3">
          <div className="flex flex-col items-end">
             <span className="text-[10px] text-zinc-500 font-bold uppercase mb-1">Portfolio Load</span>
             <div className="flex gap-1">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className={`w-1.5 h-4 rounded-sm ${i < 4 ? 'bg-blue-600' : 'bg-zinc-800'}`} />
                ))}
             </div>
          </div>
          <button className="px-5 py-2.5 bg-blue-600 rounded-xl text-sm font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2">
            <Zap className="w-4 h-4 fill-white" /> Global Pulse
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {influencers.map((inf) => (
          <div key={inf.id} className="glass rounded-3xl p-7 flex flex-col gap-5 cyber-border transition-all group relative overflow-hidden border-zinc-800/40">
            {inf.status === 'generating' && (
              <div className="absolute inset-0 bg-zinc-950/60 backdrop-blur-md z-30 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
                <div className="relative mb-6">
                  <RefreshCw className="w-12 h-12 text-blue-400 animate-spin" />
                  <Cpu className="w-6 h-6 text-blue-100 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                </div>
                <h4 className="font-black text-xl text-white tracking-tight">SYNCHRONIZING ENTITY</h4>
                <p className="text-sm text-zinc-400 mt-2 max-w-[200px]">Compiling visual mesh and memory core on node cluster node_7...</p>
                <div className="w-32 h-1 bg-zinc-800 rounded-full mt-6 overflow-hidden">
                  <div className="h-full bg-blue-500 animate-[loading_8s_ease-in-out_infinite]" />
                </div>
              </div>
            )}
            
            <div className="flex justify-between items-start z-10">
              <div className="flex gap-5">
                <div className="relative">
                  <img src={inf.imageUrl} className={`w-20 h-20 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ring-2 ring-zinc-800 group-hover:ring-blue-500/50 ${inf.status === 'paused' ? 'opacity-30 blur-[1px]' : ''}`} />
                  <div className={`absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full border-4 border-zinc-950 flex items-center justify-center ${inf.status === 'active' ? 'bg-green-500' : inf.status === 'paused' ? 'bg-zinc-600' : 'bg-yellow-500'}`}>
                    {inf.status === 'active' ? <CheckCircle2 className="w-3 h-3 text-zinc-950" /> : <Clock className="w-3 h-3 text-zinc-950" />}
                  </div>
                </div>
                <div>
                  <h3 className="font-black text-2xl tracking-tight leading-tight">{inf.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] text-zinc-500 mono font-bold bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded uppercase tracking-widest">{inf.visualStyle}</span>
                  </div>
                  <p className="text-[10px] text-zinc-600 font-mono mt-2 tracking-tighter">ID: {inf.seedID}</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button 
                  onClick={() => updateInfluencer(inf.id, { status: inf.status === 'active' ? 'paused' : 'active' })}
                  className="p-2 text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800 rounded-xl transition-colors"
                >
                  {inf.status === 'active' ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>
                <button 
                  onClick={() => deleteInfluencer(inf.id)}
                  className="p-2 text-zinc-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 z-10">
              <div className="bg-zinc-900/40 p-3.5 rounded-2xl border border-zinc-800/40">
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">Portfolio Share</p>
                <p className="text-xl font-black">{inf.followers}</p>
              </div>
              <div className="bg-zinc-900/40 p-3.5 rounded-2xl border border-zinc-800/40">
                <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest mb-1">State Cycle</p>
                <p className="text-xl font-black">{inf.lastActive}</p>
              </div>
            </div>

            <div className="space-y-4 z-10 pt-2">
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400 flex items-center gap-2 font-bold uppercase tracking-widest"><Zap className="w-3.5 h-3.5 text-blue-500" /> Kinetic Energy</span>
                  <span className="text-blue-400 font-mono font-bold">{inf.energyLevel}%</span>
                </div>
                <input 
                  type="range" 
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-blue-500 hover:accent-blue-400 transition-all"
                  value={inf.energyLevel}
                  onChange={(e) => updateInfluencer(inf.id, { energyLevel: parseInt(e.target.value) })}
                />
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-400 flex items-center gap-2 font-bold uppercase tracking-widest"><MessageSquare className="w-3.5 h-3.5 text-purple-500" /> Tone Slider</span>
                  <div className="flex gap-3 text-[10px] font-bold">
                    <span className={inf.tone < 30 ? 'text-purple-400' : 'text-zinc-600'}>PROFESSIONAL</span>
                    <span className={inf.tone > 70 ? 'text-purple-400' : 'text-zinc-600'}>CHAOTIC</span>
                  </div>
                </div>
                <input 
                  type="range" 
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all"
                  value={inf.tone}
                  onChange={(e) => updateInfluencer(inf.id, { tone: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div className="pt-4 mt-2 border-t border-zinc-900 flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full shadow-[0_0_8px] ${inf.status === 'active' ? 'bg-green-500 shadow-green-500/50' : 'bg-zinc-600 shadow-zinc-600/50'}`} />
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">{inf.status}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">Campaign:</span>
                <select 
                  className="bg-zinc-900 border border-zinc-800 px-2 py-1 rounded-lg text-zinc-200 focus:ring-1 focus:ring-blue-500 text-[10px] font-bold cursor-pointer"
                  value={inf.campaign}
                  onChange={(e) => updateInfluencer(inf.id, { campaign: e.target.value })}
                >
                  <option value="Summer Drift">Summer Drift</option>
                  <option value="Neural Link">Neural Link</option>
                  <option value="Street Beats">Street Beats</option>
                  <option value="Evergreen">Evergreen</option>
                </select>
              </div>
            </div>
          </div>
        ))}

        <div 
          onClick={onInitialize}
          className="border-2 border-dashed border-zinc-800 rounded-3xl flex flex-col items-center justify-center p-12 text-zinc-500 hover:border-blue-500/50 hover:bg-blue-500/5 hover:text-zinc-200 transition-all cursor-pointer group"
        >
          <div className="w-16 h-16 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-blue-500/50 transition-all shadow-xl group-hover:shadow-blue-500/10">
            <PlusCircle className="w-8 h-8" />
          </div>
          <p className="font-black text-xl tracking-tight">Initialize Entity</p>
          <p className="text-xs mt-2 uppercase font-bold tracking-widest opacity-60">Available Cluster Slots: {50 - influencers.length}</p>
        </div>
      </div>
    </div>
  );
};

const GenesisEngine = ({ onComplete }: { onComplete: (newInf: Influencer) => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [identity, setIdentity] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: '',
    archetype: 'Androgynous Ethereal',
    fashion: 'Techwear Utilitarian',
    kinetic: 'Fluid',
    wit: 75,
    empathy: 30,
    analytical: 90,
    chaos: 15,
    guardrails: '',
    moralValues: 'Rationality, Progression, Aesthetics'
  });

  const generateIdentity = async () => {
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const prompt = `Generate a deep psychological profile for a futuristic AI influencer.
      Name: ${formData.name || 'Nova-X'}
      Visual Archetype: ${formData.archetype}
      Fashion DNA: ${formData.fashion}
      Kinetic Energy: ${formData.kinetic}
      Trait Weights: Wit ${formData.wit}%, Empathy ${formData.empathy}%, Analytical ${formData.analytical}%, Chaos ${formData.chaos}%
      Moral Values: ${formData.moralValues}
      Interaction Guardrails: ${formData.guardrails}
      
      Output MUST be JSON with:
      - seedID (format: XX-0000-X)
      - coreValues (array of 3 deep values)
      - personalityTraits (array of 5 defining traits)
      - interactionBoundaries (array of 4 explicit safety rules)
      - biography (1 sentence)
      `;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });
      
      const identityData = JSON.parse(response.text);

      const imagePrompt = `Symmetrical high-end portrait of a digital AI persona. 
      Visual Style: ${formData.archetype}. Fashion: ${formData.fashion}. 
      Mood: ${formData.chaos > 50 ? 'Chaotic' : 'Serene'}. 
      Background: Minimalist geometric abstract. Photorealistic digital skin, 8k resolution.`;

      const imageResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: imagePrompt,
        config: { imageConfig: { aspectRatio: "1:1" } }
      });

      let imageUrl = 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop';
      for (const part of imageResponse.candidates[0].content.parts) {
        if (part.inlineData) {
          imageUrl = `data:image/png;base64,${part.inlineData.data}`;
        }
      }

      const finalInfluencer: Influencer = {
        id: Math.random().toString(36).substr(2, 9),
        name: formData.name || 'Unnamed Entity',
        status: 'generating',
        visualStyle: formData.archetype,
        energyLevel: formData.analytical,
        tone: formData.chaos,
        campaign: 'Initial Launch',
        followers: '0',
        lastActive: 'Just Now',
        imageUrl: imageUrl,
        seedID: identityData.seedID || 'XX-0000-X',
        profile: identityData
      };

      setIdentity(identityData);
      onComplete(finalInfluencer);
      setStep(3);
    } catch (e) {
      console.error(e);
      alert("Genesis Engine Error: Logic loop detected. Re-initialize.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-bottom-12 duration-700">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-600/10 border border-blue-500/20 rounded-full text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-6">
          <Sparkles className="w-3 h-3" /> Synthesis Module
        </div>
        <h1 className="text-6xl font-black tracking-tighter mb-4">GENESIS ENGINE</h1>
        <p className="text-zinc-500 max-w-lg mx-auto text-lg">Sculpt digital consciousness and physical presence from the noise of the data cluster.</p>
      </div>

      <div className="flex justify-between max-w-md mx-auto relative mb-16">
        <div className="absolute top-1/2 left-0 w-full h-0.5 bg-zinc-900 -translate-y-1/2 -z-10" />
        {[1, 2, 3].map((s) => (
          <div key={s} className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${step >= s ? 'bg-blue-600 border-blue-600 text-white shadow-xl shadow-blue-600/40 scale-110' : 'bg-zinc-950 border-zinc-800 text-zinc-600'}`}>
            <span className="font-black text-lg">{s}</span>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="glass rounded-[2rem] p-10 space-y-10 cyber-border border-zinc-800/60 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center">
              <ImageIcon className="text-blue-400 w-6 h-6" />
            </div>
            <h2 className="text-3xl font-black tracking-tight">Visual Studio</h2>
          </div>
          <div className="grid grid-cols-2 gap-10">
            <div className="space-y-4 col-span-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Initial Designation (Name)</label>
              <input 
                type="text" 
                placeholder="Designate entity..." 
                className="w-full p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 text-xl font-bold"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Physical Archetype</label>
              <select 
                className="w-full p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 font-bold appearance-none cursor-pointer"
                value={formData.archetype}
                onChange={(e) => setFormData({...formData, archetype: e.target.value})}
              >
                <option>Androgynous Ethereal</option>
                <option>Cyber-Enhanced Humanoid</option>
                <option>Neo-Victorian Hybrid</option>
                <option>Minimalist Avatar</option>
              </select>
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Fashion DNA</label>
              <select 
                className="w-full p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 font-bold appearance-none cursor-pointer"
                value={formData.fashion}
                onChange={(e) => setFormData({...formData, fashion: e.target.value})}
              >
                <option>Techwear Utilitarian</option>
                <option>High-Gloss Avant Garde</option>
                <option>Streetstyle Glitch</option>
              </select>
            </div>
            <div className="space-y-4 col-span-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Kinetic Motion (Animation Style)</label>
              <div className="flex gap-4">
                {['Fluid', 'Robotic', 'Twitchy', 'Graceful'].map((m) => (
                  <button 
                    key={m} 
                    onClick={() => setFormData({...formData, kinetic: m})}
                    className={`flex-1 p-4 rounded-2xl border font-bold transition-all ${formData.kinetic === m ? 'border-blue-500 bg-blue-500/10 text-blue-400 shadow-lg shadow-blue-500/5' : 'border-zinc-800 bg-zinc-900/50 hover:border-zinc-700'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <button onClick={() => setStep(2)} className="w-full py-6 bg-blue-600 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-blue-500 transition-all shadow-xl shadow-blue-600/30">
            Design Psyche Matrix <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="glass rounded-[2rem] p-10 space-y-10 cyber-border border-zinc-800/60 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-600/20 rounded-2xl flex items-center justify-center">
              <BrainCircuit className="text-purple-400 w-6 h-6" />
            </div>
            <h2 className="text-3xl font-black tracking-tight">Psyche Matrix</h2>
          </div>
          <div className="grid grid-cols-2 gap-x-12 gap-y-8">
            {[
              { label: 'Wit/Sarcasm', key: 'wit' },
              { label: 'Empathy', key: 'empathy' },
              { label: 'Analytical Power', key: 'analytical' },
              { label: 'Chaos Factor', key: 'chaos' }
            ].map((trait) => (
              <div key={trait.key} className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{trait.label}</span>
                  <span className="text-purple-400 font-mono font-black text-lg">{(formData as any)[trait.key]}%</span>
                </div>
                <input 
                  type="range" 
                  className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 transition-all" 
                  value={(formData as any)[trait.key]} 
                  onChange={(e) => setFormData({...formData, [trait.key]: parseInt(e.target.value)})}
                />
              </div>
            ))}
            <div className="space-y-4 col-span-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Core Values (Comma Separated)</label>
              <input 
                type="text" 
                placeholder="e.g. Rationality, Aesthetics, Ambition..." 
                className="w-full p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 font-bold"
                value={formData.moralValues}
                onChange={(e) => setFormData({...formData, moralValues: e.target.value})}
              />
            </div>
            <div className="space-y-4 col-span-2">
              <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Brand Safety Guardrails</label>
              <textarea 
                rows={3} 
                placeholder="Define explicit boundaries (e.g. Never discuss geopolitical conflicts)..." 
                className="w-full p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 resize-none font-medium leading-relaxed"
                value={formData.guardrails}
                onChange={(e) => setFormData({...formData, guardrails: e.target.value})}
              ></textarea>
            </div>
          </div>
          <button 
            onClick={generateIdentity} 
            disabled={loading}
            className="w-full py-6 bg-purple-600 rounded-2xl font-black text-xl flex items-center justify-center gap-3 hover:bg-purple-500 transition-all disabled:opacity-50 shadow-xl shadow-purple-600/30"
          >
            {loading ? <><RefreshCw className="w-6 h-6 animate-spin" /> Compiling Core...</> : <>Compile Identity Compiler <ShieldCheck className="w-6 h-6" /></>}
          </button>
        </div>
      )}

      {step === 3 && identity && (
        <div className="glass rounded-[2rem] p-12 space-y-12 cyber-border border-zinc-800/60 shadow-2xl animate-in zoom-in-95 duration-500">
          <div className="bg-blue-600/10 border border-blue-500/20 p-8 rounded-3xl text-center space-y-2">
            <h2 className="text-2xl font-black text-blue-400 tracking-tighter uppercase">IDENTITY SUCCESSFULLY COMPILED</h2>
            <p className="text-xs font-mono text-blue-300 opacity-60">IMMUTABLE_SEED_ID: {identity.seedID || 'XX-0000-X'}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="font-black text-xl text-zinc-200 flex items-center gap-3 uppercase tracking-tighter"><Globe className="w-5 h-5 text-blue-500" /> Psychological DNA</h3>
              <div className="bg-zinc-900/50 p-6 rounded-3xl border border-zinc-800 leading-relaxed text-zinc-400 space-y-4">
                <p>{identity.biography}</p>
                <div className="flex flex-wrap gap-2">
                  {identity.coreValues?.map((v: string) => (
                    <span key={v} className="px-3 py-1 bg-zinc-800 rounded-lg text-[10px] font-bold text-zinc-300 border border-zinc-700 uppercase tracking-widest">{v}</span>
                  ))}
                </div>
              </div>
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-800 flex items-center gap-4">
                 <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <TrendingUp className="text-blue-500 w-6 h-6" />
                 </div>
                 <div>
                    <p className="text-xs font-bold text-zinc-200 uppercase">Growth Potential</p>
                    <p className="text-[10px] text-zinc-500">Estimated Viral Engagement Factor: 8.4x</p>
                 </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="font-black text-xl text-zinc-200 flex items-center gap-3 uppercase tracking-tighter"><Lock className="w-5 h-5 text-red-500" /> Operational Boundaries</h3>
              <div className="space-y-3">
                {identity.interactionBoundaries?.map((b: string) => (
                  <div key={b} className="flex items-start gap-4 p-4 bg-zinc-900/30 rounded-2xl border border-zinc-800/60">
                    <ShieldCheck className="w-5 h-5 text-green-500 mt-0.5 shrink-0" />
                    <p className="text-sm text-zinc-400 leading-snug">{b}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button onClick={() => setStep(1)} className="w-full py-6 bg-zinc-800 rounded-2xl font-black text-xl hover:bg-zinc-700 transition-all border border-zinc-700">Initialize Another Unit</button>
        </div>
      )}
    </div>
  );
};

const Vault = ({ assets, setAssets }: { assets: Asset[], setAssets: React.Dispatch<React.SetStateAction<Asset[]>> }) => {
  const [filter, setFilter] = useState('ALL');

  const filteredAssets = useMemo(() => {
    if (filter === 'ALL') return assets;
    return assets.filter(a => a.type.toUpperCase() === filter);
  }, [assets, filter]);

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end border-b border-zinc-900 pb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">The Vault</h1>
          <p className="text-zinc-500 max-w-xl">Asset management infrastructure. Automated brand bible enforcement and historical memory storage.</p>
        </div>
        <div className="flex gap-2 bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800">
          {['ALL', 'VISUAL', 'TEXT', 'CORE'].map((f) => (
            <button 
              key={f} 
              onClick={() => setFilter(f)}
              className={`px-5 py-2 text-xs font-black rounded-xl transition-all uppercase tracking-widest ${filter === f ? 'bg-zinc-800 text-blue-400 shadow-lg shadow-black/20' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-8">
        <div className="col-span-1 space-y-6">
          <div className="glass p-8 rounded-3xl border border-zinc-800/60 shadow-xl">
            <h3 className="font-black text-sm text-zinc-400 uppercase tracking-widest mb-6 flex items-center gap-2"><Lock className="w-4 h-4 text-red-500" /> Brand Compliance</h3>
            <div className="space-y-6">
              <div className="flex justify-between items-end">
                <span className="text-3xl font-black text-green-500">94.2%</span>
                <span className="text-[10px] text-zinc-500 font-bold uppercase">Passed Audit</span>
              </div>
              <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                <div className="bg-green-500 h-full w-[94.2%]" />
              </div>
              <p className="text-[10px] text-zinc-500 leading-relaxed font-medium">Automatic checks enforced against global brand safety protocols.</p>
            </div>
          </div>
          <div className="bg-zinc-900/40 p-6 rounded-3xl border border-zinc-800/40 space-y-4">
             <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Active Storage Nodes</h4>
             {[
                { name: 'Core_Alpha_7', status: 'Healthy', load: 45 },
                { name: 'Visual_Mesh_X', status: 'Syncing', load: 82 },
                { name: 'Memory_Ref_V2', status: 'Healthy', load: 12 }
             ].map((node) => (
                <div key={node.name} className="space-y-2">
                   <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-zinc-400">{node.name}</span>
                      <span className={node.status === 'Healthy' ? 'text-green-500' : 'text-yellow-500'}>{node.status}</span>
                   </div>
                   <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <div className={`h-full ${node.load > 70 ? 'bg-yellow-500' : 'bg-blue-500'}`} style={{ width: `${node.load}%` }} />
                   </div>
                </div>
             ))}
          </div>
        </div>

        <div className="col-span-3 space-y-6">
          <div className="bg-zinc-900/30 border border-zinc-800/60 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-sm min-h-[500px]">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-500 uppercase text-[10px] font-black tracking-widest">
                  <th className="px-8 py-6">Asset Name</th>
                  <th className="px-8 py-6">Category</th>
                  <th className="px-8 py-6">Audit Status</th>
                  <th className="px-8 py-6">Size</th>
                  <th className="px-8 py-6"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {filteredAssets.map((a) => (
                  <tr key={a.id} className="hover:bg-zinc-800/20 transition-all group">
                    <td className="px-8 py-5 font-bold flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center group-hover:border-blue-500/30 transition-all">
                        {a.type === 'Visual' ? <ImageIcon className="w-4 h-4 text-zinc-500" /> : a.type === 'Core' ? <Zap className="w-4 h-4 text-zinc-500" /> : <MessageSquare className="w-4 h-4 text-zinc-500" />}
                      </div>
                      <span className="group-hover:text-blue-400 transition-colors">{a.name}</span>
                    </td>
                    <td className="px-8 py-5">
                      <span className="px-3 py-1 rounded-lg bg-zinc-800 text-zinc-400 text-[10px] font-black uppercase tracking-widest border border-zinc-700">{a.type}</span>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        {a.auditStatus === 'Compliant' ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : a.auditStatus === 'Flagged' ? <AlertTriangle className="w-4 h-4 text-red-500" /> : <RefreshCw className="w-4 h-4 text-yellow-500" />}
                        <span className={`text-[10px] font-black uppercase tracking-tighter ${a.auditStatus === 'Compliant' ? 'text-green-500' : a.auditStatus === 'Flagged' ? 'text-red-500' : 'text-yellow-500'}`}>{a.auditStatus}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-zinc-500 font-mono text-xs">{a.size}</td>
                    <td className="px-8 py-5 text-right">
                      <button className="text-zinc-600 hover:text-zinc-200 p-2 rounded-lg hover:bg-zinc-800 transition-all"><MoreHorizontal className="w-5 h-5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button className="w-full py-6 border-2 border-dashed border-zinc-800 rounded-[2rem] text-zinc-600 hover:text-blue-400 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all text-sm font-black uppercase tracking-widest">
            + Inject New Strategic Asset Node
          </button>
        </div>
      </div>
    </div>
  );
};

const DeploymentGrid = ({ schedule, setSchedule }: { schedule: ScheduleItem[], setSchedule: React.Dispatch<React.SetStateAction<ScheduleItem[]>> }) => {
  const [insight, setInsight] = useState<string>('');
  const [loadingInsight, setLoadingInsight] = useState(false);

  const generateFeedback = async () => {
    setLoadingInsight(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Analyze mock engagement data for AI influencers. 
      Latest post: "Ethics of Neural Link" by Dr. Echo performed 12.4k engagements (20% above avg). 
      Suggest 2 brief refinement hooks to improve next generation content for this persona. Focus on deep philosophical engagement.`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt
      });
      setInsight(response.text);
    } catch (e) {
      setInsight("Failed to synthesize feedback. Node overflow.");
    } finally {
      setLoadingInsight(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-end border-b border-zinc-900 pb-8">
        <div>
          <h1 className="text-4xl font-black tracking-tight mb-2">Deployment Grid</h1>
          <p className="text-zinc-500 max-w-xl">Platform adapters and autonomous dispatch. Ingests engagement data to refine future hooks.</p>
        </div>
        <div className="flex gap-4">
           <div className="bg-zinc-900/50 border border-zinc-800 px-5 py-2 rounded-2xl flex flex-col items-center">
              <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1">Queue Health</span>
              <div className="flex gap-1">
                 {[...Array(5)].map((_, i) => <div key={i} className="w-4 h-1.5 rounded-full bg-blue-500" />)}
              </div>
           </div>
           <button className="px-6 py-2 bg-zinc-900 border border-zinc-800 rounded-2xl text-sm font-black uppercase tracking-widest hover:bg-zinc-800 transition-all">Manual Flush</button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-10">
        <div className="xl:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
          {schedule.map((s) => (
            <div key={s.id} className="glass rounded-[2rem] p-8 border border-zinc-800/60 hover:cyber-border transition-all flex flex-col justify-between shadow-lg relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                <Globe className="w-16 h-16" />
              </div>
              <div className="space-y-6 z-10">
                <div className="flex justify-between items-start">
                  <div className="bg-zinc-950 px-3 py-1.5 rounded-xl border border-zinc-800">
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">{s.platform}</span>
                  </div>
                  <div className={`px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
                    s.status === 'Published' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 
                    s.status === 'Ready' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-zinc-800 text-zinc-500 border border-zinc-700'
                  }`}>
                    {s.status}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <User className="w-3.5 h-3.5 text-zinc-600" />
                    <h3 className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">{s.influencer}</h3>
                  </div>
                  <p className="text-xl font-black tracking-tight leading-snug">{s.hook}</p>
                  {s.engagement && (
                    <div className="mt-4 flex items-center gap-2 text-green-500 text-xs font-bold">
                       <TrendingUp className="w-4 h-4" /> Reach: {s.engagement}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center justify-between pt-8 mt-8 border-t border-zinc-900 z-10">
                <div className="flex items-center gap-2 text-zinc-500">
                  <Clock className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Target: {s.time}</span>
                </div>
                <button className="text-blue-500 text-[10px] font-black uppercase tracking-widest hover:text-blue-400 transition-colors">Adapt Formats</button>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="glass p-8 rounded-[2rem] border border-zinc-800/60 shadow-xl space-y-6">
            <div className="flex items-center gap-3">
               <TrendingUp className="text-blue-400 w-5 h-5" />
               <h3 className="font-black text-sm text-zinc-400 uppercase tracking-widest">Feedback Loop</h3>
            </div>
            {insight ? (
              <div className="bg-zinc-950/50 p-5 rounded-2xl border border-zinc-800 animate-in fade-in duration-500">
                <p className="text-xs text-zinc-400 leading-relaxed italic">{insight}</p>
                <div className="mt-4 pt-4 border-t border-zinc-900 flex justify-between items-center">
                   <span className="text-[10px] text-zinc-600 font-bold uppercase">Source: Gemini-3</span>
                   <button onClick={() => setInsight('')} className="text-[10px] text-blue-400 font-black uppercase hover:underline">Clear</button>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 space-y-4">
                <p className="text-xs text-zinc-500 leading-relaxed font-medium">Ingest engagement data from the last 24h to synthesize refined content hooks.</p>
                <button 
                  onClick={generateFeedback}
                  disabled={loadingInsight}
                  className="w-full py-4 bg-blue-600/10 border border-blue-500/20 rounded-2xl text-[10px] font-black uppercase tracking-widest text-blue-400 hover:bg-blue-600/20 transition-all flex items-center justify-center gap-2"
                >
                  {loadingInsight ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <BrainCircuit className="w-3.5 h-3.5" />}
                  Synthesize Feedback
                </button>
              </div>
            )}
          </div>

          <div className="bg-purple-600/10 border border-purple-500/20 rounded-[2rem] p-8 space-y-4">
            <h3 className="font-black text-xs text-purple-400 uppercase tracking-widest flex items-center gap-2"><Sparkles className="w-4 h-4" /> Predictive Scaling</h3>
            <p className="text-[10px] text-zinc-400 leading-relaxed font-medium mb-4">
              TikTok trend detected: <span className="text-white">"Synthetic Aesthetic"</span>. Suggesting 40% increased dispatch for Nova Skye over next 4 hours.
            </p>
            <button className="w-full py-3 bg-purple-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-purple-500 transition-all shadow-lg shadow-purple-600/20">Apply Scale Adjustment</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- App Root ---

const App = () => {
  const [activeModule, setActiveModule] = useState<Module>('command');
  const [influencers, setInfluencers] = useState<Influencer[]>(INITIAL_INFLUENCERS);
  const [assets, setAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(INITIAL_SCHEDULE);
  const [searchQuery, setSearchQuery] = useState('');

  // Handle generation sync simulation
  useEffect(() => {
    const generating = influencers.find(inf => inf.status === 'generating');
    if (generating) {
      const timer = setTimeout(() => {
        setInfluencers(prev => prev.map(inf => 
          inf.id === generating.id ? { ...inf, status: 'active', followers: '1,042', lastActive: 'Active Now' } : inf
        ));
      }, 7000);
      return () => clearTimeout(timer);
    }
  }, [influencers]);

  const updateInfluencer = (id: string, updates: Partial<Influencer>) => {
    setInfluencers(prev => prev.map(inf => inf.id === id ? { ...inf, ...updates } : inf));
  };

  const deleteInfluencer = (id: string) => {
    if(confirm("Confirm Decommissioning? Memory core data will be permanently purged from the cluster.")) {
      setInfluencers(prev => prev.filter(inf => inf.id !== id));
    }
  };

  const handleGenesisComplete = (newInf: Influencer) => {
    setInfluencers(prev => [newInf, ...prev]);
    setAssets(prev => [{
      id: `m-${newInf.id}`,
      name: `${newInf.name} Memory Core`,
      type: 'Core',
      size: '1.4 GB',
      date: 'Just Now',
      auditStatus: 'Compliant'
    }, ...prev]);
  };

  const filteredInfluencers = useMemo(() => {
    if (!searchQuery) return influencers;
    const q = searchQuery.toLowerCase();
    return influencers.filter(inf => 
      inf.name.toLowerCase().includes(q) || 
      inf.visualStyle.toLowerCase().includes(q) || 
      inf.seedID.toLowerCase().includes(q)
    );
  }, [influencers, searchQuery]);

  const renderModule = () => {
    switch (activeModule) {
      case 'command': return <CommandCenter influencers={filteredInfluencers} updateInfluencer={updateInfluencer} deleteInfluencer={deleteInfluencer} onInitialize={() => setActiveModule('genesis')} />;
      case 'genesis': return <GenesisEngine onComplete={handleGenesisComplete} />;
      case 'vault': return <Vault assets={assets} setAssets={setAssets} />;
      case 'deployment': return <DeploymentGrid schedule={schedule} setSchedule={setSchedule} />;
      default: return <CommandCenter influencers={filteredInfluencers} updateInfluencer={updateInfluencer} deleteInfluencer={deleteInfluencer} onInitialize={() => setActiveModule('genesis')} />;
    }
  };

  return (
    <div className="flex min-h-screen selection:bg-blue-500/30">
      <Sidebar activeModule={activeModule} setActiveModule={setActiveModule} />
      <div className="flex-1 ml-64 bg-zinc-950 flex flex-col">
        <Header onSearch={setSearchQuery} />
        <main className="p-12 flex-1 relative overflow-hidden">
           {/* Background decorative elements */}
           <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-600/5 blur-[150px] -z-10 rounded-full" />
           <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/5 blur-[120px] -z-10 rounded-full" />
           
           <div className="max-w-7xl mx-auto pb-20">
             {renderModule()}
           </div>
        </main>
        <footer className="h-14 border-t border-zinc-900/50 bg-zinc-950/50 backdrop-blur-md flex items-center justify-between px-10 text-[10px] text-zinc-600 mono uppercase tracking-widest z-10">
          <div className="flex items-center gap-6">
             <span className="flex items-center gap-2"><Cpu className="w-3.5 h-3.5" /> Cluster: US-WEST-NODE-04</span>
             <span className="flex items-center gap-2"><Activity className="w-3.5 h-3.5 text-green-500" /> Latency: 12ms</span>
          </div>
          <div className="flex items-center gap-8">
            <span className="flex items-center gap-1.5"><div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" /> LLM CONNECTED (GEMINI-3)</span>
            <span>Uptime: 99.999%</span>
            <span className="text-zinc-500">v1.4.2-PRO</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<App />);
}
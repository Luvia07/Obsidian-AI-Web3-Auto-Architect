import { useState, useMemo } from 'react';
import { 
  Network, 
  Search, 
  FolderOpen, 
  Plus, 
  Settings, 
  Database, 
  Layout, 
  Layers, 
  ChevronRight,
  BookOpen,
  History,
  Activity,
  Sparkles
} from 'lucide-react';
import GraphView from './components/GraphView';
import AIArchitect from './components/AIArchitect';
import { VAULT_DATA, Node } from './data/vault';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [selectedNode, setSelectedNode] = useState<Node | null>(null);
  const [aiPanelOpen, setAiPanelOpen] = useState(true);
  const [activeTab, setActiveTab] = useState<'graph' | 'nodes' | 'stats'>('graph');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNodes = useMemo(() => {
    return VAULT_DATA.nodes.filter(n => n.label.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [searchQuery]);

  return (
    <div className="flex flex-col h-screen bg-[#0A0A0B] text-zinc-300 overflow-hidden font-sans border border-zinc-800">
      {/* Top Header */}
      <header className="h-12 border-b border-zinc-800 flex items-center justify-between px-4 bg-[#121214] z-50 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-purple-600 rounded flex items-center justify-center text-[10px] font-bold text-white shadow-lg shadow-purple-900/20">
            OA
          </div>
          <span className="text-[11px] font-semibold tracking-widest uppercase text-zinc-200">
            Obsidian-AI-Web3 Architect 
            <span className="text-zinc-500 font-mono text-[9px] ml-2 font-normal">v0.9.4-beta</span>
          </span>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-[8px] uppercase text-zinc-500 leading-none mb-0.5 tracking-tighter font-mono font-bold">Network Status</span>
            <span className="text-[10px] font-mono text-emerald-400">Mainnet-Node: 0x82...A10</span>
          </div>
          <div className="h-8 w-[1px] bg-zinc-800"></div>
          <div className="flex flex-col items-end">
            <span className="text-[8px] uppercase text-zinc-500 leading-none mb-0.5 tracking-tighter font-mono font-bold">AI Processing</span>
            <span className="text-[10px] font-mono text-purple-400 font-bold">98.2% Load</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar Navigation */}
        <aside className="w-14 lg:w-16 border-r border-zinc-800 flex flex-col items-center py-4 gap-6 bg-[#0F0F11] z-40">
          <nav className="flex flex-col gap-3">
            <button 
              onClick={() => setActiveTab('graph')}
              className={`p-2.5 rounded transition-all ${activeTab === 'graph' ? 'bg-zinc-800 text-purple-400 border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Layout className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setActiveTab('nodes')}
              className={`p-2.5 rounded transition-all ${activeTab === 'nodes' ? 'bg-zinc-800 text-purple-400 border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <FolderOpen className="w-4 h-4" />
            </button>
            <button 
              className="p-2.5 rounded transition-all text-zinc-500 hover:text-zinc-300"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button 
               onClick={() => setActiveTab('stats')}
              className={`p-2.5 rounded transition-all ${activeTab === 'stats' ? 'bg-zinc-800 text-purple-400 border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              <Activity className="w-4 h-4" />
            </button>
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <button className="p-2.5 text-zinc-600 hover:text-zinc-400">
              <Plus className="w-4 h-4" />
            </button>
            <button className="p-2.5 text-zinc-600 hover:text-zinc-400">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </aside>

        {/* Workspace Panels */}
        <div className="flex-1 flex overflow-hidden">
          {/* Left Vault Panel */}
          <div className="w-56 border-r border-zinc-800 bg-[#0F0F11] hidden md:flex flex-col shrink-0">
            <div className="p-3 border-b border-zinc-800 bg-[#121214]">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Vault Explorer</span>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-4 no-scrollbar">
              <div>
                <h3 className="text-[9px] uppercase font-bold text-zinc-600 tracking-widest mb-2 px-1 font-mono">Folders</h3>
                <div className="space-y-0.5">
                  {[
                    { id: '04', label: '04-共学营', icon: BookOpen },
                    { id: '05', label: '05-Templates', icon: Database },
                    { id: '06', label: '06-Daily', icon: History },
                    { id: 'att', label: 'Attachments', icon: FolderOpen },
                  ].map(f => (
                    <button key={f.id} className="w-full flex items-center justify-between py-1 px-1.5 rounded hover:bg-zinc-800 transition-colors group">
                      <div className="flex items-center gap-2 text-zinc-400 group-hover:text-zinc-200 text-[11px] font-mono">
                        <f.icon className="w-3.5 h-3.5 opacity-40" />
                        <span>{f.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-[9px] uppercase font-bold text-zinc-600 tracking-widest mb-2 px-1 font-mono">Quick Access</h3>
                <div className="space-y-0.5">
                  {filteredNodes.slice(0, 10).map(node => (
                    <button 
                      key={node.id} 
                      onClick={() => setSelectedNode(node)}
                      className="w-full flex items-center gap-2 py-1 px-1.5 rounded hover:bg-zinc-800 text-[11px] font-mono text-zinc-500 hover:text-zinc-300 transition-colors text-left truncate"
                    >
                      <span className="opacity-30">📄</span>
                      <span className="truncate">{node.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="p-3 border-t border-zinc-800 text-[9px] text-zinc-600 font-mono">
              SYNC: <span className="text-emerald-500 font-bold">COMPLETE</span>
            </div>
          </div>

          {/* Central Visualization */}
          <div className="flex-1 relative flex flex-col bg-[#0A0A0B]">
            {/* Inner Header for Search inside Main */}
            <div className="h-10 border-b border-zinc-800/50 flex items-center px-4 justify-between bg-[#111113]/50">
              <div className="flex items-center gap-2">
                <Search className="w-3 h-3 text-zinc-600" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH VAULT..."
                  className="bg-transparent text-[10px] font-mono text-zinc-400 focus:outline-none w-32 lg:w-64 placeholder:text-zinc-700 uppercase tracking-tighter"
                />
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[9px] font-mono text-zinc-600">GRAVITY: <span className="text-zinc-400 text-bold">ON</span></span>
                <span className="text-[9px] font-mono text-zinc-600">LINKS: <span className="text-emerald-500/80">324 ACTIVE</span></span>
              </div>
            </div>

            {activeTab === 'graph' ? (
              <div className="flex-1 relative">
                <GraphView 
                  data={VAULT_DATA} 
                  onNodeClick={(node) => {
                    setSelectedNode(node);
                    if (!aiPanelOpen) setAiPanelOpen(true);
                  }} 
                />
                
                {/* Active Node Card (Minimal Overlay) */}
                <AnimatePresence>
                  {selectedNode && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-4 left-4 p-3 bg-[#0F0F11]/90 backdrop-blur-md border border-zinc-800 rounded shadow-2xl z-40 w-64"
                    >
                      <div className="text-[9px] font-mono uppercase text-zinc-500 mb-1 font-bold">Active Node</div>
                      <div className="text-xs font-bold text-zinc-100 mb-2 truncate group cursor-pointer" onClick={() => setSelectedNode(node => node)}>
                        {selectedNode.label}
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        <span className="px-1.5 py-0.5 bg-purple-900/40 text-purple-400 text-[9px] font-mono rounded border border-purple-500/20">AI-INDEXED</span>
                        <span className={`px-1.5 py-0.5 text-[9px] font-mono rounded border ${
                          selectedNode.category === 'web3' ? 'bg-blue-900/40 text-blue-400 border-blue-500/20' : 
                          'bg-emerald-900/40 text-emerald-400 border-emerald-500/20'
                        }`}>
                          {selectedNode.category.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-zinc-500 text-[10px] leading-tight mb-4 font-mono truncate-3-lines">
                        {selectedNode.description || 'System-indexed metadata placeholder for architectural modeling.'}
                      </p>
                      
                      <div className="flex gap-2">
                        <button className="flex-1 px-2 py-1 bg-purple-600 text-white text-[9px] font-bold rounded hover:bg-purple-700 transition-colors uppercase tracking-tight">Generate</button>
                        <button 
                          onClick={() => setSelectedNode(null)}
                          className="px-2 py-1 bg-zinc-800 text-zinc-300 text-[9px] font-bold rounded hover:bg-zinc-700 transition-colors uppercase tracking-tight"
                        >Close</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : activeTab === 'nodes' ? (
              <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
                <h2 className="text-xs uppercase tracking-[0.2em] font-bold text-zinc-500 mb-6 font-mono">Vault Catalog</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {filteredNodes.map(node => (
                    <button 
                      key={node.id}
                      onClick={() => setSelectedNode(node)}
                      className="p-3 bg-[#111113] border border-zinc-800 hover:border-purple-500/40 rounded transition-all text-left group"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[9px] font-mono text-zinc-600 group-hover:text-purple-400">{node.category}</span>
                        <ChevronRight className="w-3 h-3 text-zinc-700 transition-transform group-hover:translate-x-0.5" />
                      </div>
                      <h4 className="text-[11px] font-bold text-zinc-300 mb-1 font-mono uppercase">{node.label}</h4>
                      <p className="text-[10px] text-zinc-600 line-clamp-2 leading-tight font-mono">{node.description || 'Metadata indexing pending.'}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center p-8">
                <Activity className="w-12 h-12 text-zinc-800 mb-4" />
                <h3 className="text-[10px] uppercase font-bold text-zinc-600 tracking-widest font-mono">Architectural Simulation</h3>
                <p className="text-[11px] text-zinc-700 font-mono mt-2">Connecting to local node cluster...</p>
              </div>
            )}
          </div>

          {/* Right AI Sidebar */}
          <AnimatePresence>
            {aiPanelOpen && (
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 'auto', opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                className="hidden lg:block h-full overflow-hidden shrink-0"
              >
                <AIArchitect 
                  selectedNode={selectedNode?.label || null} 
                  onClose={() => setAiPanelOpen(false)} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer Status Bar */}
      <footer className="h-6 border-t border-zinc-800 bg-[#0F0F11] px-3 flex items-center justify-between text-[9px] font-mono text-zinc-500 shrink-0">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]"></span> CONNECTED
          </span>
          <div className="h-3 w-[1px] bg-zinc-800"></div>
          <span>PATH: /vault/{activeTab}/{selectedNode?.label || 'ROOT'}</span>
        </div>
        <div className="flex items-center gap-4">
          <span>UTF-8</span>
          <span>LATENCY: 12ms</span>
          <span className="text-zinc-300 bg-zinc-800 px-1.5 rounded">BLOCK: 18,442,102</span>
        </div>
      </footer>

      {!aiPanelOpen && (
         <button 
          onClick={() => setAiPanelOpen(true)}
          className="fixed right-6 bottom-10 w-10 h-10 bg-purple-600 text-white rounded shadow-xl shadow-purple-600/30 hover:scale-105 active:scale-95 transition-all z-50 flex items-center justify-center border border-purple-400/20"
         >
           <Sparkles className="w-5 h-5" />
         </button>
      )}
    </div>
  );
}

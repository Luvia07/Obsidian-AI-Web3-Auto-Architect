/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Send, Sparkles, BrainCircuit, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { VAULT_DATA } from '../data/vault';

interface AIArchitectProps {
  selectedNode: string | null;
  onClose: () => void;
}

export default function AIArchitect({ selectedNode, onClose }: AIArchitectProps) {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    { role: 'assistant', content: 'Greeting Architect. I am your AI assistant. Select a node to analyze its architectural impact or ask me to draft a new technical stack.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMsg = { role: 'user' as const, content: query };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setIsTyping(true);

    // Mocking Gemini response for now - can be wired to actual API
    setTimeout(() => {
      let response = '';
      if (query.toLowerCase().includes('layer 2')) {
        response = "For an Ethereum Layer 2 architecture, I recommend exploring Rollup-centric roadmaps. Considering your 'ZKP' node, a zk-Rollup (like Starknet or ZK-Sync) provides superior finality and privacy compared to Optimistic Rollups.";
      } else {
        response = `Analyzing ${selectedNode || 'the current vault'}... Based on your Web3 graph, I suggest strengthening the bridge between your 'AI-Agent' and 'SmartContracts' nodes to enable Agentic Commerce protocols.`;
      }
      
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-[#121214] border-l border-zinc-800 w-72 lg:w-80">
      <div className="p-3 border-b border-zinc-800 flex justify-between items-center bg-[#0F0F11]">
        <div className="flex items-center gap-2">
          <BrainCircuit className="w-4 h-4 text-purple-400" />
          <h2 className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">System Intelligence</h2>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10B981]"></span>
          <button onClick={onClose} className="text-zinc-600 hover:text-zinc-300 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* AI Reasoning Stream */}
      <div className="flex-1 overflow-hidden flex flex-col no-scrollbar">
        <div className="p-3 text-[10px] font-mono text-zinc-400 border-b border-zinc-800 bg-[#0A0A0B]">
          <div className="text-purple-400 mb-1 font-bold">[AI ENGINE {new Date().toLocaleTimeString('en-US', { hour12: false })}]</div>
          <p className="leading-tight">Initializing architectural observer... Detected {VAULT_DATA.nodes.length} nodes in local vault.</p>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-4 no-scrollbar">
          {messages.map((m, i) => (
            <div key={i} className="space-y-1">
              <div className={`text-[9px] font-mono font-bold uppercase ${m.role === 'user' ? 'text-blue-500' : 'text-purple-500'}`}>
                {m.role === 'user' ? '> USER_INPUT' : '> ARCHITECT_REASONING'}
              </div>
              <div className={`text-[11px] font-mono leading-relaxed ${m.role === 'user' ? 'text-zinc-300' : 'text-zinc-400 italic'}`}>
                {m.content}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-center gap-1.5 py-1">
              <span className="inline-block w-1 h-3 bg-purple-500 animate-pulse"></span>
              <span className="text-[9px] font-mono text-purple-700 uppercase animate-pulse">Computing...</span>
            </div>
          )}

          {/* Properties Section derived from selection */}
          {selectedNode && (
            <motion.section 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }}
              className="pt-4 mt-4 border-t border-zinc-800 space-y-3"
            >
              <h4 className="text-[9px] uppercase text-zinc-600 font-bold tracking-widest font-mono">Module properties</h4>
              <div className="grid grid-cols-2 gap-2 font-mono text-[9px]">
                <div className="bg-zinc-900/50 p-2 rounded border border-zinc-800/50">
                  <div className="text-zinc-500 uppercase mb-0.5">Category</div>
                  <div className="text-zinc-300 font-bold">{selectedNode.toUpperCase()}</div>
                </div>
                <div className="bg-zinc-900/50 p-2 rounded border border-zinc-800/50">
                  <div className="text-zinc-500 uppercase mb-0.5">Integrity</div>
                  <div className="text-emerald-500 font-bold">STABLE</div>
                </div>
              </div>

              <h4 className="text-[9px] uppercase text-zinc-600 font-bold tracking-widest font-mono pt-2">Security Score</h4>
              <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[94%] shadow-[0_0_8px_rgba(16,185,129,0.4)]"></div>
              </div>
              <div className="flex justify-between text-[8px] font-mono text-zinc-600 uppercase">
                <span>Critical: 0</span>
                <span>Optimized: 94%</span>
              </div>
            </motion.section>
          )}
        </div>
      </div>

      <div className="p-3 bg-[#0A0A0B] border-t border-zinc-800">
        <div className="relative flex flex-col gap-2">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
            placeholder={selectedNode ? `ANALYZE ${selectedNode.toUpperCase()}...` : "ASK THE ARCHITECT..."}
            className="w-full bg-[#111113] border border-zinc-800 rounded p-2 text-[10px] font-mono text-zinc-300 focus:outline-none focus:border-purple-500/50 transition-all resize-none min-h-[60px] placeholder:text-zinc-700 uppercase"
            rows={2}
          />
          <div className="flex items-center justify-between">
            <div className="flex gap-1">
              <button className="px-2 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded text-[8px] font-mono text-zinc-500 transition-colors uppercase">Summary</button>
              <button className="px-2 py-0.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded text-[8px] font-mono text-zinc-500 transition-colors uppercase">Links</button>
            </div>
            <button 
              onClick={handleSend}
              className="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-[9px] font-bold rounded transition-colors uppercase flex items-center gap-1.5"
            >
              Execute <Send className="w-2.5 h-2.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

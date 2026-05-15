export interface Node {
  id: string;
  label: string;
  category: 'core' | 'web3' | 'ai' | 'daily' | 'template';
  description?: string;
}

export interface Link {
  source: string;
  target: string;
}

export const VAULT_DATA: { nodes: Node[]; links: Link[] } = {
  nodes: [
    { id: '00-MOC', label: '00-MOC', category: 'core', description: 'Map of Content - Navigation hub of the vault.' },
    { id: 'Layer2', label: 'Layer 2', category: 'web3', description: 'Scaling solutions build on top of Ethereum (L1).' },
    { id: 'Tokenomics', label: 'Tokenomics', category: 'web3', description: 'The study of the economic systems of digital assets.' },
    { id: 'DeFi', label: 'DeFi 概览', category: 'web3', description: 'Decentralized Finance overview and ecosystem.' },
    { id: 'SmartContracts', label: '智能合约', category: 'web3', description: 'Self-executing contracts with the terms of the agreement directly written into code.' },
    { id: 'AI-Agent', label: 'AI-Agent', category: 'ai', description: 'Autonomous agents powered by Large Language Models.' },
    { id: 'VibeCoding', label: 'Vibe Coding', category: 'ai', description: 'The era of natural language driven programming.' },
    { id: 'AgenticCommerce', label: 'Agentic Commerce', category: 'ai', description: 'Commerce mediated by autonomous AI agents.' },
    { id: 'AISecurity', label: 'AI Security & Privacy', category: 'ai', description: 'Protecting data privacy and integrity in AI systems.' },
    { id: 'DePIN', label: 'DePIN', category: 'web3', description: 'Decentralized Physical Infrastructure Networks.' },
    { id: 'Chainlink', label: 'Chainlink & 预言机', category: 'web3', description: 'Decentralized oracle network connecting smart contracts with real-world data.' },
    { id: 'ZKP', label: 'ZKP 零知识证明', category: 'web3', description: 'Zero-Knowledge Proofs for privacy and scalability.' },
    { id: 'Daily-Note', label: 'Daily-Note-模板', category: 'template', description: 'Standard template for daily activities and logs.' },
    { id: '2026-05-15', label: '2026-05-15', category: 'daily', description: 'Today\'s architectural exploration logs.' },
    { id: '2026-05-14', label: '2026-05-14', category: 'daily' },
    { id: '2026-05-13', label: '2026-05-13', category: 'daily' },
  ],
  links: [
    { source: '00-MOC', target: 'Layer2' },
    { source: '00-MOC', target: 'AI-Agent' },
    { source: '00-MOC', target: 'Tokenomics' },
    { source: '00-MOC', target: 'DeFi' },
    { source: 'Layer2', target: 'ZKP' },
    { source: 'AI-Agent', target: 'VibeCoding' },
    { source: 'AI-Agent', target: 'AgenticCommerce' },
    { source: 'AI-Agent', target: 'AISecurity' },
    { source: 'Tokenomics', target: 'DePIN' },
    { source: 'DeFi', target: 'SmartContracts' },
    { source: 'DeFi', target: 'Chainlink' },
    { source: '2026-05-15', target: '00-MOC' },
    { source: '2026-05-15', target: 'AI-Agent' },
    { source: '2026-05-14', target: 'VibeCoding' },
    { source: '2026-05-13', target: 'Layer2' },
  ]
};

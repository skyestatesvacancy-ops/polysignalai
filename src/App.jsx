import { fetchPolymarketMarkets } from "./polymarket";
import React, { useState, useMemo, useEffect } from 'react';
import {
TrendingUp,
Activity,
Cpu,
Globe,
Bitcoin,
Landmark,
LineChart,
Trophy,
ArrowRight,
Zap,
Search,
Menu,
X,
ChevronRight,
BarChart3,
Network
} from 'lucide-react';

// --- MOCK DATA ---
const MARKETS = [
{ id: 1, category: 'Crypto', title: 'BTC above $90k before Dec 2026', marketProb: 38, aiProb: 52, edge: 14, volume: '$2.4M' },
{ id: 2, category: 'Crypto', title: 'ETH Spot ETF Approval by Q3', marketProb: 65, aiProb: 82, edge: 17, volume: '$5.1M' },
{ id: 3, category: 'Politics', title: 'US Presidential Election Winner (R)', marketProb: 48, aiProb: 55, edge: 7, volume: '$45M' },
{ id: 4, category: 'Economy', title: 'Fed cuts rates in June 2026', marketProb: 22, aiProb: 38, edge: 16, volume: '$1.2M' },
{ id: 5, category: 'World events', title: 'OpenAI releases GPT-5 in 2026', marketProb: 70, aiProb: 88, edge: 18, volume: '$890K' },
{ id: 6, category: 'Crypto', title: 'Solana flips Ethereum in Market Cap', marketProb: 12, aiProb: 25, edge: 13, volume: '$3.5M' },
{ id: 7, category: 'Sports', title: 'Real Madrid wins Champions League', marketProb: 30, aiProb: 35, edge: 5, volume: '$4.2M' },
{ id: 8, category: 'Politics', title: 'UK General Election: Labour Majority', marketProb: 85, aiProb: 92, edge: 7, volume: '$8.1M' },
{ id: 9, category: 'Crypto', title: 'US passes comprehensive crypto regulation', marketProb: 45, aiProb: 60, edge: 15, volume: '$1.8M' },
{ id: 10, category: 'Economy', title: 'US Inflation drops below 2%', marketProb: 40, aiProb: 50, edge: 10, volume: '$950K' },
];

// --- COMPONENTS ---

// 1. Navigation Bar
const Navbar = ({ activePage, setActivePage }) => {
const [isOpen, setIsOpen] = useState(false);

const navItems = [
{ id: 'home', label: 'Home' },
{ id: 'crypto', label: 'Crypto Signals' },
{ id: 'all', label: 'All Markets' }
];

return (
<nav className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/10">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="flex items-center justify-between h-20">
<div className="flex items-center gap-2 cursor-pointer" onClick={() => setActivePage('home')}>
<div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.5)]">
<Network className="text-white w-6 h-6" />
</div>
<span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 tracking-tight">
PolySignalAI
</span>
</div>
{/* Desktop Nav */}
<div className="hidden md:block">
<div className="ml-10 flex items-baseline space-x-8">
{navItems.map((item) => (
<button
 key={item.id}
 onClick={() => setActivePage(item.id)}
 className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
 activePage === item.id
? 'text-white bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]'
: 'text-gray-400 hover:text-white hover:bg-white/5'
}`}
>
{item.label}
</button>
))}
<button className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 shadow-[0_0_15px_rgba(37,99,235,0.4)] transition-all">
Connect Wallet
</button>
</div>
</div>

{/* Mobile menu button */}
<div className="md:hidden flex items-center">
<button
 onClick={() => setIsOpen(!isOpen)}
 className="text-gray-400 hover:text-white p-2"
>
{isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
</button>
</div>
</div>
</div>

{/* Mobile Nav */}
{isOpen && (
<div className="md:hidden bg-[#111] border-b border-white/10">
<div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
{navItems.map((item) => (
<button
 key={item.id}
 onClick={() => {
 setActivePage(item.id);
 setIsOpen(false);
}}
 className={`block w-full text-left px-3 py-4 rounded-md text-base font-medium ${
 activePage === item.id ? 'text-white bg-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'
}`}
>
{item.label}
</button>
))}
</div>
</div>
)}
</nav>
);
};

// 2. Signal Card Component
const SignalCard = ({ market }) => {
return (
<div className="bg-[#121214] border border-white/5 hover:border-blue-500/30 rounded-2xl p-6 transition-all duration-300 relative overflow-hidden group shadow-lg flex flex-col h-full">
{/* Glow Effect */}
<div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-300 rounded-2xl"></div>
<div className="relative z-10 flex-1 flex flex-col">
<div className="flex justify-between items-start mb-4">
<span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
{market.category}
</span>
<span className="text-gray-500 text-xs flex items-center gap-1">
<Activity className="w-3 h-3" /> Vol: {market.volume}
</span>
</div>

<h3 className="text-lg font-medium text-gray-100 mb-6 flex-1 leading-snug">
{market.title}
</h3>

<div className="space-y-4 mb-6">
{/* Market Prob */}
<div>
<div className="flex justify-between text-sm mb-1.5">
<span className="text-gray-400">Market Probability</span>
<span className="text-white font-semibold">{market.marketProb}%</span>
</div>
<div className="w-full bg-gray-800 rounded-full h-2">
<div
 className="bg-gray-500 h-2 rounded-full transition-all duration-1000"
 style={{ width: `${market.marketProb}%` }}
 ></div>
</div>
</div>

{/* AI Prob */}
<div>
<div className="flex justify-between text-sm mb-1.5">
<span className="text-purple-400 font-medium flex items-center gap-1">
<Cpu className="w-3 h-3" /> AI Probability
</span>
<span className="text-purple-400 font-semibold">{market.aiProb}%</span>
</div>
<div className="w-full bg-gray-800 rounded-full h-2 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
<div
 className="bg-gradient-to-r from-purple-600 to-blue-500 h-2 rounded-full transition-all duration-1000 relative"
 style={{ width: `${market.aiProb}%` }}
>
<div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
</div>
</div>
</div>
</div>

<div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
<div className="flex flex-col">
<span className="text-xs text-gray-500 uppercase tracking-wider">Edge Detected</span>
<span className="text-2xl font-bold text-emerald-400 flex items-center gap-1">
<TrendingUp className="w-5 h-5" /> +{market.edge}%
</span>
</div>
<button className="px-4 py-2 bg-white/5 hover:bg-blue-600 hover:text-white text-blue-400 text-sm font-medium rounded-xl transition-colors border border-white/5 hover:border-transparent flex items-center gap-2">
View Market <ChevronRight className="w-4 h-4" />
</button>
</div>
</div>
</div>
);
};

// 3. Pages
const HomePage = ({ setActivePage, liveMarkets }) => {
const topMarkets = liveMarkets.slice(0, 3);

const steps = [
{ icon: <Search className="w-6 h-6 text-blue-400" />, title: "Scan Markets", desc: "Our AI continuously monitors thousands of Polymarket prediction contracts 24/7." },
{ icon: <Network className="w-6 h-6 text-purple-400" />, title: "Analyze Data", desc: "It ingests real-time news, social sentiment, on-chain metrics, and historical trends." },
{ icon: <Cpu className="w-6 h-6 text-blue-400" />, title: "Calculate Probabilities", desc: "Advanced neural networks calculate the true intrinsic probability of the event." },
{ icon: <Zap className="w-6 h-6 text-emerald-400" />, title: "Find the Edge", desc: "We highlight mispriced markets where AI probability significantly differs from the crowd." }
];

return (
<div className="flex flex-col gap-24 pb-20">
{/* Hero Section */}
<section className="relative pt-20 pb-10 overflow-hidden">
{/* Abstract Backgrounds */}
<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none"></div>
<div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[100px] pointer-events-none"></div>
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8 backdrop-blur-md">
<span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
AI Engine Status: <span className="text-white font-medium">Online & Scanning</span>
</div>
<h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6">
Trade with <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-blue-500">Machine Intelligence</span>
</h1>
<p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
PolySignalAI discovers mispriced prediction markets on Polymarket.
Compare crowd sentiment against deep-learning probabilities to find your edge.
</p>
<div className="flex flex-col sm:flex-row justify-center gap-4">
<button
 onClick={() => setActivePage('all')}
 className="px-8 py-4 rounded-xl text-lg font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all flex items-center justify-center gap-2 group"
>
View Live Signals <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
</button>
<button className="px-8 py-4 rounded-xl text-lg font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-md transition-all flex items-center justify-center gap-2">
<BarChart3 className="w-5 h-5 text-gray-400" /> Read Methodology
</button>
</div>
</div>
</section>

{/* Top Opportunities */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
<div className="flex items-center justify-between mb-10">
<div>
<h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
<Zap className="text-emerald-400 w-8 h-8" /> Top Opportunities Today
</h2>
<p className="text-gray-400">Markets with the highest positive edge variance.</p>
</div>
<button
 onClick={() => setActivePage('all')}
 className="hidden sm:flex text-blue-400 hover:text-blue-300 font-medium items-center gap-1"
>
View all markets <ArrowRight className="w-4 h-4" />
</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{topMarkets.map((market, index) => (
  <div key={index} className="p-4 border rounded-lg bg-gray-900">
    <h3 className="text-lg font-semibold">{market.title}</h3>
    <p>Market Probability: {market.marketProb}%</p>
    <p>Volume: {market.volume}</p>
  </div>
))}
</div>
</section>

{/* How It Works */}
<section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative">
<div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/5 to-transparent pointer-events-none rounded-3xl"></div>
<div className="bg-[#121214]/50 border border-white/5 rounded-3xl p-8 md:p-12 relative z-10">
<div className="text-center mb-16">
<h2 className="text-3xl font-bold text-white mb-4">How PolySignalAI Works</h2>
<p className="text-gray-400 max-w-2xl mx-auto">Our proprietary architecture processes millions of data points to generate actionable trading signals.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
{steps.map((step, idx) => (
<div key={idx} className="relative group">
{idx !== steps.length - 1 && (
<div className="hidden lg:block absolute top-8 left-[60%] w-full h-[2px] bg-gradient-to-r from-blue-500/20 to-transparent z-0"></div>
)}
<div className="bg-[#1a1a1f] border border-white/5 rounded-2xl p-6 relative z-10 h-full hover:-translate-y-2 transition-transform duration-300 shadow-xl">
<div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner">
{step.icon}
</div>
<div className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Step {idx + 1}</div>
<h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
<p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
</div>
</div>
))}
</div>
</div>
</section>
</div>
);
};

const CryptoSignalsPage = () => {
const cryptoMarkets = MARKETS.filter(m => m.category === 'Crypto');

return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full min-h-screen">
<div className="mb-10">
<h1 className="text-4xl font-bold text-white flex items-center gap-3 mb-4">
<Bitcoin className="w-10 h-10 text-orange-400" /> Crypto Signals
</h1>
<p className="text-gray-400 text-lg">AI-powered analysis specifically tuned for digital asset prediction markets.</p>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{cryptoMarkets.map(market => <SignalCard key={market.id} market={market} />)}
</div>
{cryptoMarkets.length === 0 && (
<div className="text-center py-20 bg-white/5 rounded-2xl border border-white/5">
<p className="text-gray-400">No crypto signals currently active. Check back later.</p>
</div>
)}
</div>
);
};

const AllMarketsPage = () => {
const [activeCategory, setActiveCategory] = useState('All');
const categories = ['All', 'Crypto', 'Politics', 'Economy', 'World events', 'Sports'];
const filteredMarkets = useMemo(() => {
if (activeCategory === 'All') return MARKETS;
return MARKETS.filter(m => m.category === activeCategory);
}, [activeCategory]);

return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full min-h-screen">
<div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
<div>
<h1 className="text-4xl font-bold text-white mb-4">Market Radar</h1>
<p className="text-gray-400 text-lg">Browse all AI-analyzed Polymarket contracts.</p>
</div>
{/* Search & Filter */}
<div className="flex flex-col sm:flex-row gap-4">
<div className="relative">
<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
<input
type="text"
 placeholder="Search markets..."
 className="pl-10 pr-4 py-2.5 bg-[#121214] border border-white/10 rounded-xl text-white focus:outline-none focus:border-blue-500/50 w-full sm:w-64 transition-colors"
 />
</div>
</div>
</div>

{/* Categories Horizontal Scroll */}
<div className="flex overflow-x-auto pb-4 mb-8 gap-2 scrollbar-hide">
{categories.map(cat => (
<button
 key={cat}
 onClick={() => setActiveCategory(cat)}
 className={`px-5 py-2.5 rounded-xl whitespace-nowrap text-sm font-medium transition-all ${
 activeCategory === cat
? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.4)]'
: 'bg-[#121214] border border-white/5 text-gray-400 hover:text-white hover:border-white/20'
}`}
>
{cat}
</button>
))}
</div>
{/* Grid */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
{filteredMarkets.map(market => <SignalCard key={market.id} market={market} />)}
</div>
</div>
);
};

// 4. Footer
const Footer = () => (
<footer className="border-t border-white/10 bg-[#0a0a0a] pt-16 pb-8">
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
<div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
<div className="col-span-1 md:col-span-2">
<div className="flex items-center gap-2 mb-6">
<div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
<Network className="text-white w-5 h-5" />
</div>
<span className="text-xl font-bold text-white">PolySignalAI</span>
</div>
<p className="text-gray-400 max-w-sm mb-6">
Advanced artificial intelligence analyzing prediction markets to uncover asymmetric trading opportunities.
</p>
<div className="flex items-center gap-4 text-gray-400">
{/* Social Icons Placeholders */}
<div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white cursor-pointer transition-colors border border-white/5"><span className="font-bold">X</span></div>
<div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white cursor-pointer transition-colors border border-white/5">D</div>
<div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white cursor-pointer transition-colors border border-white/5">T</div>
</div>
</div>
<div>
<h4 className="text-white font-semibold mb-6">Platform</h4>
<ul className="space-y-3 text-gray-400 text-sm">
<li className="hover:text-blue-400 cursor-pointer transition-colors">Markets</li>
<li className="hover:text-blue-400 cursor-pointer transition-colors">Crypto Signals</li>
<li className="hover:text-blue-400 cursor-pointer transition-colors">AI Methodology</li>
<li className="hover:text-blue-400 cursor-pointer transition-colors">Pricing</li>
</ul>
</div>
<div>
<h4 className="text-white font-semibold mb-6">Legal</h4>
<ul className="space-y-3 text-gray-400 text-sm">
<li className="hover:text-blue-400 cursor-pointer transition-colors">Terms of Service</li>
<li className="hover:text-blue-400 cursor-pointer transition-colors">Privacy Policy</li>
<li className="hover:text-blue-400 cursor-pointer transition-colors">Risk Disclaimer</li>
</ul>
</div>
</div>
<div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
<p>© 2026 PolySignalAI. All rights reserved.</p>
<p>
Disclaimer: Prediction markets involve high risk. PolySignalAI provides data analytics, not financial advice.
</p>
</div>
</div>
</footer>
);

// --- MAIN APP ---
export default function App() {
    const [liveMarkets, setLiveMarkets] = useState([]);

useEffect(() => {
  async function loadMarkets() {
    const markets = await fetchPolymarketMarkets();
    console.log("LIVE MARKETS:", markets);
    setLiveMarkets(markets);
  }

  loadMarkets();
}, []);
const [activePage, setActivePage] = useState('home');

return (
<div className="min-h-screen bg-[#0a0a0a] text-gray-100 font-sans selection:bg-blue-500/30">
{/* Global CSS overrides for custom styling not easily handled by Tailwind utility classes alone */}
<style dangerouslySetInnerHTML={{__html: `
 @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
 body { font-family: 'Inter', sans-serif; background-color: #0a0a0a; }
 .scrollbar-hide::-webkit-scrollbar { display: none; }
 .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
 `}} />
<Navbar activePage={activePage} setActivePage={setActivePage} />
<main className="w-full">
{activePage === "home" && (
  <HomePage
    setActivePage={setActivePage}
    liveMarkets={liveMarkets}
  />
)}
{activePage === 'crypto' && <CryptoSignalsPage />}
{activePage === 'all' && <AllMarketsPage />}
</main>

<Footer />
</div>
);
}
import { useState } from 'react';
import { Widget } from './components/Widget';
import { 
  Bot, 
  MessageSquare, 
  Settings, 
  Users, 
  Zap,
  ArrowRight,
  Globe,
  Code,
  Sparkles,
  ChevronRight,
  Github
} from 'lucide-react';

export default function App() {
  const [businessContext] = useState(
    "You are an AI sales agent for Sherpa OSS. We provide an open-source AI agent that helps companies convert website visitors into customers by answering questions, qualifying leads, and capturing emails 24/7."
  );

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white selection:bg-indigo-500/30 font-sans selection:text-indigo-200">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0A0A0B]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-500 rounded-lg flex items-center justify-center">
              <Bot size={20} className="text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight">Sherpa OSS</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
            <a href="#pricing" className="hover:text-white transition-colors">Documentation</a>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
              <Github size={18} />
              <span className="hidden sm:inline">Star on GitHub</span>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-sm mb-8 text-indigo-300">
            <Sparkles size={14} />
            <span>The open-source AI Sales Agent</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
            Turn more website visitors <br className="hidden md:block" /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              into customers.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Deploy an intelligent AI agent on your website that engages visitors, answers product questions, and captures qualified leads while you sleep.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="h-12 px-8 rounded-lg bg-white text-black font-semibold hover:bg-gray-100 transition-colors flex items-center gap-2">
              Deploy Your Agent <ArrowRight size={18} />
            </button>
            <button className="h-12 px-8 rounded-lg bg-white/5 border border-white/10 font-semibold hover:bg-white/10 transition-colors flex items-center gap-2">
              <Code size={18} /> View Source
            </button>
          </div>
        </div>
      </section>

      {/* Demo UI / Dashboard preview */}
      <section className="max-w-5xl mx-auto px-6 pb-32">
        <div className="rounded-2xl border border-white/10 bg-[#111113] shadow-2xl overflow-hidden shadow-indigo-500/10">
          <div className="h-12 border-b border-white/10 flex items-center px-4 gap-2 bg-[#0A0A0B]">
            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
          </div>
          <div className="p-8 md:p-12 text-center relative overflow-hidden">
             
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10 text-left">
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
                  <MessageSquare className="text-indigo-400 mb-4" size={24} />
                  <h3 className="font-semibold mb-2">Visitor Engagement</h3>
                  <p className="text-sm text-gray-400">Proactively engage visitors who spend more than 30 seconds on pricing pages.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
                  <DatabaseIcon className="text-cyan-400 mb-4" size={24} />
                  <h3 className="font-semibold mb-2">Lead Qualification</h3>
                  <p className="text-sm text-gray-400">Ask the right questions to qualify leads before routing them to your sales team.</p>
                </div>
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
                  <Users className="text-purple-400 mb-4" size={24} />
                  <h3 className="font-semibold mb-2">CRM Sync</h3>
                  <p className="text-sm text-gray-400">Automatically push captured leads directly into Salesforce, Hubspot, or Notion.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 border-t border-white/10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything you need to convert</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Open-source doesn't mean feature-poor. Sherpa OSS comes packed with enterprise-grade capabilities out of the box.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <Feature 
              icon={<Zap className="text-yellow-400" />}
              title="Instant Responses"
              description="Powered by Gemini 2.0 Flash, your agent responds to queries natively in under 500ms."
            />
            <Feature 
              icon={<Globe className="text-blue-400" />}
              title="Knowledge Base Integration"
              description="Point Sherpa at your website URL or upload your docs. It learns your entire business instantly."
            />
            <Feature 
              icon={<Settings className="text-gray-400" />}
              title="Fully Customizable"
              description="Change colors, tone, avatar, and system prompts. Make the agent truly represent your brand."
            />
          </div>
          <div className="bg-gradient-to-br from-[#1A1A24] to-[#0A0A0B] rounded-2xl border border-white/10 p-8 flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
             <div className="relative z-10 w-full max-w-sm">
                <div className="bg-[#2A2A35] rounded-t-xl p-4 flex items-center gap-3 border-b border-white/10">
                   <div className="w-8 h-8 rounded-full bg-indigo-500 flex items-center justify-center">
                      <Bot size={16} className="text-white" />
                   </div>
                   <div>
                     <p className="text-sm font-medium">Sherpa Agent</p>
                     <p className="text-xs text-green-400">Online</p>
                   </div>
                </div>
                <div className="bg-[#1E1E28] rounded-b-xl p-4 space-y-4">
                  <div className="bg-[#2A2A35] p-3 rounded-lg rounded-tl-sm w-4/5 text-sm text-gray-200">
                    Hi! I see you're looking at our Enterprise features. Any questions I can answer?
                  </div>
                  <div className="bg-indigo-600 p-3 rounded-lg rounded-tr-sm w-3/4 ml-auto text-sm text-white">
                    Does it integrate with Salesforce?
                  </div>
                  <div className="bg-[#2A2A35] p-3 rounded-lg rounded-tl-sm w-5/6 text-sm text-gray-200">
                    Yes! We have a native Salesforce integration that automatically syncs qualified leads. Would you like me to capture your email to setup a demo?
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/10 bg-gradient-to-b from-transparent to-indigo-950/20">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold mb-6">Ready to maximize your conversions?</h2>
          <p className="text-xl text-gray-400 mb-10">
            Join hundreds of forward-thinking companies using Sherpa OSS to capture leads passively.
          </p>
          <button className="h-14 px-8 rounded-full bg-indigo-500 text-white font-semibold hover:bg-indigo-600 transition-colors flex items-center gap-2 mx-auto text-lg shadow-lg shadow-indigo-500/25">
            Get Started for Free <ChevronRight size={20} />
          </button>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 text-center text-gray-500 text-sm">
        <p>Â© 2026 Sherpa OSS. Built as an open-source alternative.</p>
        <p className="mt-2">Try the live widget in the bottom right corner â</p>
      </footer>

      {/* The AI Sales Agent Widget */}
      <Widget 
        businessContext={businessContext} 
        themeColor="#6366f1" // indigo-500
        onLeadCapture={(email) => console.log("Lead captured:", email)} 
      />
    </div>
  );
}

function Feature({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-400 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

function DatabaseIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5V19A9 3 0 0 0 21 19V5" />
      <path d="M3 12A9 3 0 0 0 21 12" />
    </svg>
  );
}



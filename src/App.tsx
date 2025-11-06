export default function App() {
  const tools = [
    { name: "ChatGPT", description: "AI assistant for coding, debugging and documentation.", link: "https://chat.openai.com/" },
    { name: "GitHub Copilot", description: "AI pair programmer that suggests code while typing.", link: "https://github.com/features/copilot" },
    { name: "Claude AI", description: "AI assistant by Anthropic with deep reasoning.", link: "https://claude.ai/" },
    { name: "Google Gemini", description: "Google’s AI for coding, analysis and automation.", link: "https://ai.google/" },
    { name: "Perplexity AI", description: "AI-powered search with citations and precision.", link: "https://perplexity.ai/" },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white relative overflow-hidden">
      
      {/* Techy Dark Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a1a_0%,_#0a0a0a_70%)]"></div>
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ backgroundImage: "linear-gradient(#222 1px, transparent 1px), linear-gradient(90deg, #222 1px, transparent 1px)", backgroundSize: "40px 40px" }}>
      </div>

      {/* Header (Simple, no toggle) */}
      <header className="relative z-10 w-full px-6 py-4 bg-black/30 backdrop-blur-md border-b border-gray-800 flex items-center">
        <h1 className="text-lg font-semibold tracking-wide">⚙ AI Tools</h1>
      </header>

      {/* Main UI */}
      <main className="relative z-10 flex flex-col items-center py-12 px-6">
        <h2 className="text-3xl font-bold mb-10">Top 5 AI Tools for Developers</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
          {tools.map((tool, i) => (
            <div
              key={i}
              className="p-6 rounded-xl border border-gray-700 bg-white/5 backdrop-blur-lg transition-all
                         hover:border-blue-500 hover:shadow-blue-500/20 hover:shadow-xl"
            >
              <h3 className="text-xl font-semibold">{tool.name}</h3>
              <p className="text-gray-300 mt-2 text-sm">{tool.description}</p>
              <a href={tool.link} target="_blank" className="text-blue-400 mt-4 inline-block hover:underline">
                Visit →
              </a>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

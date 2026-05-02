import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Trash2, ShieldCheck, Lock, Lightbulb, Search } from 'lucide-react'

// Basic Types
interface Idea {
    id: number
    text: string
    category: string
    date: string
}

function App() {
    const [ideas, setIdeas] = useState<Idea[]>(() => {
        const saved = localStorage.getItem('idea-vault')
        return saved ? JSON.parse(saved) : []
    })
    const [newIdea, setNewIdea] = useState('')
    const [category, setCategory] = useState('Business')
    const [isUnlocked, setIsUnlocked] = useState(false) // Fake security check :)

    // Save to local storage whenever ideas change
    useEffect(() => {
        localStorage.setItem('idea-vault', JSON.stringify(ideas))
    }, [ideas])

    const addIdea = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newIdea.trim()) return

        const idea: Idea = {
            id: Date.now(),
            text: newIdea,
            category,
            date: new Date().toLocaleDateString()
        }

        setIdeas([idea, ...ideas]) // Add to top
        setNewIdea('')
    }

    const deleteIdea = (id: number) => {
        setIdeas(ideas.filter(idea => idea.id !== id))
    }

    // --- Intro Lock Screen Logic ---
    if (!isUnlocked) {
        return (
            <div className="min-h-screen bg-[#1a1a1d] flex flex-col items-center justify-center p-4">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="bg-[#2d2d30] p-8 rounded-3xl border border-white/5 shadow-2xl text-center max-w-sm w-full"
                >
                    <div className="w-20 h-20 bg-amber-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-amber-500/20">
                        <Lock className="text-amber-400 w-10 h-10" />
                    </div>
                    <h1 className="text-2xl font-bold text-white mb-2">My Idea Vault</h1>
                    <p className="text-gray-400 mb-8 text-sm">Access your secure brain storage.</p>

                    <button
                        onClick={() => setIsUnlocked(true)}
                        className="w-full py-3 bg-gradient-to-r from-amber-500 to-yellow-600 rounded-xl font-bold text-black hover:scale-105 active:scale-95 transition shadow-lg shadow-amber-500/20"
                    >
                        Unlock Vault 🔓
                    </button>
                </motion.div>
            </div>
        )
    }

    // --- Main Vault Interface ---
    return (
        <div className="min-h-screen bg-[#1a1a1d] text-gray-200 p-4 font-sans selection:bg-amber-500/30">
            <div className="max-w-2xl mx-auto pt-10">

                {/* Header */}
                <header className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                        <div className="bg-amber-500/10 p-2 rounded-lg border border-amber-500/20">
                            <ShieldCheck className="text-amber-400" />
                        </div>
                        <h1 className="text-2xl font-bold text-white tracking-tight">Idea Vault <span className="text-amber-500">.</span></h1>
                    </div>
                    <div className="text-xs text-gray-500 font-mono border border-gray-700 px-2 py-1 rounded">
                        SECURE: ENCRYPTED (Simulated)
                    </div>
                </header>

                {/* Input Area */}
                <motion.form
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    onSubmit={addIdea}
                    className="bg-[#2d2d30] p-4 rounded-2xl border border-white/5 shadow-xl mb-8 group focus-within:border-amber-500/50 transition-colors"
                >
                    <div className="flex flex-col gap-3">
                        <div className="flex gap-2 mb-1">
                            {['Business', 'Tech', 'Marketing', 'Life'].map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setCategory(cat)}
                                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${category === cat
                                            ? 'bg-amber-500 text-black'
                                            : 'bg-white/5 text-gray-400 hover:bg-white/10'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newIdea}
                                onChange={(e) => setNewIdea(e.target.value)}
                                placeholder="Type your brilliant idea here..."
                                className="flex-1 bg-transparent border-none outline-none text-white placeholder-gray-500 text-lg"
                                autoFocus
                            />
                            <button
                                type="submit"
                                disabled={!newIdea.trim()}
                                className="bg-white/10 hover:bg-amber-500 hover:text-black p-2 rounded-xl transition-all disabled:opacity-30 disabled:hover:bg-white/10 disabled:hover:text-gray-400"
                            >
                                <Plus />
                            </button>
                        </div>
                    </div>
                </motion.form>

                {/* Ideas List */}
                <div className="space-y-4">
                    <AnimatePresence>
                        {ideas.map((idea) => (
                            <motion.div
                                key={idea.id}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, x: -20 }}
                                layout
                                className="group relative bg-[#222225] border border-white/5 hover:border-amber-500/30 rounded-xl p-5 shadow-lg transition-all hover:shadow-amber-500/5"
                            >
                                <div className="flex justify-between items-start">
                                    <div className="flex-1">
                                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase bg-white/5 text-gray-400 mb-2 border border-white/5">
                                            {idea.category}
                                        </span>
                                        <p className="text-gray-200 leading-relaxed font-medium">
                                            {idea.text}
                                        </p>
                                        <p className="text-xs text-gray-600 mt-3 font-mono">
                                            {idea.date}
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => deleteIdea(idea.id)}
                                        className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-400 transition-all absolute top-2 right-2"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>

                                {/* Gold Glow Effect on Hover */}
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-500/0 via-amber-500/0 to-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {ideas.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-20 text-gray-600"
                        >
                            <Lightbulb className="mx-auto mb-4 w-12 h-12 opacity-20" />
                            <p>The vault is empty.</p>
                            <p className="text-sm">Start filling it with gold.</p>
                        </motion.div>
                    )}
                </div>

            </div>
        </div>
    )
}

export default App

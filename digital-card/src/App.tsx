import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, ExternalLink, Mail, Music } from 'lucide-react'

// Profile Data
const PROFILE = {
    name: "윤장조 (Yoon Jang-jo)",
    title: "CREATOR",
    desc: "세상을 바꾸는 플레이리스트를 만듭니다.",
    portfolio: "https://youtube.com/@tovibeto", // Updated to @tovibeto based on user request
    playlist: ["Focus Time", "Coding Chill", "Midnight Vibe", "Workout Energy"]
}

function App() {
    const [isPlaying, setIsPlaying] = useState(false)
    const [activeTrack, setActiveTrack] = useState(0)

    // Toggle play state
    const togglePlay = () => setIsPlaying(!isPlaying)

    // Next track simulation
    const nextTrack = () => {
        setActiveTrack((prev) => (prev + 1) % PROFILE.playlist.length)
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-[#121212] relative overflow-hidden">
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-blue-900/20 pointer-events-none" />

            {/* Main Card Container */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative w-full max-w-md bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl z-10"
            >
                {/* Vinyl Record Animation */}
                <div className="relative w-64 h-64 mx-auto mb-8">
                    <motion.div
                        animate={{ rotate: isPlaying ? 360 : 0 }}
                        transition={{
                            repeat: Infinity,
                            duration: 10,
                            ease: "linear",
                            type: "tween"
                        }}
                        style={{ originX: 0.5, originY: 0.5 }}
                        className="w-full h-full rounded-full bg-neutral-800 shadow-xl border-4 border-neutral-700 flex items-center justify-center relative overflow-hidden"
                    >
                        {/* Vinyl Grooves */}
                        <div className="absolute inset-0 rounded-full border-[24px] border-neutral-900 opacity-50" />
                        <div className="absolute inset-4 rounded-full border border-neutral-700 opacity-30" />
                        <div className="absolute inset-8 rounded-full border border-neutral-700 opacity-30" />
                        <div className="absolute inset-12 rounded-full border border-neutral-700 opacity-30" />

                        {/* Center Label */}
                        <div className="w-24 h-24 bg-gradient-to-tr from-pink-500 to-violet-500 rounded-full flex items-center justify-center z-10 shadow-inner">
                            <Music className="text-white/80 w-8 h-8" />
                        </div>

                        {/* Glossy Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent rounded-full pointer-events-none" />
                    </motion.div>

                    {/* Tone Arm (Decoration) */}
                    <motion.div
                        animate={{ rotate: isPlaying ? 25 : 0 }}
                        className="absolute -top-4 -right-4 w-32 h-4 bg-neutral-600 rounded-full origin-top-left shadow-lg transform rotate-0 transition-transform duration-700"
                    >
                        <div className="absolute right-0 top-0 w-8 h-6 bg-neutral-400 rounded-sm" />
                    </motion.div>
                </div>

                {/* Info Section */}
                <div className="text-center space-y-2 mb-8">
                    <motion.h2
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-white/50 text-xs tracking-[0.3em] font-medium"
                    >
                        {PROFILE.title}
                    </motion.h2>
                    <motion.h1
                        className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-300 via-purple-300 to-indigo-300"
                    >
                        {PROFILE.name}
                    </motion.h1>
                    <p className="text-white/70 text-sm font-light italic">
                        "{PROFILE.desc}"
                    </p>
                </div>

                {/* Playlist / Links */}
                <div className="space-y-4">
                    {/* Now Playing Bar */}
                    <div className="bg-white/5 rounded-xl p-4 flex items-center justify-between border border-white/5">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <div className="w-10 h-10 rounded bg-white/10 flex-shrink-0 flex items-center justify-center">
                                <Music size={16} className="text-pink-400" />
                            </div>
                            <div className="flex flex-col min-w-0">
                                <span className="text-xs text-white/50 uppercase tracking-wider">Now Playing</span>
                                <motion.span
                                    key={activeTrack}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-sm font-medium truncate"
                                >
                                    {PROFILE.playlist[activeTrack]}
                                </motion.span>
                            </div>
                        </div>

                        <button
                            onClick={togglePlay}
                            className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition active:scale-95 shadow-lg shadow-white/20"
                        >
                            {isPlaying ? <Pause size={18} fill="black" /> : <Play size={18} fill="black" className="ml-0.5" />}
                        </button>
                    </div>

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-3">
                        <a
                            href={PROFILE.portfolio}
                            target="_blank"
                            className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition backdrop-blur-sm group"
                        >
                            <ExternalLink size={16} className="text-pink-400 group-hover:scale-110 transition" />
                            <span className="text-sm font-medium text-white/90">Portfolio</span>
                        </a>
                        <button
                            onClick={nextTrack}
                            className="flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition backdrop-blur-sm group"
                        >
                            <Mail size={16} className="text-purple-400 group-hover:scale-110 transition" />
                            <span className="text-sm font-medium text-white/90">Contact</span>
                        </button>
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 flex justify-center gap-1">
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                </div>
            </motion.div>
        </div>
    )
}

export default App

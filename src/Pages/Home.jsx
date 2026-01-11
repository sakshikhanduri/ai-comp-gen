import React, { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import Select from 'react-select'
import { BsStars } from 'react-icons/bs'
import { HiOutlineCode } from 'react-icons/hi'
import Editor from '@monaco-editor/react'
import { IoCloseSharp, IoCopy } from 'react-icons/io5'
import { PiExportBold } from 'react-icons/pi'
import { ImNewTab } from 'react-icons/im'
import { FiRefreshCcw } from 'react-icons/fi'
import { GoogleGenAI } from "@google/genai"
import { ClipLoader } from 'react-spinners'
import { toast } from 'react-toastify'

const Home = () => {
    const options = [
        { value: 'html-css', label: 'HTML + CSS' },
        { value: 'html-tailwind', label: 'HTML + Tailwind CSS' },
        { value: 'html-bootstrap', label: 'HTML + Bootstrap' },
        { value: 'html-css-js', label: 'HTML + CSS + JS' },
        { value: 'html-tailwind-bootstrap', label: 'HTML + Tailwind + Bootstrap' },
    ]

    const [theme, setTheme] = useState('dark')
    const [outputScreen, setOutputScreen] = useState(false)
    const [tab, setTab] = useState(1)
    const [prompt, setPrompt] = useState('')
    const [frameWork, setFrameWork] = useState(options[0])
    const [code, setCode] = useState('')
    const [loading, setLoading] = useState(false)
    const [isNewTabOpen, setIsNewTabOpen] = useState(false)
    const [refreshKey, setRefreshKey] = useState(0)

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])

    function extractCode(response) {
        const match = response.match(/```(?:\w+)?\n?([\s\S]*?)```/)
        return match ? match[1].trim() : response.trim()
    }
    const ai = new GoogleGenAI({
        apiKey: import.meta.env.VITE_GEMINI_API_KEY
    })


    async function getResponse() {
        if (!prompt.trim()) return toast.error('Please describe your component first')
        try {
            setLoading(true)
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: `Generate a modern responsive UI component.\nFramework: ${frameWork.value}\nPrompt: ${prompt}`
            })
            setCode(extractCode(response.text))
            setOutputScreen(true)
        } catch (e) {
            toast.error('Generation failed')
        } finally {
            setLoading(false)
        }
    }

    const copyCode = async () => {
        await navigator.clipboard.writeText(code)
        toast.success('Copied!')
    }

    const downnloadFile = () => {
        const blob = new Blob([code], { type: 'text/html' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'GenUI-Code.html'
        a.click()
        URL.revokeObjectURL(url)
    }

    return (
        <div className="min-h-screen bg-white dark:bg-[#0B0B10] text-black dark:text-white transition-colors">
            <Navbar theme={theme} setTheme={setTheme} />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 lg:px-16 py-6">
                {/* Left */}
                <div className="rounded-xl bg-gray-100 dark:bg-[#141319] p-6">
                    <h3 className="text-2xl font-bold w-full py-6 rounded-xl bg-gradient-to-r from-purple-400 to-purple-600 mt-5 p-5">AI Component Generator</h3>
                    <p className="text-sm opacity-70 mt-1">Describe your idea, preview instantly.</p>

                    <p className="mt-4 font-semibold">Framework</p>
                    {/* <Select
                        className="mt-2"
                        options={options}
                        value={frameWork}
                        onChange={setFrameWork}
                    /> */}
                    <Select
                        className='mt-2'
                        options={options}
                        value={frameWork}
                        styles={{
                            control: (base) => ({
                                ...base,
                                backgroundColor: "#111",
                                borderColor: "#333",
                                color: "#fff",
                                boxShadow: "none",
                                "&:hover": { borderColor: "#555" }
                            }),
                            menu: (base) => ({
                                ...base,
                                backgroundColor: "#111",
                                color: "#fff"
                            }),
                            option: (base, state) => ({
                                ...base,
                                backgroundColor: state.isSelected
                                    ? "#333"
                                    : state.isFocused
                                        ? "#222"
                                        : "#111",
                                color: "#fff",
                                "&:active": { backgroundColor: "#444" }
                            }),
                            singleValue: (base) => ({ ...base, color: "#fff" }),
                            placeholder: (base) => ({ ...base, color: "#aaa" }),
                            input: (base) => ({ ...base, color: "#fff" })
                        }}
                        onChange={(selected) => setFrameWork(selected)}
                    />

                    <p className="mt-5 font-semibold">Prompt</p>
                    <textarea
                        value={prompt}
                        onChange={e => setPrompt(e.target.value)}
                        className="w-full min-h-[180px] mt-2 p-3 rounded-xl bg-white dark:bg-black/40 border border-gray-300 dark:border-gray-700"
                        placeholder="Describe your component..."
                    />

                    <button
                        onClick={getResponse}
                        className="mt-4 w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 hover:opacity-90"
                    >
                        {loading ? <ClipLoader size={18} color="black" /> : <BsStars color='yellow' />}
                        Generate Code
                    </button>
                </div>

                {/* Right */}
                <div className="rounded-xl overflow-hidden bg-gray-100 dark:bg-[#141319]">
                    {!outputScreen ? (
                        <div className="h-full flex flex-col items-center justify-center opacity-70">
                            <HiOutlineCode size={40} />
                            <p className="mt-2">Your output appears here</p>
                        </div>
                    ) : (
                        <>
                            <div className="flex gap-2 p-2 bg-gray-200 dark:bg-[#17171C]">
                                <button onClick={() => setTab(1)} className={`flex-1 py-2 rounded ${tab === 1 ? 'bg-purple-600 text-white' : ''}`}>Code</button>
                                <button onClick={() => setTab(2)} className={`flex-1 py-2 rounded ${tab === 2 ? 'bg-purple-600 text-white' : ''}`}>Preview</button>
                            </div>

                            <div className="flex justify-end gap-2 p-2 bg-gray-200 dark:bg-[#17171C]">
                                {tab === 1 ? (
                                    <>
                                        <button onClick={copyCode}><IoCopy /></button>
                                        <button onClick={downnloadFile}><PiExportBold /></button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={() => setIsNewTabOpen(true)}><ImNewTab /></button>
                                        <button onClick={() => setRefreshKey(k => k + 1)}><FiRefreshCcw /></button>
                                    </>
                                )}
                            </div>

                            {tab === 1 ? (
                                <Editor value={code} height="70vh" theme={theme === 'dark' ? 'vs-dark' : 'light'} language="html" />
                            ) : (
                                <iframe key={refreshKey} srcDoc={code} className="w-full h-[70vh] bg-white" />
                            )}
                        </>
                    )}
                </div>
            </div>

            {isNewTabOpen && (
                <div className="fixed inset-0 bg-white dark:bg-black z-50">
                    <div className="flex justify-between items-center p-4 border-b">
                        <p className="font-bold">Live Preview</p>
                        <button onClick={() => setIsNewTabOpen(false)}><IoCloseSharp /></button>
                    </div>
                    <iframe srcDoc={code} className="w-full h-[calc(100vh-60px)]" />
                </div>
            )}
        </div>
    )
}

export default Home

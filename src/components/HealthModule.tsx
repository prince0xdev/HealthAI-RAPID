import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Loader2, Info, Camera, Upload, Trash2, AlertCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { analyzeHealthData } from '../lib/gemini';

interface HealthModuleProps {
  id: 'symptoms' | 'vision' | 'epidemic';
  title: string;
  description: string;
  placeholder: string;
}

export default function HealthModule({ id, title, description, placeholder }: HealthModuleProps) {
  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    if (id === 'vision' && !image) return;
    if (id !== 'vision' && !input.trim()) return;

    setLoading(true);
    const analyzerType = id === 'vision' ? 'image' : id;
    const response = await analyzeHealthData(analyzerType, input, image || undefined);
    setResult(response);
    setLoading(false);
  };

  const quickTestCases = {
    symptoms: "Enfant de 3 ans, forte fièvre (39.5°C) depuis 2 jours, respiration très rapide et sifflante. L'enfant refuse de manger et semble très léthargique.",
    vision: "L'enfant présente un gonflement des pieds (œdème) et des cheveux cassants et clairs. Le tour de bras (MUAC) est dans la zone rouge.",
    epidemic: "Cas A: 3 adultes à Village Nord avec diarrhée aqueuse sévère et vomissements. Cas B: 2 nouveaux cas cet après-midi. Cas C: Signalement d'un cas similaire au marché."
  };

  return (
    <div className="h-full flex flex-col p-6 lg:p-10 bg-[#F0F2F5] overflow-y-auto">
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
          <p className="text-gray-500 text-sm font-medium">{description}</p>
        </div>
        
        {/* Quick Test Button */}
        <button 
          onClick={() => setInput(quickTestCases[id])}
          className="shrink-0 px-4 py-1.5 bg-brand-primary/10 text-brand-primary text-[10px] font-black uppercase tracking-widest rounded border border-brand-primary/20 hover:bg-brand-primary/20 transition-all"
        >
          Injecter Cas de Test Réel
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-8 border border-gray-100">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-800">New Assessment</h3>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${loading ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700'}`}>
                {loading ? 'AI Processing...' : 'Ready for analysis'}
              </span>
            </div>

            {id === 'vision' && (
              <div className="mb-6">
                {!image ? (
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full h-64 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-brand-primary transition-colors bg-gray-50"
                  >
                    <Upload className="w-10 h-10 text-gray-400 mb-3" />
                    <p className="text-sm font-bold text-gray-500 text-center px-4">Tap to upload patient photo or infection site</p>
                    <div className="mt-4 flex gap-2">
                       <span className="text-[10px] text-brand-primary font-bold bg-brand-primary/10 px-2 py-0.5 rounded">Exemple: Signes de Malnutrition</span>
                    </div>
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      onChange={handleImageUpload} 
                      className="hidden" 
                      accept="image/*" 
                    />
                  </div>
                ) : (
                  <div className="relative w-full h-64 rounded-xl overflow-hidden shadow-inner bg-gray-900 border border-gray-200">
                    <img src={image} alt="Preview" className="w-full h-full object-contain" />
                    <button 
                      type="button"
                      onClick={() => setImage(null)}
                      className="absolute top-4 right-4 bg-red-600 text-white p-2 rounded-full shadow-lg hover:bg-red-700"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>
            )}

            <div className="relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={placeholder}
                className="w-full h-40 p-5 bg-gray-50 rounded-lg border border-gray-100 focus:outline-none focus:ring-2 focus:ring-brand-primary/20 resize-none transition-all placeholder:text-gray-400 font-sans"
              />
              
              <button
                type="submit"
                disabled={loading || (id === 'vision' ? !image : !input.trim())}
                className="w-full mt-4 bg-brand-primary text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-[#2F855A] disabled:opacity-50 transition-all shadow-md active:scale-[0.98]"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>ANALYZE NOW</span>
                  </>
                )}
              </button>
            </div>
          </form>

          <AnimatePresence mode="wait">
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-lg shadow-sm p-8 border-l-4 border-brand-primary relative"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-2 bg-brand-primary/10 rounded">
                    <Info className="w-5 h-5 text-brand-primary" />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400">AI Assessment Result</h3>
                  <button 
                    onClick={() => setResult(null)}
                    className="ml-auto text-xs font-bold text-brand-primary hover:underline"
                  >
                    Clear
                  </button>
                </div>

                <div className="markdown-body prose prose-slate max-w-none font-sans text-gray-800 text-base leading-relaxed">
                  <ReactMarkdown>{result}</ReactMarkdown>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Guidelines</h3>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-1.5 shrink-0" />
                <span>Be as descriptive as possible with symptoms including duration and frequency.</span>
              </li>
              <li className="flex gap-3 text-sm text-gray-600">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-primary mt-1.5 shrink-0" />
                <span>Always verify assessment with the Ministry's protocol.</span>
              </li>
            </ul>
          </div>

          <div className="bg-brand-sidebar rounded-lg p-6 text-white text-center">
            <div className="mb-4 inline-flex p-3 bg-white/10 rounded-full">
              <AlertCircle className="w-6 h-6 text-brand-primary" />
            </div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-2">Notice</h4>
            <p className="text-xs text-gray-400 leading-relaxed italic">
              "This tool is decision-support only. It does not replace medical professional judgment."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

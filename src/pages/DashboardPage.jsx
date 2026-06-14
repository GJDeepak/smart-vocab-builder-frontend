import {
  BookOpen,
  Brain,
  TrendingUp,
  Plus,
  Compass,
  LayoutGrid
} from "lucide-react";

import Navbar from "../components/Navbar";
import AddWordForm from "../components/AddWordForm";
import WordCard from "../components/WordCard";
import EmptyState from "../components/EmptyState";
import Loader from "../components/Loader";

import { useWords } from "../hooks/useWords";

export default function DashboardPage() {
  const { data, isLoading, isError } = useWords();

  // Guard rails for data structure types
  const words = Array.isArray(data) ? data : data?.words || [];

  // Precision matching for full day bounds 
  const dueToday = words.filter((word) => {
    if (!word?.nextReviewDate) return false;
    const reviewDate = new Date(word.nextReviewDate);
    const endOfToday = new Date();
    endOfToday.setHours(23, 59, 59, 999);
    return isNaN(reviewDate.getTime()) ? false : reviewDate <= endOfToday;
  }).length;

  const progress = words.length > 0
    ? Math.round(((words.length - dueToday) / words.length) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-slate-50/50 selection:bg-indigo-500/10 text-slate-900 font-sans antialiased">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        
        {/* Modern Welcome Banner */}
        <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-[2rem] p-8 md:p-10 shadow-xl shadow-slate-950/10 border border-slate-800">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 backdrop-blur-md mb-4">
              <Compass className="w-3.5 h-3.5" /> Spaced Repetition Engine Active
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight text-white">
              Welcome Back <span className="animate-bounce inline-block origin-bottom">👋</span>
            </h1>
            <p className="text-slate-400 mt-3 text-base md:text-lg font-normal leading-relaxed">
              Your brain learns best through intervals. Continue building your core language vocabulary infrastructure today.
            </p>
          </div>
        </div>

        {/* Dynamic Metric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card: Total Library */}
          <div className="group bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-200/60 hover:border-slate-300 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Total Library</p>
                <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 group-hover:scale-[1.02] transition-transform duration-300">
                  {words.length}
                </h2>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-inner">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Card: Reviews Due */}
          <div className="group bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-200/60 hover:border-slate-300 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Reviews Due</p>
                <h2 className={`text-4xl font-extrabold tracking-tight transition-transform duration-300 group-hover:scale-[1.02] ${dueToday > 0 ? 'text-amber-500' : 'text-slate-400'}`}>
                  {dueToday}
                </h2>
              </div>
              <div className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all duration-300 shadow-inner ${dueToday > 0 ? 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-500 group-hover:text-white' : 'bg-slate-50 text-slate-400 border-slate-100'}`}>
                <Brain className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Card: Retained Progress */}
          <div className="group bg-white rounded-[1.5rem] p-6 shadow-sm border border-slate-200/60 hover:border-slate-300 hover:shadow-md transition-all duration-300">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Daily Mastery</p>
                <h2 className="text-4xl font-extrabold tracking-tight text-emerald-600 group-hover:scale-[1.02] transition-transform duration-300">
                  {progress}%
                </h2>
              </div>
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-inner">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Workspace Layout Split */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Action Module: Add Word */}
          <div className="bg-white rounded-[1.75rem] p-6 shadow-sm border border-slate-200/60 sticky top-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
                <Plus className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 tracking-tight">Expand Library</h2>
                <p className="text-slate-500 text-xs mt-0.5">Instantly index vocabulary metadata.</p>
              </div>
            </div>
            <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
              <AddWordForm />
            </div>
          </div>

          {/* Content Module: Collection Grid */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200/60 pb-4">
              <div className="flex items-center gap-3">
                <LayoutGrid className="w-5 h-5 text-slate-400" />
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-slate-900">Vocabulary Collection</h2>
                  <p className="text-slate-500 text-xs mt-0.5">Manage and navigate your stored phrases.</p>
                </div>
              </div>
              <span className="text-xs bg-slate-100 text-slate-600 font-medium px-2.5 py-1 rounded-md border border-slate-200/40">
                {words.length} items
              </span>
            </div>

            {/* Application Flow Content Output Panels */}
            {isLoading && (
              <div className="py-20 flex items-center justify-center">
                <Loader />
              </div>
            )}

            {isError && <EmptyState title="Unable to sync database nodes." />}

            {!isLoading && !isError && words.length === 0 && (
              <EmptyState title="No active word nodes found. Try adding a entry above." />
            )}

            {!isLoading && !isError && words.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fadeIn">
                {words.map((word) => (
                  <div key={word._id || word.id} className="transition-all duration-200 hover:-translate-y-0.5">
                    <WordCard word={word} />
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
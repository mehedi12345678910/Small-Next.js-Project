"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MoveLeft, Home, lifeBuoy } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-slate-50 via-white to-slate-100 flex items-center justify-center px-6 overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-blue-50/50 blur-[120px]" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] rounded-full bg-indigo-50/50 blur-[120px]" />
      </div>

      <div className="relative max-w-2xl w-full text-center">
        {/* Animated 404 Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-blue-600 uppercase bg-blue-50 rounded-full">
            404 Error
          </span>
          <h1 className="text-7xl md:text-9xl font-black text-slate-900 mb-6 tracking-tighter">
            Lost in <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Space?</span>
          </h1>
        </motion.div>

        {/* Message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-lg mx-auto"
        >
          The page you are looking for doesn't exist or has been moved. 
          Don't worry, our navigation will guide you back.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/"
            className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all duration-300 shadow-xl shadow-slate-200"
          >
            <Home size={20} className="group-hover:-translate-y-0.5 transition-transform" />
            Back to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="group w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all duration-300"
          >
            <MoveLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            Previous Page
          </button>
        </motion.div>

        {/* Support Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 flex items-center justify-center gap-8 border-t border-slate-200/60 pt-8"
        >
          <div className="text-sm text-slate-500">
            Need help? <Link href="/contact" className="text-blue-600 font-semibold hover:text-blue-700 underline-offset-4 hover:underline">Contact Support</Link>
          </div>
          <div className="h-4 w-px bg-slate-200 hidden sm:block"></div>
          <div className="text-sm text-slate-500 hidden sm:block">
            Status: <span className="text-emerald-500 font-medium italic">All systems operational</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
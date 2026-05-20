import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function GuestLayout() {
  return (
    <div className="min-h-screen bg-[#151521] text-white">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-5 sticky top-0 bg-[#151521]/80 backdrop-blur-md border-b border-[#ffffff0a] z-50">
        <div className="text-2xl font-black italic tracking-tighter">
          Sedap<span className="text-[#3e76f6]">Hub</span>
        </div>
        <div className="flex items-center space-x-6">
          <Link to="/login" className="text-sm font-bold text-[#acacac] hover:text-white">Sign In</Link>
          <Link to="/register" className="bg-gradient-to-r from-[#ac57f1] to-[#3e76f6] px-6 py-2 rounded-xl font-bold text-sm shadow-lg shadow-[#ac57f133]">
            Register
          </Link>
        </div>
      </nav>

      {/* KONTEN */}
      <main>
        <Outlet />
      </main>

      {/* FOOTER (10 Poin) */}
      <footer className="py-12 border-t border-[#ffffff0a] text-center">
        <div className="text-xl font-black italic mb-4">SedapHub</div>
        <p className="text-[#666] text-xs">Jl. Kuliner No. 1, Jakarta | halo@sedaphub.com | +62 812-3456</p>
        <div className="mt-4 flex justify-center gap-4 text-[#acacac]">
          <span className="text-xs">Instagram</span> • <span className="text-xs">Facebook</span>
        </div>
      </footer>
    </div>
  );
}
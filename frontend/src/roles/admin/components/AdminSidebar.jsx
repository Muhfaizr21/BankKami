import React from 'react';
import {
  LayoutDashboard,
  ShieldCheck,
  FileText,
  Building2,
  Users,
  Layers,
  Cpu,
  Settings,
} from 'lucide-react';

/**
 * AdminSidebar - Komponen Navigasi Modular untuk Superadmin
 * Desain Elegan BankKami: Background #faf8f3, Border #e0dbce, Active #2c2e2a
 */
export const AdminSidebar = ({ activeTab, setActiveTab, pendingCorrections = 0, wasteBanksCount = 0 }) => {
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Ringkasan Sistem Global',
      icon: <LayoutDashboard size={18} strokeWidth={2} />,
    },
    {
      id: 'corrections',
      label: 'Otorisasi Koreksi Saldo',
      icon: <ShieldCheck size={18} strokeWidth={2} />,
      badge: pendingCorrections > 0 ? pendingCorrections : undefined,
    },
    {
      id: 'audit',
      label: 'Log Audit Permanen',
      icon: <FileText size={18} strokeWidth={2} />,
    },
    {
      id: 'waste-banks',
      label: 'Unit Bank Sampah',
      icon: <Building2 size={18} strokeWidth={2} />,
      badge: wasteBanksCount > 0 ? `${wasteBanksCount} Unit` : undefined,
    },
    {
      id: 'users',
      label: 'Manajemen Akun & Role',
      icon: <Users size={18} strokeWidth={2} />,
    },
    {
      id: 'categories',
      label: 'Master Kategori Material',
      icon: <Layers size={18} strokeWidth={2} />,
    },
    {
      id: 'ai-monitoring',
      label: 'Monitoring Kualitas AI',
      icon: <Cpu size={18} strokeWidth={2} />,
      badge: '91.8%',
    },
    {
      id: 'settings',
      label: 'Konfigurasi & Retensi',
      icon: <Settings size={18} strokeWidth={2} />,
    },
  ];

  return (
    <aside className="w-64 min-w-[260px] h-screen sticky top-0 bg-[#faf8f3] border-r border-[#e0dbce] p-6 flex flex-col justify-between">
      <div className="space-y-6">
        {/* Profil Mini Superadmin */}
        <div className="border-b border-[#edf4ef] pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#2c2e2a] text-[#8ed462] flex items-center justify-center font-bold text-xs">
              SA
            </div>
            <div>
              <div className="text-xs font-bold text-[#2c2e2a]">Tim Pengelola</div>
              <div className="text-[11px] text-[#80827f]">Superadmin Kelurahan</div>
            </div>
          </div>

          <div className="mt-3 bg-[#eff8eb] rounded-xl p-2 text-[10.5px] font-bold text-[#1f4e24] border border-[#c8e6bf] flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-[#16a34a]" />
            <span>Otoritas Dual-Control Maker-Checker</span>
          </div>
        </div>

        {/* Menu Navigasi */}
        <nav className="space-y-1" aria-label="Menu Superadmin">
          {menuItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#2c2e2a] text-white shadow-xs font-bold'
                    : 'text-[#4e5149] hover:bg-[#f3eee2] hover:text-[#2c2e2a]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className={isActive ? 'text-[#8ed462]' : 'text-[#71756d]'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#e5dfcf] text-[#2c2e2a]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Motivational Card */}
      <div className="bg-[#faf8f2] rounded-2xl p-4 border border-[#ede7d8]">
        <div className="text-xs font-extrabold text-[#2c2e2a] mb-1">Tata Kelola Transparan</div>
        <p className="text-[11px] text-[#555850] leading-snug mb-3">
          Dual-control otorisasi saldo dan jejak audit permanen append-only kelurahan.
        </p>
        <button
          type="button"
          onClick={() => setActiveTab('corrections')}
          className="w-full py-1.5 px-3 rounded-full bg-[#26541a] text-white text-[11px] font-bold hover:bg-[#1a3c11] transition-all cursor-pointer"
        >
          Periksa Tiket Koreksi →
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;

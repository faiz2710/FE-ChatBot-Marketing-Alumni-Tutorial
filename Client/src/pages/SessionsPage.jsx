import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  MessageSquare,
  MessageSquareText,
  PauseCircle,
  PlayCircle,
  Search,
  ShieldAlert,
} from 'lucide-react';
import {
  BentoCard,
  Drawer,
  EmptyState,
  PageTransition,
  StatusBadge,
} from '../components/ui/MotionPrimitives';

const SESSION_TABS = [
  { id: 'escalated', label: 'Escalated', icon: ShieldAlert },
  { id: 'active', label: 'Active', icon: PlayCircle },
  { id: 'paused', label: 'Paused', icon: PauseCircle },
  { id: 'all', label: 'Semua', icon: MessageSquareText },
];

export default function SessionsPage() {
  const [statusFilter, setStatusFilter] = useState('escalated');
  const [searchPhone, setSearchPhone] = useState('');
  const [logsDrawerOpen, setLogsDrawerOpen] = useState(false);

  return (
    <PageTransition>
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
        <div>
          <p className="text-sm text-[#64748B] font-medium">Monitoring & Human Handoff</p>
          <h1 className="text-3xl font-bold text-[#1E2455] tracking-tight mt-0.5">
            Sesi & Eskalasi
          </h1>
          <p className="text-sm text-[#64748B] mt-1">
            Pantau nomor WhatsApp konsumen, tangani sesi eskalasi, dan atur status bot per nomor.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={() => setLogsDrawerOpen(true)}
          className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full bg-white/80 hover:bg-white border border-white text-[#1E2455] px-5 py-2.5 text-sm font-semibold alto-shadow transition-all"
        >
          <Eye className="w-4 h-4 text-blue-600" />
          Preview Drawer Chat Logs
        </motion.button>
      </div>

      {/* Filter Tabs + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="inline-flex flex-wrap items-center bg-white/60 backdrop-blur-md p-1.5 rounded-full border border-white/70 alto-shadow self-start">
          {SESSION_TABS.map((tab) => {
            const isActive = statusFilter === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className="relative px-4 py-2 rounded-full text-xs sm:text-sm transition-colors flex items-center gap-2"
              >
                {isActive && (
                  <motion.span
                    layoutId="session-tab-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-white rounded-full shadow-sm"
                  />
                )}
                <span
                  className={`relative z-10 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#1E2455] font-semibold'
                      : 'text-[#64748B] hover:text-[#1E2455] font-medium'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchPhone}
            onChange={(e) => setSearchPhone(e.target.value)}
            placeholder="Cari nomor WA atau nama..."
            className="w-full pl-10 pr-4 py-2.5 text-sm text-[#1E2455] placeholder:text-slate-400 rounded-full bg-white/75 backdrop-blur-md border border-white/80 focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 alto-shadow transition-all"
          />
        </div>
      </div>

      {/* Table Card */}
      <BentoCard hoverable={false} className="p-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                <th className="pb-3.5 pr-4">Nomor WhatsApp</th>
                <th className="pb-3.5 px-4">Nama / Sapaan</th>
                <th className="pb-3.5 px-4">Status Bot</th>
                <th className="pb-3.5 px-4">Interaksi Terakhir</th>
                <th className="pb-3.5 pl-4 text-right">Aksi Cepat</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={5}>
                  <EmptyState
                    icon={MessageSquareText}
                    title={`Belum ada sesi pada filter "${
                      SESSION_TABS.find((t) => t.id === statusFilter)?.label
                    }"`}
                    description="Daftar nomor WhatsApp konsumen dari Backend API akan muncul di sini, lengkap dengan tombol Aktifkan / Pause Bot dan riwayat chat."
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </BentoCard>

      {/* Drawer Read-Only Chat Logs (UI Preview) */}
      <Drawer
        open={logsDrawerOpen}
        onClose={() => setLogsDrawerOpen(false)}
        title="Riwayat Chat Logs (Read-Only)"
        subtitle="Preview tampilan 10 pesan terakhir untuk konteks eskalasi"
      >
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-[#1E2455]">Nomor Konsumen: —</p>
              <p className="text-[11px] text-[#64748B] mt-0.5">Sapaan: —</p>
            </div>
            <StatusBadge variant="escalated">Escalated</StatusBadge>
          </div>

          <div className="py-12 px-4 rounded-3xl border border-dashed border-slate-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-3">
              <MessageSquare className="w-5 h-5" />
            </div>
            <p className="text-sm font-bold text-[#1E2455]">Belum ada riwayat percakapan</p>
            <p className="text-xs text-[#64748B] mt-1 leading-relaxed">
              Saat tersambung ke Backend API (`GET /api/sessions/:id/logs`), 10 pesan terakhir
              antara user dan AI akan tampil di area ini.
            </p>
          </div>
        </div>
      </Drawer>
    </PageTransition>
  );
}

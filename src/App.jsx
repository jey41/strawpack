import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  MapPin, 
  QrCode, 
  LayoutDashboard, 
  ShoppingBag, 
  BookOpen, 
  MessageCircle, 
  TrendingUp, 
  CheckCircle,
  Truck,
  Settings,
  User,
  ArrowRight,
  Download,
  PlayCircle,
  LogOut,
  ShieldCheck,
  Users,
  Database,
  AlertCircle
} from 'lucide-react';

const App = () => {
  const [activePage, setActivePage] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [authError, setAuthError] = useState('');
  
  const [adminCreds, setAdminCreds] = useState({ username: '', password: '' });

  const handleBackToHome = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setActivePage('landing');
    setAuthError('');
    setAdminCreds({ username: '', password: '' });
  };

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminCreds.username === 'admin' && adminCreds.password === 'admin') {
      setUserRole('admin');
      setIsLoggedIn(true);
      setActivePage('admin-dashboard');
      setAuthError('');
    } else {
      setAuthError('Kredensial salah. Gunakan admin/admin.');
    }
  };

  const FAB = () => (
    <a 
      href="https://wa.me/628123456789" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 transition-transform z-50 flex items-center justify-center"
    >
      <MessageCircle size={28} />
    </a>
  );

  const LandingPage = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in">
      <div className="relative h-[60vh] bg-[#2D5A27] flex items-center justify-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
        <div className="relative z-10 text-white max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Ubah Limbah Jerami Menjadi Nilai Ekonomi</h1>
          <p className="text-lg md:text-xl mb-8 opacity-90">Membangun ekosistem sirkuler dari desa untuk industri berkelanjutan.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => setActivePage('transparency')}
              className="bg-[#F5F5DC] text-[#2D5A27] px-8 py-3 rounded-full font-bold hover:bg-white transition-colors flex items-center gap-2"
            >
              <QrCode size={20} /> Cek Keaslian
            </button>
            <button 
              onClick={() => setActivePage('login-select')}
              className="border-2 border-white px-8 py-3 rounded-full font-bold hover:bg-white hover:text-[#2D5A27] transition-colors"
            >
              Masuk Dasbor
            </button>
          </div>
        </div>
      </div>
      <div className="py-16 px-6 bg-[#F5F5DC]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { label: 'Limbah Terolah', value: '1,250 Ton', icon: Leaf },
            { label: 'Desa Mitra', value: '45 BUMDes', icon: MapPin },
            { label: 'Emisi Dikurangi', value: '850 Ton CO2', icon: TrendingUp },
          ].map((stat, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="bg-[#2D5A27]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="text-[#2D5A27]" size={32} />
              </div>
              <h3 className="text-3xl font-bold text-[#2D5A27] mb-1">{stat.value}</h3>
              <p className="text-gray-600 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const TransparencyPortal = () => {
    const [step, setStep] = useState('loading');
    useEffect(() => {
      const timer = setTimeout(() => setStep('result'), 1500);
      return () => clearTimeout(timer);
    }, []);

    if (step === 'loading') {
      return (
        <div className="min-h-screen bg-[#F5F5DC] flex flex-col items-center justify-center text-center">
          <div className="animate-bounce mb-4 text-[#2D5A27]"><Leaf size={64} fill="currentColor" /></div>
          <h2 className="text-2xl font-bold text-[#2D5A27]">Memvalidasi Batch...</h2>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-[#F5F5DC] p-6 animate-in">
        <div className="max-w-md mx-auto">
          <button onClick={() => setActivePage('landing')} className="mb-6 flex items-center gap-2 text-[#2D5A27] font-bold">
            <ArrowRight size={20} className="rotate-180" /> Kembali
          </button>
          <div className="bg-white rounded-3xl p-6 shadow-md mb-6 relative">
            <div className="absolute top-0 right-0 bg-[#2D5A27] text-white px-4 py-1 rounded-bl-xl text-sm font-bold">Terverifikasi</div>
            <h2 className="text-2xl font-bold text-[#2D5A27]">Eco-Straw Box #B402</h2>
            <p className="text-gray-500 text-sm">Produksi: 22 April 2024</p>
          </div>
          <div className="bg-[#2D5A27] text-white rounded-3xl p-8 shadow-lg text-center">
            <h3 className="text-lg font-medium opacity-80 mb-2">Dampak Lingkungan</h3>
            <div className="text-5xl font-black mb-4">12.5 kg</div>
            <p className="text-sm">Jerami berhasil diselamatkan dari pembakaran.</p>
          </div>
        </div>
      </div>
    );
  };

  const AdminLogin = ({ mode }) => (
    <div className="min-h-screen bg-[#F5F5DC] flex items-center justify-center p-6 animate-in">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8 border-t-8 border-[#2D5A27]">
        <div className="flex justify-center mb-4">
          <div className="p-4 bg-[#2D5A27]/10 rounded-full text-[#2D5A27]">
            <ShieldCheck size={48} />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-[#2D5A27] mb-2">
          {mode === 'login' ? 'Masuk Super Admin' : 'Daftar Admin Baru'}
        </h2>
        <p className="text-center text-gray-500 text-sm mb-8">
          {mode === 'login' ? 'Gunakan akun otoritas pusat' : 'Buat kredensial admin baru'}
        </p>
        
        {authError && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm flex items-center gap-2">
            <AlertCircle size={18} /> {authError}
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-2">Username</label>
            <input 
              type="text" 
              className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#2D5A27] outline-none"
              placeholder="admin"
              value={adminCreds.username}
              onChange={(e) => setAdminCreds({...adminCreds, username: e.target.value})}
              required
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-2">Password</label>
            <input 
              type="password" 
              className="w-full p-3 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#2D5A27] outline-none"
              placeholder="••••••••"
              value={adminCreds.password}
              onChange={(e) => setAdminCreds({...adminCreds, password: e.target.value})}
              required
            />
          </div>
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-bold mb-2">Kode Otoritas</label>
              <input type="text" className="w-full p-3 bg-gray-50 border rounded-xl" placeholder="KODE-Pusat" />
            </div>
          )}
          
          <button type="submit" className="w-full py-4 bg-[#2D5A27] text-white rounded-xl font-bold shadow-lg hover:bg-[#244a20]">
            {mode === 'login' ? 'Masuk Sekarang' : 'Daftar Akun'}
          </button>
        </form>
        
        <div className="mt-6 flex flex-col gap-3">
          <button 
            onClick={() => setActivePage(mode === 'login' ? 'admin-register' : 'admin-login')}
            className="text-sm text-[#2D5A27] font-bold text-center underline"
          >
            {mode === 'login' ? 'Belum punya akun? Daftar' : 'Sudah punya akun? Masuk'}
          </button>
          <button onClick={() => setActivePage('login-select')} className="text-sm text-gray-400 text-center">Kembali ke Pilihan</button>
        </div>
      </div>
    </div>
  );

  const SuperAdminDashboard = () => (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-[#1A2F18] text-white p-6 flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <ShieldCheck size={32} className="text-[#F5F5DC]" />
          <span className="font-black text-xl tracking-tight">ADMIN PANEL</span>
        </div>
        <nav className="flex-1 space-y-2">
          <button className="w-full flex items-center gap-3 p-3 bg-[#F5F5DC]/10 rounded-xl font-bold">
            <LayoutDashboard size={20} /> Ikhtisar
          </button>
          <button className="w-full flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl text-gray-400">
            <Users size={20} /> Manajemen Mitra
          </button>
          <button className="w-full flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl text-gray-400">
            <Database size={20} /> Database Batch
          </button>
          <button className="w-full flex items-center gap-3 p-3 hover:bg-white/5 rounded-xl text-gray-400">
            <Settings size={20} /> Pengaturan Sistem
          </button>
        </nav>
        <button onClick={handleBackToHome} className="mt-auto flex items-center gap-3 p-3 text-red-400 font-bold hover:bg-red-500/10 rounded-xl">
          <LogOut size={20} /> Keluar Sistem
        </button>
      </aside>
      
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Ringkasan Global Jerami</h1>
          <div className="flex items-center gap-4">
             <div className="text-right hidden sm:block">
               <p className="text-xs font-bold text-gray-400">LOGGED IN AS</p>
               <p className="text-sm font-black text-[#2D5A27]">Super Admin Central</p>
             </div>
             <div className="w-10 h-10 bg-[#2D5A27] rounded-full flex items-center justify-center text-white">
               <User size={20} />
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Total BUMDes', value: '45 Unit', color: 'border-blue-500' },
            { label: 'Total Industri', value: '12 Korporasi', color: 'border-purple-500' },
            { label: 'Revenue Ekosistem', value: 'Rp 1.2M', color: 'border-green-500' },
            { label: 'Aktivitas Mesin', value: '98%', color: 'border-yellow-500' },
          ].map((card, i) => (
            <div key={i} className={`bg-white p-6 rounded-2xl shadow-sm border-b-4 ${card.color}`}>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{card.label}</p>
              <h3 className="text-2xl font-black text-gray-800">{card.value}</h3>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex justify-between items-center">
              Mitra Desa Terbaru
              <button className="text-xs text-[#2D5A27] underline">Lihat Semua</button>
            </h3>
            <div className="space-y-4">
              {['BUMDes Sukatani', 'BUMDes Maju Jaya', 'BUMDes Tani Subur'].map((desa, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-bold">{i+1}</div>
                    <div>
                      <p className="font-bold text-sm">{desa}</p>
                      <p className="text-xs text-gray-500">Kapasitas: 20 Ton/Bulan</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded-full">AKTIF</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h3 className="font-bold text-lg mb-6 flex justify-between items-center">
              Laporan ESG Masuk
              <button className="text-xs text-[#2D5A27] underline">Konfirmasi Laporan</button>
            </h3>
            <div className="space-y-4">
              {['PT. Pangan Lestari', 'Beverage Co. Inc', 'Resto Green Group'].map((corp, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                   <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-700 font-bold italic">B</div>
                    <div>
                      <p className="font-bold text-sm">{corp}</p>
                      <p className="text-xs text-gray-500">Minta verifikasi Batch Q2</p>
                    </div>
                  </div>
                  <button className="text-[#2D5A27] hover:scale-110 transition-transform"><CheckCircle size={20} /></button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  const HuluDashboard = () => {
    const [tab, setTab] = useState('home');
    return (
      <div className="min-h-screen bg-[#F5F5DC] pb-24 animate-in">
        <div className="p-6">
          {tab === 'home' && (
            <>
              <div className="bg-[#2D5A27] text-white p-6 rounded-3xl mb-6 flex justify-between items-start">
                <div>
                  <p className="opacity-80 text-sm">Operator Desa,</p>
                  <h2 className="text-2xl font-bold">BUMDes Sukatani</h2>
                </div>
                <button onClick={handleBackToHome} className="p-2 bg-white/20 rounded-full"><LogOut size={20} /></button>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button className="bg-white p-6 rounded-3xl shadow-sm text-center flex flex-col items-center gap-2 border-2 border-transparent"><LayoutDashboard size={24} className="text-[#2D5A27]" /><span className="font-bold text-sm">Produksi</span></button>
                <button className="bg-white p-6 rounded-3xl shadow-sm text-center flex flex-col items-center gap-2 border-2 border-transparent"><Truck size={24} className="text-[#2D5A27]" /><span className="font-bold text-sm">Logistik</span></button>
              </div>
            </>
          )}
          {tab === 'lms' && (
            <div className="space-y-4">
               <h2 className="text-2xl font-bold text-[#2D5A27] mb-6">Modul Pelatihan</h2>
               <div className="bg-white p-4 rounded-2xl flex items-center gap-4 border-l-4 border-[#2D5A27]"><PlayCircle className="text-[#2D5A27]" size={32} /><div><h4 className="font-bold text-sm">Cara Pakai Mesin</h4><p className="text-xs text-gray-500">12 Menit</p></div></div>
            </div>
          )}
          {tab === 'profile' && (
            <div className="bg-white rounded-3xl p-6 text-center">
              <div className="w-20 h-20 bg-[#F5F5DC] rounded-full flex items-center justify-center text-[#2D5A27] mx-auto mb-4"><User size={40} /></div>
              <h3 className="font-bold text-xl">Admin BUMDes</h3>
              <button onClick={handleBackToHome} className="w-full mt-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold">Keluar</button>
            </div>
          )}
        </div>
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t p-4 flex justify-around items-center rounded-t-3xl shadow-2xl z-40">
          <button onClick={() => setTab('home')} className={tab === 'home' ? 'text-[#2D5A27]' : 'text-gray-400'}><LayoutDashboard size={24} /></button>
          <button onClick={() => setTab('lms')} className={tab === 'lms' ? 'text-[#2D5A27]' : 'text-gray-400'}><BookOpen size={24} /></button>
          <button onClick={() => setTab('profile')} className={tab === 'profile' ? 'text-[#2D5A27]' : 'text-gray-400'}><User size={24} /></button>
        </nav>
      </div>
    );
  };

  const HilirDashboard = () => (
    <div className="min-h-screen bg-slate-50 flex animate-in">
      <aside className="w-64 bg-white border-r hidden md:flex flex-col p-6">
        <div className="flex items-center gap-2 mb-12 text-[#2D5A27]"><Leaf size={32} /><span className="font-black text-xl">JERAMI</span></div>
        <nav className="flex flex-col gap-2 flex-1">
          <button className="flex items-center gap-3 p-3 bg-[#2D5A27] text-white rounded-xl font-medium"><TrendingUp size={20} /> ESG Dashboard</button>
          <button className="flex items-center gap-3 p-3 hover:bg-gray-100 rounded-xl font-medium"><ShoppingBag size={20} /> Marketplace</button>
        </nav>
        <button onClick={handleBackToHome} className="flex items-center gap-3 p-3 text-red-600 font-bold hover:bg-red-50 rounded-xl transition-colors"><LogOut size={20} /> Keluar</button>
      </aside>
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Laporan Dampak ESG</h1>
          <button onClick={handleBackToHome} className="md:hidden text-red-600 font-bold">Keluar</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {['Total Jerami: 4.2 Ton', 'CO2 Offset: 2.8 Ton', 'Petani: 128', 'Skor: 94/100'].map((v, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl border shadow-sm font-bold text-sm">{v}</div>
          ))}
        </div>
        <div className="bg-[#2D5A27]/5 border-2 border-dashed border-[#2D5A27] p-20 rounded-3xl text-center text-[#2D5A27] font-bold">GRAFIK ESG DISINI</div>
      </main>
    </div>
  );

  const LoginSelect = () => (
    <div className="min-h-screen bg-[#F5F5DC] flex items-center justify-center p-6 animate-in">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">
        <div className="flex justify-center mb-4"><Leaf className="text-[#2D5A27]" size={48} /></div>
        <h2 className="text-2xl font-bold text-center text-[#2D5A27] mb-8">Selamat Datang</h2>
        <div className="space-y-4">
          <button onClick={() => { setUserRole('hulu'); setIsLoggedIn(true); setActivePage('hulu'); }} className="w-full p-5 bg-white border-2 border-[#2D5A27]/10 rounded-2xl flex items-center gap-4 hover:border-[#2D5A27] transition-all group">
            <div className="w-12 h-12 rounded-full bg-[#2D5A27]/10 flex items-center justify-center text-[#2D5A27] group-hover:bg-[#2D5A27] group-hover:text-white transition-colors"><MapPin size={24} /></div>
            <div className="text-left"><h4 className="font-bold">Kemitraan Desa</h4><p className="text-xs text-gray-500">Operator BUMDes</p></div>
          </button>
          
          <button onClick={() => { setUserRole('hilir'); setIsLoggedIn(true); setActivePage('hilir'); }} className="w-full p-5 bg-white border-2 border-[#2D5A27]/10 rounded-2xl flex items-center gap-4 hover:border-[#2D5A27] transition-all group">
            <div className="w-12 h-12 rounded-full bg-[#2D5A27]/10 flex items-center justify-center text-[#2D5A27] group-hover:bg-[#2D5A27] group-hover:text-white transition-colors"><ShoppingBag size={24} /></div>
            <div className="text-left"><h4 className="font-bold">Mitra Bisnis</h4><p className="text-xs text-gray-500">Industri & Laporan ESG</p></div>
          </button>

          <hr className="my-6" />

          <button onClick={() => setActivePage('admin-login')} className="w-full py-4 bg-gray-800 text-white rounded-2xl flex items-center justify-center gap-3 font-bold hover:bg-black shadow-lg">
            <ShieldCheck size={20} /> Akses Super Admin
          </button>

          <button onClick={() => setActivePage('landing')} className="w-full flex items-center justify-center gap-2 text-gray-400 text-sm mt-6 font-medium hover:text-[#2D5A27]">
            <ArrowRight size={16} className="rotate-180" /> Kembali ke Beranda
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="font-sans text-slate-800 antialiased">
      {activePage === 'landing' && <LandingPage />}
      {activePage === 'transparency' && <TransparencyPortal />}
      {activePage === 'login-select' && <LoginSelect />}
      {activePage === 'admin-login' && <AdminLogin mode="login" />}
      {activePage === 'admin-register' && <AdminLogin mode="register" />}
      
      {activePage === 'hulu' && isLoggedIn && <HuluDashboard />}
      {activePage === 'hilir' && isLoggedIn && <HilirDashboard />}
      {activePage === 'admin-dashboard' && isLoggedIn && <SuperAdminDashboard />}
      
      {['landing', 'transparency', 'hulu', 'hilir', 'admin-dashboard'].includes(activePage) && <FAB />}
    </div>
  );
};

export default App;

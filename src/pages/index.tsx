import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ROUTES } from "@/utils/constants";

export default function HomePage() {
  const { user, devSwitchVIP } = useAuth();
  
  return (
    <div className="bg-surface text-on-surface font-body antialiased min-h-screen pb-24">
      {/* TopAppBar */}
      <header className="flex justify-between items-center px-6 py-4 w-full docked full-width top-0 bg-[#1A3C6E] flat no shadows sticky z-40 transition-colors">
        <div className="flex items-center gap-3">
          <img 
            alt="Member profile photo" 
            className="w-10 h-10 rounded-full object-cover border-2 border-[#FED65B]" 
            src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuCWtvISgNHpsP68mRHEK6ynZchi0JkUz64Q3ZmqBYgdbcONoL9PwBfnAjuVN4G4civdkFui7LkljNv4bTy7Of2lRlz17uykoC7SHPIvCh-T64rhKPsIzIXlp16sVgQJCBwVNYiClv0qEqeN3CPMZeP-GaE6EMw7uyxzSUFemDh0B9fxV_2y2eR7rz6rTsqpiIg4gkgBoRaXotrYalbPjMhz-cstXPfRrSSHpyrmG-L74TIe8YUkwFHcqzthi3wxdEviXT1WGBXit571"}
          />
          <span className="text-xl font-bold tracking-widest text-[#FED65B] font-headline">MyPNJ</span>
        </div>
        <button className="text-[#FED65B] hover:opacity-80 transition-opacity scale-95 duration-150 relative">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-0 right-0 w-2 h-2 bg-error rounded-full"></span>
        </button>
      </header>

      <main className="max-w-md mx-auto relative z-10 lg:max-w-4xl">
        {/* Hero VIP Card */}
        <section className="bg-gradient-to-br from-[#FFF8E1] to-[#F5DEB3] rounded-b-[24px] p-6 shadow-sm relative overflow-hidden -mt-1 z-0">
          <div className="absolute -right-8 -top-8 w-48 h-48 bg-white opacity-20 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-4 relative z-10 mb-8">
            <div className="relative">
              <img 
                alt="User Avatar" 
                className="w-16 h-16 rounded-full object-cover border-2 border-[#C9A84C]" 
                src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuDm-Eq_LEXXp55vWZSiN-sjkPu8Ns91KIUscBazJnh5w78CZK-pvlBF5eIxqduFLnOY2FPJLcTKH9oEzF3b4bt4sXtzOnwkdEDd015e2Fhm6X9zbPYW3pUnlFPEAj1bAN8FNHtN6F5TVUKYFUroXo1-Msddkpag9ZszmJ4TOgOXpb6wcT1QOTe2w40h0bnrsMRZ58Cqa1DN_Hsh47LtgHlCfSWVYMqY831zEbNevhwnqf6DzjkPFcQkxpcrAHQoHoLoC7iWdqvZb8gp"}
              />
            </div>
            <div>
              <h1 className="font-headline font-bold text-[#1b1c1c] text-xl">{user?.name || "Nguyễn Văn A"}</h1>
              <div className="flex items-center gap-2 mt-1">
                <span className="bg-[#C9A84C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase flex items-center gap-1">
                  <span className="material-symbols-outlined text-[12px] fill">stars</span> 
                  VIP {user?.vipLevel || 2} Gold
                </span>
                <span className="text-[#574500] text-xs">Thành viên từ 2021</span>
              </div>
            </div>
          </div>
          
          <div className="relative z-10">
            <p className="text-[#574500] text-sm mb-1">Điểm tích luỹ</p>
            <div className="flex justify-between items-end mb-4">
              <h2 className="font-headline font-extrabold text-3xl text-[#1b1c1c]">2.450 <span className="text-base font-normal">điểm</span></h2>
              <span className="bg-white/50 text-[#745c00] text-xs px-2 py-1 rounded-md backdrop-blur-sm border border-[#C9A84C]/20">Hết hạn: 45 ngày</span>
            </div>
            {/* Progress Bar */}
            <div className="bg-white/40 h-1.5 rounded-full w-full overflow-hidden mb-2">
              <div className="bg-[#C9A84C] h-full rounded-full" style={{ width: "60%" }}></div>
            </div>
            <p className="text-xs text-[#574500] text-right">Còn <span className="font-bold">1.550</span> điểm để lên VIP 3</p>
          </div>
        </section>

        {/* Quick Actions Grid */}
        <section className="px-6 -mt-6 relative z-20">
          <div className="bg-surface-container-lowest rounded-xl p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] grid grid-cols-4 gap-4 border border-outline-variant/10">
            <Link to={ROUTES.ORDERS} className="flex flex-col items-center gap-2 group outline-none">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                <span className="material-symbols-outlined text-primary">receipt_long</span>
              </div>
              <span className="text-[11px] font-medium text-on-surface-variant text-center">Đơn hàng</span>
            </Link>
            
            <Link to={ROUTES.DISCOUNTS} className="flex flex-col items-center gap-2 group outline-none">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                <span className="material-symbols-outlined text-primary">sell</span>
              </div>
              <span className="text-[11px] font-medium text-on-surface-variant text-center">Ưu đãi</span>
            </Link>
            
            <Link to={ROUTES.GUARANTEE} className="flex flex-col items-center gap-2 group outline-none">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                <span className="material-symbols-outlined text-primary">verified_user</span>
              </div>
              <span className="text-[11px] font-medium text-on-surface-variant text-center">Bảo hành</span>
            </Link>
            
            <Link to={ROUTES.GUARANTEE} className="flex flex-col items-center gap-2 group outline-none">
              <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center group-hover:bg-primary/5 transition-colors">
                <span className="material-symbols-outlined text-primary">sync</span>
              </div>
              <span className="text-[11px] font-medium text-on-surface-variant text-center">Đổi trả</span>
            </Link>
          </div>
        </section>

        {/* Recent Orders */}
        <section className="mt-8 px-6">
          <div className="flex justify-between items-end mb-4">
            <h3 className="font-headline font-bold text-lg text-on-surface">Đơn hàng gần đây</h3>
            <Link to={ROUTES.ORDERS} className="text-xs text-primary font-medium hover:underline">Xem tất cả</Link>
          </div>
          
          <Link to={`${ROUTES.ORDERS}/123`} className="bg-surface-container-lowest rounded-xl p-4 shadow-sm border border-outline-variant/10 flex items-center gap-4 cursor-pointer hover:bg-surface transition-colors outline-none">
            <img 
              alt="Nhẫn kim cương" 
              className="w-14 h-14 rounded-lg object-cover bg-surface-container-low flex-shrink-0" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD2XXvh0tvQbR0sf4-pK-Tmw0g8Bb9TG9Fr4JxFeR-PM3RazFcTKjsvcqpI1DDy7P1GFoECVejeer3mvxgZYEPy5f4C3_p4laS5Qv5dllYIFUIgtjSlwr0tWDK_r7SQOHRUuM9w3dahJzh81SsxzSMizAQ2b2VkBR45cddcbc6K3PZ3w1s2CRpPSGjNSCSi8FSgzhsfr2vL3LWkWsYsCvZGDw4vu7RrKGhn_7KgPerYqWA7Xh9-rn2E_TbgzO_iAoxJR_Q_EykivYdT"
            />
            <div className="flex-1">
              <h4 className="font-medium text-sm text-on-surface line-clamp-1 mb-1">Nhẫn kim cương PNJ</h4>
              <span className="inline-block bg-green-100 text-green-800 text-[10px] font-medium px-2 py-0.5 rounded-full mb-1">Đã giao</span>
              <p className="font-headline font-bold text-primary text-sm">15.500.000đ</p>
            </div>
            <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
          </Link>
        </section>
      </main>
      
      {/* Dev VIP Switcher overlays bottom-right */}
      {import.meta.env.DEV && (
        <div style={{ position: "fixed", top: 100, right: 10, background: "rgba(0,0,0,0.6)", padding: 8, borderRadius: 8, zIndex: 999 }}>
          {[1,2,3].map(lvl => (
            <button
               key={lvl}
               onClick={() => devSwitchVIP(lvl)}
               className={`block w-8 h-8 mb-1 rounded text-xs font-bold ${user?.vipLevel === lvl ? 'bg-[#FED65B] text-primary' : 'bg-surface text-on-surface-variant'}`}
            >
              V{lvl}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

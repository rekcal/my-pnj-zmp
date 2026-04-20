import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function DiscountsPage() {
  const { user } = useAuth();
  const isVip2 = user?.vipLevel === 2;

  return (
    <div className="text-on-background pb-32 font-body bg-background min-h-screen">
      {/* TopAppBar */}
      <header className="bg-[#1A3C6E] dark:bg-slate-900 text-[#FED65B] dark:text-[#C9A84C] font-headline sticky top-0 z-40 transition-transform flex justify-between items-center px-6 py-4 w-full flat no-shadows">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden border-2 border-transparent" 
            style={{ borderColor: "rgba(254, 214, 91, 0.2)" }}
          >
            <img 
              alt="Member profile photo" 
              className="w-full h-full object-cover" 
              src={user?.avatar || "https://lh3.googleusercontent.com/aida-public/AB6AXuCHbT4gYk9UTLwDg3FJO_Qu7cEUWDoqj6kkK3yxMnPE8ys_miPXalj-05cKQRDwMMq1j7UOakfa7z0zdn74G8FrJtpZo-coJ578GkqZTsxwcW4WaQziyXPDCo0TD7UYvpOSiJHClu_WFiQKuI4rQS5fhYTL3q-TS6L_RfpSRgD0U8rSiI4nZQGX1-eGo0jJI6sNkD9dWP2sF7SI05Tmnj0zy1esLmbGZuVXx1m1O9GinJUWouImNyVjC6pQ1yMw08O0DaOD5u8B7jb_"} 
            />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-widest text-[#FED65B] font-headline">MyPNJ</h1>
            <p className="font-inter text-[11px] text-on-primary-container">Ưu đãi & Khuyến mãi</p>
          </div>
        </div>
        <button className="hover:opacity-80 transition-opacity p-2 scale-95 duration-150 outline-none">
          <span className="material-symbols-outlined text-2xl">notifications</span>
        </button>
      </header>

      <main className="px-4 py-6 space-y-8 max-w-md mx-auto">
        {/* Hero Banner Carousel */}
        <section className="relative h-[200px] rounded-xl overflow-hidden bg-gradient-to-r from-primary to-primary-container flex flex-col justify-center px-6">
          <div className="relative z-10 w-2/3">
            <span className="inline-block px-2 py-1 bg-secondary-container text-on-secondary-container text-[10px] font-bold rounded uppercase mb-2">Độc quyền</span>
            <h2 className="text-on-primary font-headline font-bold text-2xl leading-tight mb-3">Lễ Hội Kim Cương<br/>Giảm Đến 15%</h2>
            <button className="bg-secondary-container text-on-secondary-container font-medium text-sm px-5 py-2 rounded-full hover:opacity-90 transition-opacity outline-none">
              Xem ngay
            </button>
          </div>
          <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10">
            <div className="w-2 h-2 rounded-full bg-secondary-container"></div>
            <div className="w-2 h-2 rounded-full bg-white/30"></div>
            <div className="w-2 h-2 rounded-full bg-white/30"></div>
          </div>
          <div className="absolute right-[-20%] top-[-50%] w-[250px] h-[250px] bg-secondary-container/20 rounded-full blur-3xl pointer-events-none"></div>
        </section>

        {/* Birthday Special (Floating Card) */}
        <section className="relative bg-surface-container-lowest rounded-xl p-5 shadow-[0_8px_24px_-8px_rgba(64,94,146,0.12)] border border-outline-variant/10">
          <div className="absolute top-0 right-0 w-24 h-24 overflow-hidden rounded-tr-xl pointer-events-none">
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-secondary-container/20 rounded-full blur-xl"></div>
          </div>
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-secondary text-xl fill">cake</span>
                <h3 className="font-headline font-bold text-lg text-primary">Chúc mừng sinh nhật!</h3>
              </div>
              <p className="text-sm text-on-surface-variant mb-3">Tháng của bạn, tặng bạn voucher 500.000đ.</p>
              <p className="text-[11px] text-error font-medium mb-4">Hết hạn trong 3 ngày</p>
            </div>
            <button className="bg-primary text-on-primary font-medium text-sm px-4 py-2 rounded-full whitespace-nowrap shadow-sm active:scale-95 transition-transform outline-none cursor-pointer">
              Dùng ngay
            </button>
          </div>
        </section>

        {/* My Vouchers */}
        <section>
          <div className="flex justify-between items-end mb-4">
            <h3 className="font-headline font-bold text-lg text-on-surface">Voucher của tôi (3)</h3>
            <Link to="#" className="text-sm font-medium text-surface-tint hover:underline">Xem tất cả</Link>
          </div>
          
          <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar -mx-4 px-4 snap-x">
            {/* Voucher 1 */}
            <div className="snap-start flex-shrink-0 w-[240px] h-[100px] bg-surface-container-lowest rounded-lg overflow-hidden flex shadow-sm border border-outline-variant/10">
              <div className="w-3 bg-secondary-container h-full"></div>
              <div className="p-3 flex flex-col justify-between flex-grow">
                <div>
                  <p className="font-bold text-primary font-headline">GIẢM 10%</p>
                  <p className="text-[11px] text-on-surface-variant line-clamp-1 mt-0.5">Tối đa 500k cho ĐH Trang sức</p>
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-[10px] text-outline">HSD: 30/11/2023</p>
                  <button className="text-[11px] font-semibold text-secondary px-2 py-1 bg-surface-container-high rounded cursor-pointer hover:bg-surface-variant outline-none">Copy mã</button>
                </div>
              </div>
            </div>
            {/* Voucher 2 */}
            <div className="snap-start flex-shrink-0 w-[240px] h-[100px] bg-surface-container-lowest rounded-lg overflow-hidden flex shadow-sm border border-outline-variant/10">
              <div className="w-3 bg-secondary-container h-full"></div>
              <div className="p-3 flex flex-col justify-between flex-grow">
                <div>
                  <p className="font-bold text-primary font-headline">GIẢM 500K</p>
                  <p className="text-[11px] text-on-surface-variant line-clamp-1 mt-0.5">Đơn từ 5 triệu, áp dụng Watch</p>
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-[10px] text-outline">HSD: 15/12/2023</p>
                  <button className="text-[11px] font-semibold text-secondary px-2 py-1 bg-surface-container-high rounded cursor-pointer hover:bg-surface-variant outline-none">Copy mã</button>
                </div>
              </div>
            </div>
            {/* Voucher 3 */}
            <div className="snap-start flex-shrink-0 w-[240px] h-[100px] bg-surface-container-lowest rounded-lg overflow-hidden flex shadow-sm border border-outline-variant/10">
              <div className="w-3 bg-primary-container h-full"></div>
              <div className="p-3 flex flex-col justify-between flex-grow">
                <div>
                  <p className="font-bold text-primary font-headline">Freeship</p>
                  <p className="text-[11px] text-on-surface-variant line-clamp-1 mt-0.5">Mọi đơn hàng toàn quốc</p>
                </div>
                <div className="flex justify-between items-end">
                  <p className="text-[10px] text-outline">HSD: 31/12/2023</p>
                  <button className="text-[11px] font-semibold text-secondary px-2 py-1 bg-surface-container-high rounded cursor-pointer hover:bg-surface-variant outline-none">Copy mã</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* VIP Section */}
        <section className="bg-surface-container-low rounded-xl p-5 border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-secondary-fixed/20 to-transparent pointer-events-none backdrop-blur-md"></div>
          
          <div className="relative z-10 flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-secondary text-2xl fill">workspace_premium</span>
            <h3 className="font-headline font-bold text-lg text-primary">Đặc quyền VIP 2 (Gold)</h3>
          </div>
          
          <div className="relative z-10 space-y-3">
            <div className="bg-surface-container-lowest p-3 rounded-lg flex items-center justify-between border border-outline-variant/10 shadow-sm cursor-pointer hover:bg-surface transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-lg">percent</span>
                </div>
                <div>
                  <p className="font-medium text-sm text-on-surface">Giảm cố định 5%</p>
                  <p className="text-[11px] text-on-surface-variant">Tất cả trang sức kim cương</p>
                </div>
              </div>
            </div>
            
            <div className="bg-surface-container-lowest p-3 rounded-lg flex items-center justify-between border border-outline-variant/10 shadow-sm cursor-pointer hover:bg-surface transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary-container">
                  <span className="material-symbols-outlined text-lg">local_shipping</span>
                </div>
                <div>
                  <p className="font-medium text-sm text-on-surface">Miễn phí vận chuyển VIP</p>
                  <p className="text-[11px] text-on-surface-variant">Giao hàng hoả tốc 2h</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Ongoing Promos Grid */}
        <section>
          <h3 className="font-headline font-bold text-lg text-on-surface mb-4">Khuyến mãi đang diễn ra</h3>
          <div className="grid grid-cols-2 gap-4">
            {/* Promo 1 */}
            <div className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/10 flex flex-col shadow-sm group cursor-pointer outline-none hover:shadow-md transition-shadow">
              <div className="h-28 bg-surface-container-high relative overflow-hidden">
                <img 
                  alt="Jewelry" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBRcIdPodxUaGBTTVHZIZOQebn2V7FX4hSYy8WTa-RfVzLm7oI8cg6b96xVmfOF47QOjvNZvvP_FTvAq2zpgmAar-9BymUnUhQHvXA0ZpL9txLOjxWivSnVp-omM7uPJlK6pm-CVTU5yCGEJD_tB91hNdungoUNrEIcImTM3miAEfFR9f5WoBJ3TN8ft8GRyneHkolNQjQmkDoFW3FwM0wPts8mfVVL5N96_YcvznNqUcSlTIHk3OHW6B4-jmuNReHj1ts1r5b3RIr" 
                />
                <div className="absolute top-2 left-2 bg-error text-on-error text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                  <span className="material-symbols-outlined text-[10px]">timer</span>
                  02:15:30
                </div>
              </div>
              <div className="p-3 flex flex-col flex-grow">
                <h4 className="font-medium text-sm text-on-surface leading-snug line-clamp-2 mb-1">Tuần Lễ Nhẫn Cưới - Giảm sâu đến 20%</h4>
                <div className="mt-auto">
                  <span className="text-[11px] font-semibold text-primary">Chi tiết</span>
                </div>
              </div>
            </div>
            
            {/* Promo 2 */}
            <div className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/10 flex flex-col shadow-sm group cursor-pointer outline-none hover:shadow-md transition-shadow">
              <div className="h-28 bg-surface-container-high relative overflow-hidden">
                <img 
                  alt="Watch" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBa4jItdc8GTL1UlZhd426pHS7PDmktCrnh14uh_e9d3kNevvmxsbVpNawK9cbKBr8dcg-uo6q8Y0eTRuxd_oqAy2LHFkqADw6m9ThNztdRWxyIKCXhcXoEns8YRxsl6Ikw6UNwNGTmv9ktuq7pb7luKpRUnBRndcNqoykVw1fRsaUKvjZ3CCegzebiq2P50BwiGFlPTMwmYKzEng1-dX-Jcdi3LBhCNlSM0I6DmMCv37r0jhG9iCCclE3hSFEHPgH8PbBOPCa1bLko" 
                />
              </div>
              <div className="p-3 flex flex-col flex-grow">
                <h4 className="font-medium text-sm text-on-surface leading-snug line-clamp-2 mb-1">PNJ Watch Sale - Mua 1 Tặng 1 Dây</h4>
                <div className="mt-auto">
                  <span className="text-[11px] font-semibold text-primary">Chi tiết</span>
                </div>
              </div>
            </div>
            
            {/* Promo 3 */}
            <div className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/10 flex flex-col shadow-sm group cursor-pointer outline-none hover:shadow-md transition-shadow">
              <div className="h-28 bg-surface-container-high relative overflow-hidden">
                <img 
                  alt="Necklace" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDER_SgTYIspIzOLle_QJEF3Sjc502rFbmUQ_aMJxfxyNvgZCWMexBscgJ9sZyo4Oldcr8YhfUYpmm8y7EHb12BVPnqPHdlIB7GSn5aOtF8PKi2gkfH-GomdZUO4FGOoDAQFIPE4d0ucBmsYdPRAUl7f2nyjrVqdJi9RlQtFjswtxshoHyDqCHQ477fY8O5RmvsLMwNbDJ9yA8rKmMOwbbOltXKXoiJg1thsehLZokAisSDpmNWcWHahnnkGdQOzVJVJoDR18TcMT5U" 
                />
              </div>
              <div className="p-3 flex flex-col flex-grow">
                <h4 className="font-medium text-sm text-on-surface leading-snug line-clamp-2 mb-1">BST Mới: Hơi thở mùa thu</h4>
                <div className="mt-auto">
                  <span className="text-[11px] font-semibold text-primary">Chi tiết</span>
                </div>
              </div>
            </div>
            
            {/* Promo 4 */}
            <div className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/10 flex flex-col shadow-sm group cursor-pointer outline-none hover:shadow-md transition-shadow">
              <div className="h-28 bg-surface-container-high relative overflow-hidden">
                <img 
                  alt="Bracelet" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUCnUobr2qXydFQE6ah3fC06zx5VqLeuvBBw0TmmFJX6Qk8mzP-_Rya_zY6Gcfuz494WGaA1t8WdO2u-29TSExaY0A5lZlWj0q1sjanAK8ZZpBoHr3VWXdRXZ4s_ReIXsNjZu_TfpAyu-zRip6A6Hzu3DvFBMaVuwpWVnaoMt2Uo0HIKR1zdZLxz0gBajWsp3KEqQVbsc0h6hvqzTCnZ337yK20xjxxGM1fnqFY-lxogmLGjKxhsdsBajN3Vknc--7hKdMA0Q8sx1I" 
                />
              </div>
              <div className="p-3 flex flex-col flex-grow">
                <h4 className="font-medium text-sm text-on-surface leading-snug line-clamp-2 mb-1">Quà Tặng Tháng 10 Dành Cho Nàng</h4>
                <div className="mt-auto">
                  <span className="text-[11px] font-semibold text-primary">Chi tiết</span>
                </div>
              </div>
            </div>
            
          </div>
        </section>
      </main>
    </div>
  );
}

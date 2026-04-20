import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CustomHeader } from "@/components/CustomHeader";
import { ROUTES } from "@/utils/constants";

export default function OrdersPage() {
  const [activeTab, setActiveTab] = useState("Tất cả");
  const tabs = ["Tất cả", "Đang xử lý", "Đang giao", "Đã giao", "Đã huỷ"];

  return (
    <div className="bg-background text-on-background min-h-screen relative pb-24">
      {/* Top Navigation */}
      <CustomHeader 
        title="Đơn hàng của tôi" 
        rightAction={<span className="material-symbols-outlined text-on-surface">tune</span>} 
      />

      <main className="px-4 pt-2">
        {/* Search Bar */}
        <div className="relative mb-6">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline">search</span>
          <input 
            className="w-full h-11 pl-12 pr-4 bg-surface-container-low border-none rounded-lg text-body font-body placeholder:text-outline focus:ring-1 focus:ring-outline-variant focus:bg-surface-container-lowest transition-all outline-none" 
            placeholder="Tìm theo mã đơn hoặc tên sản phẩm" 
            type="text" 
          />
        </div>

        {/* Filter Chips */}
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 mb-6 -mx-4 px-4 snap-x">
          {tabs.map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 snap-start rounded-full font-label text-sm font-medium whitespace-nowrap transition-colors ${
                activeTab === tab 
                  ? "bg-secondary-container text-on-secondary-container" 
                  : "bg-surface-container-low text-on-surface-variant hover:bg-surface-container-highest"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Order List */}
        <div className="flex flex-col gap-4 mb-8">
          
          {/* Card 1: Đã giao */}
          <Link to={`${ROUTES.ORDERS}/PNJ2024031501`} className="block outline-none">
            <div className="bg-surface-container-lowest rounded-xl p-4 active:scale-[0.98] transition-transform shadow-sm border border-outline-variant/10">
              <div className="flex justify-between items-center mb-3">
                <span className="font-label text-sm font-semibold text-primary">#PNJ2024031501</span>
                <span className="font-label text-xs text-outline">15/03/2024</span>
              </div>
              
              <div className="flex gap-4 mb-4">
                <div className="w-20 h-20 rounded-lg bg-surface-container-low flex-shrink-0 overflow-hidden relative border border-outline-variant/10">
                  <img 
                    alt="Nhẫn kim cương" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCRavSevvtr2JLhyhK33RBkNsMmiAr18-FgKs-gT9LtUyX9FMHhx1-pKMPalfXMOTISRsrqOeGmP1esA9b8QPTWPhyqnX_bcykfJTIpa69w16bZN43D6DW-aY8Vrj0HXu1JwiVomrzY0xG_bQ2fRCvdo2Pj1f9qHmiWDe9SPV0R3IuCWMts8lWcBu22M6FAkHeyrkAHTlWW90YotX7BDzJv7aQgm-D8fUH2EX2-NFy6kgL6F97g0n6QNpkKVpA7aTfOw8Yu6pDSGs-3" 
                  />
                </div>
                <div className="flex flex-col justify-between flex-grow">
                  <h3 className="font-body text-sm text-on-surface font-medium line-clamp-2 leading-snug">
                    Nhẫn Kim cương Vàng 18K PNJ True Love
                  </h3>
                  <div className="flex justify-between items-end mt-2">
                    <div className="px-2 py-1 rounded-md bg-[#E8F5E9] text-[#2E7D32] font-label text-[10px] font-medium inline-flex items-center gap-1 w-max">
                      <span className="material-symbols-outlined text-[12px] fill">check_circle</span>
                      Đã giao
                    </div>
                    <span className="font-headline font-bold text-base text-on-surface">18.500.000 ₫</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-3 border-t border-surface-variant/50">
                <button className="px-6 py-2 rounded-full bg-surface-container text-on-surface font-label text-sm font-medium hover:bg-surface-container-highest active:bg-surface-dim transition-colors">
                  Mua lại
                </button>
              </div>
            </div>
          </Link>

          {/* Card 2: Đang giao */}
          <Link to={`${ROUTES.ORDERS}/PNJ2024031502`} className="block outline-none">
            <div className="bg-surface-container-lowest rounded-xl p-4 active:scale-[0.98] transition-transform shadow-sm border border-outline-variant/10">
              <div className="flex justify-between items-center mb-3">
                <span className="font-label text-sm font-semibold text-primary">#PNJ2024031502</span>
                <span className="font-label text-xs text-outline">14/03/2024</span>
              </div>
              <div className="flex gap-4 mb-4">
                <div className="w-20 h-20 rounded-lg bg-surface-container-low flex-shrink-0 overflow-hidden relative border border-outline-variant/10">
                  <img 
                    alt="Dây chuyền vàng" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBV1A4jpI5eZdsdM1A3xgDN1eEcjE50_7FCRx7YkzD8QFSdWXYon037xJwajBIW8bm4izWy2CkoDWGnzzvAiwRQAOYUjDLzcfDtfyR1w-zSrf56vx8Nj-qCpSQpB4vxcjrmP7q8AK8K8dvVdfFPI_GzPtutSOojGSvqUpQFkeH3oTtjilH8qC41x3BWa36wNxbq2oSYCxMuqlwkVgPW3A0irs_7FdLtNLJk8YUH8mmejCAHNvHb0YmXDxAEzcqRO6_joP1kWE9xqq0W" 
                  />
                </div>
                <div className="flex flex-col justify-between flex-grow">
                  <h3 className="font-body text-sm text-on-surface font-medium line-clamp-2 leading-snug">
                    Dây chuyền Vàng trắng 14K đính Ngọc trai PNJ
                  </h3>
                  <div className="flex justify-between items-end mt-2">
                    <div className="px-2 py-1 rounded-md bg-[#FFF8E1] text-[#F57F17] font-label text-[10px] font-medium inline-flex items-center gap-1 w-max">
                      <span className="material-symbols-outlined text-[12px] fill">local_shipping</span>
                      Đang giao
                    </div>
                    <span className="font-headline font-bold text-base text-on-surface">8.200.000 ₫</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* Card 3: Đang xử lý */}
          <Link to={`${ROUTES.ORDERS}/PNJ2024031503`} className="block outline-none">
            <div className="bg-surface-container-lowest rounded-xl p-4 active:scale-[0.98] transition-transform shadow-sm border border-outline-variant/10">
              <div className="flex justify-between items-center mb-3">
                <span className="font-label text-sm font-semibold text-primary">#PNJ2024031503</span>
                <span className="font-label text-xs text-outline">16/03/2024</span>
              </div>
              <div className="flex gap-4 mb-4">
                <div className="w-20 h-20 rounded-lg bg-surface-container-low flex-shrink-0 overflow-hidden relative border border-outline-variant/10">
                  <img 
                    alt="Bông tai" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7x2xDbswjkdle6d0JBPTN0f2xlzVMdP7e5j-0JDmKx8if7njV78m2YBJZbm1Y2q_SNCZ-nP1yxKAxV-LUtvBHT83oQMDDp0cUy3NbVrVFFOyRgAx_WnBC28H-xGsTNSjR32xHS4p_IHk6ffeg3Xfs2BccC2iw91ln6fF5A7q-AQAj0K7EqAQbVcNZIhiBUJd4ZPmRYkei21cNNSD4zbjd6Gzrt2VdSBRuimhFJ35exR0j7GpaoozbeAcfWp6pcabGLCVIVxcN6OH0" 
                  />
                </div>
                <div className="flex flex-col justify-between flex-grow">
                  <h3 className="font-body text-sm text-on-surface font-medium line-clamp-2 leading-snug">
                    Bông tai Vàng 18K đính CZ PNJ
                  </h3>
                  <div className="flex justify-between items-end mt-2">
                    <div className="px-2 py-1 rounded-md bg-[#E3F2FD] text-[#1565C0] font-label text-[10px] font-medium inline-flex items-center gap-1 w-max">
                      <span className="material-symbols-outlined text-[12px] fill">pending_actions</span>
                      Đang xử lý
                    </div>
                    <span className="font-headline font-bold text-base text-on-surface">4.500.000 ₫</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
          
        </div>

        <button className="w-full py-4 text-primary font-label font-medium text-sm text-center mb-6 hover:bg-surface-container-lowest rounded-xl active:opacity-70 transition-opacity">
          Xem thêm
        </button>
      </main>
    </div>
  );
}

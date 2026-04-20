import React, { useState } from "react";
import { CustomHeader } from "@/components/CustomHeader";

export default function GuaranteePage() {
  const [activeTab, setActiveTab] = useState("Bảo hành");

  return (
    <div className="bg-background text-on-background antialiased pb-24 md:pb-0 min-h-screen">
      {/* Top Navigation */}
      <div className="sticky top-0 z-50 bg-[#002653] dark:bg-slate-950 w-full">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          <div className="flex items-center gap-4">
            <button className="text-[#FED65B] hover:opacity-80 transition-opacity outline-none">
              <span className="material-symbols-outlined text-2xl">arrow_back</span>
            </button>
            <h1 className="font-headline font-bold tracking-tight text-[#FED65B] text-xl">Bảo hành & Đổi trả</h1>
          </div>
          <button className="text-[#FED65B] hover:opacity-80 transition-opacity outline-none">
            <span className="material-symbols-outlined text-2xl">add</span>
          </button>
        </div>
      </div>

      <main className="max-w-md mx-auto md:max-w-4xl pt-4 px-4 space-y-6">
        {/* Segmented Control */}
        <div className="flex p-1 bg-surface-container-low rounded-lg w-full mb-6 relative">
          <button 
            onClick={() => setActiveTab("Bảo hành")}
            className={`flex-1 py-2 text-center text-sm transition-colors rounded relative z-10 outline-none ${
              activeTab === "Bảo hành" 
                ? "font-semibold text-secondary bg-surface-container-lowest shadow-sm" 
                : "font-medium text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            Bảo hành
          </button>
          <button 
            onClick={() => setActiveTab("Đổi trả")}
            className={`flex-1 py-2 text-center text-sm transition-colors rounded relative z-10 outline-none ${
              activeTab === "Đổi trả" 
                ? "font-semibold text-secondary bg-surface-container-lowest shadow-sm" 
                : "font-medium text-on-surface-variant hover:bg-surface-container"
            }`}
          >
            Đổi trả
          </button>
        </div>

        {/* Layout: Separated into a stacked layout for mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          
          {/* List Section */}
          <section className="space-y-4">
            <h2 className="font-headline text-lg font-bold text-on-background px-1">Danh sách yêu cầu</h2>
            
            {/* Active Request Card (Hoàn tất) */}
            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border-[0.5px] border-outline-variant/20 hover:bg-surface cursor-pointer transition-colors outline-none">
              <div className="flex justify-between items-start mb-3">
                <span className="bg-primary/10 text-primary text-[11px] font-bold px-2 py-1 rounded uppercase tracking-wider">Bảo hành</span>
                <span className="text-xs text-on-surface-variant font-medium">12/10/2023</span>
              </div>
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 bg-surface-container-low rounded-lg overflow-hidden shrink-0 border border-outline-variant/10">
                  <img 
                    alt="Nhẫn kim cương" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA2bjBHDpwM2FJAp6nFBOvtvkr5sllETTyqOMfCFGwCrDq5AUrQRhsCJrN7sClN-1SiPq6hNKo3M7GWd24xd3XATL6aWjqJFOsxnl3AGXfhQPMCpsiU5euGqV7iYLk4pLORzkHtnatvHCuWrZAhHPqr20c0JlBLa-JYDAr6lctUWiS3fAhwmM57AqRGvAQf0_PgHt4PRU3PJvZdVKnsicaWeJ8NNBkNRfJIkJiBCIUkIfgwfPDbIuANRJ6sMtxWeYrvJRwnvEWK3MQ8" 
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm text-on-surface line-clamp-1 font-body">Nhẫn Kim Cương Vàng 18K</h3>
                  <p className="text-xs text-on-surface-variant mt-1 font-body">Mã HĐ: #BH-99821</p>
                  <div className="mt-2 inline-flex items-center gap-1 bg-[#2E7D32]/10 text-[#2E7D32] px-2 py-0.5 rounded-full text-[11px] font-semibold">
                    <span className="material-symbols-outlined text-[14px]">check_circle</span>
                    Hoàn tất
                  </div>
                </div>
              </div>
            </div>

            {/* Active Request Card (Đang kiểm tra - Selected State) */}
            <div className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border-[1.5px] border-secondary-container relative overflow-hidden outline-none">
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary-container"></div>
              <div className="flex justify-between items-start mb-3">
                <span className="bg-primary/10 text-primary text-[11px] font-bold px-2 py-1 rounded uppercase tracking-wider">Bảo hành</span>
                <span className="text-xs text-on-surface-variant font-medium">15/10/2023</span>
              </div>
              <div className="flex gap-4 items-center">
                <div className="w-16 h-16 bg-surface-container-low rounded-lg overflow-hidden shrink-0 border border-outline-variant/10">
                  <img 
                    alt="Dây chuyền vàng" 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEnpG_nacKroEuhsWb3841sBWtoOAS7wxngMRGyupLJ6dobHOg7jnzsSW_X-F61dKfUy0nvpG0HcMHr4bmpwHF2sDhAUHWjWUOuGFWw237GxtnW8vbaGzCkZKQeipceYZ0gABQvDHQZaRLZjmrlRm8lce5BTttu4i_uZgHu-e1eCoVvJuh-__aSQSLPf68Yk1zx3Xqy49l92QFGiPl9bKEU3Jb5cLszShmDEoVR4WXL65vLJ-82OlI9eNjPPvoRTQdtmRib3aUnVgX" 
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-sm text-on-surface line-clamp-1 font-body">Dây Chuyền Vàng Ý 18K</h3>
                  <p className="text-xs text-on-surface-variant mt-1 font-body">Mã HĐ: #BH-10293</p>
                  <div className="mt-2 inline-flex items-center gap-1 bg-[#F57C00]/10 text-[#F57C00] px-2 py-0.5 rounded-full text-[11px] font-semibold">
                    <span className="material-symbols-outlined text-[14px]">pending</span>
                    Đang kiểm tra
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Detail State Section */}
          <section className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border-[0.5px] border-outline-variant/20 flex flex-col h-full mt-4 md:mt-0">
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-headline text-lg font-bold text-on-background">Chi tiết tiến độ</h2>
              <span className="text-sm font-semibold text-primary">#BH-10293</span>
            </div>

            {/* Product Snapshot */}
            <div className="flex gap-4 items-center bg-surface-container-low p-3 rounded-lg mb-6 border border-outline-variant/10">
              <img 
                alt="Dây chuyền vàng" 
                className="w-12 h-12 rounded object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAWGd031OO8YCWlhn7t4ypxU8tWqcpTRDjAZci-gBh7Qwu2sBteewQ_FAQ1ddirdj__BV_gBNQrybVy3M-UzoGs7gx_uroExIDadKVD9Tzj4BALRmUw5aUBdPzZ2Q3cimj5sH_DigBql0pA1osZ5EmtXbaXh_6bWOElT_lNQHRZney2lB8TetqXBTY6gjnrBM0D6y2eh7yt4dVOe2YoEVrkuk-8KY3btdThzH12dVEt6I67yZw8QghceWjIDXQpXHRkWzpWrXyUnZd_" 
              />
              <div>
                <h3 className="font-bold text-sm text-on-surface font-body">Dây Chuyền Vàng Ý 18K</h3>
                <p className="text-[11px] text-on-surface-variant mt-0.5 font-body">Lỗi đứt mắt xích</p>
              </div>
            </div>

            {/* Vertical Timeline */}
            <div className="flex-1 relative pl-4 border-l-2 border-surface-container-high ml-4 space-y-8 py-2">
              <div className="relative">
                <div className="absolute -left-[23px] bg-primary w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface-container-lowest">
                  <span className="material-symbols-outlined text-white text-[12px]">check</span>
                </div>
                <div className="ml-2">
                  <h4 className="text-sm font-bold text-on-surface font-label">Đã tiếp nhận</h4>
                  <p className="text-xs text-on-surface-variant mt-1 font-label">15/10/2023 - 09:30 AM</p>
                  <p className="text-[11px] text-on-surface-variant mt-1 font-label">PNJ Center đã nhận sản phẩm từ quý khách.</p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[23px] bg-primary w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface-container-lowest">
                  <span className="material-symbols-outlined text-white text-[12px]">check</span>
                </div>
                <div className="ml-2">
                  <h4 className="text-sm font-bold text-on-surface font-label">Đang vận chuyển</h4>
                  <p className="text-xs text-on-surface-variant mt-1 font-label">16/10/2023 - 14:15 PM</p>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[23px] bg-secondary-container w-5 h-5 rounded-full flex items-center justify-center border-2 border-surface-container-lowest">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
                <div className="ml-2">
                  <h4 className="text-sm font-bold text-secondary font-label">Đang kiểm tra kỹ thuật</h4>
                  <p className="text-xs text-on-surface-variant mt-1 font-label">17/10/2023 - 10:00 AM</p>
                  <div className="mt-2 bg-surface-container p-3 rounded-lg text-xs text-on-surface-variant font-label">
                    Kỹ thuật viên đang đánh giá tình trạng hư hỏng để đưa ra phương án sửa chữa.
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[23px] bg-surface-container-high w-5 h-5 rounded-full border-2 border-surface-container-lowest"></div>
                <div className="ml-2 opacity-50">
                  <h4 className="text-sm font-bold text-on-surface-variant font-label">Đang sửa chữa</h4>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[23px] bg-surface-container-high w-5 h-5 rounded-full border-2 border-surface-container-lowest"></div>
                <div className="ml-2 opacity-50">
                  <h4 className="text-sm font-bold text-on-surface-variant font-label">Hoàn tất</h4>
                </div>
              </div>

              <div className="relative">
                <div className="absolute -left-[23px] bg-surface-container-high w-5 h-5 rounded-full border-2 border-surface-container-lowest"></div>
                <div className="ml-2 opacity-50">
                  <h4 className="text-sm font-bold text-on-surface-variant font-label">Đã trả sản phẩm</h4>
                </div>
              </div>
            </div>

            {/* Support Button */}
            <button className="mt-6 w-full py-3 bg-surface-container text-primary font-bold text-sm rounded-full hover:bg-surface-container-high active:bg-surface-variant transition-colors flex items-center justify-center gap-2 outline-none">
              <span className="material-symbols-outlined text-[18px]">support_agent</span>
              Liên hệ CSKH
            </button>
          </section>

        </div>
      </main>

      {/* FAB - Add new request */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-secondary-container to-secondary-fixed-dim rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform z-40 text-primary outline-none">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
}

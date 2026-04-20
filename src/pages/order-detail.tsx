import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function OrderDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div className="bg-surface text-on-surface min-h-screen relative pb-10">
      <div className="sticky top-0 z-40 bg-surface/90 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-outline-variant/10">
        <button 
          onClick={() => navigate(-1)}
          className="w-10 h-10 flex items-center justify-center rounded-full active:bg-surface-container-low transition-colors outline-none"
        >
          <span className="material-symbols-outlined text-on-surface">close</span>
        </button>
      </div>

      <div className="bg-surface w-full p-6 pt-2">
        <div className="w-12 h-1 bg-surface-variant rounded-full mx-auto mb-6"></div>
        <h2 className="font-headline font-bold text-lg text-on-surface mb-2">Chi tiết đơn hàng</h2>
        <p className="font-label text-sm text-outline mb-6">Mã đơn: <span className="font-semibold text-primary">#{id || "PNJ2024031502"}</span></p>

        {/* Vertical Timeline */}
        <div className="relative pl-6 mb-8">
          <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-surface-variant"></div>
          
          <div className="relative mb-6">
            <div className="absolute -left-[30px] top-0 w-4 h-4 rounded-full bg-primary flex items-center justify-center z-10 ring-4 ring-surface"></div>
            <h4 className="font-label font-semibold text-sm text-on-surface">Đã giao</h4>
            <p className="font-label text-xs text-outline mt-1">Dự kiến 16/03/2024</p>
          </div>
          
          <div className="relative mb-6">
            <div className="absolute -left-[30px] top-0 w-4 h-4 rounded-full bg-secondary-container flex items-center justify-center z-10 ring-4 ring-surface relative-indicator">
              <div className="w-2 h-2 rounded-full bg-secondary"></div>
            </div>
            <h4 className="font-label font-semibold text-sm text-on-surface">Đang vận chuyển</h4>
            <p className="font-label text-xs text-outline mt-1">15/03/2024 - 08:30</p>
          </div>
          
          <div className="relative mb-6">
            <div className="absolute -left-[30px] top-0 w-4 h-4 rounded-full bg-surface-container-high flex items-center justify-center z-10 ring-4 ring-surface"></div>
            <h4 className="font-label text-sm text-on-surface-variant">Đang đóng gói</h4>
            <p className="font-label text-xs text-outline mt-1">14/03/2024 - 15:45</p>
          </div>
          
          <div className="relative">
            <div className="absolute -left-[30px] top-0 w-4 h-4 rounded-full bg-surface-container-high flex items-center justify-center z-10 ring-4 ring-surface"></div>
            <h4 className="font-label text-sm text-on-surface-variant">Đã đặt hàng</h4>
            <p className="font-label text-xs text-outline mt-1">14/03/2024 - 10:20</p>
          </div>
        </div>

        {/* Shipping Info */}
        <div className="bg-surface-container-lowest shadow-sm border border-outline-variant/10 rounded-xl p-4 mb-6 relative hover:bg-surface-container-lowest transition-colors">
          <h4 className="font-label font-semibold text-sm text-on-surface mb-3 flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px] text-outline">location_on</span>
            Địa chỉ nhận hàng
          </h4>
          <p className="font-body text-sm text-on-surface-variant">
            Nguyễn Văn A - 0901234567<br/>
            170E Phan Đăng Lưu, Phường 3, Quận Phú Nhuận, TP. Hồ Chí Minh
          </p>
        </div>

        <button className="w-full py-4 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-primary font-label font-semibold text-sm flex items-center justify-center gap-2 active:bg-surface transition-colors outline-none cursor-pointer">
          <span className="material-symbols-outlined text-[18px]">download</span>
          Tải hoá đơn PDF
        </button>
      </div>
    </div>
  );
}

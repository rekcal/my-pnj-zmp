import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { CustomHeader } from "@/components/CustomHeader";
import { SharedPolicyModal } from "@/components/shared/SharedPolicyModal";
import { formatDate } from "@/utils/date";
import { formatCurrencyCompact, formatPoints } from "@/utils/formatter";
import { ROUTES } from "@/utils/constants";
import { openPhone } from "@/adapters/zaloAdapter";

export default function AccountPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [showPolicy, setShowPolicy] = useState<"warranty" | "return" | "points" | null>(null);

  if (!user) return null;

  const menuItems = [
    { id: "edit-profile", icon: "edit_square", label: "Chỉnh sửa thông tin", onClick: () => navigate(ROUTES.ACCOUNT_EDIT) },
    { id: "orders", icon: "receipt_long", label: "Đơn hàng của tôi", onClick: () => navigate(ROUTES.ORDERS) },
    { id: "vouchers", icon: "confirmation_number", label: "Voucher & Ưu đãi", onClick: () => navigate(ROUTES.VOUCHERS) },
    { id: "benefits", icon: "workspace_premium", label: "Quyền lợi thành viên", onClick: () => navigate(ROUTES.BENEFITS) },
    { id: "guarantee", icon: "verified_user", label: "Đơn bảo hành", onClick: () => navigate(ROUTES.GUARANTEE) },
    { id: "policy-points", icon: "toll", label: "Chính sách tích điểm", onClick: () => setShowPolicy("points") },
    { id: "policy-warranty", icon: "policy", label: "Chính sách bảo hành", onClick: () => setShowPolicy("warranty") },
    { id: "policy-return", icon: "sync", label: "Chính sách đổi trả", onClick: () => setShowPolicy("return") },
    { id: "hotline", icon: "support_agent", label: "Hotline 1800 599 938", onClick: () => openPhone("18005999938") },
  ];

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-32 font-body">
      {/* TopAppBar */}
      <CustomHeader title="Tài khoản" showBack={false} />

      {/* Profile Card */}
      <div className="px-4 pt-2 mb-6">
        <div className="bg-gradient-to-br from-[#FFF8E1] to-[#F5DEB3] rounded-2xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white opacity-20 rounded-full blur-2xl"></div>
          
          <div className="flex items-center gap-4 relative z-10 mb-6">
            <img
              src={user.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullName)}&size=80&background=D4AF37&color=fff`}
              alt={user.fullName}
              className="w-16 h-16 rounded-full object-cover border-2 border-[#C9A84C]"
            />
            <div>
              <h2 className="font-headline font-bold text-lg text-[#1b1c1c]">{user.fullName}</h2>
              <p className="text-xs text-[#574500]">{user.phoneNumber}</p>
              <div className="mt-1.5 inline-flex items-center gap-1 bg-[#C9A84C] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                <span className="material-symbols-outlined text-[12px] fill">stars</span> 
                VIP {user.vipLevel}
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 relative z-10">
            <StatBox label="Tổng điểm" value={formatPoints(user.totalPoints)} icon="star" />
            <StatBox label="Chi tiêu" value={formatCurrencyCompact(user.totalSpend12Months)} icon="credit_card" />
            <StatBox label="Thành viên từ" value={formatDate(user.memberSince)} icon="calendar_today" small />
          </div>
        </div>
      </div>

      {/* Menu List */}
      <div className="px-4 mb-6">
        <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-outline-variant/10">
          {menuItems.map((item, idx) => (
            <React.Fragment key={item.id}>
              <button
                onClick={item.onClick}
                className="w-full flex items-center gap-4 p-4 border-none bg-transparent outline-none cursor-pointer text-left active:bg-surface-container-low transition-colors"
              >
                <span className="material-symbols-outlined text-primary text-[22px] flex-shrink-0">{item.icon}</span>
                <span className="flex-1 font-medium text-sm text-on-surface">{item.label}</span>
                <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
              </button>
              {idx < menuItems.length - 1 && (
                <div className="h-[1px] bg-outline-variant/20 mx-4" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 mb-8">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-error-container bg-error-container/30 text-error font-semibold text-sm cursor-pointer outline-none active:bg-error-container transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          Đăng xuất
        </button>
      </div>

      {/* Policy Modal */}
      {showPolicy && (
        <SharedPolicyModal
          visible={true}
          type={showPolicy}
          onClose={() => setShowPolicy(null)}
        />
      )}
    </div>
  );
}

function StatBox({ label, value, icon, small }: { label: string; value: string; icon: string; small?: boolean }) {
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-2.5 text-center flex flex-col items-center justify-center border border-[#C9A84C]/20">
      <span className="material-symbols-outlined text-[#735c00] text-[18px] mb-1">{icon}</span>
      <p className={`font-headline font-bold text-[#1b1c1c] m-0 ${small ? 'text-xs' : 'text-sm'}`}>
        {value}
      </p>
      <p className="text-[9px] text-[#574500] mt-0.5">{label}</p>
    </div>
  );
}

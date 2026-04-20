import React from "react";
import { CustomHeader } from "@/components/CustomHeader";
import { useAuth } from "@/contexts/AuthContext";
import { VIP_CONFIGS } from "@/types/user";

export default function BenefitsPage() {
  const { user } = useAuth();
  if (!user) return null;

  const allLevels = [1, 2, 3] as const;

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 font-body">
      <CustomHeader title="Quyền lợi thành viên" />

      {/* Current Level Banner */}
      <div className="px-4 pt-4">
        <div className="bg-gradient-to-br from-[#FFF8E1] to-[#F5DEB3] rounded-2xl p-5 shadow-sm relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 w-48 h-48 bg-white opacity-20 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <p className="text-[#574500] text-sm mb-2 opacity-90 font-medium">Hạng thẻ hiện tại của bạn</p>
            <div className="flex items-center gap-3">
              <span className="bg-[#C9A84C] text-white text-[12px] font-bold px-3 py-1 rounded-full uppercase flex items-center gap-1 shadow-sm">
                <span className="material-symbols-outlined text-[14px] fill">stars</span> 
                VIP {user.vipLevel}
              </span>
              <p className="font-headline font-bold text-lg text-[#1b1c1c]">
                Hệ số điểm × {VIP_CONFIGS[user.vipLevel].pointsMultiplier}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Table */}
      <div className="px-4 pt-8">
        <h2 className="font-headline text-lg font-bold text-on-background mb-4">
          So sánh quyền lợi
        </h2>
        
        <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-outline-variant/10 overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] bg-surface-container-low p-3 border-b border-outline-variant/20">
            <span className="text-xs font-semibold text-outline tracking-wide flex items-end pb-1">Quyền lợi</span>
            {allLevels.map((lvl) => (
              <div key={lvl} className="flex flex-col items-center justify-center gap-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-sm border ${
                  lvl === 1 ? "bg-surface-container-high border-outline-variant/40 text-on-surface" :
                  lvl === 2 ? "bg-secondary-container border-secondary/20 text-on-secondary-container" :
                  "bg-[#D4AF37] border-[#C9A84C] text-white"
                }`}>
                  V{lvl}
                </div>
              </div>
            ))}
          </div>

          {/* Rows */}
          {BENEFIT_ROWS.map((row, idx) => (
            <div
              key={row.label}
              className={`grid grid-cols-[1.5fr_1fr_1fr_1fr] p-3 items-center border-b border-outline-variant/10 ${
                idx % 2 === 0 ? "bg-surface-container-lowest" : "bg-surface/50"
              }`}
            >
              <span className="text-sm font-medium text-on-surface-variant pr-2 leading-tight">
                {row.label}
              </span>
              
              {allLevels.map((lvl) => (
                <div key={lvl} className="text-center flex justify-center items-center">
                  {typeof row.values[lvl - 1] === "boolean" ? (
                    <span 
                      className={`material-symbols-outlined text-[20px] ${
                        row.values[lvl - 1] ? "text-[#2E7D32]" : "text-outline-variant/50"
                      }`}
                    >
                      {row.values[lvl - 1] ? "check_circle" : "cancel"}
                    </span>
                  ) : (
                    <span className="text-sm font-bold text-on-surface whitespace-nowrap">
                      {row.values[lvl - 1]}
                    </span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const BENEFIT_ROWS = [
  { label: "Tích điểm", values: ["× 1", "× 1.5", "× 2"] },
  { label: "Sinh nhật", values: ["5%", "8%", "10%"] },
  { label: "CSKH ưu tiên", values: [false, true, true] },
  { label: "Freeship", values: [false, false, true] },
  { label: "Quà VIP", values: [false, false, true] },
  { label: "Ưu đãi độc quyền", values: [false, true, true] },
];

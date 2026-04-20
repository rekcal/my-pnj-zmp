import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { CustomHeader } from "@/components/CustomHeader";
import { profileApi } from "@/services/profileApi";

export default function AccountEditPage() {
  const navigate = useNavigate();
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    dateOfBirth: user?.dateOfBirth || "",
    gender: user?.gender || "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await profileApi.updateProfile(form as any);
      await refreshUser();
      setSuccess(true);
      setTimeout(() => navigate(-1), 1200);
    } catch (err: any) {
      setError(err?.message || "Cập nhật thất bại. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-on-background min-h-screen pb-24 font-body">
      <CustomHeader title="Chỉnh sửa thông tin" />

      <form onSubmit={handleSubmit} className="px-4 pt-4">
        <div className="bg-surface-container-lowest rounded-2xl p-5 shadow-sm border border-outline-variant/10 flex flex-col gap-5">
          
          <FormField
            id="input-fullname"
            label="Họ và tên *"
            value={form.fullName}
            onChange={(v) => setForm((f) => ({ ...f, fullName: v }))}
            placeholder="Nguyễn Văn A"
            required
          />

          <FormField
            id="input-email"
            label="Email"
            type="email"
            value={form.email}
            onChange={(v) => setForm((f) => ({ ...f, email: v }))}
            placeholder="example@email.com"
          />

          <FormField
            id="input-dob"
            label="Ngày sinh"
            type="date"
            value={form.dateOfBirth}
            onChange={(v) => setForm((f) => ({ ...f, dateOfBirth: v }))}
          />

          <div>
            <label className="block text-sm font-medium text-on-surface-variant mb-2">
              Giới tính
            </label>
            <div className="flex gap-2">
              {[{ value: "MALE", label: "Nam" }, { value: "FEMALE", label: "Nữ" }, { value: "OTHER", label: "Khác" }].map((g) => {
                const isActive = form.gender === g.value;
                return (
                  <button
                    key={g.value}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, gender: g.value }))}
                    className={`flex-1 py-2.5 rounded-xl text-sm font-label transition-colors outline-none cursor-pointer border ${
                      isActive 
                        ? "bg-secondary-container border-secondary-container text-on-secondary-container font-semibold shadow-sm" 
                        : "bg-surface-container-lowest border-outline-variant/40 text-on-surface-variant hover:bg-surface-container-low"
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {error && (
          <p className="text-center text-error text-sm mt-4">{error}</p>
        )}

        {success && (
          <div className="mt-4 flex items-center justify-center gap-1.5 text-[#2E7D32] bg-[#2E7D32]/10 py-2.5 rounded-lg border border-[#2E7D32]/20">
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
            <span className="text-sm font-semibold">Cập nhật thành công!</span>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3.5 rounded-full mt-8 font-label font-semibold text-sm flex justify-center items-center gap-2 transition-all outline-none ${
            loading 
              ? "bg-surface-container-high text-outline cursor-not-allowed" 
              : "bg-primary text-on-primary active:scale-[0.98] cursor-pointer shadow-sm"
          }`}
        >
          <span className="material-symbols-outlined text-[20px]">save</span>
          {loading ? "Đang lưu..." : "Lưu thông tin"}
        </button>
      </form>
    </div>
  );
}

function FormField({ id, label, value, onChange, type = "text", placeholder, required }: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-on-surface-variant mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        className="w-full h-12 px-4 bg-surface-container border border-outline-variant/30 rounded-xl text-on-surface font-body text-sm placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:bg-surface-container-lowest transition-all outline-none"
      />
    </div>
  );
}

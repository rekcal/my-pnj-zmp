/// <reference types="vite/client" />

// ZMP UI component types
declare module "zmp-ui" {
  export const Page: React.FC<{ className?: string; children?: React.ReactNode }>;
  export const Box: React.FC<{ className?: string; children?: React.ReactNode; style?: React.CSSProperties }>;
  export const Text: React.FC<{ className?: string; children?: React.ReactNode; size?: string; bold?: boolean }>;
  export const Button: React.FC<{
    id?: string;
    className?: string;
    children?: React.ReactNode;
    onClick?: () => void;
    fullWidth?: boolean;
    variant?: "primary" | "secondary" | "tertiary";
    disabled?: boolean;
    loading?: boolean;
    size?: "small" | "medium" | "large";
    type?: "button" | "submit";
  }>;
  export const Input: React.FC<{
    id?: string;
    label?: string;
    placeholder?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    maxLength?: number;
    clearable?: boolean;
    status?: "error" | "success";
    errorText?: string;
  }>;
  export const Sheet: React.FC<{
    visible: boolean;
    onClose: () => void;
    children?: React.ReactNode;
    title?: string;
    height?: string | number;
  }>;
  export const Modal: React.FC<{
    visible: boolean;
    onClose: () => void;
    children?: React.ReactNode;
    title?: string;
    description?: string;
    actions?: Array<{ text: string; onClick: () => void; danger?: boolean }>;
  }>;
  export const Spinner: React.FC<{ visible?: boolean; className?: string }>;
  export const Swiper: React.FC<{
    children?: React.ReactNode;
    autoplay?: boolean;
    duration?: number;
    loop?: boolean;
  }>;
  export const SwiperSlide: React.FC<{ children?: React.ReactNode }>;
  export const Avatar: React.FC<{ src?: string; size?: number; className?: string }>;
  export const Icon: React.FC<{ icon: string; size?: number; className?: string }>;
  export const List: React.FC<{ className?: string; children?: React.ReactNode }>;
  export const ListItem: React.FC<{
    title?: string;
    subtitle?: string;
    prefix?: React.ReactNode;
    suffix?: React.ReactNode;
    onClick?: () => void;
  }>;
}

declare module "zmp-sdk" {
  export function getUserInfo(): Promise<{
    userInfo: {
      id: string;
      name: string;
      avatar: string;
    };
  }>;
  export function getPhoneNumber(options: { success: (data: { token: string }) => void; fail: (err: Error) => void }): void;
  export function openPhone(options: { phoneNumber: string }): void;
  export function share(options: {
    title: string;
    description: string;
    thumbnail?: string;
    url?: string;
  }): Promise<void>;
  export function navigateTo(options: { url: string }): void;
  export function navigateBack(): void;
  export function showToast(options: { message: string; duration?: number; type?: "success" | "error" | "warning" }): void;
  export function setTitle(title: string): void;
}

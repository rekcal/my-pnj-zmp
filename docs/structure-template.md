mypnj-zmp/
├── src/
│   ├── adapters/
│   │   └── zaloAdapter.ts              # Adapter tích hợp Zalo SDK
│   │
│   ├── common/
│   │   └── errorr/
│   │       └── apiErrorHandler.ts      # Xử lý lỗi API tập trung
│   │
│   ├── components/
│   │   ├── guarantee/
│   │   │   ├── DateFilterDropdown.tsx
│   │   │   ├── FilterDropdown.tsx
│   │   │   └── GuaranteeCard.tsx
│   │   ├── home/
│   │   │   ├── banner.tsx
│   │   │   ├── bottom-navigation.tsx
│   │   │   ├── categories.tsx
│   │   │   ├── consultation-modal.tsx
│   │   │   ├── header.tsx
│   │   │   ├── membership-card.tsx
│   │   │   ├── product-card.tsx
│   │   │   ├── product-grid.tsx
│   │   │   └── quick-actions.tsx
│   │   ├── order-detail/
│   │   │   ├── CustomerSection.tsx
│   │   │   ├── DocumentsSection.tsx
│   │   │   ├── icons.tsx
│   │   │   ├── OrderInfoSection.tsx
│   │   │   ├── OrderItemCard.tsx
│   │   │   ├── PaymentSection.tsx
│   │   │   └── ProductsSection.tsx
│   │   ├── shared/
│   │   │   └── SharedPolicyModal.tsx
│   │   ├── BlockedAccountModal.tsx
│   │   ├── clock.tsx
│   │   ├── CustomHeader.tsx
│   │   ├── layout.tsx
│   │   ├── logo.tsx
│   │   ├── MembershipBadge.tsx
│   │   ├── PermissionGateModal.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── SearchableSelect.tsx
│   │
│   ├── constants/
│   │   └── errorMessages.ts            # Các thông báo lỗi dùng chung
│   │
│   ├── contexts/
│   │   ├── AuthContext.tsx             # Quản lý trạng thái xác thực
│   │   ├── HomepageContext.tsx
│   │   └── ProfileContext.tsx
│   │
│   ├── css/
│   │   ├── app.scss
│   │   └── tailwind.scss
│   │
│   ├── data/                           # Data layer (Clean Architecture)
│   │   ├── datasources/
│   │   │   ├── orderApi.ts             # Raw API calls cho đơn hàng
│   │   │   └── userApi.ts              # Raw API calls cho user
│   │   ├── mappers/
│   │   │   └── userAccessMapper.ts     # Map dữ liệu API → domain model
│   │   └── repositories/
│   │       └── userRepository.ts       # Repository pattern cho user
│   │
│   ├── hooks/                          # Custom React hooks (trống)
│   │
│   ├── lib/
│   │   ├── axiosInstance.ts            # HTTP client cấu hình sẵn
│   │   └── zaloStorage.ts              # Wrapper Zalo local storage
│   │
│   ├── pages/
│   │   ├── index.tsx                   # Trang chủ
│   │   ├── account.tsx
│   │   ├── account-edit.tsx
│   │   ├── benefits.tsx
│   │   ├── discounts.tsx
│   │   ├── guarantee.tsx
│   │   ├── guarantee-detail.tsx
│   │   ├── order-detail.tsx
│   │   ├── orders.tsx
│   │   └── vouchers.tsx
│   │
│   ├── services/
│   │   ├── authService.ts
│   │   ├── benefitsApi.ts
│   │   ├── guaranteesApi.ts
│   │   ├── homepageApi.ts
│   │   ├── profileApi.ts
│   │   └── promotionsApi.ts
│   │
│   ├── types/
│   │   ├── benefit.ts
│   │   ├── error.ts
│   │   ├── guarantee.ts
│   │   ├── index.ts
│   │   ├── order.ts
│   │   ├── user.ts
│   │   └── zmp-ui.d.ts
│   │
│   ├── utils/
│   │   ├── constants.ts
│   │   ├── date.ts
│   │   └── formatter.ts
│   │
│   ├── app.ts                          # Entry point
│   └── global.d.ts
│
├── public/                             # Static assets
├── scripts/                            # Build/deploy scripts
├── figma-designs/                      # Figma design exports
├── www/                                # Build output
│
├── app-config.json
├── tailwind.config.js
├── tsconfig.json
├── vite.config.mts
├── package.json
└── zmp-cli.json
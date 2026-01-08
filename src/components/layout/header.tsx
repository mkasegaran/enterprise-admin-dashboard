"use client";

import { HeaderActions } from "./HeaderActions";

export function Header() {
  return (
    <header className="flex h-14 items-center justify-between border-b px-4">
      {/* سمت چپ / راست: عنوان یا breadcrumb */}
      <div className="font-semibold">Enterprise Dashboard</div>

      {/* اکشن‌ها */}
      <HeaderActions />
    </header>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, PlusSquare, ListVideo, TicketCheck } from 'lucide-react';

const MENU_ITEMS = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/add-show', label: 'Add Shows', icon: PlusSquare },
  { href: '/admin/list-shows', label: 'List Shows', icon: ListVideo },
  { href: '/admin/list-bookings', label: 'List Bookings', icon: TicketCheck },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full shrink-0 border-b border-white/10 bg-[#121212] p-5 md:min-h-screen md:w-60 md:border-r md:border-b-0">
      <Link href="/" className="mb-8 block text-xl font-extrabold">
        <span className="text-[#F84464]">Quick</span>
        <span className="text-white">Show</span>
      </Link>

      <nav className="flex flex-row gap-2 overflow-x-auto md:flex-col">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-medium whitespace-nowrap transition ${
                active
                  ? 'bg-[#F84464]/15 text-[#F84464] border-r-2 border-[#F84464]'
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Icon size={17} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
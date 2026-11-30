'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft, LogOut, User, LayoutDashboard, ChevronDown, KeyRound } from 'lucide-react';
import {
  AppButton,
  AppTag,
  BrandLogo,
  AppDropdown,
  AppDropdownHeader,
  AppDropdownItem,
  AppDropdownSeparator,
  AppDropdownGroup,
  LanguageSwitcher,
} from '@/components/ui';
import { useAuth } from '@/lib/auth-context';
import { useTranslation } from '@/i18n';
import { cn } from '@/lib/utils';

export function AdminHeader() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const { dict } = useTranslation();
  const isAdminView = pathname?.startsWith('/admin');

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-300/80 bg-white shadow-2xs">
      <div className="w-full max-w-[1680px] mx-auto flex h-16 items-center justify-between gap-2 px-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <Link
            href={user?.role === 'ADMIN' ? '/admin' : '/my-account'}
            className="flex items-center gap-2 sm:gap-2.5 group min-w-0"
          >
            <BrandLogo
              variant="badge"
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl shadow-sm shadow-blue-500/20 shrink-0"
            />
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span className="font-heading text-base sm:text-lg font-extrabold tracking-tight text-slate-900 truncate">
                WONDER<span className="text-blue-600">LAB</span>
              </span>
              <span className="hidden sm:inline text-slate-300">/</span>
              <AppTag
                variant={isAdminView ? 'amber' : 'blue'}
                size="sm"
                className="hidden sm:inline-flex font-bold uppercase tracking-wider font-mono text-xs shrink-0"
              >
                {isAdminView ? 'Admin Console' : 'Console'}
              </AppTag>
            </div>
          </Link>
        </div>

        {/* Right Side: Language, Back to site & Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <LanguageSwitcher />
          <Link href="/">
            <AppButton
              variant="outline"
              size="sm"
              className="text-xs text-slate-700 hover:text-slate-900 border-slate-300 bg-white shadow-2xs font-medium px-2 sm:px-3"
              leftIcon={<ArrowLeft className="h-3.5 w-3.5" />}
              title={dict.admin_nav.return_to_app}
            >
              <span className="hidden md:inline">{dict.admin_nav.return_to_app}</span>
            </AppButton>
          </Link>

          {user && (
            <div className="pl-1.5 sm:pl-2 border-l border-slate-200">
              <AppDropdown
                align="end"
                width="md"
                trigger={({ isOpen }) => (
                  <button
                    type="button"
                    className={cn(
                      'flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1 rounded-lg border bg-slate-50 transition shadow-2xs group cursor-pointer select-none text-xs',
                      isOpen
                        ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/40'
                        : 'border-slate-200 hover:bg-slate-100 hover:border-slate-300',
                    )}
                    title={dict.admin_nav.account_menu_title}
                    aria-expanded={isOpen}
                  >
                    <div className="h-5 w-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold font-mono shrink-0">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-mono font-bold text-slate-800 max-w-[84px] sm:max-w-[140px] truncate">
                      {user.username}
                    </span>
                    <AppTag
                      variant={user.role === 'ADMIN' ? 'amber' : 'blue'}
                      size="sm"
                      className="hidden sm:inline-flex font-mono text-xs uppercase"
                    >
                      {user.role}
                    </AppTag>
                    <ChevronDown
                      className={cn(
                        'h-3 w-3 text-slate-400 transition-transform duration-200',
                        isOpen && 'rotate-180 text-blue-600',
                      )}
                    />
                  </button>
                )}
              >
                <AppDropdownHeader>
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-mono font-bold shadow-2xs shrink-0">
                      {user.username.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-slate-900 truncate">
                          {user.username}
                        </span>
                        <AppTag
                          variant={user.role === 'ADMIN' ? 'amber' : 'blue'}
                          size="sm"
                          className="font-mono text-xs uppercase"
                        >
                          {user.role}
                        </AppTag>
                      </div>
                      {user.email ? (
                        <p className="text-xs text-slate-500 truncate mt-0.5">{user.email}</p>
                      ) : (
                        <p className="text-xs text-slate-400 italic truncate mt-0.5">
                          {dict.admin_nav.admin_account_label}
                        </p>
                      )}
                    </div>
                  </div>
                </AppDropdownHeader>

                <AppDropdownGroup>
                  <AppDropdownItem href="/my-account" icon={<User className="h-4 w-4" />}>
                    {dict.admin_nav.personal_overview}
                  </AppDropdownItem>
                  <AppDropdownItem
                    href="/my-account/profile"
                    icon={<KeyRound className="h-4 w-4" />}
                  >
                    {dict.admin_nav.personal_profile}
                  </AppDropdownItem>
                  {user.role === 'ADMIN' && (
                    <AppDropdownItem
                      href="/admin"
                      icon={<LayoutDashboard className="h-4 w-4 text-amber-600" />}
                    >
                      {dict.admin_nav.system_dashboard}
                    </AppDropdownItem>
                  )}
                  <AppDropdownItem href="/" icon={<ArrowLeft className="h-4 w-4" />}>
                    {dict.admin_nav.return_to_app}
                  </AppDropdownItem>
                </AppDropdownGroup>

                <AppDropdownSeparator />

                <AppDropdownGroup>
                  <AppDropdownItem
                    variant="danger"
                    icon={<LogOut className="h-4 w-4" />}
                    onClick={() => logout()}
                  >
                    {dict.nav.logout}
                  </AppDropdownItem>
                </AppDropdownGroup>
              </AppDropdown>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

import {
  LayoutDashboard,
  Plus,
  ClipboardList,
  Package,
  ClipboardCheck,
  Building2,
  LogOut,
  Leaf,
} from 'lucide-react'
import { NavLink, Outlet } from 'react-router-dom'

function NGOLayout() {
  const navigation = [
    {
      name: 'Dashboard',
      path: '/ngo/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Create Request',
      path: '/ngo/create-request',
      icon: Plus,
    },
    {
      name: 'Manage Requests',
      path: '/ngo/manage-requests',
      icon: ClipboardList,
    },
    {
      name: 'Incoming Donations',
      path: '/ngo/incoming-donations',
      icon: Package,
    },
    {
      name: 'Receipt Confirmation',
      path: '/ngo/receipt-confirmation',
      icon: ClipboardCheck,
    },
    {
      name: 'Organisation Profile',
      path: '/ngo/profile',
      icon: Building2,
    },
  ]

  return (
    <div className="min-h-screen bg-[#f8faf7] flex">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">

        {/* LOGO */}
        <div className="px-7 py-5">

          <div className="flex items-center gap-3">

            <div className="w-12 h-12 bg-[#174c3a] rounded-xl flex items-center justify-center">
              <Leaf
                size={27}
                strokeWidth={2}
                className="text-white"
              />
            </div>

            <div>
              <div className="text-2xl font-bold tracking-tight">
                <span className="text-[#174c3a]">ReWear</span>
                <span className="text-[#7a9b8b]">MY</span>
              </div>
            </div>

          </div>

        </div>

        {/* NAVIGATION */}
        <nav className="px-4 mt-3 flex-1">

          <div className="space-y-2">

            {navigation.map((item) => {

              const Icon = item.icon

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-4 px-5 py-3.5 rounded-2xl text-[16px] transition ${
                      isActive
                        ? 'bg-[#e8f2ea] text-[#174c3a] font-medium'
                        : 'text-[#43566a] hover:bg-gray-50'
                    }`
                  }
                >

                  <Icon
                    size={23}
                    strokeWidth={1.8}
                  />

                  <span>
                    {item.name}
                  </span>

                </NavLink>
              )
            })}

          </div>

        </nav>

        {/* USER SECTION */}
        <div className="px-7 pb-6">

          <div className="border-t border-gray-200 pt-6">

            <div className="flex items-center gap-3">

              {/* PROFILE INITIAL */}
              <div className="w-12 h-12 rounded-full bg-[#174c3a] flex items-center justify-center text-white font-semibold">
                HF
              </div>

              <div className="min-w-0">

                <p className="font-semibold text-[#1f2933] truncate">
                  Hope Foundation
                </p>

                <p className="text-sm text-gray-500 truncate">
                  ngo@rewearmy.local
                </p>

              </div>

            </div>

            {/* LOGOUT */}
            <button
              type="button"
              className="mt-5 flex items-center gap-4 px-4 py-2 text-[#43566a] hover:text-[#174c3a] transition"
            >
              <LogOut
                size={22}
                strokeWidth={1.8}
              />

              <span>
                Log out
              </span>

            </button>

          </div>

        </div>

      </aside>

      {/* PAGE CONTENT */}
      <div className="flex-1 min-w-0">

        <Outlet />

      </div>

    </div>
  )
}

export default NGOLayout
import {
  Plus,
  Package,
  Bell,
  ArrowRight,
  ClipboardList,
  CheckCircle2,
  Clock3,
} from 'lucide-react'
import { Link } from 'react-router-dom'

function NGODashboard() {
  return (
    <div className="min-h-screen bg-[#f8faf7]">

      {/* TOP BAR */}
      <header className="bg-white border-b border-gray-200 px-6 md:px-8 py-4 flex items-center justify-between">

        <div>
          <p className="text-sm text-[#6b7c8f]">
            NGO Administration
          </p>

          <h2 className="text-2xl font-semibold text-[#1f2933]">
            Dashboard
          </h2>
        </div>

        <button
          type="button"
          className="relative p-2 rounded-lg hover:bg-gray-100"
        >
          <Bell
            size={22}
            className="text-[#43566a]"
          />

          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>

      </header>


      {/* MAIN CONTENT */}
      <main className="p-6 md:p-8">

        {/* WELCOME */}
        <section className="mb-7">

          <h1 className="text-3xl md:text-4xl font-bold text-[#1f2933]">
            Welcome back, Hope Foundation
          </h1>

          <p className="text-[#6b7c8f] mt-2 text-base">
            Here is an overview of your clothing requests and donations.
          </p>

        </section>


        {/* QUICK ACTIONS */}
        <section className="flex flex-wrap gap-3 mb-8">

          <Link
            to="/ngo/create-request"
            className="inline-flex items-center gap-2 bg-[#174c3a] text-white px-5 py-3 rounded-xl font-medium hover:bg-[#123d2f] transition"
          >
            <Plus size={19} />
            Create New Request
          </Link>

          <Link
            to="/ngo/incoming-donations"
            className="inline-flex items-center gap-2 bg-white border border-gray-200 text-[#174c3a] px-5 py-3 rounded-xl font-medium hover:bg-[#f3f7f4] transition"
          >
            <Package size={19} />
            View Incoming Donations
          </Link>

        </section>


        {/* OVERVIEW CARDS */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {/* ACTIVE REQUESTS */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
                <ClipboardList
                  size={22}
                  className="text-[#174c3a]"
                />
              </div>

              <span className="text-xs font-medium text-green-600">
                Active
              </span>

            </div>

            <p className="text-[#6b7c8f] text-sm mt-5">
              Active Requests
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              8
            </p>

          </div>


          {/* INCOMING DONATIONS */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
                <Package
                  size={22}
                  className="text-[#174c3a]"
                />
              </div>

              <span className="text-xs font-medium text-orange-600">
                3 pending
              </span>

            </div>

            <p className="text-[#6b7c8f] text-sm mt-5">
              Incoming Donations
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              24
            </p>

            <p className="text-xs text-gray-400 mt-1">
              clothing items
            </p>

          </div>


          {/* RESERVED QUANTITY */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
                <Clock3
                  size={22}
                  className="text-[#174c3a]"
                />
              </div>

            </div>

            <p className="text-[#6b7c8f] text-sm mt-5">
              Reserved Quantity
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              42
            </p>

            <p className="text-xs text-gray-400 mt-1">
              clothing items
            </p>

          </div>


          {/* ACCEPTED DONATIONS */}
          <div className="bg-white rounded-2xl border border-gray-200 p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
                <CheckCircle2
                  size={22}
                  className="text-[#174c3a]"
                />
              </div>

            </div>

            <p className="text-[#6b7c8f] text-sm mt-5">
              Accepted Donations
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              67
            </p>

            <p className="text-xs text-gray-400 mt-1">
              clothing items
            </p>

          </div>

        </section>


        {/* LOWER SECTION */}
        <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">


          {/* RECENT DONATION ACTIVITY */}
          <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-200">

            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">

              <div>

                <h3 className="font-semibold text-[#1f2933] text-lg">
                  Recent Donation Activity
                </h3>

                <p className="text-sm text-[#6b7c8f] mt-1">
                  Latest donation updates
                </p>

              </div>

              <Link
                to="/ngo/incoming-donations"
                className="text-sm text-[#174c3a] font-medium flex items-center gap-1 hover:underline"
              >
                View All
                <ArrowRight size={16} />
              </Link>

            </div>


            <div className="overflow-x-auto">

              <table className="w-full text-sm">

                <thead>

                  <tr className="text-left text-[#6b7c8f] border-b border-gray-100">

                    <th className="px-6 py-4 font-medium">
                      Donation
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Donor
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Quantity
                    </th>

                    <th className="px-6 py-4 font-medium">
                      Status
                    </th>

                  </tr>

                </thead>


                <tbody>

                  {/* DONATION 1 */}
                  <tr className="border-b border-gray-100">

                    <td className="px-6 py-4 font-medium text-gray-800">
                      Winter Clothing
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      Sarah M.
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      12 items
                    </td>

                    <td className="px-6 py-4">

                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                        Received
                      </span>

                    </td>

                  </tr>


                  {/* DONATION 2 */}
                  <tr className="border-b border-gray-100">

                    <td className="px-6 py-4 font-medium text-gray-800">
                      Children's Wear
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      Daniel K.
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      8 items
                    </td>

                    <td className="px-6 py-4">

                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-700">
                        In Transit
                      </span>

                    </td>

                  </tr>


                  {/* DONATION 3 */}
                  <tr>

                    <td className="px-6 py-4 font-medium text-gray-800">
                      Casual Wear
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      Aina R.
                    </td>

                    <td className="px-6 py-4 text-gray-500">
                      15 items
                    </td>

                    <td className="px-6 py-4">

                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                        Reserved
                      </span>

                    </td>

                  </tr>

                </tbody>

              </table>

            </div>

          </div>


          {/* URGENT REQUESTS */}
          <div className="bg-white rounded-2xl border border-gray-200">

            <div className="px-6 py-5 border-b border-gray-200">

              <h3 className="font-semibold text-[#1f2933] text-lg">
                Urgent Requests
              </h3>

              <p className="text-sm text-[#6b7c8f] mt-1">
                Requests requiring attention
              </p>

            </div>


            <div className="p-6 space-y-5">

              {/* URGENT 1 */}
              <div className="border-l-4 border-red-400 pl-4">

                <p className="font-medium text-gray-800">
                  Children's T-Shirts
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  20 items needed
                </p>

                <p className="text-xs text-red-600 mt-2">
                  Deadline: 3 days
                </p>

              </div>


              {/* URGENT 2 */}
              <div className="border-l-4 border-orange-400 pl-4">

                <p className="font-medium text-gray-800">
                  Women's Jackets
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  12 items needed
                </p>

                <p className="text-xs text-orange-600 mt-2">
                  Deadline: 5 days
                </p>

              </div>


              {/* URGENT 3 */}
              <div className="border-l-4 border-yellow-400 pl-4">

                <p className="font-medium text-gray-800">
                  Men's Trousers
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  8 items needed
                </p>

                <p className="text-xs text-yellow-600 mt-2">
                  Deadline: 7 days
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* REQUEST FULFILMENT */}
        <section className="bg-white rounded-2xl border border-gray-200 mt-6">

          <div className="px-6 py-5 border-b border-gray-200">

            <h3 className="font-semibold text-[#1f2933] text-lg">
              Request Fulfilment Progress
            </h3>

            <p className="text-sm text-[#6b7c8f] mt-1">
              Track how close your active requests are to being fulfilled.
            </p>

          </div>


          <div className="p-6 space-y-6">

            {/* CHILDREN'S CLOTHING */}
            <div>

              <div className="flex justify-between mb-2">

                <span className="text-sm font-medium text-gray-700">
                  Children's Clothing
                </span>

                <span className="text-sm text-gray-500">
                  75%
                </span>

              </div>

              <div className="w-full bg-gray-100 rounded-full h-2.5">

                <div
                  className="bg-[#174c3a] h-2.5 rounded-full"
                  style={{ width: '75%' }}
                />

              </div>

            </div>


            {/* WOMEN'S CLOTHING */}
            <div>

              <div className="flex justify-between mb-2">

                <span className="text-sm font-medium text-gray-700">
                  Women's Clothing
                </span>

                <span className="text-sm text-gray-500">
                  50%
                </span>

              </div>

              <div className="w-full bg-gray-100 rounded-full h-2.5">

                <div
                  className="bg-[#174c3a] h-2.5 rounded-full"
                  style={{ width: '50%' }}
                />

              </div>

            </div>


            {/* MEN'S CLOTHING */}
            <div>

              <div className="flex justify-between mb-2">

                <span className="text-sm font-medium text-gray-700">
                  Men's Clothing
                </span>

                <span className="text-sm text-gray-500">
                  30%
                </span>

              </div>

              <div className="w-full bg-gray-100 rounded-full h-2.5">

                <div
                  className="bg-[#174c3a] h-2.5 rounded-full"
                  style={{ width: '30%' }}
                />

              </div>

            </div>

          </div>

        </section>

      </main>

    </div>
  )
}

export default NGODashboard
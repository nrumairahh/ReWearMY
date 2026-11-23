import {
  Plus,
  Search,
  MoreHorizontal,
  Pencil,
  Pause,
  XCircle,
  CheckCircle2,
  Clock3,
  ClipboardList,
} from 'lucide-react'
import { Link } from 'react-router-dom'

function ManageNGORequests() {
  const requests = [
    {
      title: "Children's T-Shirts",
      category: "Children's Clothing",
      required: 50,
      accepted: 25,
      reserved: 15,
      remaining: 10,
      deadline: '25 Jun 2026',
      status: 'Active',
      progress: 80,
    },
    {
      title: "Women's Jackets",
      category: "Women's Clothing",
      required: 40,
      accepted: 18,
      reserved: 10,
      remaining: 12,
      deadline: '28 Jun 2026',
      status: 'Active',
      progress: 70,
    },
    {
      title: "Men's Trousers",
      category: "Men's Clothing",
      required: 30,
      accepted: 15,
      reserved: 7,
      remaining: 8,
      deadline: '30 Jun 2026',
      status: 'Active',
      progress: 73,
    },
    {
      title: "School Uniforms",
      category: "Children's Clothing",
      required: 60,
      accepted: 60,
      reserved: 0,
      remaining: 0,
      deadline: '15 Jun 2026',
      status: 'Completed',
      progress: 100,
    },
    {
      title: "Winter Clothing",
      category: "Mixed Clothing",
      required: 35,
      accepted: 12,
      reserved: 5,
      remaining: 18,
      deadline: '10 Jun 2026',
      status: 'Paused',
      progress: 49,
    },
  ]

  return (
    <div className="min-h-screen bg-[#f8faf7]">

      {/* TOP HEADER */}
      <header className="bg-white border-b border-gray-200 px-6 md:px-8 py-5">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

          <div>
            <p className="text-sm text-gray-500">
              NGO Administration
            </p>

            <h1 className="text-2xl md:text-3xl font-bold text-[#1f2933] mt-1">
              Manage Requests
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              Manage and monitor your organisation's clothing requests.
            </p>
          </div>

          <Link
            to="/ngo/create-request"
            className="inline-flex items-center justify-center gap-2 bg-[#174c3a] text-white px-5 py-3 rounded-xl font-medium hover:bg-[#123d2f] transition"
          >
            <Plus size={19} />
            Create New Request
          </Link>

        </div>

      </header>

      {/* MAIN CONTENT */}
      <main className="p-6 md:p-8">

        {/* OVERVIEW CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {/* TOTAL */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
                <ClipboardList
                  size={22}
                  className="text-[#174c3a]"
                />
              </div>

              <span className="text-xs text-gray-400">
                All requests
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Total Requests
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              12
            </p>

          </div>

          {/* ACTIVE */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                <CheckCircle2
                  size={22}
                  className="text-green-600"
                />
              </div>

              <span className="text-xs text-green-600 font-medium">
                Currently open
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Active
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              8
            </p>

          </div>

          {/* PAUSED */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-yellow-50 flex items-center justify-center">
                <Clock3
                  size={22}
                  className="text-yellow-600"
                />
              </div>

              <span className="text-xs text-yellow-600 font-medium">
                Temporarily stopped
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Paused
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              2
            </p>

          </div>

          {/* COMPLETED */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center">
                <CheckCircle2
                  size={22}
                  className="text-blue-600"
                />
              </div>

              <span className="text-xs text-blue-600 font-medium">
                Fulfilled
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Completed
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              2
            </p>

          </div>

        </div>

        {/* REQUEST MANAGEMENT CARD */}
        <div className="bg-white border border-gray-200 rounded-2xl">

          {/* CARD HEADER */}
          <div className="px-6 py-5 border-b border-gray-200">

            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

              {/* FILTERS */}
              <div className="flex flex-wrap gap-2">

                <button
                  type="button"
                  className="px-4 py-2 rounded-lg bg-[#174c3a] text-white text-sm font-medium"
                >
                  Active
                </button>

                <button
                  type="button"
                  className="px-4 py-2 rounded-lg text-gray-600 text-sm font-medium hover:bg-gray-100"
                >
                  Paused
                </button>

                <button
                  type="button"
                  className="px-4 py-2 rounded-lg text-gray-600 text-sm font-medium hover:bg-gray-100"
                >
                  Closed
                </button>

                <button
                  type="button"
                  className="px-4 py-2 rounded-lg text-gray-600 text-sm font-medium hover:bg-gray-100"
                >
                  Expired
                </button>

              </div>

              {/* SEARCH */}
              <div className="relative w-full lg:w-64">

                <Search
                  size={18}
                  className="absolute left-3 top-3 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search requests..."
                  className="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#174c3a] focus:ring-2 focus:ring-[#174c3a]/10"
                />

              </div>

            </div>

          </div>

          {/* TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[1200px] text-sm">

              <thead>
                <tr className="bg-[#f8faf7] border-b border-gray-200 text-left">

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Request
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Category
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    Required
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    Accepted
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    Reserved
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    Remaining
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Deadline
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Status
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Fulfilment
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    Actions
                  </th>

                </tr>
              </thead>

              <tbody>

                {requests.map((request) => (

                  <tr
                    key={request.title}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >

                    {/* REQUEST TITLE */}
                    <td className="px-5 py-5">

                      <p className="font-semibold text-[#1f2933]">
                        {request.title}
                      </p>

                      <p className="text-xs text-gray-400 mt-1">
                        NGO Request
                      </p>

                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-5 text-gray-600">
                      {request.category}
                    </td>

                    {/* REQUIRED */}
                    <td className="px-5 py-5 text-center text-gray-700 font-medium">
                      {request.required}
                    </td>

                    {/* ACCEPTED */}
                    <td className="px-5 py-5 text-center text-green-700 font-medium">
                      {request.accepted}
                    </td>

                    {/* RESERVED */}
                    <td className="px-5 py-5 text-center text-blue-700 font-medium">
                      {request.reserved}
                    </td>

                    {/* REMAINING */}
                    <td className="px-5 py-5 text-center text-orange-600 font-medium">
                      {request.remaining}
                    </td>

                    {/* DEADLINE */}
                    <td className="px-5 py-5 text-gray-600 whitespace-nowrap">
                      {request.deadline}
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-5">

                      {request.status === 'Active' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span>
                          Active
                        </span>
                      )}

                      {request.status === 'Paused' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-600"></span>
                          Paused
                        </span>
                      )}

                      {request.status === 'Completed' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                          Completed
                        </span>
                      )}

                    </td>

                    {/* PROGRESS */}
                    <td className="px-5 py-5 min-w-[150px]">

                      <div className="flex items-center justify-between mb-2">

                        <span className="text-xs text-gray-500">
                          {request.accepted + request.reserved}/{request.required}
                        </span>

                        <span className="text-xs font-medium text-[#174c3a]">
                          {request.progress}%
                        </span>

                      </div>

                      <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">

                        <div
                          className="h-full bg-[#174c3a] rounded-full"
                          style={{
                            width: `${request.progress}%`,
                          }}
                        ></div>

                      </div>

                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-5">

                      <div className="flex items-center justify-center gap-1">

                        <button
                          type="button"
                          title="Edit request"
                          className="p-2 rounded-lg text-gray-500 hover:bg-[#e8f2ea] hover:text-[#174c3a]"
                        >
                          <Pencil size={17} />
                        </button>

                        {request.status === 'Active' && (
                          <button
                            type="button"
                            title="Pause request"
                            className="p-2 rounded-lg text-gray-500 hover:bg-yellow-50 hover:text-yellow-600"
                          >
                            <Pause size={17} />
                          </button>
                        )}

                        {request.status !== 'Completed' && (
                          <button
                            type="button"
                            title="Close request"
                            className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600"
                          >
                            <XCircle size={17} />
                          </button>
                        )}

                        <button
                          type="button"
                          title="More options"
                          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100"
                        >
                          <MoreHorizontal size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

          {/* TABLE FOOTER */}
          <div className="px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <p className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-700">5</span> of{' '}
              <span className="font-medium text-gray-700">12</span> requests
            </p>

            <div className="flex gap-2">

              <button
                type="button"
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-400"
              >
                Previous
              </button>

              <button
                type="button"
                className="px-3 py-2 border border-[#174c3a] bg-[#174c3a] text-white rounded-lg text-sm"
              >
                1
              </button>

              <button
                type="button"
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
              >
                2
              </button>

              <button
                type="button"
                className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50"
              >
                Next
              </button>

            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default ManageNGORequests
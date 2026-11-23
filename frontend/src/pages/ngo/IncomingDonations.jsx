import {
  Package,
  Clock3,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  Flag,
  Search,
  ChevronDown,
} from 'lucide-react'

function IncomingDonations() {
  const donations = [
    {
      reference: 'DON-2026-001',
      donor: 'Sarah M.',
      type: "Children's T-Shirts",
      size: 'S - M',
      quantity: 12,
      grade: 'A',
      reservation: '18 Jun 2026',
      delivery: 'Expected',
    },
    {
      reference: 'DON-2026-002',
      donor: 'Daniel K.',
      type: "Women's Jackets",
      size: 'M - L',
      quantity: 8,
      grade: 'B',
      reservation: '19 Jun 2026',
      delivery: 'In Transit',
    },
    {
      reference: 'DON-2026-003',
      donor: 'Aina R.',
      type: "Men's Trousers",
      size: 'M - XL',
      quantity: 15,
      grade: 'A',
      reservation: '20 Jun 2026',
      delivery: 'Received',
    },
    {
      reference: 'DON-2026-004',
      donor: 'Michael T.',
      type: 'Casual Wear',
      size: 'S - L',
      quantity: 20,
      grade: 'B',
      reservation: '21 Jun 2026',
      delivery: 'Pending Review',
    },
    {
      reference: 'DON-2026-005',
      donor: 'Nur H.',
      type: 'School Uniforms',
      size: 'XS - M',
      quantity: 18,
      grade: 'A',
      reservation: '22 Jun 2026',
      delivery: 'Expected',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f8faf7]">

      {/* TOP HEADER */}
      <header className="bg-white border-b border-gray-200 px-6 md:px-8 py-5">

        <div>
          <p className="text-sm text-gray-500">
            NGO Administration
          </p>

          <h1 className="text-2xl md:text-3xl font-bold text-[#1f2933] mt-1">
            Incoming Donations
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            View, receive and review incoming clothing donation batches.
          </p>
        </div>

      </header>


      {/* MAIN CONTENT */}
      <main className="p-6 md:p-8">

        {/* SUMMARY CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

          {/* EXPECTED */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
                <Package
                  size={22}
                  className="text-[#174c3a]"
                />
              </div>

              <span className="text-xs text-gray-400">
                Upcoming
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Expected Donations
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              9
            </p>

          </div>


          {/* PENDING ARRIVAL */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-yellow-50 flex items-center justify-center">
                <Clock3
                  size={22}
                  className="text-yellow-600"
                />
              </div>

              <span className="text-xs text-yellow-600 font-medium">
                Waiting
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Pending Arrival
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              4
            </p>

          </div>


          {/* RECEIVED */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-green-50 flex items-center justify-center">
                <CheckCircle2
                  size={22}
                  className="text-green-600"
                />
              </div>

              <span className="text-xs text-green-600 font-medium">
                Completed
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Received Batches
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              3
            </p>

          </div>


          {/* PENDING REVIEW */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5">

            <div className="flex items-center justify-between">

              <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center">
                <ClipboardCheck
                  size={22}
                  className="text-orange-600"
                />
              </div>

              <span className="text-xs text-orange-600 font-medium">
                Action needed
              </span>

            </div>

            <p className="text-sm text-gray-500 mt-5">
              Pending Review
            </p>

            <p className="text-3xl font-bold text-[#1f2933] mt-1">
              2
            </p>

          </div>

        </div>


        {/* DONATION TABLE */}
        <div className="bg-white border border-gray-200 rounded-2xl">

          {/* FILTER BAR */}
          <div className="px-6 py-5 border-b border-gray-200">

            <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">

              <div>

                <h2 className="text-lg font-semibold text-[#1f2933]">
                  Donation Batches
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Review incoming donations and their delivery status.
                </p>

              </div>


              <div className="flex flex-wrap gap-2">

                {/* SEARCH */}
                <div className="relative">

                  <Search
                    size={17}
                    className="absolute left-3 top-3 text-gray-400"
                  />

                  <input
                    type="text"
                    placeholder="Search reference or donor..."
                    className="w-56 border border-gray-300 rounded-lg pl-9 pr-3 py-2.5 text-sm outline-none focus:border-[#174c3a]"
                  />

                </div>


                {/* STATUS */}
                <button
                  type="button"
                  className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-600 bg-white"
                >
                  Status
                  <ChevronDown size={15} />
                </button>


                {/* CATEGORY */}
                <button
                  type="button"
                  className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-600 bg-white"
                >
                  Category
                  <ChevronDown size={15} />
                </button>


                {/* DATE */}
                <button
                  type="button"
                  className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2.5 text-sm text-gray-600 bg-white"
                >
                  Date
                  <ChevronDown size={15} />
                </button>

              </div>

            </div>

          </div>


          {/* TABLE */}
          <div className="overflow-x-auto">

            <table className="w-full min-w-[1250px] text-sm">

              <thead>

                <tr className="bg-[#f8faf7] border-b border-gray-200 text-left">

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Donation Reference
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Donor
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Clothing Type
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Size
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    Quantity
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    AI Grade
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Reservation Date
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600">
                    Delivery Status
                  </th>

                  <th className="px-5 py-4 font-semibold text-gray-600 text-center">
                    Actions
                  </th>

                </tr>

              </thead>


              <tbody>

                {donations.map((donation) => (

                  <tr
                    key={donation.reference}
                    className="border-b border-gray-100 hover:bg-gray-50 transition"
                  >

                    {/* REFERENCE */}
                    <td className="px-5 py-5">

                      <p className="font-semibold text-[#174c3a]">
                        {donation.reference}
                      </p>

                    </td>


                    {/* DONOR */}
                    <td className="px-5 py-5 text-gray-700">
                      {donation.donor}
                    </td>


                    {/* CLOTHING */}
                    <td className="px-5 py-5 text-gray-700">
                      {donation.type}
                    </td>


                    {/* SIZE */}
                    <td className="px-5 py-5 text-gray-600">
                      {donation.size}
                    </td>


                    {/* QUANTITY */}
                    <td className="px-5 py-5 text-center font-medium text-gray-700">
                      {donation.quantity}
                    </td>


                    {/* AI GRADE */}
                    <td className="px-5 py-5 text-center">

                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg text-sm font-bold ${
                          donation.grade === 'A'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {donation.grade}
                      </span>

                    </td>


                    {/* RESERVATION */}
                    <td className="px-5 py-5 text-gray-600 whitespace-nowrap">
                      {donation.reservation}
                    </td>


                    {/* STATUS */}
                    <td className="px-5 py-5">

                      {donation.delivery === 'Expected' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                          Expected
                        </span>
                      )}

                      {donation.delivery === 'In Transit' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-100 text-orange-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                          In Transit
                        </span>
                      )}

                      {donation.delivery === 'Received' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                          Received
                        </span>
                      )}

                      {donation.delivery === 'Pending Review' && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">
                          <span className="w-1.5 h-1.5 rounded-full bg-yellow-600" />
                          Pending Review
                        </span>
                      )}

                    </td>


                    {/* ACTIONS */}
                    <td className="px-5 py-5">

                      <div className="flex items-center justify-center gap-1">

                        {/* VIEW BATCH */}
                        <button
                          type="button"
                          title="View batch"
                          className="p-2 rounded-lg text-gray-500 hover:bg-[#e8f2ea] hover:text-[#174c3a]"
                        >
                          <Eye size={17} />
                        </button>


                        {/* MARK RECEIVED */}
                        {donation.delivery !== 'Received' && (
                          <button
                            type="button"
                            title="Mark as received"
                            className="p-2 rounded-lg text-gray-500 hover:bg-green-50 hover:text-green-600"
                          >
                            <CheckCircle2 size={17} />
                          </button>
                        )}


                        {/* FLAG */}
                        <button
                          type="button"
                          title="Flag for inspection"
                          className="p-2 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600"
                        >
                          <Flag size={17} />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>


          {/* FOOTER */}
          <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">

            <p className="text-sm text-gray-500">
              Showing <span className="font-medium text-gray-700">5</span> donation batches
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
                Next
              </button>

            </div>

          </div>

        </div>


        {/* BATCH REVIEW INFO */}
        <div className="mt-6 bg-[#e8f2ea] border border-[#d5e8d9] rounded-2xl p-5">

          <div className="flex items-start gap-4">

            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0">
              <ClipboardCheck
                size={21}
                className="text-[#174c3a]"
              />
            </div>

            <div>

              <h3 className="font-semibold text-[#174c3a]">
                Batch Review
              </h3>

              <p className="text-sm text-[#4d6659] mt-1">
                Open a donation batch to review individual clothing lines,
                AI condition grades and uploaded photographs before accepting
                or flagging the batch.
              </p>

            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default IncomingDonations
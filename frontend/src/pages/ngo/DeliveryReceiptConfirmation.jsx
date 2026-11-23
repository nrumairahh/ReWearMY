import {
  Package,
  User,
  ClipboardList,
  CalendarDays,
  CheckCircle2,
  XCircle,
  Upload,
  FileImage,
} from 'lucide-react'
import { useMemo, useState } from 'react'

function DeliveryReceiptConfirmation() {
  const [expectedQuantity, setExpectedQuantity] = useState(20)
  const [receivedQuantity, setReceivedQuantity] = useState(18)
  const [acceptedQuantity, setAcceptedQuantity] = useState(16)
  const [rejectionReason, setRejectionReason] = useState('Visible damage')
  const [notes, setNotes] = useState('')

  const rejectedQuantity = useMemo(() => {
    return Math.max(receivedQuantity - acceptedQuantity, 0)
  }, [receivedQuantity, acceptedQuantity])

  return (
    <div className="min-h-screen bg-[#f8faf7]">

      {/* HEADER */}
      <header className="bg-white border-b border-gray-200 px-6 md:px-8 py-5">

        <div>
          <p className="text-sm text-gray-500">
            NGO Administration
          </p>

          <h1 className="text-2xl md:text-3xl font-bold text-[#1f2933] mt-1">
            Delivery & Receipt Confirmation
          </h1>

          <p className="text-sm text-gray-500 mt-2">
            Verify the received donation and confirm the accepted quantities.
          </p>
        </div>

      </header>


      {/* MAIN */}
      <main className="p-6 md:p-8 max-w-[1400px]">

        {/* DONATION INFORMATION */}
        <section className="bg-white border border-gray-200 rounded-2xl p-6 mb-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
              <Package
                size={22}
                className="text-[#174c3a]"
              />
            </div>

            <div>
              <h2 className="text-lg font-semibold text-[#1f2933]">
                Donation Information
              </h2>

              <p className="text-sm text-gray-500">
                Review the delivery details before confirming receipt.
              </p>
            </div>

          </div>


          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

            {/* REFERENCE */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Donation Reference
              </p>

              <p className="font-semibold text-[#174c3a] mt-2">
                DON-2026-004
              </p>
            </div>


            {/* DONOR */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Donor
              </p>

              <div className="flex items-center gap-2 mt-2">

                <User size={17} className="text-gray-500" />

                <p className="font-medium text-gray-800">
                  Michael T.
                </p>

              </div>
            </div>


            {/* NGO REQUEST */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Related NGO Request
              </p>

              <div className="flex items-center gap-2 mt-2">

                <ClipboardList
                  size={17}
                  className="text-gray-500"
                />

                <p className="font-medium text-gray-800">
                  Casual Wear for Families
                </p>

              </div>
            </div>


            {/* EXPECTED */}
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wide">
                Expected Quantity
              </p>

              <p className="font-semibold text-gray-800 mt-2">
                {expectedQuantity} items
              </p>
            </div>

          </div>


          {/* EXPECTED DELIVERY DATE */}
          <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center gap-2 text-sm text-gray-600">

            <CalendarDays size={17} />

            <span>
              Expected delivery:
            </span>

            <span className="font-medium text-gray-800">
              21 June 2026
            </span>

          </div>

        </section>


        {/* RECEIPT FORM + SUMMARY */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">


          {/* RECEIPT FORM */}
          <section className="xl:col-span-2 bg-white border border-gray-200 rounded-2xl p-6">

            <div className="mb-6">

              <h2 className="text-lg font-semibold text-[#1f2933]">
                Receipt Confirmation
              </h2>

              <p className="text-sm text-gray-500 mt-1">
                Enter the actual quantities received and accepted.
              </p>

            </div>


            {/* QUANTITY FIELDS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

              {/* EXPECTED */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity Expected
                </label>

                <input
                  type="number"
                  min="0"
                  value={expectedQuantity}
                  onChange={(e) =>
                    setExpectedQuantity(Number(e.target.value))
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#174c3a] focus:ring-1 focus:ring-[#174c3a]"
                />

              </div>


              {/* RECEIVED */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity Physically Received
                </label>

                <input
                  type="number"
                  min="0"
                  value={receivedQuantity}
                  onChange={(e) =>
                    setReceivedQuantity(Number(e.target.value))
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#174c3a] focus:ring-1 focus:ring-[#174c3a]"
                />

              </div>


              {/* ACCEPTED */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity Accepted
                </label>

                <input
                  type="number"
                  min="0"
                  max={receivedQuantity}
                  value={acceptedQuantity}
                  onChange={(e) =>
                    setAcceptedQuantity(
                      Math.min(Number(e.target.value), receivedQuantity)
                    )
                  }
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-[#174c3a] focus:ring-1 focus:ring-[#174c3a]"
                />

              </div>

            </div>


            {/* REJECTION REASON */}
            <div className="mt-6">

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Rejection Reason
              </label>

              <select
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
                className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white outline-none focus:border-[#174c3a]"
              >
                <option>Visible damage</option>
                <option>Unsuitable size</option>
                <option>Hygiene concern</option>
                <option>Other</option>
              </select>

              <p className="text-xs text-gray-500 mt-2">
                Select the main reason for items that cannot be accepted.
              </p>

            </div>


            {/* PHOTO EVIDENCE */}
            <div className="mt-6">

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Photo Evidence
              </label>

              <label className="border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#174c3a] hover:bg-[#f8faf7] transition">

                <div className="w-12 h-12 rounded-xl bg-[#e8f2ea] flex items-center justify-center mb-3">

                  <Upload
                    size={22}
                    className="text-[#174c3a]"
                  />

                </div>

                <p className="font-medium text-gray-700">
                  Upload delivery photos
                </p>

                <p className="text-sm text-gray-500 mt-1">
                  Add photos showing the received clothing or rejected items.
                </p>

                <span className="text-xs text-[#174c3a] mt-3">
                  PNG, JPG up to 10MB
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  multiple
                  className="hidden"
                />

              </label>

            </div>


            {/* STAFF NOTES */}
            <div className="mt-6">

              <label className="block text-sm font-medium text-gray-700 mb-2">
                Staff Notes
              </label>

              <textarea
                rows="4"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add any notes about the delivery, condition or rejected items..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:border-[#174c3a] focus:ring-1 focus:ring-[#174c3a]"
              />

            </div>


            {/* ACTION BUTTONS */}
            <div className="flex flex-wrap justify-end gap-3 mt-7 pt-6 border-t border-gray-200">

              <button
                type="button"
                className="px-5 py-3 rounded-xl border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50"
              >
                Save as Draft
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#174c3a] text-white font-medium hover:bg-[#123d2f]"
              >
                <CheckCircle2 size={18} />
                Confirm Receipt
              </button>

            </div>

          </section>


          {/* LIVE SUMMARY */}
          <aside className="bg-white border border-gray-200 rounded-2xl p-6 h-fit">

            <div className="flex items-center gap-3 mb-6">

              <div className="w-11 h-11 rounded-xl bg-[#e8f2ea] flex items-center justify-center">
                <ClipboardList
                  size={21}
                  className="text-[#174c3a]"
                />
              </div>

              <div>

                <h2 className="font-semibold text-[#1f2933]">
                  Receipt Summary
                </h2>

                <p className="text-xs text-gray-500">
                  Live quantity breakdown
                </p>

              </div>

            </div>


            {/* EXPECTED */}
            <div className="p-4 rounded-xl bg-gray-50 mb-3">

              <p className="text-sm text-gray-500">
                Expected
              </p>

              <p className="text-2xl font-bold text-gray-800 mt-1">
                {expectedQuantity}
              </p>

              <p className="text-xs text-gray-400">
                clothing items
              </p>

            </div>


            {/* RECEIVED */}
            <div className="p-4 rounded-xl bg-blue-50 mb-3">

              <p className="text-sm text-blue-700">
                Physically Received
              </p>

              <p className="text-2xl font-bold text-blue-800 mt-1">
                {receivedQuantity}
              </p>

              <p className="text-xs text-blue-600">
                clothing items
              </p>

            </div>


            {/* ACCEPTED */}
            <div className="p-4 rounded-xl bg-green-50 mb-3">

              <div className="flex items-center justify-between">

                <p className="text-sm text-green-700">
                  Accepted
                </p>

                <CheckCircle2
                  size={18}
                  className="text-green-600"
                />

              </div>

              <p className="text-2xl font-bold text-green-800 mt-1">
                {acceptedQuantity}
              </p>

              <p className="text-xs text-green-600">
                clothing items
              </p>

            </div>


            {/* REJECTED */}
            <div className="p-4 rounded-xl bg-red-50">

              <div className="flex items-center justify-between">

                <p className="text-sm text-red-700">
                  Rejected
                </p>

                <XCircle
                  size={18}
                  className="text-red-500"
                />

              </div>

              <p className="text-2xl font-bold text-red-800 mt-1">
                {rejectedQuantity}
              </p>

              <p className="text-xs text-red-600">
                clothing items
              </p>

            </div>


            {/* PARTIAL ACCEPTANCE */}
            {acceptedQuantity < receivedQuantity && (
              <div className="mt-5 p-4 rounded-xl bg-[#e8f2ea] border border-[#d5e8d9]">

                <p className="text-sm font-medium text-[#174c3a]">
                  Partial acceptance
                </p>

                <p className="text-xs text-[#4d6659] mt-1">
                  {acceptedQuantity} of {receivedQuantity} received items
                  will be accepted.
                </p>

              </div>
            )}


            {/* REJECTION REASON */}
            {rejectedQuantity > 0 && (
              <div className="mt-4">

                <p className="text-xs text-gray-500">
                  Rejection reason
                </p>

                <div className="flex items-center gap-2 mt-1">

                  <FileImage
                    size={15}
                    className="text-gray-500"
                  />

                  <p className="text-sm font-medium text-gray-700">
                    {rejectionReason}
                  </p>

                </div>

              </div>
            )}

          </aside>

        </div>

      </main>

    </div>
  )
}

export default DeliveryReceiptConfirmation
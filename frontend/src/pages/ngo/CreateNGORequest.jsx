import {
  ArrowLeft,
  Upload,
  FileText,
  MapPin,
  CalendarDays,
  Package,
  Users,
  AlertCircle,
} from 'lucide-react'

function CreateNGORequest() {
  return (
    <div className="min-h-screen bg-[#f8faf7]">

      {/* TOP BAR */}
      <header className="bg-white border-b border-gray-200 px-6 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          <div>
            <p className="text-sm text-gray-500">
              NGO Administration
            </p>

            <h1 className="text-xl font-semibold text-[#1f2933]">
              Create Clothing Request
            </h1>
          </div>

          <a
            href="/ngo/dashboard"
            className="flex items-center gap-2 text-sm font-medium text-[#174c3a] hover:underline"
          >
            <ArrowLeft size={18} />
            Back to Dashboard
          </a>

        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-6 md:px-8 py-8">

        {/* PAGE INTRODUCTION */}
        <div className="mb-8">

          <h2 className="text-2xl md:text-3xl font-bold text-[#1f2933]">
            Publish a Clothing Request
          </h2>

          <p className="text-gray-500 mt-2">
            Tell donors what clothing your organisation currently needs.
          </p>

          <div className="flex items-center gap-2 mt-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-4 py-3 max-w-fit">
            <AlertCircle size={18} />

            <span>
              Only verified NGOs can publish active clothing requests.
            </span>
          </div>

        </div>

        {/* TWO COLUMN LAYOUT */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* FORM */}
          <div className="xl:col-span-2 space-y-6">

            {/* SECTION 1 */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#e8f2ea] flex items-center justify-center">
                  <FileText
                    size={20}
                    className="text-[#174c3a]"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[#1f2933]">
                    Request Information
                  </h3>

                  <p className="text-sm text-gray-500">
                    Basic details about your clothing request
                  </p>
                </div>
              </div>

              {/* REQUEST TITLE */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Request Title
                </label>

                <input
                  type="text"
                  placeholder="e.g. Children's Clothing for School Programme"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]"
                />
              </div>

              {/* CATEGORY + SUBCATEGORY */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Clothing Category
                  </label>

                  <select className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]">
                    <option value="">Select category</option>
                    <option>Men's Clothing</option>
                    <option>Women's Clothing</option>
                    <option>Children's Clothing</option>
                    <option>Baby Clothing</option>
                    <option>Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Subcategory
                  </label>

                  <select className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]">
                    <option value="">Select subcategory</option>
                    <option>T-Shirts</option>
                    <option>Shirts</option>
                    <option>Pants</option>
                    <option>Jackets</option>
                    <option>Dresses</option>
                    <option>Shoes</option>
                  </select>
                </div>

              </div>

              {/* DESCRIPTION */}
              <div className="mt-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Request Description
                  <span className="text-gray-400 font-normal">
                    {' '}(Optional)
                  </span>
                </label>

                <textarea
                  rows="4"
                  placeholder="Describe why the clothing is needed and any additional requirements..."
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]"
                />

              </div>

            </section>

            {/* SECTION 2 */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">

              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-[#e8f2ea] flex items-center justify-center">
                  <Package
                    size={20}
                    className="text-[#174c3a]"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[#1f2933]">
                    Clothing Requirements
                  </h3>

                  <p className="text-sm text-gray-500">
                    Specify the clothing requirements
                  </p>
                </div>
              </div>

              {/* SIZES */}
              <div className="mb-5">

                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Required Sizes
                </label>

                <div className="flex flex-wrap gap-3">

                  {['XS', 'S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                    <label
                      key={size}
                      className="flex items-center gap-2 border border-gray-300 rounded-lg px-4 py-2.5 cursor-pointer hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        className="accent-[#174c3a]"
                      />

                      <span className="text-sm text-gray-700">
                        {size}
                      </span>
                    </label>
                  ))}

                </div>

              </div>

              {/* QUANTITY */}
              <div className="mb-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Requested Quantity
                </label>

                <div className="relative">

                  <input
                    type="number"
                    min="1"
                    placeholder="Enter quantity"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-20 outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]"
                  />

                  <span className="absolute right-4 top-3.5 text-sm text-gray-400">
                    items
                  </span>

                </div>

              </div>

              {/* CONDITION */}
              <div className="mb-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Condition Grade
                </label>

                <select className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]">
                  <option value="">Select minimum condition</option>
                  <option>Grade A - Excellent</option>
                  <option>Grade B - Good</option>
                  <option>Grade C - Fair</option>
                </select>

              </div>

              {/* DAMAGE TYPES */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Accepted Damage Types
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

                  {[
                    'No visible damage',
                    'Minor stains',
                    'Minor holes',
                    'Faded colour',
                    'Loose stitching',
                    'Other minor defects',
                  ].map((damage) => (
                    <label
                      key={damage}
                      className="flex items-center gap-3 text-sm text-gray-600"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 accent-[#174c3a]"
                      />

                      {damage}
                    </label>
                  ))}

                </div>

              </div>

            </section>

            {/* SECTION 3 */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">

              <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 rounded-lg bg-[#e8f2ea] flex items-center justify-center">
                  <Users
                    size={20}
                    className="text-[#174c3a]"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[#1f2933]">
                    Beneficiary & Priority
                  </h3>

                  <p className="text-sm text-gray-500">
                    Who will receive the clothing?
                  </p>
                </div>

              </div>

              {/* BENEFICIARY */}
              <div className="mb-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Beneficiary Group
                </label>

                <select className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]">
                  <option value="">Select beneficiary group</option>
                  <option>Children</option>
                  <option>Women</option>
                  <option>Men</option>
                  <option>Families</option>
                  <option>Homeless Individuals</option>
                  <option>Low-Income Communities</option>
                  <option>Other</option>
                </select>

              </div>

              {/* PRIORITY */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Priority Level
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                  <label className="border border-gray-300 rounded-lg p-4 cursor-pointer hover:bg-gray-50">
                    <input
                      type="radio"
                      name="priority"
                      className="accent-[#174c3a]"
                    />

                    <span className="ml-2 text-sm font-medium text-gray-700">
                      Normal
                    </span>

                    <p className="text-xs text-gray-400 mt-1 ml-5">
                      Standard request
                    </p>
                  </label>

                  <label className="border border-yellow-300 bg-yellow-50 rounded-lg p-4 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      className="accent-[#174c3a]"
                    />

                    <span className="ml-2 text-sm font-medium text-yellow-700">
                      High
                    </span>

                    <p className="text-xs text-yellow-600 mt-1 ml-5">
                      Needed soon
                    </p>
                  </label>

                  <label className="border border-red-300 bg-red-50 rounded-lg p-4 cursor-pointer">
                    <input
                      type="radio"
                      name="priority"
                      className="accent-[#174c3a]"
                    />

                    <span className="ml-2 text-sm font-medium text-red-700">
                      Urgent
                    </span>

                    <p className="text-xs text-red-600 mt-1 ml-5">
                      Immediate need
                    </p>
                  </label>

                </div>

              </div>

            </section>

            {/* SECTION 4 */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">

              <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 rounded-lg bg-[#e8f2ea] flex items-center justify-center">
                  <MapPin
                    size={20}
                    className="text-[#174c3a]"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[#1f2933]">
                    Delivery & Receiving
                  </h3>

                  <p className="text-sm text-gray-500">
                    Where and how should donations be delivered?
                  </p>
                </div>

              </div>

              {/* DEADLINE */}
              <div className="mb-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Request Deadline
                </label>

                <div className="relative">

                  <CalendarDays
                    size={18}
                    className="absolute left-4 top-3.5 text-gray-400"
                  />

                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]"
                  />

                </div>

              </div>

              {/* LOCATION */}
              <div className="mb-5">

                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Receiving Location
                </label>

                <input
                  type="text"
                  placeholder="e.g. Hope Foundation, Jalan Merdeka, Kuala Lumpur"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#174c3a]/20 focus:border-[#174c3a]"
                />

              </div>

              {/* DELIVERY OPTIONS */}
              <div>

                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Delivery Options
                </label>

                <div className="space-y-3">

                  <label className="flex items-center gap-3 border border-gray-300 rounded-lg p-4 cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#174c3a]"
                    />

                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        Donor Delivery
                      </p>

                      <p className="text-xs text-gray-400">
                        Donor delivers the donation to the NGO.
                      </p>
                    </div>

                  </label>

                  <label className="flex items-center gap-3 border border-gray-300 rounded-lg p-4 cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#174c3a]"
                    />

                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        Courier Delivery
                      </p>

                      <p className="text-xs text-gray-400">
                        Donation is delivered through a courier service.
                      </p>
                    </div>

                  </label>

                  <label className="flex items-center gap-3 border border-gray-300 rounded-lg p-4 cursor-pointer hover:bg-gray-50">
                    <input
                      type="checkbox"
                      className="w-4 h-4 accent-[#174c3a]"
                    />

                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        NGO Collection
                      </p>

                      <p className="text-xs text-gray-400">
                        NGO arranges collection from the donor.
                      </p>
                    </div>

                  </label>

                </div>

              </div>

            </section>

            {/* SECTION 5 */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">

              <div className="flex items-center gap-3 mb-6">

                <div className="w-10 h-10 rounded-lg bg-[#e8f2ea] flex items-center justify-center">
                  <Upload
                    size={20}
                    className="text-[#174c3a]"
                  />
                </div>

                <div>
                  <h3 className="font-semibold text-[#1f2933]">
                    Supporting Image
                  </h3>

                  <p className="text-sm text-gray-500">
                    Add an optional image to help donors understand the request.
                  </p>
                </div>

              </div>

              <label className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50">

                <Upload
                  size={28}
                  className="text-gray-400 mb-3"
                />

                <p className="text-sm font-medium text-gray-700">
                  Click to upload an image
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  PNG, JPG or JPEG up to 5MB
                </p>

                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  className="hidden"
                />

              </label>

            </section>

            {/* ACTION BUTTONS */}
            <div className="flex flex-col sm:flex-row justify-end gap-3">

              <button
                type="button"
                className="px-6 py-3 rounded-lg border border-gray-300 bg-white text-gray-700 font-medium hover:bg-gray-50"
              >
                Save as Draft
              </button>

              <button
                type="button"
                className="px-6 py-3 rounded-lg bg-[#174c3a] text-white font-medium hover:bg-[#123d2f]"
              >
                Publish Request
              </button>

            </div>

          </div>

          {/* SUMMARY PANEL */}
          <aside className="xl:col-span-1">

            <div className="bg-white rounded-xl border border-gray-200 p-6 xl:sticky xl:top-6">

              <h3 className="font-semibold text-[#1f2933]">
                Request Summary
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                Review your request before submission.
              </p>

              <div className="border-t border-gray-200 mt-5 pt-5 space-y-4">

                <div>
                  <p className="text-xs text-gray-400">
                    Request Title
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    Not specified
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Category
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    Not selected
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Required Sizes
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    Not selected
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Quantity
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    0 items
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Minimum Condition
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    Not selected
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Beneficiary
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    Not selected
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Priority
                  </p>

                  <span className="inline-block mt-1 px-3 py-1 rounded-full bg-gray-100 text-gray-500 text-xs font-medium">
                    Not selected
                  </span>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Deadline
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    Not specified
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Receiving Location
                  </p>

                  <p className="text-sm font-medium text-gray-700 mt-1">
                    Not specified
                  </p>
                </div>

              </div>

              <div className="mt-6 p-4 rounded-lg bg-[#e8f2ea]">
                <p className="text-xs text-[#174c3a] font-medium">
                  Publishing reminder
                </p>

                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Make sure the information is accurate before publishing.
                  Published requests can be viewed by eligible donors.
                </p>
              </div>

            </div>

          </aside>

        </div>

      </main>

    </div>
  )
}

export default CreateNGORequest
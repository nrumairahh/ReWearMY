import { useMemo, useState } from 'react'
import {
  CheckCircle,
  XCircle,
  Clock,
  Search,
  Eye,
  FileText,
  MapPin,
  Mail,
  Phone,
  AlertCircle,
  MessageSquare,
} from 'lucide-react'

const applications = [
  {
    id: 'NGO-001',
    organisation: 'Hope Foundation',
    category: 'Community Welfare',
    submissionDate: '12 Jun 2026',
    status: 'Pending Review',
    contactPerson: 'Sarah Lee',
    email: 'sarah@hopefoundation.org',
    phone: '+60 12-345 6789',
    location: 'Petaling Jaya, Selangor',
    description:
      'A community organisation supporting low-income families through clothing and essential item programmes.',
    documents: [
      'NGO Registration Certificate',
      'Organisation Profile',
      'Supporting Letter',
    ],
  },
  {
    id: 'NGO-002',
    organisation: 'Care For All',
    category: 'Charity',
    submissionDate: '10 Jun 2026',
    status: 'Pending Review',
    contactPerson: 'Daniel Tan',
    email: 'daniel@careforall.org',
    phone: '+60 13-456 7890',
    location: 'Shah Alam, Selangor',
    description:
      'A charity organisation providing assistance and essential supplies to disadvantaged communities.',
    documents: [
      'NGO Registration Certificate',
      'Organisation Profile',
      'Bank Statement',
    ],
  },
  {
    id: 'NGO-003',
    organisation: 'Green Community',
    category: 'Environmental',
    submissionDate: '05 Jun 2026',
    status: 'Verified',
    contactPerson: 'Aina Rahman',
    email: 'aina@greencommunity.org',
    phone: '+60 11-234 5678',
    location: 'Kuala Lumpur',
    description:
      'An organisation promoting sustainable living and responsible clothing reuse.',
    documents: [
      'NGO Registration Certificate',
      'Organisation Profile',
    ],
  },
  {
    id: 'NGO-004',
    organisation: 'Helping Hands MY',
    category: 'Social Support',
    submissionDate: '02 Jun 2026',
    status: 'Rejected',
    contactPerson: 'James Wong',
    email: 'james@helpinghands.org',
    phone: '+60 16-789 0123',
    location: 'Klang, Selangor',
    description:
      'A social support organisation serving families and communities in need.',
    documents: [
      'Organisation Profile',
      'Supporting Letter',
    ],
  },
]

function StatusBadge({ status }) {
  const styles = {
    'Pending Review': 'bg-amber-50 text-amber-700 border-amber-200',
    Verified: 'bg-green-50 text-green-700 border-green-200',
    Rejected: 'bg-red-50 text-red-700 border-red-200',
  }

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${
        styles[status] || 'bg-gray-50 text-gray-600 border-gray-200'
      }`}
    >
      {status === 'Pending Review' && <Clock size={13} />}
      {status === 'Verified' && <CheckCircle size={13} />}
      {status === 'Rejected' && <XCircle size={13} />}
      {status}
    </span>
  )
}

export default function NGOVerification() {
  const [selectedApplication, setSelectedApplication] = useState(null)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [confirmation, setConfirmation] = useState(null)

  const filteredApplications = useMemo(() => {
    return applications.filter((application) => {
      const matchesSearch =
        application.organisation
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        application.category.toLowerCase().includes(search.toLowerCase())

      const matchesFilter =
        filter === 'All' || application.status === filter

      return matchesSearch && matchesFilter
    })
  }, [search, filter])

  const totalApplications = applications.length
  const pendingApplications = applications.filter(
    (app) => app.status === 'Pending Review'
  ).length
  const verifiedApplications = applications.filter(
    (app) => app.status === 'Verified'
  ).length
  const rejectedApplications = applications.filter(
    (app) => app.status === 'Rejected'
  ).length

  const handleConfirmation = (action) => {
    setConfirmation({
      action,
      application: selectedApplication,
    })
  }

  const closeConfirmation = () => {
    setConfirmation(null)
  }

  return (
    <div className="min-h-screen bg-[#f8faf7] p-4 md:p-6 lg:p-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="mb-1 text-sm font-medium text-[#174c3a]">
              Administration
            </p>

            <h1 className="text-2xl font-bold text-[#1f2933] md:text-3xl">
              NGO Verification
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Review and manage NGO registration applications.
            </p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Applications"
          value={totalApplications}
          icon={<FileText size={22} />}
        />

        <SummaryCard
          title="Pending Review"
          value={pendingApplications}
          icon={<Clock size={22} />}
        />

        <SummaryCard
          title="Verified"
          value={verifiedApplications}
          icon={<CheckCircle size={22} />}
        />

        <SummaryCard
          title="Rejected"
          value={rejectedApplications}
          icon={<XCircle size={22} />}
        />
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Application Table */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm xl:col-span-2">
          <div className="border-b border-gray-100 p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-lg font-bold text-[#1f2933]">
                  Registration Applications
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Review submitted NGO applications.
                </p>
              </div>

              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Search organisation..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-[#174c3a] sm:w-64"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="mt-4 flex flex-wrap gap-2">
              {['All', 'Pending Review', 'Verified', 'Rejected'].map(
                (item) => (
                  <button
                    key={item}
                    onClick={() => setFilter(item)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                      filter === item
                        ? 'bg-[#174c3a] text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50 text-left">
                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Organisation
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Category
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Submitted
                  </th>

                  <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Status
                  </th>

                  <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-gray-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody>
                {filteredApplications.map((application) => (
                  <tr
                    key={application.id}
                    className="border-b border-gray-100 last:border-0 hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <div>
                        <p className="font-semibold text-[#1f2933]">
                          {application.organisation}
                        </p>

                        <p className="text-xs text-gray-400">
                          {application.id}
                        </p>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {application.category}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {application.submissionDate}
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge status={application.status} />
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() =>
                          setSelectedApplication(application)
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-[#174c3a] px-3 py-2 text-xs font-semibold text-[#174c3a] hover:bg-[#e8f2ea]"
                      >
                        <Eye size={14} />
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredApplications.length === 0 && (
              <div className="p-10 text-center">
                <AlertCircle
                  size={30}
                  className="mx-auto mb-2 text-gray-400"
                />

                <p className="font-semibold text-gray-600">
                  No applications found
                </p>

                <p className="text-sm text-gray-400">
                  Try changing your search or filter.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Application Details */}
        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
          {!selectedApplication ? (
            <div className="flex min-h-[500px] flex-col items-center justify-center p-8 text-center">
              <div className="mb-4 rounded-full bg-[#e8f2ea] p-4 text-[#174c3a]">
                <Eye size={28} />
              </div>

              <h3 className="font-bold text-[#1f2933]">
                Select an Application
              </h3>

              <p className="mt-2 max-w-xs text-sm text-gray-500">
                Select an NGO application from the table to view its details
                and supporting documents.
              </p>
            </div>
          ) : (
            <div>
              {/* Detail Header */}
              <div className="border-b border-gray-100 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#174c3a]">
                      {selectedApplication.id}
                    </p>

                    <h2 className="mt-1 text-xl font-bold text-[#1f2933]">
                      {selectedApplication.organisation}
                    </h2>
                  </div>

                  <StatusBadge status={selectedApplication.status} />
                </div>
              </div>

              <div className="space-y-5 p-5">
                {/* Organisation Details */}
                <section>
                  <h3 className="mb-3 font-bold text-[#1f2933]">
                    Organisation Details
                  </h3>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-sm leading-6 text-gray-600">
                      {selectedApplication.description}
                    </p>

                    <div className="mt-3">
                      <span className="text-xs font-semibold text-gray-400">
                        Organisation Category
                      </span>

                      <p className="text-sm font-medium text-gray-700">
                        {selectedApplication.category}
                      </p>
                    </div>
                  </div>
                </section>

                {/* Contact */}
                <section>
                  <h3 className="mb-3 font-bold text-[#1f2933]">
                    Contact Information
                  </h3>

                  <div className="space-y-3">
                    <InfoRow
                      icon={<MessageSquare size={16} />}
                      label="Contact Person"
                      value={selectedApplication.contactPerson}
                    />

                    <InfoRow
                      icon={<Mail size={16} />}
                      label="Email"
                      value={selectedApplication.email}
                    />

                    <InfoRow
                      icon={<Phone size={16} />}
                      label="Phone"
                      value={selectedApplication.phone}
                    />

                    <InfoRow
                      icon={<MapPin size={16} />}
                      label="Receiving Location"
                      value={selectedApplication.location}
                    />
                  </div>
                </section>

                {/* Documents */}
                <section>
                  <h3 className="mb-3 font-bold text-[#1f2933]">
                    Supporting Documents
                  </h3>

                  <div className="space-y-2">
                    {selectedApplication.documents.map((document) => (
                      <div
                        key={document}
                        className="flex items-center gap-3 rounded-lg border border-dashed border-gray-300 bg-gray-50 p-3"
                      >
                        <div className="rounded-lg bg-[#e8f2ea] p-2 text-[#174c3a]">
                          <FileText size={17} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-gray-700">
                            {document}
                          </p>

                          <p className="text-xs text-gray-400">
                            Uploaded document placeholder
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Actions */}
                {selectedApplication.status === 'Pending Review' && (
                  <section className="border-t border-gray-100 pt-5">
                    <h3 className="mb-3 font-bold text-[#1f2933]">
                      Verification Actions
                    </h3>

                    <div className="grid gap-2">
                      <button
                        onClick={() => handleConfirmation('approve')}
                        className="flex items-center justify-center gap-2 rounded-lg bg-[#174c3a] px-4 py-3 text-sm font-semibold text-white hover:bg-[#123d2f]"
                      >
                        <CheckCircle size={17} />
                        Approve NGO
                      </button>

                      <button
                        onClick={() => handleConfirmation('reject')}
                        className="flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-100"
                      >
                        <XCircle size={17} />
                        Reject Application
                      </button>

                      <button
                        onClick={() =>
                          handleConfirmation('information')
                        }
                        className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                      >
                        <MessageSquare size={17} />
                        Request More Information
                      </button>
                    </div>
                  </section>
                )}

                {selectedApplication.status !== 'Pending Review' && (
                  <div className="rounded-xl bg-gray-50 p-4 text-center">
                    <p className="text-sm font-medium text-gray-600">
                      This application has already been processed.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Confirmation Dialog */}
      {confirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center gap-3">
              <div
                className={`rounded-full p-3 ${
                  confirmation.action === 'approve'
                    ? 'bg-green-100 text-green-700'
                    : confirmation.action === 'reject'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-amber-100 text-amber-700'
                }`}
              >
                {confirmation.action === 'approve' && (
                  <CheckCircle size={22} />
                )}

                {confirmation.action === 'reject' && (
                  <XCircle size={22} />
                )}

                {confirmation.action === 'information' && (
                  <MessageSquare size={22} />
                )}
              </div>

              <div>
                <h3 className="font-bold text-[#1f2933]">
                  Confirm Action
                </h3>

                <p className="text-sm text-gray-500">
                  {confirmation.application.organisation}
                </p>
              </div>
            </div>

            <p className="mb-6 text-sm leading-6 text-gray-600">
              {confirmation.action === 'approve' &&
                'Are you sure you want to approve this NGO application? The organisation will become a verified NGO.'}

              {confirmation.action === 'reject' &&
                'Are you sure you want to reject this NGO application?'}

              {confirmation.action === 'information' &&
                'Are you sure you want to request more information from this organisation?'}
            </p>

            <div className="flex gap-3">
              <button
                onClick={closeConfirmation}
                className="flex-1 rounded-lg border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                onClick={closeConfirmation}
                className={`flex-1 rounded-lg px-4 py-3 text-sm font-semibold text-white ${
                  confirmation.action === 'approve'
                    ? 'bg-[#174c3a] hover:bg-[#123d2f]'
                    : confirmation.action === 'reject'
                      ? 'bg-red-600 hover:bg-red-700'
                      : 'bg-amber-600 hover:bg-amber-700'
                }`}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function SummaryCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <p className="mt-2 text-3xl font-bold text-[#1f2933]">
            {value}
          </p>
        </div>

        <div className="rounded-xl bg-[#e8f2ea] p-3 text-[#174c3a]">
          {icon}
        </div>
      </div>
    </div>
  )
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 rounded-lg bg-[#e8f2ea] p-2 text-[#174c3a]">
        {icon}
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold text-gray-400">{label}</p>

        <p className="break-words text-sm font-medium text-gray-700">
          {value}
        </p>
      </div>
    </div>
  )
}
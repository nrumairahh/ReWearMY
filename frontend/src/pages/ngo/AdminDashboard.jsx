import {
  Users,
  ShieldCheck,
  Store,
  ClipboardList,
  Gift,
  Download,
  CalendarDays,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  BarChart3,
} from 'lucide-react'

const activities = [
  {
    date: '30 Jun 2026 14:32',
    user: 'Hope Foundation (NGO)',
    action: 'NGO Verified',
    details: 'Application NGO-001 approved',
  },
  {
    date: '30 Jun 2026 11:18',
    user: 'Sarah Lee',
    action: 'Made a Donation',
    details: '10 items · Men’s Clothing',
  },
  {
    date: '29 Jun 2026 16:45',
    user: 'Care For All (NGO)',
    action: 'Created Request',
    details: 'Request #NGO-028',
  },
  {
    date: '29 Jun 2026 13:20',
    user: 'Marketplace Seller',
    action: 'New Listing',
    details: 'Vintage Jacket · RM45',
  },
  {
    date: '28 Jun 2026 09:12',
    user: 'Admin',
    action: 'Flagged Listing',
    details: 'Listing #ML-452 requires review',
  },
]

const alerts = [
  {
    title: 'Suspicious listing reported',
    description: 'A marketplace listing has been flagged for review.',
    time: '2 hours ago',
    type: 'danger',
  },
  {
    title: 'NGO document pending',
    description: 'Care For All has incomplete verification documents.',
    time: '4 hours ago',
    type: 'warning',
  },
  {
    title: 'Unusual donation pattern',
    description: 'Multiple large donations from one user.',
    time: '6 hours ago',
    type: 'warning',
  },
]

function StatCard({ title, value, icon, change }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500">{title}</p>

          <p className="mt-2 text-3xl font-bold text-[#1f2933]">
            {value}
          </p>

          <div className="mt-2 flex items-center gap-1 text-xs font-semibold text-emerald-600">
            <TrendingUp size={13} />
            {change}
          </div>

          <p className="mt-2 text-xs text-gray-400">
            (Sample Data)
          </p>
        </div>

        <div className="rounded-xl bg-[#e8f2ea] p-3 text-[#174c3a]">
          {icon}
        </div>
      </div>
    </div>
  )
}

function ChartCard({ title, children }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-[#1f2933]">{title}</h2>

          <p className="mt-1 text-xs text-gray-400">
            Sample Data
          </p>
        </div>

        <BarChart3 size={20} className="text-[#174c3a]" />
      </div>

      {children}
    </div>
  )
}

function LineChart() {
  return (
    <div className="h-56">
      <div className="flex h-full items-end gap-3">
        {[35, 48, 42, 60, 55, 72, 84].map((height, index) => (
          <div
            key={index}
            className="flex flex-1 flex-col items-center gap-2"
          >
            <div className="flex h-full w-full items-end">
              <div
                className="w-full rounded-t-md bg-[#174c3a]"
                style={{ height: `${height}%` }}
              />
            </div>

            <span className="text-[10px] text-gray-400">
              {['Jun 1', 'Jun 5', 'Jun 10', 'Jun 15', 'Jun 20', 'Jun 25', 'Jun 30'][index]}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ResaleChart() {
  const values = [
    ['Tops', 620],
    ['Bottoms', 480],
    ['Dresses', 310],
    ['Shoes', 220],
    ['Others', 180],
  ]

  return (
    <div className="flex h-56 items-end gap-4">
      {values.map(([label, value]) => (
        <div
          key={label}
          className="flex h-full flex-1 flex-col items-center justify-end gap-2"
        >
          <span className="text-xs font-semibold text-[#174c3a]">
            {value}
          </span>

          <div className="flex h-40 w-full items-end">
            <div
              className="w-full rounded-t-md bg-[#174c3a]"
              style={{ height: `${(value / 620) * 100}%` }}
            />
          </div>

          <span className="text-[10px] text-gray-400">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

function DonutChart() {
  return (
    <div className="flex items-center justify-center gap-6">
      <div
        className="relative h-40 w-40 rounded-full"
        style={{
          background:
            'conic-gradient(#174c3a 0% 78%, #8fc9a8 78% 93%, #d1d5db 93% 100%)',
        }}
      >
        <div className="absolute inset-7 flex flex-col items-center justify-center rounded-full bg-white">
          <span className="text-2xl font-bold text-[#174c3a]">
            78%
          </span>

          <span className="text-xs text-gray-500">
            Fulfilment
          </span>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <Legend color="bg-[#174c3a]" label="Completed" value="78%" />
        <Legend color="bg-[#8fc9a8]" label="Pending" value="15%" />
        <Legend color="bg-gray-300" label="Rejected" value="7%" />
      </div>
    </div>
  )
}

function Legend({ color, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`h-3 w-3 rounded-full ${color}`} />

      <span className="text-gray-600">{label}</span>

      <span className="font-semibold text-gray-800">
        {value}
      </span>
    </div>
  )
}

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#f8faf7]">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white px-5 py-5 md:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="mb-1 text-sm font-medium text-[#174c3a]">
              Administration
            </p>

            <h1 className="text-2xl font-bold text-[#1f2933] md:text-3xl">
              Admin Dashboard & Reports
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Monitor platform activity and generate reports.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700">
              <CalendarDays size={17} />
              1 Jun 2026 – 30 Jun 2026
            </button>

            <button className="flex items-center gap-2 rounded-lg bg-[#174c3a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#123d2f]">
              <Download size={17} />
              Download Report
            </button>
          </div>
        </div>
      </div>

      <main className="p-5 md:p-8">
        {/* Sample Data Notice */}
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-emerald-200 bg-[#e8f2ea] p-4">
          <BarChart3
            size={20}
            className="mt-0.5 text-[#174c3a]"
          />

          <div>
            <p className="text-sm font-semibold text-[#174c3a]">
              Dashboard Preview — Sample Data
            </p>

            <p className="mt-1 text-xs text-gray-600">
              All statistics and charts shown on this page are
              placeholder sample data for the ReWearMY admin
              dashboard.
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <StatCard
            title="Total Users"
            value="2,458"
            change="+12%"
            icon={<Users size={23} />}
          />

          <StatCard
            title="Verified NGOs"
            value="124"
            change="+8%"
            icon={<ShieldCheck size={23} />}
          />

          <StatCard
            title="Active Listings"
            value="842"
            change="+15%"
            icon={<Store size={23} />}
          />

          <StatCard
            title="Active NGO Requests"
            value="36"
            change="+6%"
            icon={<ClipboardList size={23} />}
          />

          <StatCard
            title="Completed Donations"
            value="1,230"
            change="+18%"
            icon={<Gift size={23} />}
          />
        </div>

        {/* Charts */}
        <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
          <ChartCard title="Clothing Redistribution Activity">
            <LineChart />
          </ChartCard>

          <ChartCard title="Resale Listings">
            <ResaleChart />
          </ChartCard>

          <ChartCard title="Donation Fulfilment">
            <DonutChart />
          </ChartCard>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
          {/* Recent Activity */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm xl:col-span-2">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="font-bold text-[#1f2933]">
                  Recent System Activity
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Sample activity records
                </p>
              </div>

              <button className="text-sm font-semibold text-[#174c3a]">
                View All
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px]">
                <thead>
                  <tr className="bg-[#e8f2ea] text-left">
                    <th className="px-5 py-3 text-xs font-semibold text-gray-600">
                      Date & Time
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold text-gray-600">
                      User / Organisation
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold text-gray-600">
                      Action
                    </th>

                    <th className="px-5 py-3 text-xs font-semibold text-gray-600">
                      Details
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {activities.map((activity) => (
                    <tr
                      key={`${activity.date}-${activity.action}`}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <td className="px-5 py-4 text-xs text-gray-500">
                        {activity.date}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-gray-700">
                        {activity.user}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-[#e8f2ea] px-3 py-1 text-xs font-semibold text-[#174c3a]">
                          {activity.action}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-gray-500">
                        {activity.details}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Moderation Alerts */}
          <div className="rounded-2xl border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 p-5">
              <div>
                <h2 className="font-bold text-[#1f2933]">
                  Moderation Alerts
                </h2>

                <p className="mt-1 text-xs text-gray-400">
                  Sample alerts
                </p>
              </div>

              <AlertTriangle
                size={20}
                className="text-amber-500"
              />
            </div>

            <div className="space-y-3 p-5">
              {alerts.map((alert) => (
                <AlertItem
                  key={alert.title}
                  {...alert}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

function AlertItem({
  title,
  description,
  time,
  type,
}) {
  const styles = {
    danger: {
      wrapper: 'bg-red-50 border-red-100',
      icon: 'bg-red-100 text-red-600',
      component: <AlertTriangle size={17} />,
    },
    warning: {
      wrapper: 'bg-amber-50 border-amber-100',
      icon: 'bg-amber-100 text-amber-600',
      component: <Clock size={17} />,
    },
  }

  const style = styles[type]

  return (
    <div className={`rounded-xl border p-4 ${style.wrapper}`}>
      <div className="flex gap-3">
        <div className={`rounded-full p-2 ${style.icon}`}>
          {style.component}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex justify-between gap-2">
            <p className="text-sm font-semibold text-gray-800">
              {title}
            </p>

            <span className="whitespace-nowrap text-[10px] text-gray-400">
              {time}
            </span>
          </div>

          <p className="mt-1 text-xs leading-5 text-gray-600">
            {description}
          </p>
        </div>
      </div>
    </div>
  )
}
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/context/AuthContext'
import { adminApi, type AdminDashboardStats } from '@/lib/api'
import type { Order, User } from '@/types/product'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { Container } from '@/components/shared/Container'
import { Button } from '@/components/shared/Button'
import { DollarSign, Package, ShoppingBag, Users, ShieldAlert, ArrowLeft } from 'lucide-react'

export default function AdminDashboardPage() {
  const { user, isLoading: authLoading, isAuthenticated } = useAuth()
  const [dashboard, setDashboard] = useState<AdminDashboardStats | null>(null)
  const [orders, setOrders] = useState<Order[]>([])
  const [users, setUsers] = useState<User[]>([])
  const [activeTab, setActiveTab] = useState<'overview' | 'orders' | 'users'>('overview')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (authLoading) return
    if (!isAuthenticated || user?.role !== 'admin') {
      setLoading(false)
      return
    }

    const loadAdminData = async () => {
      try {
        setLoading(true)
        const [statsRes, ordersRes, usersRes] = await Promise.all([
          adminApi.getDashboardStats(),
          adminApi.getAllOrders(),
          adminApi.getAllUsers(),
        ])
        setDashboard(statsRes)
        setOrders(ordersRes.orders || [])
        setUsers(usersRes.users || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load admin analytics')
      } finally {
        setLoading(false)
      }
    }

    loadAdminData()
  }, [authLoading, isAuthenticated, user])

  if (authLoading || loading) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-28 pb-20 bg-nutriva-warm-white">
          <Container>
            <div className="animate-pulse space-y-6">
              <div className="h-10 w-64 bg-nutriva-sage/20 rounded" />
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-32 bg-nutriva-sage/15 rounded-2xl" />
                ))}
              </div>
              <div className="h-72 bg-nutriva-sage/15 rounded-2xl" />
            </div>
          </Container>
        </main>
        <Footer />
      </>
    )
  }

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <>
        <Navbar />
        <main className="min-h-screen pt-28 pb-20 bg-nutriva-warm-white flex items-center">
          <Container className="max-w-lg text-center">
            <div className="bg-white p-10 rounded-3xl border border-nutriva-sage/20 shadow-sm space-y-4">
              <ShieldAlert className="w-12 h-12 text-nutriva-forest-600 mx-auto" />
              <h1 className="font-heading text-3xl text-nutriva-charcoal">Admin Access Required</h1>
              <p className="text-nutriva-muted-gray text-sm">
                You must be signed in with an administrator account to view NUTRIVA analytics and management tools.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <Link href="/account/login">
                  <Button>Sign In</Button>
                </Link>
                <Link href="/">
                  <Button variant="outline">Back Home</Button>
                </Link>
              </div>
            </div>
          </Container>
        </main>
        <Footer />
      </>
    )
  }

  const stats = dashboard?.stats || {
    totalRevenue: 0,
    totalOrders: 0,
    totalUsers: 0,
    totalProducts: 0,
  }

  const statCards = [
    {
      label: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      icon: DollarSign,
    },
    { label: 'Total Orders', value: stats.totalOrders.toString(), icon: ShoppingBag },
    { label: 'Registered Users', value: stats.totalUsers.toString(), icon: Users },
    { label: 'Active Products', value: stats.totalProducts.toString(), icon: Package },
  ]


  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-28 pb-20 bg-nutriva-warm-white">
        <Container>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
            <div>
              <Link
                href="/account"
                className="inline-flex items-center gap-1.5 text-sm text-nutriva-muted-gray hover:text-nutriva-forest-600 mb-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Account
              </Link>
              <h1 className="font-heading text-4xl text-nutriva-charcoal">Admin Dashboard</h1>
              <p className="text-nutriva-muted-gray text-sm mt-1">
                Store performance, recent orders, and customer overview.
              </p>
            </div>

            <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-nutriva-sage/20">
              {(['overview', 'orders', 'users'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-nutriva-forest-600 text-white'
                      : 'text-nutriva-muted-gray hover:text-nutriva-charcoal'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {statCards.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.label}
                  className="bg-white p-6 rounded-2xl border border-nutriva-sage/20 shadow-sm flex items-start justify-between"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-nutriva-muted-gray font-medium">
                      {card.label}
                    </p>
                    <p className="text-3xl font-heading text-nutriva-charcoal mt-2">{card.value}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-nutriva-mint-soft/40 text-nutriva-forest-600">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              )
            })}
          </div>


          {activeTab !== 'users' && (
            <div className="bg-white rounded-2xl border border-nutriva-sage/20 shadow-sm overflow-hidden mb-8">
              <div className="px-6 py-5 border-b border-nutriva-sage/15 flex items-center justify-between">
                <h2 className="font-heading text-xl text-nutriva-charcoal">
                  {activeTab === 'overview' ? 'Recent Orders' : `All Orders (${orders.length})`}
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-nutriva-warm-white text-nutriva-muted-gray text-xs uppercase">
                    <tr>
                      <th className="px-6 py-3.5">Order</th>
                      <th className="px-6 py-3.5">Status</th>
                      <th className="px-6 py-3.5">Payment</th>
                      <th className="px-6 py-3.5">Total</th>
                      <th className="px-6 py-3.5">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-nutriva-sage/10">
                    {(activeTab === 'overview' ? dashboard?.recentOrders || [] : orders).map((order) => (
                      <tr key={order.id} className="hover:bg-nutriva-warm-white/60">
                        <td className="px-6 py-4 font-medium text-nutriva-charcoal">
                          #{order.orderNumber || order.id.slice(-6)}
                        </td>
                        <td className="px-6 py-4 capitalize">{order.status}</td>
                        <td className="px-6 py-4 capitalize">{order.paymentStatus}</td>
                        <td className="px-6 py-4 font-medium">${order.total?.toFixed(2) ?? '0.00'}</td>
                        <td className="px-6 py-4 text-nutriva-muted-gray">
                          {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : '—'}
                        </td>
                      </tr>
                    ))}
                    {(activeTab === 'overview' ? dashboard?.recentOrders || [] : orders).length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-10 text-center text-nutriva-muted-gray">
                          No orders recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'users' && (
            <div className="bg-white rounded-2xl border border-nutriva-sage/20 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-nutriva-sage/15">
                <h2 className="font-heading text-xl text-nutriva-charcoal">Users ({users.length})</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-nutriva-warm-white text-nutriva-muted-gray text-xs uppercase">
                    <tr>
                      <th className="px-6 py-3.5">Name</th>
                      <th className="px-6 py-3.5">Email</th>
                      <th className="px-6 py-3.5">Role</th>
                      <th className="px-6 py-3.5">Joined</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-nutriva-sage/10">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-nutriva-warm-white/60">
                        <td className="px-6 py-4 font-medium text-nutriva-charcoal">
                          {u.firstName} {u.lastName}
                        </td>
                        <td className="px-6 py-4 text-nutriva-muted-gray">{u.email}</td>
                        <td className="px-6 py-4 capitalize">{u.role}</td>
                        <td className="px-6 py-4 text-nutriva-muted-gray">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : '—'}
                        </td>
                      </tr>
                    ))}
                    {users.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-6 py-10 text-center text-nutriva-muted-gray">
                          No users found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </>
  )
}

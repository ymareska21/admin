'use client'

// Updated for rebuild
import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card } from '@/components/ui/card'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { X } from 'lucide-react'

const AdminSettingsPage = () => {
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true)
  const [loginAlertsEnabled, setLoginAlertsEnabled] = useState(false)
  const [systemTwoFactor, setSystemTwoFactor] = useState(true)
  const [systemLoginAlerts, setSystemLoginAlerts] = useState(false)

  const administrators = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      status: 'Active',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane.smith@example.com',
      status: 'Active',
    },
    {
      id: 3,
      name: 'Mike Johnson',
      email: 'mike.johnson@example.com',
      status: 'Active',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <h1 className="text-sm font-medium text-muted-foreground">dev admins</h1>
      </div>

      <div className="p-6">
        {/* Navigation Tabs */}
        <div className="mb-6 flex gap-2">
          <Link href="/professionals">
            <button className="rounded-full bg-white px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary">
              Professionals
            </button>
          </Link>
          <button className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
            Admin Settings
          </button>
        </div>

        {/* Account Settings Section */}
        <div className="mb-6 rounded-lg bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-5 w-5 rounded bg-primary" />
            <h2 className="text-lg font-bold text-foreground">Account Settings</h2>
          </div>
          <p className="mb-6 text-xs text-muted-foreground">Manage your account information</p>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Full Name</label>
              <Input
                type="text"
                placeholder="Enter full name"
                className="border border-border bg-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Email Address</label>
              <Input
                type="email"
                placeholder="Enter email"
                className="border border-border bg-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Phone Number</label>
              <Input
                type="tel"
                placeholder="Enter phone number"
                className="border border-border bg-white"
              />
            </div>
          </div>
        </div>

        {/* Change Password Section */}
        <div className="mb-6 rounded-lg bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-5 w-5 rounded bg-primary" />
            <h2 className="text-lg font-bold text-foreground">Change Password</h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Current Password</label>
              <Input
                type="password"
                placeholder="Enter current password"
                className="border border-border bg-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">New Password</label>
              <Input
                type="password"
                placeholder="Enter new password"
                className="border border-border bg-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Confirm Password</label>
              <Input
                type="password"
                placeholder="Confirm password"
                className="border border-border bg-white"
              />
            </div>
          </div>
        </div>

        {/* Security Settings Section */}
        <div className="mb-6 rounded-lg bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-5 w-5 rounded bg-primary" />
            <h2 className="text-lg font-bold text-foreground">Security Settings</h2>
          </div>
          <p className="mb-6 text-xs text-muted-foreground">Manage security and authentication</p>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Two-Factor Authentication</p>
                <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Switch
                checked={twoFactorEnabled}
                onCheckedChange={setTwoFactorEnabled}
              />
            </div>
            <div className="border-t border-border" />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Login Alerts</p>
                <p className="text-xs text-muted-foreground">Get notified of new login attempts</p>
              </div>
              <Switch
                checked={loginAlertsEnabled}
                onCheckedChange={setLoginAlertsEnabled}
              />
            </div>
          </div>
        </div>

        {/* System Settings Section */}
        <div className="mb-6 rounded-lg bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-5 w-5 rounded bg-primary" />
            <h2 className="text-lg font-bold text-foreground">System Settings</h2>
          </div>

          <div className="mb-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Two-Factor Authentication</p>
                <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
              </div>
              <Switch
                checked={systemTwoFactor}
                onCheckedChange={setSystemTwoFactor}
              />
            </div>
            <div className="border-t border-border" />
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Login Alerts</p>
                <p className="text-xs text-muted-foreground">Get notified of new login attempts</p>
              </div>
              <Switch
                checked={systemLoginAlerts}
                onCheckedChange={setSystemLoginAlerts}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Current Password</label>
              <Input
                type="password"
                placeholder="Enter current password"
                className="border border-border bg-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">New Password</label>
              <Input
                type="password"
                placeholder="Enter new password"
                className="border border-border bg-white"
              />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">Confirm Password</label>
              <Input
                type="password"
                placeholder="Confirm password"
                className="border border-border bg-white"
              />
            </div>
          </div>
        </div>

        {/* Other Administrators Section */}
        <div className="mb-6 rounded-lg bg-white p-6">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-5 w-5 rounded bg-primary" />
              <h2 className="text-lg font-bold text-foreground">Other Administrators</h2>
            </div>
            <Button className="bg-green-500 text-white hover:bg-green-600">
              + Add Admin
            </Button>
          </div>

          <div className="space-y-4">
            {administrators.map((admin) => (
              <div key={admin.id} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                <div>
                  <p className="font-medium text-foreground">{admin.name}</p>
                  <p className="text-xs text-muted-foreground">{admin.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-700">{admin.status}</Badge>
                  <button className="text-muted-foreground hover:text-destructive">
                    <X size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-2">
            Save All Settings
          </Button>
        </div>
      </div>
    </div>
  )
}

export default AdminSettingsPage

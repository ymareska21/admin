'use client'

// Updated for rebuild
import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'

const ProfessionalsPage = () => {
  const [activeTab, setActiveTab] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedNavTab, setSelectedNavTab] = useState('professionals')

  const stats = [
    { label: 'Total Professionals', value: '248' },
    { label: 'Active', value: '215' },
    { label: 'Total Patients', value: '1,250' },
    { label: 'Suspended', value: '5' },
  ]

  const professionals = [
    {
      id: 1,
      name: 'Doc McStuffins',
      email: 'doc@doctorssg.com',
      clinic: 'Martha Eye Center',
      location: 'Lagos, NG',
      patients: 249,
      status: 'Active',
      lastActive: '2 hours ago',
      date: 'March 20, 2024',
    },
    {
      id: 2,
      name: 'Dr. Sarah Smith',
      email: 'sarah@healthcare.com',
      clinic: 'Central Medical',
      location: 'Abuja, NG',
      patients: 156,
      status: 'Active',
      lastActive: '1 hour ago',
      date: 'March 19, 2024',
    },
    {
      id: 3,
      name: 'Dr. James Wilson',
      email: 'james@healthcare.com',
      clinic: 'City Hospital',
      location: 'Lagos, NG',
      patients: 203,
      status: 'Inactive',
      lastActive: '5 days ago',
      date: 'March 15, 2024',
    },
    {
      id: 4,
      name: 'Dr. Amara Okafor',
      email: 'amara@healthcare.com',
      clinic: 'West End Clinic',
      location: 'Lagos, NG',
      patients: 178,
      status: 'Active',
      lastActive: '30 minutes ago',
      date: 'March 21, 2024',
    },
    {
      id: 5,
      name: 'Dr. Chioma Nwosu',
      email: 'chioma@healthcare.com',
      clinic: 'Rainbow Hospital',
      location: 'Enugu, NG',
      patients: 92,
      status: 'Suspended',
      lastActive: '2 weeks ago',
      date: 'March 5, 2024',
    },
  ]

  const filterTabs = ['All', 'Active', 'Inactive', 'Suspended']

  // Filter professionals based on status and search term
  const filteredProfessionals = professionals.filter((prof) => {
    const matchesStatus =
      activeTab === 'all' || prof.status.toLowerCase() === activeTab.toLowerCase()
    const matchesSearch =
      prof.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prof.clinic.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesStatus && matchesSearch
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border px-6 py-4">
        <h1 className="text-sm font-medium text-muted-foreground">dev admins</h1>
      </div>

      <div className="p-6">
        {/* Navigation Tabs */}
        <div className="mb-6 flex gap-2">
          <button
            onClick={() => {
              setSelectedNavTab('professionals')
              setActiveTab('all')
            }}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              selectedNavTab === 'professionals'
                ? 'bg-primary text-primary-foreground'
                : 'bg-white text-foreground hover:bg-secondary'
            }`}
          >
            Professionals
          </button>
          <Link href="/admin-settings">
            <button
              onClick={() => setSelectedNavTab('admin')}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                selectedNavTab === 'admin'
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-white text-foreground hover:bg-secondary'
              }`}
            >
              Admin Settings
            </button>
          </Link>
        </div>

        {/* Stats Cards */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <Card key={idx} className="border border-border bg-white p-4">
              <p className="text-xs text-muted-foreground">{stat.label}</p>
              <p className="mt-2 text-2xl font-bold text-foreground">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Search and Filter Tabs */}
        <div className="mb-6 rounded-lg bg-white p-4">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Search by name, email, or clinic..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-lg border border-border bg-white px-4 py-2 text-sm text-foreground placeholder-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                    activeTab === tab.toLowerCase()
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-secondary text-secondary-foreground hover:bg-border'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <Button className="bg-green-500 text-white hover:bg-green-600">
              + Add Professionals
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-lg bg-white">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-border">
                <TableHead className="text-xs font-semibold text-foreground">Professionals</TableHead>
                <TableHead className="text-xs font-semibold text-foreground">Contact</TableHead>
                <TableHead className="text-xs font-semibold text-foreground">Clinic</TableHead>
                <TableHead className="text-xs font-semibold text-foreground">Patients</TableHead>
                <TableHead className="text-xs font-semibold text-foreground">Status</TableHead>
                <TableHead className="text-xs font-semibold text-foreground">Last Active</TableHead>
                <TableHead className="text-xs font-semibold text-foreground">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProfessionals.length > 0 ? (
                filteredProfessionals.map((prof) => (
                  <TableRow key={prof.id} className="border-b border-border hover:bg-secondary">
                    <TableCell className="py-3">
                      <div className="font-medium text-foreground">{prof.name}</div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {prof.email}
                      <br />
                      {prof.location}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{prof.clinic}</TableCell>
                    <TableCell>
                      <Badge className="bg-secondary text-foreground hover:bg-secondary">
                        {prof.patients}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={`${
                          prof.status === 'Active'
                            ? 'bg-green-100 text-green-700'
                            : prof.status === 'Suspended'
                              ? 'bg-red-100 text-red-700'
                              : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {prof.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{prof.lastActive}</TableCell>
                    <TableCell>
                      <button className="text-primary hover:text-primary/80">Edit</button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} className="py-8 text-center text-muted-foreground">
                    No professionals found matching your search or filter.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  )
}

export default ProfessionalsPage

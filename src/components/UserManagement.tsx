'use client'

import { Customer } from '@/lib/types'

interface UserManagementProps {
  customers: Customer[]
  onToggleAdmin: (customerId: string, currentStatus: boolean) => void
}

export default function UserManagement({ customers, onToggleAdmin }: UserManagementProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold mb-4">User Management</h2>

      {customers.length === 0 ? (
        <p className="text-gray-500">No users found.</p>
      ) : (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {customers.map((customer) => (
            <div key={customer.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-center">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{customer.email}</h3>
                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                    <span>Joined: {new Date(customer.created_at).toLocaleDateString()}</span>
                    <span className={`px-2 py-1 rounded text-xs ${
                      customer.is_admin
                        ? 'bg-red-100 text-red-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {customer.is_admin ? 'Admin' : 'Customer'}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => onToggleAdmin(customer.id, customer.is_admin)}
                    className={`px-3 py-1 rounded text-sm transition-colors duration-200 ${
                      customer.is_admin
                        ? 'bg-gray-500 text-white hover:bg-gray-600'
                        : 'bg-red-500 text-white hover:bg-red-600'
                    }`}
                  >
                    {customer.is_admin ? 'Remove Admin' : 'Make Admin'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

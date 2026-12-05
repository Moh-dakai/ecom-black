import { NextRequest, NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'

export async function GET() {
  try {
    const { error: denied, supabase } = await requireAdmin()
    if (denied) return denied


    const { data: customers, error } = await supabase
      .from('customers')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Error fetching customers:', error.message)
      return NextResponse.json({ error: 'Failed to fetch customers' }, { status: 500 })
    }

    return NextResponse.json(customers)
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error in GET /api/admin/users:', message)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { error: denied, supabase } = await requireAdmin()
    if (denied) return denied

    const { id, is_admin } = await request.json()

    if (!id) {
      return NextResponse.json({ error: 'Customer ID is required' }, { status: 400 })
    }

    // Basic validation for is_admin
    if (typeof is_admin !== 'boolean') {
      return NextResponse.json({ error: 'is_admin must be a boolean' }, { status: 400 })
    }

    const { data, error } = await supabase
      .from('customers')
      .update({ is_admin })
      .eq('id', id)
      .select()

    if (error) {
      console.error('Error updating customer:', error.message)
      return NextResponse.json({ error: 'Failed to update customer' }, { status: 500 })
    }

    if (!data || data.length === 0) {
      return NextResponse.json({ error: 'Customer not found or no changes made' }, { status: 404 })
    }

    return NextResponse.json(data[0])
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    console.error('Error in PUT /api/admin/users:', message)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

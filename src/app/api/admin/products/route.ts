import { NextResponse } from 'next/server'
import { createServiceClient, requireAdmin } from '@/lib/admin-auth'

// GET is public (the storefront uses it). Every write requires an admin.
export async function GET() {
  const supabase = createServiceClient()
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json(data)
}

export async function POST(req: Request) {
  const { error: denied, supabase } = await requireAdmin()
  if (denied) return denied

  const body = await req.json()

  const { error } = await supabase
    .from('products')
    .insert({
      name: body.name,
      price: body.price,
      description: body.description,
      image_url: body.image_url,
      category: body.category,
      stock_quantity: body.stock_quantity,
    })

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}

export async function PUT(req: Request) {
  const { error: denied, supabase } = await requireAdmin()
  if (denied) return denied

  const body = await req.json()

  const { error } = await supabase
    .from('products')
    .update({
      name: body.name,
      price: body.price,
      description: body.description,
      image_url: body.image_url,
      category: body.category,
      stock_quantity: body.stock_quantity,
    })
    .eq('id', body.id)

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}

export async function DELETE(req: Request) {
  const { error: denied, supabase } = await requireAdmin()
  if (denied) return denied

  const body = await req.json()

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', body.id)

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    )
  }

  return NextResponse.json({ success: true })
}

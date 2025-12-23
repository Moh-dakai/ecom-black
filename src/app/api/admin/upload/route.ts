import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY! // 🔥 admin power
)

export async function POST(req: Request) {
  const formData = await req.formData()
  const file = formData.get('file') as File

  if (!file) {
    return NextResponse.json({ error: 'No file' }, { status: 400 })
  }

  const fileExt = file.name.split('.').pop()
  const filePath = `products/${Date.now()}.${fileExt}`

  const { error } = await supabase.storage
    .from('product-images')
    .upload(filePath, file)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  const { data } = supabase.storage
    .from('product-images')
    .getPublicUrl(filePath)

  return NextResponse.json({ url: data.publicUrl })
}

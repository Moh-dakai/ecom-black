import { NextResponse } from 'next/server'
import { requireAdmin } from '@/lib/admin-auth'

const MAX_BYTES = 5 * 1024 * 1024
const EXTENSIONS: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/gif': 'gif',
}

export async function POST(req: Request) {
  const { error: denied, supabase } = await requireAdmin()
  if (denied) return denied

  const formData = await req.formData()
  const file = formData.get('file') as File

  if (!file) {
    return NextResponse.json({ error: 'No file' }, { status: 400 })
  }

  const fileExt = EXTENSIONS[file.type]
  if (!fileExt) {
    return NextResponse.json({ error: 'Only JPG, PNG, WEBP or GIF images are allowed' }, { status: 400 })
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: 'Image must be 5 MB or smaller' }, { status: 400 })
  }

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

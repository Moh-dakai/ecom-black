'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase'

interface ImageUploadProps {
  onImageUploaded: (url: string) => void
  currentImageUrl?: string
}

export default function ImageUpload({ onImageUploaded, currentImageUrl }: ImageUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentImageUrl || null)

  const uploadImage = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true)

      if (!event.target.files || event.target.files.length === 0) {
        throw new Error('You must select an image to upload.')
      }

      const file = event.target.files[0]
      const fileExt = file.name.split('.').pop()
      const fileName = `${Math.random()}.${fileExt}`
      const filePath = `product-images/${fileName}`

      const supabase = createClient()
      const { error: uploadError } = await supabase.storage
        .from('products')
        .upload(filePath, file)

      if (uploadError) {
        throw uploadError
      }

      const { data } = supabase.storage
        .from('products')
        .getPublicUrl(filePath)

      if (data) {
        setPreviewUrl(data.publicUrl)
        onImageUploaded(data.publicUrl)
      }
    } catch (error) {
      alert('Error uploading image: ' + (error as Error).message)
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-4">
        <label className="block">
          <span className="sr-only">Choose product image</span>
          <input
            type="file"
            accept="image/*"
            onChange={uploadImage}
            disabled={uploading}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </label>
        {uploading && <p className="text-sm text-gray-500">Uploading...</p>}
      </div>

      {previewUrl && (
        <div className="relative w-32 h-32 border border-gray-300 rounded-lg overflow-hidden">
          <img
            src={previewUrl}
            alt="Product preview"
            className="w-full h-full object-cover"
          />
        </div>
      )}
    </div>
  )
}

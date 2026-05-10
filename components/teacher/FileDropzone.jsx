"use client"
import { useCallback, useState } from 'react'
import { Upload, X, ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ALLOWED_FILE_TYPES, MAX_FILE_SIZE } from '@/utils/constants'
import { formatFileSize } from '@/utils/formatters'

export default function FileDropzone({ value, onChange, error }) {
  const [dragging, setDragging] = useState(false)

  const validate = (file) => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return 'Only JPG, PNG, and GIF files are allowed.'
    }
    if (file.size > MAX_FILE_SIZE) {
      return `File size must be under 10 MB. Your file is ${formatFileSize(file.size)}.`
    }
    return null
  }

  const handleFile = useCallback((file) => {
    const err = validate(file)
    if (err) { onChange(null, err); return }
    const previewUrl = URL.createObjectURL(file)
    onChange({ file, previewUrl, name: file.name, size: file.size, type: file.type }, null)
  }, [onChange])

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  const onInputChange = (e) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  const clear = () => {
    if (value?.previewUrl) URL.revokeObjectURL(value.previewUrl)
    onChange(null, null)
  }

  return (
    <div className="space-y-2">
      {value ? (
        <div className="relative rounded-xl border-2 border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-900/20 overflow-hidden">
          <img
            src={value.previewUrl}
            alt="Preview"
            className="w-full max-h-48 object-contain"
          />
          <div className="p-3 flex items-center justify-between bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm">
            <div className="flex items-center gap-2 min-w-0">
              <ImageIcon className="h-4 w-4 text-primary-600 shrink-0" />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate">{value.name}</span>
              <span className="text-xs text-slate-500 shrink-0">{formatFileSize(value.size)}</span>
            </div>
            <button
              type="button"
              onClick={clear}
              className="ml-2 rounded-full p-1 hover:bg-red-100 dark:hover:bg-red-900/30 text-slate-400 hover:text-red-500 transition-colors shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <label
          className={cn(
            'flex flex-col items-center justify-center rounded-xl border-2 border-dashed cursor-pointer transition-colors p-8 gap-3',
            dragging
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
              : 'border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800/50 hover:border-primary-400 hover:bg-primary-50/50 dark:hover:bg-primary-900/10',
            error && 'border-red-400 bg-red-50 dark:bg-red-900/10'
          )}
          onDragEnter={(e) => { e.preventDefault(); setDragging(true) }}
          onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
        >
          <div className={cn(
            'rounded-full p-3 transition-colors',
            dragging ? 'bg-primary-100 dark:bg-primary-900/40' : 'bg-slate-100 dark:bg-slate-700'
          )}>
            <Upload className={cn('h-6 w-6', dragging ? 'text-primary-600' : 'text-slate-400')} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Drag & drop or <span className="text-primary-600 dark:text-primary-400">browse</span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">JPG, PNG, GIF · Max 10 MB</p>
          </div>
          <input
            type="file"
            accept=".jpg,.jpeg,.png,.gif"
            className="sr-only"
            onChange={onInputChange}
          />
        </label>
      )}
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}

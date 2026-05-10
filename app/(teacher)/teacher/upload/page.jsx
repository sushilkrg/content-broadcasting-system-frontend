"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '@/context/AuthContext'
import { contentService } from '@/services/content.service'
import { useToast } from '@/hooks/useToast'
import Navbar from '@/components/shared/Navbar'
import FileDropzone from '@/components/teacher/FileDropzone'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'
import { SUBJECTS } from '@/utils/constants'

const schema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  subject: z.string().min(1, 'Subject is required'),
  description: z.string().max(500, 'Description too long').optional(),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  rotationDuration: z.coerce.number().min(1, 'Must be at least 1 minute').max(60, 'Max 60 minutes').optional(),
}).refine(
  (d) => !d.startTime || !d.endTime || new Date(d.endTime) > new Date(d.startTime),
  { message: 'End time must be after start time', path: ['endTime'] }
)

export default function UploadPage() {
  const { user } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [fileData, setFileData] = useState(null)
  const [fileError, setFileError] = useState(null)

  const { register, handleSubmit, control, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { title: '', subject: '', description: '', startTime: '', endTime: '', rotationDuration: 10 },
  })

  const handleFileChange = (data, err) => { setFileData(data); setFileError(err) }

  const onSubmit = async (data) => {
    if (!fileData) { setFileError('Please upload a file.'); return }
    if (fileError) return
    try {
      await contentService.uploadContent({
        ...data,
        teacherId: user.id,
        teacherName: user.name,
        fileUrl: fileData.previewUrl,
        fileType: fileData.type,
        fileName: fileData.name,
      })
      toast({ title: 'Content uploaded!', description: 'Submitted for approval.', variant: 'success' })
      reset()
      setFileData(null)
      router.push('/teacher/my-content')
    } catch (err) {
      toast({ title: 'Upload failed', description: err.message || 'Please try again.', variant: 'destructive' })
    }
  }

  return (
    <div className="flex flex-col flex-1">
      <Navbar title="Upload Content" />
      <div className="p-4 sm:p-6 max-w-2xl mx-auto w-full space-y-4 sm:space-y-6 animate-fade-in">
        <div>
          <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-slate-50">Upload New Content</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">Fill in the details and upload your educational material</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          {/* Basic Info */}
          <Card>
            <CardHeader className="pb-3 px-4 sm:px-6">
              <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-300">Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 px-4 sm:px-6">
              <div className="space-y-1.5">
                <Label htmlFor="title">Title <span className="text-red-500">*</span></Label>
                <Input id="title" placeholder="e.g. Introduction to Algebra" {...register('title')}
                  className={errors.title ? 'border-red-400' : ''} />
                {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label>Subject <span className="text-red-500">*</span></Label>
                <Controller name="subject" control={control} render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger className={errors.subject ? 'border-red-400' : ''}>
                      <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                      {SUBJECTS.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                )} />
                {errors.subject && <p className="text-xs text-red-500">{errors.subject.message}</p>}
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Brief description…" rows={3} {...register('description')} />
                {errors.description && <p className="text-xs text-red-500">{errors.description.message}</p>}
              </div>
            </CardContent>
          </Card>

          {/* File Upload */}
          <Card>
            <CardHeader className="pb-3 px-4 sm:px-6">
              <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                File Upload <span className="text-red-500">*</span>
              </CardTitle>
              <CardDescription className="text-xs">JPG, PNG or GIF · Maximum 10 MB</CardDescription>
            </CardHeader>
            <CardContent className="px-4 sm:px-6">
              <FileDropzone value={fileData} onChange={handleFileChange} error={fileError} />
            </CardContent>
          </Card>

          {/* Scheduling */}
          <Card>
            <CardHeader className="pb-3 px-4 sm:px-6">
              <CardTitle className="text-sm font-semibold text-slate-700 dark:text-slate-300">Scheduling</CardTitle>
              <CardDescription className="text-xs">Set when this content should broadcast</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-4 sm:px-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="startTime">Start Time <span className="text-red-500">*</span></Label>
                  <Input id="startTime" type="datetime-local" {...register('startTime')}
                    className={errors.startTime ? 'border-red-400' : ''} />
                  {errors.startTime && <p className="text-xs text-red-500">{errors.startTime.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="endTime">End Time <span className="text-red-500">*</span></Label>
                  <Input id="endTime" type="datetime-local" {...register('endTime')}
                    className={errors.endTime ? 'border-red-400' : ''} />
                  {errors.endTime && <p className="text-xs text-red-500">{errors.endTime.message}</p>}
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rotationDuration">Rotation Duration (minutes)</Label>
                <Input id="rotationDuration" type="number" min={1} max={60} placeholder="10"
                  {...register('rotationDuration')} className={errors.rotationDuration ? 'border-red-400' : ''} />
                {errors.rotationDuration && <p className="text-xs text-red-500">{errors.rotationDuration.message}</p>}
                <p className="text-xs text-slate-500 dark:text-slate-400">How long each rotation cycle lasts</p>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row items-center gap-3 justify-end">
            <Button type="button" variant="outline" onClick={() => router.back()} className="w-full sm:w-auto">Cancel</Button>
            <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
              {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Uploading…</> : 'Upload Content'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

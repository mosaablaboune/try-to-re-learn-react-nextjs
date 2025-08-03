'use client'

import { useState, useCallback, useMemo } from 'react'
import Button from '@/components/Button'

interface SubmittedFormData {
    id: number
    name: string
    email: string
    message: string
    submittedAt: string
}

export default function ContactForm() {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    })
    const [errors, setErrors] = useState<Record<string, string>>({})
    const [submittedDataList, setSubmittedDataList] = useState<SubmittedFormData[]>([])
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [nextId, setNextId] = useState(1)


    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))

        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }))
        }
    }, [errors])

    const handleSubmit = useCallback((e: React.FormEvent) => {
        e.preventDefault()

        const newErrors: Record<string, string> = {}
        if (!formData.name.trim()) newErrors.name = 'Name is required'
        if (!formData.email.includes('@')) newErrors.email = 'Valid email required'
        if (!formData.message.trim()) newErrors.message = 'Message is required'

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setIsSubmitting(true)

        setTimeout(() => {
            const newSubmission: SubmittedFormData = {
                id: nextId,
                ...formData,
                submittedAt: new Date().toLocaleString()
            }
            setSubmittedDataList(prev => [newSubmission, ...prev])
            setNextId(prev => prev + 1)
    
            setFormData({name: '', email: '', message: ''})
            setErrors({})
            setIsSubmitting(false)
        }, 1500)

    }, [formData, nextId])

    const handleDeleteSubmission = useCallback((id: number) => {
        setSubmittedDataList(prev => prev.filter(submission => submission.id !== id))
    }, [])

    const handleDeleteAll = useCallback(() => {
        setSubmittedDataList([])
    }, [])


    const submissionStats = useMemo(() => {
        return {
            total: submittedDataList.length, 
            uniqueEmails: new Set(submittedDataList.map(s => s.email)).size,
            avgMessageLength: submittedDataList.length > 0
            ? Math.round(submittedDataList.reduce((sum, s) => sum + s.message.length, 0) / submittedDataList.length)
            : 0
        }
    }, [submittedDataList])

    return (
<div className="widget">
      <h3>
        <span className="widget-icon">📧</span>
        Contact Form
        <span className="pattern-badge">Forms</span>
      </h3>
      <p className="text-sm mb-4" style={{ color: 'var(--muted-foreground)' }}>
        Controlled components with validation and multiple data persistence
      </p>
      
      {/* Side-by-side layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left side - Form */}
        <div>
          <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--muted-foreground)' }}>
            📝 Submit Message
          </h4>
          
          {isSubmitting && (
            <div className="mb-4 p-3 rounded text-center" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
              <div className="status-loading">📤 Sending...</div>
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className="input"
                disabled={isSubmitting}
              />
              {errors.name && <div className="error">{errors.name}</div>}
            </div>
            
            <div className="mb-4">
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your email"
                className="input"
                disabled={isSubmitting}
              />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>
            
            <div className="mb-4">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your message"
                className="textarea"
                disabled={isSubmitting}
              />
              {errors.message && <div className="error">{errors.message}</div>}
            </div>
            
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </form>
        </div>
        
        {/* Right side - Submitted Data Display */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-lg font-bold" style={{ color: 'var(--foreground)' }}>
              📋 Message History
            </h4>
            {submittedDataList.length > 0 && (
              <Button 
                variant="destructive" 
                onClick={handleDeleteAll}
                style={{ 
                  fontSize: '12px', 
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontWeight: '500'
                }}
              >
                🗑️ Clear All
              </Button>
            )}
          </div>
          
          {/* Modern Statistics Cards */}
          {submittedDataList.length > 0 && (
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="text-center p-3 rounded-xl" style={{ 
                background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
                border: '1px solid rgba(59, 130, 246, 0.2)'
              }}>
                <div className="text-2xl font-bold" style={{ color: 'var(--primary)' }}>
                  {submissionStats.total}
                </div>
                <div className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                  Total Messages
                </div>
              </div>
              <div className="text-center p-3 rounded-xl" style={{ 
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.05) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.2)'
              }}>
                <div className="text-2xl font-bold" style={{ color: '#10b981' }}>
                  {submissionStats.uniqueEmails}
                </div>
                <div className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                  Unique Senders
                </div>
              </div>
              <div className="text-center p-3 rounded-xl" style={{ 
                background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.05) 100%)',
                border: '1px solid rgba(245, 158, 11, 0.2)'
              }}>
                <div className="text-2xl font-bold" style={{ color: '#f59e0b' }}>
                  {submissionStats.avgMessageLength}
                </div>
                <div className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                  Avg Length
                </div>
              </div>
            </div>
          )}
          
          {submittedDataList.length > 0 ? (
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2" style={{
              scrollbarWidth: 'thin',
              scrollbarColor: 'var(--muted-foreground) transparent'
            }}>
              {submittedDataList.map((submission, index) => (
                <div 
                  key={submission.id} 
                  className="group relative p-4 rounded-2xl transition-all duration-300 hover:scale-[1.02]" 
                  style={{ 
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                  }}
                >
                  {/* Modern message header with gradient badge */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-2">
                      <div 
                        className="px-3 py-1 rounded-full text-xs font-bold"
                        style={{ 
                          background: index === 0 
                            ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                            : 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                          color: 'white',
                          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                        }}
                      >
                        #{submission.id}
                      </div>
                      {index === 0 && (
                        <div 
                          className="px-2 py-1 rounded-full text-xs font-medium"
                          style={{ 
                            background: 'rgba(34, 197, 94, 0.1)',
                            color: '#22c55e',
                            border: '1px solid rgba(34, 197, 94, 0.2)'
                          }}
                        >
                          ✨ Latest
                        </div>
                      )}
                    </div>
                    <Button 
                      variant="destructive" 
                      onClick={() => handleDeleteSubmission(submission.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      style={{ 
                        fontSize: '11px', 
                        padding: '4px 8px',
                        borderRadius: '8px',
                        background: 'rgba(239, 68, 68, 0.1)',
                        border: '1px solid rgba(239, 68, 68, 0.2)',
                        color: '#ef4444'
                      }}
                    >
                      ✕
                    </Button>
                  </div>
                  
                  {/* Enhanced submission data with better typography */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold" style={{ color: 'var(--primary)' }}>
                          👤 SENDER
                        </span>
                      </div>
                      <div 
                        className="text-sm font-medium px-3 py-2 rounded-lg"
                        style={{ 
                          background: 'var(--muted)',
                          color: 'var(--foreground)'
                        }}
                      >
                        {submission.name}
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold" style={{ color: 'var(--primary)' }}>
                          📧 EMAIL
                        </span>
                      </div>
                      <div 
                        className="text-sm font-mono px-3 py-2 rounded-lg"
                        style={{ 
                          background: 'var(--muted)',
                          color: 'var(--foreground)',
                          fontSize: '12px'
                        }}
                      >
                        {submission.email}
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold" style={{ color: 'var(--primary)' }}>
                          💬 MESSAGE
                        </span>
                        <span 
                          className="text-xs px-2 py-1 rounded-full"
                          style={{ 
                            background: 'rgba(99, 102, 241, 0.1)',
                            color: '#6366f1'
                          }}
                        >
                          {submission.message.length} chars
                        </span>
                      </div>
                      <div 
                        className="text-sm leading-relaxed px-3 py-2 rounded-lg"
                        style={{ 
                          background: 'var(--muted)',
                          color: 'var(--foreground)',
                          lineHeight: '1.5'
                        }}
                      >
                        {submission.message}
                      </div>
                    </div>
                    
                    {/* Modern timestamp with icon */}
                    <div 
                      className="flex items-center gap-2 pt-3 mt-3"
                      style={{ 
                        borderTop: '1px solid var(--border)'
                      }}
                    >
                      <span className="text-xs">🕒</span>
                      <span className="text-xs font-medium" style={{ color: 'var(--muted-foreground)' }}>
                        {submission.submittedAt}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 rounded-2xl" style={{ 
              background: 'linear-gradient(135deg, var(--muted) 0%, rgba(255,255,255,0.1) 100%)',
              border: '2px dashed var(--border)'
            }}>
              {/* Modern empty state */}
              <div className="mb-4">
                <div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                  style={{ 
                    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
                    border: '2px solid rgba(99, 102, 241, 0.2)'
                  }}
                >
                  <span className="text-2xl">📭</span>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--foreground)' }}>
                No Messages Yet
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted-foreground)' }}>
                Submit your first message using the form<br />
                to see it beautifully displayed here!
              </p>
              <div 
                className="inline-block mt-4 px-4 py-2 rounded-full text-xs font-medium"
                style={{ 
                  background: 'rgba(99, 102, 241, 0.1)',
                  color: '#6366f1',
                  border: '1px solid rgba(99, 102, 241, 0.2)'
                }}
              >
                ✨ Ready for your first message
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
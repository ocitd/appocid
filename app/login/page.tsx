import { LoginForm } from '@/components/forms/login-form'
import React from 'react'

export default function page() {
  return (
    <div className='flex min-h-svh items-center justify-center p-6 md:p-10'>
        <div className="w-full max-w-sm">
            <LoginForm />
        </div>
    </div>
  )
}

'use client'

import { Button } from '@/components/ui/button'

interface OrderButtonProps {
  dishName?: string
  className?: string
  size?: 'default' | 'sm' | 'lg' | 'icon'
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link'
  children?: React.ReactNode
}

export function OrderButton({ 
  dishName, 
  className, 
  size = 'lg', 
  variant = 'default',
  children = 'Order Online'
}: OrderButtonProps) {
  return (
    <Button 
      size={size}
      variant={variant}
      className={className}
      onClick={() => window.location.href = 'https://shiny-kelpie-5edfe1.netlify.app/'}
      aria-label={dishName ? `Order ${dishName} online` : 'Order online from Sharetea'}
    >
      {children}
    </Button>
  )
}
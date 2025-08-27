'use client'

import { useState } from 'react'
import Button from '../components/Button'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [count, setCount] = useState(0)

  const handleAsyncAction = async () => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLoading(false)
    setCount(prev => prev + 1)
  }

  const PlusIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  )

  const ArrowIcon = () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
    </svg>
  )

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">React Button Component</h1>
          <p className="text-lg text-gray-600">A customizable button component with multiple variants and states</p>
        </div>

        <div className="space-y-12">
          {/* Variants */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Button Variants</h2>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
          </div>

          {/* Sizes */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Button Sizes</h2>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button size="xl">Extra Large</Button>
            </div>
          </div>

          {/* States */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Button States</h2>
            <div className="flex flex-wrap gap-4">
              <Button>Normal</Button>
              <Button disabled>Disabled</Button>
              <Button loading={loading} onClick={handleAsyncAction}>
                {loading ? 'Loading...' : 'Click to Load'}
              </Button>
            </div>
          </div>

          {/* With Icons */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Buttons with Icons</h2>
            <div className="flex flex-wrap gap-4">
              <Button leftIcon={<PlusIcon />}>Add Item</Button>
              <Button rightIcon={<ArrowIcon />} variant="outline">Continue</Button>
              <Button 
                leftIcon={<PlusIcon />} 
                rightIcon={<ArrowIcon />}
                variant="secondary"
              >
                Add & Continue
              </Button>
            </div>
          </div>

          {/* Interactive Example */}
          <div className="bg-white p-8 rounded-xl shadow-sm">
            <h2 className="text-2xl font-semibold mb-6">Interactive Example</h2>
            <div className="flex items-center gap-4">
              <Button 
                variant="primary" 
                onClick={() => setCount(prev => prev + 1)}
                leftIcon={<PlusIcon />}
              >
                Increment
              </Button>
              <span className="text-xl font-semibold">Count: {count}</span>
              <Button 
                variant="outline" 
                onClick={() => setCount(0)}
              >
                Reset
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

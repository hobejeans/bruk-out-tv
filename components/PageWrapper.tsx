import type React from "react"
interface PageWrapperProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
}

const PageWrapper = ({ children, title, subtitle }: PageWrapperProps) => {
  return (
    <div className="min-h-screen">
      {title && (
        <div className="bg-gradient-to-r from-gray-900 to-gray-800 py-12">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
            {subtitle && <p className="text-xl text-gray-300 max-w-2xl mx-auto">{subtitle}</p>}
          </div>
        </div>
      )}
      <div className="container mx-auto px-4 py-8">{children}</div>
    </div>
  )
}

export default PageWrapper

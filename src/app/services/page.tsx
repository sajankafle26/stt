import { SERVICES } from '@/constants'
import React from 'react'

function Page() {
  return (
    <section id="services" className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-4xl font-extrabold text-gray-900">
            Our Services
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            We provide high-quality solutions tailored to your business needs.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-2xl p-8 border border-gray-100
                         shadow-sm hover:shadow-xl transition-all duration-300
                         hover:-translate-y-1"
            >
              {/* Optional Icon Placeholder */}
              <div className="mb-5 flex items-center justify-center h-12 w-12 rounded-xl 
                              bg-indigo-50 text-indigo-600 font-bold text-xl">
                {service.icon || service.title.charAt(0)}
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-3
                             group-hover:text-indigo-600 transition">
                {service.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Page
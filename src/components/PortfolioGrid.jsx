import React from 'react'

const SPANS = ['col-span-2 row-span-2 md:col-span-4', 'col-span-1 row-span-2 md:col-span-2', 'col-span-1 row-span-2 md:col-span-2', 'col-span-2 row-span-2 md:col-span-4']

/**
 * Asymmetric project grid with a gradient placeholder standing in for photography.
 * <PortfolioGrid items={[{category:'Fintech', title:'Vaultline Dashboard', gradient:'radial-gradient(circle at 30% 20%,#e63946,#111111 75%)'}]} />
 */
export default function PortfolioGrid({ items = [] }) {
  return (
    <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-6">
      {items.map((item, i) => (
        <div key={item.title} className={`group relative isolate overflow-hidden rounded-lg ${SPANS[i % SPANS.length]}`}>
          <div className="absolute inset-0 transition-transform duration-700 ease-glass group-hover:scale-105" style={{ background: item.gradient }} />
          <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: 'linear-gradient(0deg, rgba(10,6,7,.82) 0%, rgba(10,6,7,.05) 55%)' }}>
            <span className="text-[0.68rem] font-bold uppercase tracking-widest text-crimson-bright">{item.category}</span>
            <span className="mt-1 font-display text-[1.05rem] font-bold text-white">{item.title}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

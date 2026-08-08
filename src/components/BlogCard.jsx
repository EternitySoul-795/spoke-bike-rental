import React from 'react'

/** <BlogCard tag="Design Systems" title="..." excerpt="..." author="Priya Shah" readTime="6 min read" cover="linear-gradient(150deg,#e63946,#a81f2c 65%,#111111)" /> */
export default function BlogCard({ tag, title, excerpt, author, readTime, cover }) {
  return (
    <article className="glass overflow-hidden rounded-lg">
      <div className="relative h-[170px]" style={{ background: cover }}>
        <span className="absolute left-3.5 top-3.5 rounded-full bg-white/85 px-3 py-1.5 text-[0.68rem] font-bold uppercase tracking-wide text-crimson-deep backdrop-blur-md">
          {tag}
        </span>
      </div>
      <div className="flex flex-col gap-2.5 p-6">
        <h3 className="text-[1.05rem] leading-snug">{title}</h3>
        <p className="text-[0.86rem] leading-relaxed text-ontext-soft">{excerpt}</p>
        <div className="mt-2 flex items-center gap-2.5 text-[0.76rem] text-ontext-mute">
          <span className="h-6 w-6 rounded-full bg-gradient-to-br from-crimson to-ink" />
          {author} · {readTime}
        </div>
      </div>
    </article>
  )
}

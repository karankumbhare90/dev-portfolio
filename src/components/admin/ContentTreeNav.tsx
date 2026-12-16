'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  ChevronDown,
  ChevronRight,
  FileText,
  FolderKanban,
  Globe,
  GripVertical,
  Home,
  Navigation,
  Plus,
  Settings,
  BookOpen,
  PanelBottom,
} from 'lucide-react'

interface TreeDoc {
  id: string | number
  title?: string | null
  slug?: string | null
}

const rowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  width: '100%',
}

const toggleBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '20px',
  height: '24px',
  padding: 0,
  border: 'none',
  background: 'transparent',
  color: 'var(--theme-elevation-500)',
  cursor: 'pointer',
  flexShrink: 0,
}

const addBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '22px',
  height: '22px',
  borderRadius: '4px',
  color: 'var(--theme-elevation-500)',
  textDecoration: 'none',
  flexShrink: 0,
}

export function ContentTreeNav() {
  const pathname = usePathname()
  const [homeOpen, setHomeOpen] = useState(true)
  const [projectsOpen, setProjectsOpen] = useState(true)
  const [blogsOpen, setBlogsOpen] = useState(true)
  const [configOpen, setConfigOpen] = useState(true)
  const [sortOrder, setSortOrder] = useState<'title' | 'newest'>('title')

  const [projects, setProjects] = useState<TreeDoc[]>([])
  const [blogs, setBlogs] = useState<TreeDoc[]>([])
  const [pages, setPages] = useState<TreeDoc[]>([])
  const [dragState, setDragState] = useState<{
    collection: 'projects' | 'blog-posts' | 'pages'
    index: number
  } | null>(null)

  const handleReorder = async (
    collection: 'projects' | 'blog-posts' | 'pages',
    list: TreeDoc[],
    setList: React.Dispatch<React.SetStateAction<TreeDoc[]>>,
    fromIndex: number,
    toIndex: number,
  ) => {
    if (fromIndex === toIndex) return
    const next = [...list]
    const [moved] = next.splice(fromIndex, 1)
    next.splice(toIndex, 0, moved)
    setList(next)
    try {
      await Promise.all(
        next.map((item, idx) =>
          fetch(`/api/${collection}/${item.id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ sortOrder: idx }),
          }),
        ),
      )
    } catch {
      // Ignore network errors
    }
  }

  useEffect(() => {
    let active = true
    async function load() {
      try {
        const [pRes, bRes, pgRes] = await Promise.all([
          fetch(`/api/projects?limit=50&depth=0&sort=${sortOrder === 'newest' ? '-createdAt' : 'sortOrder,title'}`).then((r) => (r.ok ? r.json() : null)),
          fetch(`/api/blog-posts?limit=50&depth=0&sort=${sortOrder === 'newest' ? '-publishedDate' : 'sortOrder,title'}`).then((r) =>
            r.ok ? r.json() : null,
          ),
          fetch(`/api/pages?limit=50&depth=0&sort=${sortOrder === 'newest' ? '-createdAt' : 'sortOrder,title'}`).then((r) => (r.ok ? r.json() : null)),
        ])
        if (!active) return
        if (Array.isArray(pRes?.docs)) setProjects(pRes.docs)
        if (Array.isArray(bRes?.docs)) setBlogs(bRes.docs)
        if (Array.isArray(pgRes?.docs)) setPages(pgRes.docs)
      } catch {
        // Ignore fetch errors in nav
      }
    }
    load()
    return () => {
      active = false
    }
  }, [pathname, sortOrder])

  const getLinkStyle = (href: string): React.CSSProperties => {
    const active = pathname === href
    return {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      flex: 1,
      minWidth: 0,
      padding: '5px 8px',
      borderRadius: '4px',
      fontSize: '13px',
      lineHeight: '18px',
      textDecoration: 'none',
      color: active ? 'var(--theme-text)' : 'var(--theme-elevation-700)',
      backgroundColor: active ? 'var(--theme-elevation-150)' : 'transparent',
      fontWeight: active ? 600 : 400,
    }
  }

  const branchStyle: React.CSSProperties = {
    marginLeft: '10px',
    marginTop: '2px',
    paddingLeft: '10px',
    borderLeft: '1px solid var(--theme-elevation-150)',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  }

  const labelTextStyle: React.CSSProperties = {
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  }

  return (
    <div
      style={{
        width: '100%',
        marginBottom: '16px',
        paddingBottom: '12px',
        borderBottom: '1px solid var(--theme-elevation-150)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '6px',
          padding: '0 8px',
          fontSize: '11px',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: 'var(--theme-elevation-500)',
        }}
      >
        <span>Content Tree</span>
        <button
          type="button"
          onClick={() => setSortOrder((prev) => (prev === 'title' ? 'newest' : 'title'))}
          title="Toggle child pages sort order"
          style={{
            border: '1px solid var(--theme-elevation-200)',
            borderRadius: '4px',
            background: 'transparent',
            color: 'var(--theme-elevation-600)',
            fontSize: '10px',
            padding: '1px 6px',
            cursor: 'pointer',
          }}
        >
          {sortOrder === 'title' ? 'A–Z' : 'Newest'}
        </button>
      </div>

      {/* Home */}
      <div>
        <div style={rowStyle}>
          <button
            type="button"
            onClick={() => setHomeOpen((v) => !v)}
            aria-label="Toggle Home"
            style={toggleBtnStyle}
          >
            {homeOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
          <Link href="/admin/globals/home-page" style={getLinkStyle('/admin/globals/home-page')}>
            <Home size={14} style={{ flexShrink: 0 }} />
            <span style={labelTextStyle}>Home</span>
          </Link>
          <Link
            href="/admin/collections/pages/create"
            title="Create Page"
            style={addBtnStyle}
          >
            <Plus size={13} />
          </Link>
        </div>

        {homeOpen && (
          <div style={branchStyle}>
            {/* Project Listing Page */}
            <div>
              <div style={rowStyle}>
                <button
                  type="button"
                  onClick={() => setProjectsOpen((v) => !v)}
                  aria-label="Toggle Projects"
                  style={toggleBtnStyle}
                >
                  {projectsOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                <Link
                  href="/admin/globals/project-listing-page"
                  style={getLinkStyle('/admin/globals/project-listing-page')}
                >
                  <FolderKanban size={13} style={{ flexShrink: 0 }} />
                  <span style={labelTextStyle}>Projects</span>
                </Link>
                <Link
                  href="/admin/collections/projects/create"
                  title="Create Project"
                  style={addBtnStyle}
                >
                  <Plus size={13} />
                </Link>
              </div>
              {projectsOpen && projects.length > 0 && (
                <div style={{ ...branchStyle, marginLeft: '14px' }}>
                  {projects.map((p, idx) => {
                    const href = `/admin/collections/projects/${p.id}`
                    return (
                      <div
                        key={p.id}
                        draggable
                        onDragStart={() => setDragState({ collection: 'projects', index: idx })}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragState?.collection === 'projects') {
                            handleReorder('projects', projects, setProjects, dragState.index, idx)
                          }
                          setDragState(null)
                        }}
                        style={rowStyle}
                      >
                        <GripVertical
                          size={11}
                          style={{ color: 'var(--theme-elevation-400)', cursor: 'grab', flexShrink: 0 }}
                        />
                        <Link href={href} style={getLinkStyle(href)}>
                          <FileText size={12} style={{ flexShrink: 0 }} />
                          <span style={labelTextStyle}>
                            {p.title || p.slug || `Project ${p.id}`}
                          </span>
                        </Link>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Blog Landing Page */}
            <div>
              <div style={rowStyle}>
                <button
                  type="button"
                  onClick={() => setBlogsOpen((v) => !v)}
                  aria-label="Toggle Blogs"
                  style={toggleBtnStyle}
                >
                  {blogsOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                </button>
                <Link
                  href="/admin/globals/blog-landing-page"
                  style={getLinkStyle('/admin/globals/blog-landing-page')}
                >
                  <BookOpen size={13} style={{ flexShrink: 0 }} />
                  <span style={labelTextStyle}>Blogs</span>
                </Link>
                <Link
                  href="/admin/collections/blog-posts/create"
                  title="Create Blog Post"
                  style={addBtnStyle}
                >
                  <Plus size={13} />
                </Link>
              </div>
              {blogsOpen && blogs.length > 0 && (
                <div style={{ ...branchStyle, marginLeft: '14px' }}>
                  {blogs.map((b, idx) => {
                    const href = `/admin/collections/blog-posts/${b.id}`
                    return (
                      <div
                        key={b.id}
                        draggable
                        onDragStart={() => setDragState({ collection: 'blog-posts', index: idx })}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => {
                          if (dragState?.collection === 'blog-posts') {
                            handleReorder('blog-posts', blogs, setBlogs, dragState.index, idx)
                          }
                          setDragState(null)
                        }}
                        style={rowStyle}
                      >
                        <GripVertical
                          size={11}
                          style={{ color: 'var(--theme-elevation-400)', cursor: 'grab', flexShrink: 0 }}
                        />
                        <Link href={href} style={getLinkStyle(href)}>
                          <FileText size={12} style={{ flexShrink: 0 }} />
                          <span style={labelTextStyle}>{b.title || b.slug || `Post ${b.id}`}</span>
                        </Link>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Resume Page */}
            <div style={{ paddingLeft: '20px' }}>
              <Link href="/admin/globals/resume" style={getLinkStyle('/admin/globals/resume')}>
                <FileText size={13} style={{ flexShrink: 0 }} />
                <span style={labelTextStyle}>Resume</span>
              </Link>
            </div>

            {/* Custom Pages */}
            {pages.map((pg) => {
              const href = `/admin/collections/pages/${pg.id}`
              return (
                <div key={pg.id} style={{ paddingLeft: '20px' }}>
                  <Link href={href} style={getLinkStyle(href)}>
                    <FileText size={13} style={{ flexShrink: 0 }} />
                    <span style={labelTextStyle}>{pg.title || pg.slug || `Page ${pg.id}`}</span>
                  </Link>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Website Configuration */}
      <div style={{ marginTop: '8px' }}>
        <div style={rowStyle}>
          <button
            type="button"
            onClick={() => setConfigOpen((v) => !v)}
            aria-label="Toggle Website Configuration"
            style={toggleBtnStyle}
          >
            {configOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </button>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '5px 8px',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--theme-text)',
            }}
          >
            <Settings size={14} style={{ flexShrink: 0 }} />
            <span>Website Configuration</span>
          </span>
        </div>

        {configOpen && (
          <div style={branchStyle}>
            <Link
              href="/admin/globals/global-settings"
              style={getLinkStyle('/admin/globals/global-settings')}
            >
              <Globe size={13} style={{ flexShrink: 0 }} />
              <span style={labelTextStyle}>Global Settings</span>
            </Link>
            <Link
              href="/admin/globals/navigation"
              style={getLinkStyle('/admin/globals/navigation')}
            >
              <Navigation size={13} style={{ flexShrink: 0 }} />
              <span style={labelTextStyle}>Navigation</span>
            </Link>
            <Link href="/admin/globals/footer" style={getLinkStyle('/admin/globals/footer')}>
              <PanelBottom size={13} style={{ flexShrink: 0 }} />
              <span style={labelTextStyle}>Footer</span>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}






import { useEffect, useRef, useState } from 'react'
import Tanke3D from './components/Tanke3D'
import './App.css'

type Project = {
  id: number
  name: string
  category: string
  updated: string
}

type MediaClip = {
  id: number
  name: string
  type: 'video' | 'audio' | 'image'
  url: string
  file: File
  duration: number
}

const navigation = [
  { name: 'Home', icon: '⌂', group: 'WORKSPACE' },
  { name: 'My Projects', icon: '▤', group: 'WORKSPACE' },
  { name: 'Video Editor', icon: '▶', group: 'CREATE' },
  { name: 'Photo Editor', icon: '▧', group: 'CREATE' },
  { name: 'Templates', icon: '▦', group: 'CREATE' },
  { name: 'Settings', icon: '⚙', group: 'OTHER' },
]

const templates = [
  { name: 'Cinematic Intro', category: 'VIDEO', icon: '▶', style: 'cinema' },
  { name: 'Social Media Reel', category: 'VIDEO', icon: '▣', style: 'reel' },
  { name: 'Music Video', category: 'VIDEO', icon: '♫', style: 'music' },
  { name: 'YouTube Thumbnail', category: 'PHOTO', icon: '▧', style: 'thumbnail' },
]

function App() {
  const [activePage, setActivePage] = useState('Home')
  const [search, setSearch] = useState('')

  const [projects, setProjects] = useState<Project[]>([
    { id: 1, name: 'My First Video', category: 'Video Project', updated: 'Recently edited' },
    { id: 2, name: 'Music Visualizer', category: 'Video Project', updated: 'Yesterday' },
    { id: 3, name: 'Social Media Artwork', category: 'Photo Project', updated: '2 days ago' },
  ])

  const createProject = () => {
    const name = window.prompt('Enter your project name:')
    if (!name?.trim()) return

    setProjects(previous => [
      {
        id: Date.now(),
        name: name.trim(),
        category: 'New Project',
        updated: 'Just created',
      },
      ...previous,
    ])

    setActivePage('My Projects')
  }

  const openTemplate = (name: string) => {
    setProjects(previous => [
      {
        id: Date.now(),
        name,
        category: 'Template Project',
        updated: 'Just created',
      },
      ...previous,
    ])

    setActivePage('My Projects')
  }

  const filteredProjects = projects.filter(project =>
    project.name.toLowerCase().includes(search.toLowerCase()),
  )

  const goTo = (page: string) => setActivePage(page)

  return (
    <div className="tanke-app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-symbol">T</div>
          <div className="brand-copy">
            <strong>TANKE</strong>
            <span>CREATIVE OS</span>
          </div>
        </div>

        <div className="sidebar-scroll">
          <div className="nav-group">
            <span className="nav-heading">WORKSPACE</span>

            {navigation.filter(item => item.group === 'WORKSPACE').map(item => (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? 'active' : ''}`}
                onClick={() => goTo(item.name)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.name}</span>

                {item.name === 'My Projects' && (
                  <small className="nav-count">{projects.length}</small>
                )}
              </button>
            ))}
          </div>

          <div className="nav-group">
            <span className="nav-heading">CREATE SOMETHING</span>

            {navigation.filter(item => item.group === 'CREATE').map(item => (
              <button
                key={item.name}
                className={`nav-item ${activePage === item.name ? 'active' : ''}`}
                onClick={() => goTo(item.name)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>

          <div className="nav-group">
            <span className="nav-heading">PREFERENCES</span>

            <button
              className={`nav-item ${activePage === 'Settings' ? 'active' : ''}`}
              onClick={() => goTo('Settings')}
            >
              <span className="nav-icon">⚙</span>
              <span>Settings</span>
            </button>
          </div>
        </div>

        <div className="sidebar-bottom">
          <div className="sidebar-promo">
            <div className="promo-star">✦</div>
            <span>YOUR CREATIVE JOURNEY</span>
            <p>Ideas deserve to become something extraordinary.</p>
          </div>

          <div className="profile">
            <div className="profile-avatar">T</div>

            <div className="profile-info">
              <strong>TANKE Creator</strong>
              <span>Personal workspace</span>
            </div>

            <span className="profile-menu">···</span>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            <span>YOUR STUDIO</span>
            <span className="breadcrumb-divider">/</span>
            <strong>{activePage}</strong>
          </div>

          <div className="topbar-actions">
            <div className="online-status">
              <span className="online-dot" />
              Studio ready
            </div>

            <button className="top-create" onClick={createProject}>
              <span>＋</span> New project
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          {activePage === 'Home' && (
            <>
              <section className="hero">
                <div className="hero-background-word">TANKE</div>

                <div className="hero-content">
                  <div className="hero-label">
                    <span className="hero-label-line" />
                    THE CREATOR'S SPACE
                  </div>

                  <h1>
                    Your ideas.
                    <br />
                    <span>Your universe.</span>
                  </h1>

                  <p>
                    A place where imagination takes shape.
                    Create videos, transform images and build
                    stories that deserve to be seen.
                  </p>

                  <div className="hero-actions">
                    <button className="hero-primary" onClick={createProject}>
                      Start creating <span>↗</span>
                    </button>

                    <button
                      className="hero-secondary"
                      onClick={() => goTo('Templates')}
                    >
                      Explore templates
                    </button>
                  </div>

                  <div className="hero-footnote">
                    <span>IMAGINE IT.</span>
                    <span>TANKE IT.</span>
                  </div>
                </div>

                <div className="hero-art">
                  <div className="hero-orbit orbit-one" />
                  <div className="hero-orbit orbit-two" />
                  <div className="hero-light" />
                  <Tanke3D />

                  <div className="hero-art-caption">
                    <span>01 / YOUR CREATIVE UNIVERSE</span>
                    <span>EST. TANKE</span>
                  </div>
                </div>
              </section>

              <section className="create-section">
                <div className="section-title">
                  <div>
                    <span className="section-kicker">MAKE SOMETHING</span>
                    <h2>Where do we begin?</h2>
                  </div>

                  <span className="section-index">01 — CREATE</span>
                </div>

                <div className="create-grid">
                  <button
                    className="create-tile video-tile"
                    onClick={() => goTo('Video Editor')}
                  >
                    <div className="tile-top">
                      <span className="tile-icon">▶</span>
                      <span className="tile-arrow">↗</span>
                    </div>

                    <div>
                      <span className="tile-kicker">MOVING STORIES</span>
                      <h3>Video studio</h3>
                      <p>Bring your footage to life.</p>
                    </div>
                  </button>

                  <button
                    className="create-tile photo-tile"
                    onClick={() => goTo('Photo Editor')}
                  >
                    <div className="tile-top">
                      <span className="tile-icon">▧</span>
                      <span className="tile-arrow">↗</span>
                    </div>

                    <div>
                      <span className="tile-kicker">VISUAL EXPRESSION</span>
                      <h3>Photo studio</h3>
                      <p>Make every image count.</p>
                    </div>
                  </button>

                  <button
                    className="create-tile template-tile"
                    onClick={() => goTo('Templates')}
                  >
                    <div className="tile-top">
                      <span className="tile-icon">▦</span>
                      <span className="tile-arrow">↗</span>
                    </div>

                    <div>
                      <span className="tile-kicker">START WITH INSPIRATION</span>
                      <h3>Template library</h3>
                      <p>Discover your next starting point.</p>
                    </div>
                  </button>
                </div>
              </section>

              <section className="projects-section">
                <div className="section-title">
                  <div>
                    <span className="section-kicker">YOUR WORK</span>
                    <h2>Recent creations</h2>
                  </div>

                  <button
                    className="text-link"
                    onClick={() => goTo('My Projects')}
                  >
                    All projects <span>↗</span>
                  </button>
                </div>

                <ProjectsList
                  projects={filteredProjects}
                  search={search}
                  setSearch={setSearch}
                />
              </section>

              <section className="templates-section">
                <div className="section-title">
                  <div>
                    <span className="section-kicker">FIND YOUR STARTING POINT</span>
                    <h2>Curated for creators</h2>
                  </div>

                  <button
                    className="text-link"
                    onClick={() => goTo('Templates')}
                  >
                    Browse library <span>↗</span>
                  </button>
                </div>

                <TemplateGallery
                  templates={templates}
                  openTemplate={openTemplate}
                />
              </section>
            </>
          )}

          {activePage === 'My Projects' && (
            <section className="page-section">
              <div className="page-intro">
                <span className="section-kicker">YOUR CREATIVE ARCHIVE</span>
                <h1>
                  All your work.
                  <br />
                  <span>One workspace.</span>
                </h1>
                <p>Every idea, draft and creation in one place.</p>
              </div>

              <ProjectsList
                projects={filteredProjects}
                search={search}
                setSearch={setSearch}
              />
            </section>
          )}

          {activePage === 'Templates' && (
            <section className="page-section">
              <div className="page-intro">
                <span className="section-kicker">THE TEMPLATE COLLECTION</span>
                <h1>
                  Start with an idea.
                  <br />
                  <span>Make it yours.</span>
                </h1>
                <p>Choose a starting point for your next creation.</p>
              </div>

              <TemplateGallery
                templates={templates}
                openTemplate={openTemplate}
              />
            </section>
          )}

          {activePage === 'Video Editor' && <VideoEditor />}

          {activePage === 'Photo Editor' && (
            <ComingSoon
              title="Photo studio"
              description="A creative workspace for transforming images and building visual designs."
              icon="▧"
            />
          )}

          {activePage === 'Settings' && (
            <ComingSoon
              title="Your preferences"
              description="Your workspace settings and personal preferences will live here."
              icon="⚙"
            />
          )}
        </div>

        <footer className="studio-footer">
          <span>TANKE © 2026</span>
          <span>TURNING YOUR IMAGINATION INTO A STORY.</span>
          <span>CREATED FOR CREATORS.</span>
        </footer>
      </main>
    </div>
  )
}

/* =========================================
   VIDEO EDITOR
========================================= */

function VideoEditor() {
  const [clips, setClips] = useState<MediaClip[]>([])
  const [selectedClip, setSelectedClip] = useState<number | null>(null)
  const [activeTool, setActiveTool] = useState('Media')
  const [projectName, setProjectName] = useState('Untitled video')
  const [message, setMessage] = useState('Import media to begin editing.')

  const fileInput = useRef<HTMLInputElement>(null)
  const objectUrls = useRef<string[]>([])

  const selected = clips.find(clip => clip.id === selectedClip)

  // Keep imported media URLs valid while the editor is open.
  // Revoke them only when the editor is unmounted.
  useEffect(() => {
    return () => {
      objectUrls.current.forEach(url => URL.revokeObjectURL(url))
      objectUrls.current = []
    }
  }, [])

  const importFiles = (files: FileList | null) => {
    if (!files?.length) return

    const imported: MediaClip[] = Array.from(files)
      .filter(file =>
        file.type.startsWith('video/') ||
        file.type.startsWith('audio/') ||
        file.type.startsWith('image/'),
      )
      .map(file => {
        const type: MediaClip['type'] = file.type.startsWith('video/')
          ? 'video'
          : file.type.startsWith('audio/')
            ? 'audio'
            : 'image'

        const url = URL.createObjectURL(file)
        objectUrls.current.push(url)

        return {
          id: Date.now() + Math.random(),
          name: file.name,
          type,
          url,
          file,
          duration: 0,
        }
      })

    if (imported.length === 0) {
      setMessage('Please choose a video, audio or image file.')
      return
    }

    setClips(previous => [...previous, ...imported])
    setSelectedClip(imported[0].id)
    setMessage(`${imported.length} file(s) added to your media library.`)
  }

  const removeClip = (id: number) => {
    const clip = clips.find(item => item.id === id)
    if (!clip) return

    URL.revokeObjectURL(clip.url)
    objectUrls.current = objectUrls.current.filter(url => url !== clip.url)

    setClips(previous => previous.filter(item => item.id !== id))

    if (selectedClip === id) {
      setSelectedClip(null)
    }

    setMessage('Media removed from your project.')
  }

  const moveClip = (id: number, direction: -1 | 1) => {
    setClips(previous => {
      const index = previous.findIndex(clip => clip.id === id)
      const nextIndex = index + direction

      if (index < 0 || nextIndex < 0 || nextIndex >= previous.length) {
        return previous
      }

      const updated = [...previous]
      ;[updated[index], updated[nextIndex]] = [updated[nextIndex], updated[index]]

      return updated
    })
  }

  const formatDuration = (seconds: number) => {
    if (!seconds || !Number.isFinite(seconds)) return '00:00'

    const minutes = Math.floor(seconds / 60)
    const remaining = Math.floor(seconds % 60)

    return `${String(minutes).padStart(2, '0')}:${String(remaining).padStart(2, '0')}`
  }

  const updateDuration = (id: number, duration: number) => {
    setClips(previous =>
      previous.map(clip =>
        clip.id === id ? { ...clip, duration } : clip,
      ),
    )
  }

  return (
    <section className="video-editor">
      <header className="editor-header">
        <div>
          <span className="section-kicker">TANKE CREATIVE STUDIO</span>

          <input
            className="editor-project-name"
            value={projectName}
            onChange={event => setProjectName(event.target.value)}
            aria-label="Project name"
          />
        </div>

        <div className="editor-header-actions">
          <span className="editor-save-status">● Local editing session</span>

          <button
            className="editor-export-button"
            onClick={() =>
              setMessage('Video export is not available yet. It will be added in a later stage.')
            }
          >
            Export video
          </button>
        </div>
      </header>

      <div className="editor-workspace">
        {/* LEFT: MEDIA LIBRARY */}

        <aside className="editor-media-panel">
          <div className="editor-panel-heading">
            <div>
              <span className="editor-eyebrow">YOUR CONTENT</span>
              <h3>Media library</h3>
            </div>

            <span className="editor-count">{clips.length}</span>
          </div>

          <button
            className="editor-import-button"
            onClick={() => fileInput.current?.click()}
          >
            ＋ Import media
          </button>

          <input
            ref={fileInput}
            type="file"
            accept="video/*,audio/*,image/*"
            multiple
            hidden
            onChange={event => {
              importFiles(event.target.files)
              event.target.value = ''
            }}
          />

          <div className="editor-media-list">
            {clips.length === 0 ? (
              <div className="editor-empty-media">
                <span>＋</span>
                <strong>Your media appears here</strong>
                <p>Add videos, images or audio files to start creating.</p>
              </div>
            ) : (
              clips.map(clip => (
                <button
                  key={clip.id}
                  className={`editor-media-item ${selectedClip === clip.id ? 'selected' : ''}`}
                  onClick={() => setSelectedClip(clip.id)}
                >
                  <span className="editor-media-icon">
                    {clip.type === 'video'
                      ? '▶'
                      : clip.type === 'audio'
                        ? '♫'
                        : '▧'}
                  </span>

                  <span className="editor-media-name">{clip.name}</span>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* CENTRE: PREVIEW AND TIMELINE */}

        <div className="editor-main-column">
          <div className="editor-preview-panel">
            <div className="editor-preview-top">
              <span>PREVIEW WINDOW</span>
              <span>ORIGINAL MEDIA</span>
            </div>

            <div className="editor-preview-stage">
              {!selected ? (
                <div className="editor-preview-placeholder">
                  <div className="editor-preview-mark">T</div>
                  <strong>Your story starts here.</strong>
                  <p>Import media and select a clip to preview it.</p>

                  <button onClick={() => fileInput.current?.click()}>
                    Import your first file
                  </button>
                </div>
              ) : selected.type === 'video' ? (
                <video
                  key={selected.id}
                  src={selected.url}
                  controls
                  playsInline
                  onLoadedMetadata={event =>
                    updateDuration(
                      selected.id,
                      event.currentTarget.duration,
                    )
                  }
                />
              ) : selected.type === 'image' ? (
                <img src={selected.url} alt={selected.name} />
              ) : (
                <div className="editor-audio-preview">
                  <span>♫</span>
                  <strong>{selected.name}</strong>
                  <audio
                    src={selected.url}
                    controls
                    onLoadedMetadata={event =>
                      updateDuration(
                        selected.id,
                        event.currentTarget.duration,
                      )
                    }
                  />
                </div>
              )}
            </div>

            <div className="editor-preview-footer">
              <span>{selected ? selected.name : 'No clip selected'}</span>
              <span>PREVIEW</span>
            </div>
          </div>

          <div className="editor-timeline-panel">
            <div className="editor-timeline-heading">
              <div>
                <span className="editor-eyebrow">ARRANGE YOUR STORY</span>
                <h3>Timeline</h3>
              </div>

              <span className="editor-count">{clips.length} clips</span>
            </div>

            <div className="editor-ruler">
              <span>00:00</span>
              <span>00:10</span>
              <span>00:20</span>
              <span>00:30</span>
              <span>00:40</span>
            </div>

            <div className="editor-track">
              <div className="editor-track-label">MEDIA</div>

              <div className="editor-track-clips">
                {clips.length === 0 ? (
                  <span className="editor-track-empty">
                    Import media to populate your timeline
                  </span>
                ) : (
                  clips.map((clip, index) => (
                    <button
                      key={clip.id}
                      className={`editor-timeline-clip ${selectedClip === clip.id ? 'selected' : ''} ${clip.type}`}
                      onClick={() => setSelectedClip(clip.id)}
                    >
                      <span>{index + 1}. {clip.name}</span>
                      <small>{clip.type.toUpperCase()}</small>
                    </button>
                  ))
                )}
              </div>
            </div>

            <div className="editor-timeline-note">
              Select a clip to preview it. Use the arrows in clip properties to rearrange your timeline.
            </div>
          </div>
        </div>

        {/* RIGHT: PROPERTIES */}

        <aside className="editor-properties-panel">
          <span className="editor-eyebrow">EDITING TOOLS</span>
          <h3>Properties</h3>

          <div className="editor-tool-tabs">
            {['Media', 'Audio', 'Text'].map(tool => (
              <button
                key={tool}
                className={activeTool === tool ? 'active' : ''}
                onClick={() => setActiveTool(tool)}
              >
                {tool}
              </button>
            ))}
          </div>

          {activeTool === 'Media' && (
            <div className="editor-properties-content">
              <span className="editor-property-label">SELECTED CLIP</span>

              {selected ? (
                <>
                  <strong className="editor-selected-name">
                    {selected.name}
                  </strong>

                  <span className="editor-property-type">
                    {selected.type.toUpperCase()} FILE
                  </span>

                  {selected.duration > 0 && (
                    <div className="editor-property-row">
                      <span>Duration</span>
                      <strong>{formatDuration(selected.duration)}</strong>
                    </div>
                  )}

                  <div className="editor-property-row">
                    <span>File size</span>
                    <strong>
                      {(selected.file.size / (1024 * 1024)).toFixed(1)} MB
                    </strong>
                  </div>

                  <div className="editor-reorder">
                    <button onClick={() => moveClip(selected.id, -1)}>
                      ↑ Move left
                    </button>

                    <button onClick={() => moveClip(selected.id, 1)}>
                      ↓ Move right
                    </button>
                  </div>

                  <button
                    className="editor-remove-button"
                    onClick={() => removeClip(selected.id)}
                  >
                    Remove from project
                  </button>
                </>
              ) : (
                <p className="editor-property-hint">
                  Select a clip in your media library or timeline to see its details.
                </p>
              )}
            </div>
          )}

          {activeTool === 'Audio' && (
            <div className="editor-properties-content">
              <strong>Audio workspace</strong>

              <p className="editor-property-hint">
                Import an audio file using Media. Audio placement and volume controls will be added in a later editing stage.
              </p>

              <button
                className="editor-small-button"
                onClick={() => fileInput.current?.click()}
              >
                ＋ Import audio or media
              </button>
            </div>
          )}

          {activeTool === 'Text' && (
            <div className="editor-properties-content">
              <strong>Text workspace</strong>

              <p className="editor-property-hint">
                Text overlays, titles and captions will be added in a later editing stage.
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* PHONE-FOCUSED TOOLBAR */}

      <div className="editor-mobile-tools">
        {['Media', 'Audio', 'Text'].map(tool => (
          <button
            key={tool}
            className={activeTool === tool ? 'active' : ''}
            onClick={() => setActiveTool(tool)}
          >
            {tool === 'Media' ? '▣' : tool === 'Audio' ? '♫' : 'T'}
            <span>{tool}</span>
          </button>
        ))}

        <button onClick={() => fileInput.current?.click()}>
          ＋
          <span>Import</span>
        </button>
      </div>

      <div className="editor-message" role="status">
        {message}
      </div>
    </section>
  )
}

/* =========================================
   PROJECT LIST
========================================= */

function ProjectsList({
  projects,
  search,
  setSearch,
}: {
  projects: Project[]
  search: string
  setSearch: (value: string) => void
}) {
  return (
    <div className="projects-panel">
      <div className="projects-toolbar">
        <span>{projects.length} PROJECTS</span>

        <input
          className="project-search"
          placeholder="Find a project..."
          value={search}
          onChange={event => setSearch(event.target.value)}
        />
      </div>

      {projects.length === 0 ? (
        <div className="empty-projects">
          <span>✦</span>
          <strong>No creations found</strong>
          <p>Try another search or start a new project.</p>
        </div>
      ) : (
        <div className="project-list">
          {projects.map((project, index) => (
            <div className="project-row" key={project.id}>
              <div className={`project-art project-art-${index % 3}`}>
                <span>{index % 2 === 0 ? '✦' : '◈'}</span>
              </div>

              <div className="project-details">
                <strong>{project.name}</strong>
                <span>{project.category}</span>
              </div>

              <span className="project-updated">{project.updated}</span>

              <button
                className="open-project"
                onClick={() =>
                  window.alert(
                    `${project.name} will open in the editor in a future stage.`,
                  )
                }
              >
                Open ↗
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/* =========================================
   TEMPLATE GALLERY
========================================= */

function TemplateGallery({
  templates,
  openTemplate,
}: {
  templates: {
    name: string
    category: string
    icon: string
    style: string
  }[]
  openTemplate: (name: string) => void
}) {
  return (
    <div className="template-grid">
      {templates.map((template, index) => (
        <button
          className="template-card"
          key={template.name}
          onClick={() => openTemplate(template.name)}
        >
          <div className={`template-preview preview-${template.style}`}>
            <span className="preview-number">T / 0{index + 1}</span>
            <span className="preview-symbol">{template.icon}</span>
            <span className="preview-bottom">
              {template.category} COLLECTION
            </span>
          </div>

          <div className="template-info">
            <div>
              <strong>{template.name}</strong>
              <span>{template.category} TEMPLATE</span>
            </div>

            <span className="template-arrow">↗</span>
          </div>
        </button>
      ))}
    </div>
  )
}

/* =========================================
   COMING SOON PAGES
========================================= */

function ComingSoon({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon: string
}) {
  return (
    <section className="coming-soon">
      <div className="coming-icon">{icon}</div>
      <span className="section-kicker">THE NEXT CHAPTER</span>
      <h1>{title}</h1>
      <p>{description}</p>
      <div className="coming-line">IMAGINE IT. TANKE IT.</div>
      <span className="coming-status">WORKSPACE IN DEVELOPMENT</span>
    </section>
  )
}

export default App

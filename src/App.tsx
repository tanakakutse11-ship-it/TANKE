



import { useState } from 'react'
import Tanke3D from './components/Tanke3D'
import './App.css'

type Project = {
  id: number
  name: string
  category: string
  updated: string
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
                    <button className="hero-secondary" onClick={() => goTo('Templates')}>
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
                  <button className="create-tile video-tile" onClick={() => goTo('Video Editor')}>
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

                  <button className="create-tile photo-tile" onClick={() => goTo('Photo Editor')}>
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

                  <button className="create-tile template-tile" onClick={() => goTo('Templates')}>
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
                  <button className="text-link" onClick={() => goTo('My Projects')}>
                    All projects <span>↗</span>
                  </button>
                </div>

                <ProjectsList projects={filteredProjects} search={search} setSearch={setSearch} />
              </section>

              <section className="templates-section">
                <div className="section-title">
                  <div>
                    <span className="section-kicker">FIND YOUR STARTING POINT</span>
                    <h2>Curated for creators</h2>
                  </div>
                  <button className="text-link" onClick={() => goTo('Templates')}>
                    Browse library <span>↗</span>
                  </button>
                </div>

                <TemplateGallery templates={templates} openTemplate={openTemplate} />
              </section>
            </>
          )}

          {activePage === 'My Projects' && (
            <section className="page-section">
              <div className="page-intro">
                <span className="section-kicker">YOUR CREATIVE ARCHIVE</span>
                <h1>All your work.<br /><span>One workspace.</span></h1>
                <p>Every idea, draft and creation in one place.</p>
              </div>
              <ProjectsList projects={filteredProjects} search={search} setSearch={setSearch} />
            </section>
          )}

          {activePage === 'Templates' && (
            <section className="page-section">
              <div className="page-intro">
                <span className="section-kicker">THE TEMPLATE COLLECTION</span>
                <h1>Start with an idea.<br /><span>Make it yours.</span></h1>
                <p>Choose a starting point for your next creation.</p>
              </div>
              <TemplateGallery templates={templates} openTemplate={openTemplate} />
            </section>
          )}

          {activePage === 'Video Editor' && (
            <ComingSoon
              title="Video studio"
              description="A powerful space for editing, storytelling and bringing motion to your ideas."
              icon="▶"
            />
          )}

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
                onClick={() => window.alert(`${project.name} will open in the editor in a future stage.`)}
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

function TemplateGallery({
  templates,
  openTemplate,
}: {
  templates: { name: string; category: string; icon: string; style: string }[]
  openTemplate: (name: string) => void
}) {
  return (
    <div className="template-grid">
      {templates.map(template => (
        <button
          className="template-card"
          key={template.name}
          onClick={() => openTemplate(template.name)}
        >
          <div className={`template-preview preview-${template.style}`}>
            <span className="preview-number">T / 0{templates.indexOf(template) + 1}</span>
            <span className="preview-symbol">{template.icon}</span>
            <span className="preview-bottom">{template.category} COLLECTION</span>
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
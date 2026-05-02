import { useState, useRef } from 'react'
import { useReactToPrint } from 'react-to-print'
import { FileText, Download, Layout } from 'lucide-react'
import ThemeToggle from './components/ThemeToggle'
import ResumeForm from './components/ResumeForm'
import ResumePreview from './components/ResumePreview'

/*
  App Component (Main)
  - Holds ALL the resume state in one useState hook (lifted state)
  - Passes data down to ResumeForm (for editing) and ResumePreview (for display)
  - Manages template selection and dark mode toggle
  - Uses react-to-print to download the resume as PDF
*/

function App() {
  // ---- Resume Data State ----
  // This single state object holds all resume information
  const [resumeData, setResumeData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    summary: '',
    education: [],
    experience: [],
    skills: [],
  })

  // ---- UI State ----
  const [template, setTemplate] = useState('classic') // 'classic' or 'modern'
  const [darkMode, setDarkMode] = useState(false)

  // ---- PDF Download ----
  // useRef creates a reference to the ResumePreview DOM element
  const resumeRef = useRef(null)

  // react-to-print hook — opens the browser print dialog for the resume
  const handlePrint = useReactToPrint({
    contentRef: resumeRef,
    documentTitle: `${resumeData.name || 'Resume'}_Resume`,
  })

  return (
    <div className="app">
      {/* ===== Header ===== */}
      <header className="app-header">
        <div className="app-logo">
          <FileText size={28} />
          <span>ResumeBuilder</span>
        </div>

        <div className="header-controls">
          {/* Template Selector */}
          <div className="template-selector">
            <button
              id="template-classic"
              className={`template-option ${template === 'classic' ? 'active' : ''}`}
              onClick={() => setTemplate('classic')}
            >
              <Layout size={14} /> Classic
            </button>
            <button
              id="template-modern"
              className={`template-option ${template === 'modern' ? 'active' : ''}`}
              onClick={() => setTemplate('modern')}
            >
              <Layout size={14} /> Modern
            </button>
          </div>

          {/* Theme Toggle */}
          <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

          {/* Download PDF Button */}
          <button id="download-pdf" className="btn btn-primary" onClick={handlePrint}>
            <Download size={16} /> Download PDF
          </button>
        </div>
      </header>

      {/* ===== Main Content: Form + Preview ===== */}
      <main className="app-container">
        {/* Left Panel: Form */}
        <ResumeForm resumeData={resumeData} setResumeData={setResumeData} />

        {/* Right Panel: Live Preview */}
        <div className="preview-panel">
          <ResumePreview ref={resumeRef} resumeData={resumeData} template={template} />
        </div>
      </main>
    </div>
  )
}

export default App

import { forwardRef } from 'react'
import { Mail, Phone, MapPin, FileText } from 'lucide-react'

/*
  ResumePreview Component
  - Displays the resume data in a formatted, printable layout
  - Supports two templates: "classic" and "modern"
  - Uses forwardRef so the parent can reference this DOM element for PDF printing
  - Receives 'resumeData' and 'template' as props
*/

const ResumePreview = forwardRef(function ResumePreview({ resumeData, template }, ref) {
  const { name, email, phone, location, summary, education, experience, skills } = resumeData

  // Check if there's any data to show
  const hasContent = name || email || phone || summary || education.length > 0 || experience.length > 0 || skills.length > 0

  if (!hasContent) {
    return (
      <div className="resume-preview-wrapper">
        <div className="empty-state">
          <FileText size={48} />
          <p>Start filling in your details on the left to see a live preview here!</p>
        </div>
      </div>
    )
  }

  return (
    <div className="resume-preview-wrapper">
      <div ref={ref} className={`resume-preview template-${template}`}>

        {/* ---- Header: Name & Contact ---- */}
        <div className="resume-header">
          <h1 className="resume-name">{name || 'Your Name'}</h1>
          <div className="resume-contact">
            {email && <span><Mail size={13} /> {email}</span>}
            {phone && <span><Phone size={13} /> {phone}</span>}
            {location && <span><MapPin size={13} /> {location}</span>}
          </div>
        </div>

        {/* ---- Summary ---- */}
        {summary && (
          <>
            <h2 className="resume-section-title">Summary</h2>
            <p className="resume-summary">{summary}</p>
          </>
        )}

        {/* ---- Education ---- */}
        {education.length > 0 && education.some((e) => e.school || e.degree) && (
          <>
            <h2 className="resume-section-title">Education</h2>
            {education.map((edu, index) => (
              <div className="resume-entry" key={index}>
                <div className="resume-entry-title">{edu.degree}</div>
                <div className="resume-entry-subtitle">{edu.school}</div>
                <div className="resume-entry-date">{edu.year}</div>
              </div>
            ))}
          </>
        )}

        {/* ---- Experience ---- */}
        {experience.length > 0 && experience.some((e) => e.company || e.role) && (
          <>
            <h2 className="resume-section-title">Experience</h2>
            {experience.map((exp, index) => (
              <div className="resume-entry" key={index}>
                <div className="resume-entry-title">{exp.role}</div>
                <div className="resume-entry-subtitle">{exp.company}</div>
                <div className="resume-entry-date">{exp.duration}</div>
                {exp.description && (
                  <div className="resume-entry-description">{exp.description}</div>
                )}
              </div>
            ))}
          </>
        )}

        {/* ---- Skills ---- */}
        {skills.length > 0 && (
          <>
            <h2 className="resume-section-title">Skills</h2>
            <div className="resume-skills-list">
              {skills.map((skill) => (
                <span className="resume-skill-chip" key={skill}>{skill}</span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
})

export default ResumePreview

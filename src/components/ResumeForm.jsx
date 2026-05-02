import { User, GraduationCap, Briefcase, Code, ChevronUp, ChevronDown, Trash2, Plus } from 'lucide-react'
import { useState } from 'react'

/*
  ResumeForm Component
  - Receives 'resumeData' and 'setResumeData' as props from App.jsx
  - Contains input fields for: Personal Info, Summary, Education, Experience, Skills
  - Supports adding/removing/reordering Education & Experience entries
  - All changes update the parent state, which triggers a live preview re-render
*/

function ResumeForm({ resumeData, setResumeData }) {
  const [skillInput, setSkillInput] = useState('')

  // ---- Helper: Update a simple field (e.g., name, email) ----
  const updateField = (field, value) => {
    setResumeData({ ...resumeData, [field]: value })
  }

  // ---- Helper: Update a field inside an array item (education/experience) ----
  const updateArrayItem = (section, index, field, value) => {
    const updated = [...resumeData[section]]
    updated[index] = { ...updated[index], [field]: value }
    setResumeData({ ...resumeData, [section]: updated })
  }

  // ---- Add a new blank item to education or experience ----
  const addItem = (section) => {
    const blank = section === 'education'
      ? { school: '', degree: '', year: '' }
      : { company: '', role: '', duration: '', description: '' }
    setResumeData({ ...resumeData, [section]: [...resumeData[section], blank] })
  }

  // ---- Remove an item from education or experience ----
  const removeItem = (section, index) => {
    const updated = resumeData[section].filter((_, i) => i !== index)
    setResumeData({ ...resumeData, [section]: updated })
  }

  // ---- Move an item up or down (Drag-and-Drop alternative) ----
  const moveItem = (section, index, direction) => {
    const updated = [...resumeData[section]]
    const targetIndex = index + direction // -1 for up, +1 for down
    if (targetIndex < 0 || targetIndex >= updated.length) return // boundary check
    // Swap the two items
    const temp = updated[targetIndex]
    updated[targetIndex] = updated[index]
    updated[index] = temp
    setResumeData({ ...resumeData, [section]: updated })
  }

  // ---- Add a skill tag ----
  const addSkill = () => {
    const trimmed = skillInput.trim()
    if (trimmed && !resumeData.skills.includes(trimmed)) {
      setResumeData({ ...resumeData, skills: [...resumeData.skills, trimmed] })
      setSkillInput('')
    }
  }

  // ---- Remove a skill tag ----
  const removeSkill = (skill) => {
    setResumeData({
      ...resumeData,
      skills: resumeData.skills.filter((s) => s !== skill),
    })
  }

  // Handle Enter key for skill input
  const handleSkillKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addSkill()
    }
  }

  return (
    <div className="form-panel">

      {/* ---------- Personal Info ---------- */}
      <div className="card">
        <h2 className="card-title"><User size={18} /> Personal Info</h2>
        <div className="form-group">
          <label htmlFor="fullName">Full Name</label>
          <input
            id="fullName"
            type="text"
            placeholder="John Doe"
            value={resumeData.name}
            onChange={(e) => updateField('name', e.target.value)}
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              placeholder="john@email.com"
              value={resumeData.email}
              onChange={(e) => updateField('email', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={resumeData.phone}
              onChange={(e) => updateField('phone', e.target.value)}
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            placeholder="Mumbai, India"
            value={resumeData.location}
            onChange={(e) => updateField('location', e.target.value)}
          />
        </div>
      </div>

      {/* ---------- Summary ---------- */}
      <div className="card">
        <h2 className="card-title"><User size={18} /> Professional Summary</h2>
        <div className="form-group">
          <label htmlFor="summary">Summary</label>
          <textarea
            id="summary"
            placeholder="A brief summary about yourself..."
            value={resumeData.summary}
            onChange={(e) => updateField('summary', e.target.value)}
          />
        </div>
      </div>

      {/* ---------- Education ---------- */}
      <div className="card">
        <h2 className="card-title"><GraduationCap size={18} /> Education</h2>

        {resumeData.education.map((edu, index) => (
          <div className="list-item" key={index}>
            <div className="list-item-header">
              <span>Education #{index + 1}</span>
              <div className="list-item-actions">
                <button onClick={() => moveItem('education', index, -1)} title="Move Up">
                  <ChevronUp size={16} />
                </button>
                <button onClick={() => moveItem('education', index, 1)} title="Move Down">
                  <ChevronDown size={16} />
                </button>
                <button className="delete-btn" onClick={() => removeItem('education', index)} title="Remove">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>School / University</label>
              <input
                type="text"
                placeholder="University of Mumbai"
                value={edu.school}
                onChange={(e) => updateArrayItem('education', index, 'school', e.target.value)}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Degree</label>
                <input
                  type="text"
                  placeholder="B.Tech Computer Science"
                  value={edu.degree}
                  onChange={(e) => updateArrayItem('education', index, 'degree', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Year</label>
                <input
                  type="text"
                  placeholder="2023 - 2027"
                  value={edu.year}
                  onChange={(e) => updateArrayItem('education', index, 'year', e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}

        <button className="btn btn-secondary btn-sm add-item-btn" onClick={() => addItem('education')}>
          <Plus size={16} /> Add Education
        </button>
      </div>

      {/* ---------- Experience ---------- */}
      <div className="card">
        <h2 className="card-title"><Briefcase size={18} /> Experience</h2>

        {resumeData.experience.map((exp, index) => (
          <div className="list-item" key={index}>
            <div className="list-item-header">
              <span>Experience #{index + 1}</span>
              <div className="list-item-actions">
                <button onClick={() => moveItem('experience', index, -1)} title="Move Up">
                  <ChevronUp size={16} />
                </button>
                <button onClick={() => moveItem('experience', index, 1)} title="Move Down">
                  <ChevronDown size={16} />
                </button>
                <button className="delete-btn" onClick={() => removeItem('experience', index)} title="Remove">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <div className="form-group">
              <label>Company</label>
              <input
                type="text"
                placeholder="Google"
                value={exp.company}
                onChange={(e) => updateArrayItem('experience', index, 'company', e.target.value)}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Role</label>
                <input
                  type="text"
                  placeholder="Frontend Intern"
                  value={exp.role}
                  onChange={(e) => updateArrayItem('experience', index, 'role', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Duration</label>
                <input
                  type="text"
                  placeholder="Jun 2025 - Aug 2025"
                  value={exp.duration}
                  onChange={(e) => updateArrayItem('experience', index, 'duration', e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                placeholder="Describe your role and achievements..."
                value={exp.description}
                onChange={(e) => updateArrayItem('experience', index, 'description', e.target.value)}
              />
            </div>
          </div>
        ))}

        <button className="btn btn-secondary btn-sm add-item-btn" onClick={() => addItem('experience')}>
          <Plus size={16} /> Add Experience
        </button>
      </div>

      {/* ---------- Skills ---------- */}
      <div className="card">
        <h2 className="card-title"><Code size={18} /> Skills</h2>
        <div className="form-group">
          <label>Add Skill</label>
          <div className="skills-input-row">
            <input
              id="skillInput"
              type="text"
              placeholder="e.g. React, JavaScript"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleSkillKeyDown}
            />
            <button className="btn btn-primary btn-sm" onClick={addSkill}>Add</button>
          </div>
        </div>
        {resumeData.skills.length > 0 && (
          <div className="skills-list">
            {resumeData.skills.map((skill) => (
              <span className="skill-tag" key={skill}>
                {skill}
                <button onClick={() => removeSkill(skill)}>×</button>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ResumeForm

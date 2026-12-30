import { useState } from 'react'
import { profile, skills } from '../content'
import { credentials } from '../credentials'
import { Arrow, Spark } from './Icons'
import './profile.css'

export function Resume() {
  return (
    <a href={profile.resume} download className="pill glass resume">
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
      </svg>{' '}
      Résumé
    </a>
  )
}

export function About() {
  return (
    <>
      <div className="portrait">
        <img src={profile.portrait} alt="Vinayak Kumar" width="1254" height="1254" />
        <span className="glass">Open to work</span>
      </div>
      <div className="copy">
        <p className="label">
          <Spark /> About me
        </p>
        <h2>
          Hi, I’m <span>Vinayak.</span>
        </h2>
        <p className="body">{profile.bio}</p>
        <p className="body">{profile.focus}</p>
        <ul className="profile-stats">
          <li>
            <strong>9.24</strong>CGPA
          </li>
          <li>
            <strong>3+</strong>Deployments
          </li>
          <li>
            <strong>{credentials.reduce((sum, c) => sum + c.items.length, 0)}</strong>Certifications
          </li>
        </ul>
        <div className="actions flex items-center">
          <a className="pill solid" href="#projects">
            My projects <Arrow angle={90} />
          </a>
          <a className="pill glass" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <Arrow angle={-45} size={17} />
          </a>
        </div>
      </div>
    </>
  )
}

export function Switcher({ label, options, selected, change }) {
  return (
    <div role="group" aria-label={label} className="switcher glass">
      {options.map((name, i) => (
        <button key={name} aria-pressed={i === selected} onClick={() => change(i)}>
          {name}
        </button>
      ))}
    </div>
  )
}

function Award() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    >
      <circle cx="12" cy="9" r="7" />
      <path d="m8 15-2 7 6-3 6 3M10 9l1.5 1.5L15 7" />
    </svg>
  )
}

export function Certifications() {
  const [selected, change] = useState(0)
  const current = credentials[selected]
  return (
    <div className="collection">
      <h2>
        Certifications<span>.</span>
      </h2>
      <Switcher
        label="Credential categories"
        options={credentials.map((c) => c.category)}
        selected={selected}
        change={change}
      />
      <div className="tile-grid" key={current.category}>
        {current.items.map(([issuer, title, details, url]) => (
          <a
            key={title}
            className="credential glass"
            href={url}
            target="_blank"
            rel="noreferrer"
            aria-label={'Verify ' + title}
          >
            <span className="issuer">
              <Award />
              {issuer}
            </span>
            <h3>{title}</h3>
            <p>{details}</p>
            <span className="verify">
              <span>View verification</span>
              <Arrow angle={-45} size={17} />
            </span>
          </a>
        ))}
      </div>
    </div>
  )
}

export function Skills() {
  return (
    <div className="collection">
      <h2>
        Tech <span>stack.</span>
      </h2>
      <div className="tile-grid">
        {skills.map(([group, items], index) => (
          <article className="skill glass" key={group}>
            <h3>
              <span>0{index + 1}</span>
              {group}
            </h3>
            <ul className="chips">
              {items.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}

export function Education() {
  return (
    <div className="copy">
      <p className="label">
        <Spark /> Education
      </p>
      <h2>
        KL <span>University.</span>
      </h2>
      <p className="degree">B.Tech in Computer Science Engineering</p>
      <p className="body">Software Modelling &amp; DevOps</p>
      <p className="year">Hyderabad · 2023–2027 · Final year</p>
      <div className="academic-info">
        <div>
          <strong>9.24 / 10</strong>
          <span>CGPA</span>
        </div>
        <div>
          <strong>TCS offer</strong>
          <span>ILP Eligible</span>
        </div>
      </div>
      <Resume />
    </div>
  )
}

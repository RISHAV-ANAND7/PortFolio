import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { achievements, links, profile, projects, skillGroups } from '../src/data/portfolio.js'

test('all public links use HTTPS and point to the expected accounts', () => {
  for (const [name, url] of Object.entries(links)) {
    assert.match(url, /^https:\/\//, `${name} must use HTTPS`)
  }
  assert.equal(links.github, 'https://github.com/RISHAV-ANAND7')
  assert.equal(links.linkedin, 'https://www.linkedin.com/in/rishavanand1/')
})

test('project identifiers and repository links are unique', () => {
  assert.equal(new Set(projects.map((project) => project.id)).size, projects.length)
  assert.equal(new Set(projects.map((project) => project.repository)).size, projects.length)
})

test('portfolio has complete recruiter-facing sections', () => {
  assert.ok(profile.name)
  assert.ok(profile.email)
  assert.ok(profile.resume.endsWith('.pdf'))
  assert.ok(projects.length >= 3)
  assert.ok(skillGroups.length >= 6)
  assert.ok(achievements.some((achievement) => achievement.title.includes('#1461')))
})

test('project claims include contribution and result context', () => {
  for (const project of projects) {
    assert.ok(project.summary.length > 50)
    assert.ok(project.contribution.length > 50)
    assert.ok(project.result.length > 40)
  }
})


test('professional typography and case-study layout are present', () => {
  const styles = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8')
  assert.ok(styles.includes('PROFESSIONAL TYPE & CASE-STUDY REFINEMENT'))
  assert.ok(styles.includes('font-size: 1.0625rem'))
  assert.ok(styles.includes('grid-template-columns: 1fr'))
  assert.ok(styles.includes('.visual-box,\n  .pnm-label'))
  assert.ok(styles.includes('font-size: 0.68rem'))
})

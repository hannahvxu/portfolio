import { profile, about, projects, experience, skills } from './data/content'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Contact from './components/Contact'

// App is the top of the component tree: it just stacks the sections
// and hands each one the data it needs (these are called "props").
export default function App() {
  return (
    <>
      <Nav name={profile.name} />
      <main>
        <Hero profile={profile} />
        <About paragraphs={about} skills={skills} />
        <Projects projects={projects} />
        <Experience items={experience} />
        <Contact profile={profile} />
      </main>
    </>
  )
}

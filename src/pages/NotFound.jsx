import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { GiantTitle } from './Work.jsx'
import { Arrow } from '../lib/motion.jsx'

export default function NotFound() {
  return (
    <section className="pagehead notfound">
      <GiantTitle text="404" />
      <p className="pagehead__intro">This page doesn’t exist, or it moved.</p>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
        <Link className="btn btn--dark" to="/work">See the work <Arrow /></Link>
      </motion.div>
    </section>
  )
}

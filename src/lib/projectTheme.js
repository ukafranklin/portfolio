import { getCase } from '../cases.js'
import { brandVars } from './brand.js'
import { accentVars } from './motion.jsx'

// A card previews its destination. Clients without a case study keep their accent.
export function projectTheme({ slug, project, accent }) {
  const brand = getCase(slug || project)?.brand
  return brand ? brandVars(brand) : accentVars(accent)
}

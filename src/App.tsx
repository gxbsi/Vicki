import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import Sky from './components/Sky'
import {
  screenCard,
  screenFade,
  screenFlash,
  screenSoft,
  screenWipe,
  screenZoom,
  softSpring,
} from './motion'
import BetterSo from './screens/BetterSo'
import Excite from './screens/Excite'
import Finale from './screens/Finale'
import Lock from './screens/Lock'
import Pickup from './screens/Pickup'
import Puzzle from './screens/Puzzle'
import Story from './screens/Story'
import Welcome from './screens/Welcome'

export type Screen =
  | 'welcome'
  | 'story'
  | 'excite'
  | 'betterSo'
  | 'puzzle'
  | 'lock'
  | 'finale'
  | 'pickup'

const variants = {
  welcome: screenFade,
  story: screenCard,
  excite: screenFade,
  betterSo: screenWipe,
  puzzle: screenSoft,
  lock: screenZoom,
  finale: screenFlash,
  pickup: screenSoft,
} as const

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome')

  const goTo = (next: Screen) => setScreen(next)

  return (
    <div className="app">
      <Sky />

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={screen}
          className="screen-shell"
          variants={variants[screen]}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={softSpring}
          style={{ position: 'relative', zIndex: 1 }}
        >
          {screen === 'welcome' && <Welcome onNext={() => goTo('story')} />}
          {screen === 'story' && <Story onNext={() => goTo('excite')} />}
          {screen === 'excite' && <Excite onYes={() => goTo('betterSo')} />}
          {screen === 'betterSo' && <BetterSo onNext={() => goTo('puzzle')} />}
          {screen === 'puzzle' && <Puzzle onNext={() => goTo('lock')} />}
          {screen === 'lock' && <Lock onUnlock={() => goTo('finale')} />}
          {screen === 'finale' && <Finale onNext={() => goTo('pickup')} />}
          {screen === 'pickup' && <Pickup />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

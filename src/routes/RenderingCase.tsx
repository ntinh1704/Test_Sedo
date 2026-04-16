import type { ReactNode } from 'react'

interface Props {
  desktopComponent: ReactNode
  tabletComponent: ReactNode
  mobileComponent: ReactNode
}

const RenderingCase = ({ desktopComponent, tabletComponent, mobileComponent }: Props) => {
  const width = window.innerWidth

  if (width < 768) return <>{mobileComponent}</>
  if (width < 1200) return <>{tabletComponent}</>
  return <>{desktopComponent}</>
}

export default RenderingCase

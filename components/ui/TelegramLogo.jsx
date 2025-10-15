'use client'

import React from 'react'
import Link from 'next/link'
import { DotLottieReact } from '@lottiefiles/dotlottie-react'

const TelegramLogo = () => {
  return (
    <Link
      href="https://t.me/Genz_lawyer"
      target="_blank"
      rel="noopener noreferrer"
      className="hidden md:inline-block w-[40px] h-[40px]"
    >
      <DotLottieReact
        src="https://lottie.host/999b8a70-e095-450d-bb75-d76f379d5078/M7XzcmwedG.lottie"
        loop
        autoplay
      />
    </Link>
  )
}

export default TelegramLogo

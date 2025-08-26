import React from 'react'

import VideoContainer from './VideoContainer'
import ButtonContainer from './ButtonContainer'
const MainContainer = () => {
  return (
    <div className='col-span-10'>
      <ButtonContainer />
      <VideoContainer/>
    </div>
  )
}

export default MainContainer
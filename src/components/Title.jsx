import React from 'react'

const Title = ({children}) => {
  return (
    <div className='bg-linear-600 from-sky-400 to-sky-300 p-3 text-black rounded'>
        <h2 className='text-5xl font-bold'>{children}</h2>
    </div>
  )
}

export default Title
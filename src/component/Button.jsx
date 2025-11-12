import React from 'react'

export default function Button({value,onsquare}) {
  return (
    <div>
      <button style={{padding:"20px"}} onClick={onsquare}>
        {value}
      </button>
    </div>
  )
}

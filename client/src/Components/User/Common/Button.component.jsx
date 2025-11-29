import React from 'react'

const Button = ({text}) => {
  return (
    <>
        <section>
          <div className="text-center">
              <button 
              className="bg-primary text-white px-20 py-4 rounded-full buttontext font-thin hover:bg-opacity-80 transition-all hover:bg-transparent hover:text-black hover:outline-2 hover:outline-primary">
                {text || "Contact"}
              </button>
            </div>
        </section>
    </>
  )
}

export default Button
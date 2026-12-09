// Muestra/oculta su contenido con un botón; el padre puede cerrarlo con un ref
import { forwardRef, useImperativeHandle, useState } from 'react'

const Togglable = forwardRef((props, refs) => {
  const [visible, setVisible] = useState(false)

  const hideWhenVisible = { display: visible ? 'none' : '' }
  const showWhenVisible = { display: visible ? '' : 'none' }

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  // Deja usar toggleVisibility desde fuera (ref.current.toggleVisibility())
  useImperativeHandle(refs, () => {
    return { toggleVisibility }
  })

  return (
    <div className="togglable">
      <div style={hideWhenVisible}>
        <button className="button" onClick={toggleVisibility}>{props.buttonLabel}</button>
      </div>
      <div style={showWhenVisible} className="card">
        {props.children}
        <button className="button button-secondary" onClick={toggleVisibility}>
          Cancelar
        </button>
      </div>
    </div>
  )
})

export default Togglable

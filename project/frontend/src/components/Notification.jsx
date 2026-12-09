// Mensaje de aviso: type puede ser 'success' o 'error'
const Notification = ({ message, type = 'error' }) => {
  if (!message) {
    return null
  }
  return <div className={`notification notification-${type}`}>{message}</div>
}

export default Notification

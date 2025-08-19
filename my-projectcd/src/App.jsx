import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChatBtn from "./chatbot/ChatBtn"
import ChatWindow from "./chatbot/ChatWindow"

function App() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <>
      <ChatBtn isOpen={chatOpen} onClick = {() => setChatOpen(!chatOpen)}/>
      <ChatWindow isOpen={chatOpen} onClose = {() => setChatOpen(false)}/>

    </>
  )
}

export default App

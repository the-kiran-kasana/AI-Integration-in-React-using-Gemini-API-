import React from "react"
import {MessageSquare , X} from "lucide-react"
import {twMerge} from "tailwind-merge"

const ChatBtn = ({isOpen , onClick}) => {

    return (
    <>
    <button onClick = {onClick} className={twMerge("fixed bottom-20 right-20 w-15 h-15 rounded-full shadow-lg", "flex items-center justify-center transition-all duration-300","hover:scale-110 active:scale-95", isOpen ? "bg-gray-400 hover:bg-gray-600" : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-96")} >{isOpen ? (<X className = "w-5 h-5 text-white white"/>) : (<MessageSquare className = "w-5 h-5 text-white white"/>)}</button>
    </>
    )
}

export default ChatBtn
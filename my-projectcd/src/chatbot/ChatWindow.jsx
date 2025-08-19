import { GoogleGenAI } from "@google/genai";
import {twMerge} from "tailwind-merge"
import React ,{useRef , useState , useEffect}from "react"

// const genAI = new GoogleGenAI({ apikey : "AIzaSyAUUnmuFRp5EVi0OvJFqW1E4Wxj3eYTQuc",});

const ChatWindow = ({isOpen , onClose}) => {

   const [userName ,setUserName] = useState("guest");
   const [message ,setMessage] = useState([]);
   const [input ,setInput] = useState("");
   const [userInitial ,setUserInitial] = useState("G");
   const [isLoading ,setIsLoading] = useState(false);
   const [isMinimize ,setIsMinimize] = useState(false);
   const ChatWindowRef = useRef(null);
   const messageEndRef = useRef(null);
   const inputRef = useRef(null);


/// it will run when user open chat window
  useEffect(() => {
      const fetchUseData = () => {

          const UserDetails = JSON-parse(
              localStorage.getItems("name") || '{name : "guest"}'
          );

          setUserName(UserDetails?.name || "guest");
          setUserInitial((UserDetails.name || "G").charAt(0).toUpperCase());
          setMessage([{
          text : `hi ${UserDetails.name || "guest"} ! I'm your AI assistant powered by masai , how can i assist you `, isBot : true,
          }]);
      };

    if(isOpen) {
      fetchUseData();
    }
  },[isOpen]);


  //close of the chat window

  useEffect(() => {
       const handleClickOutside = (event) => {
            if(ChatWindowRef.current && !ChatWindowRef.current.contain(event.target)) {
              onClose()
            }
       };

       if(isOpen){
          document.addEventListener("mouseDown" , handleClickOutSide);
       }

       return () => {
         document.addEventListener("mouseDown" , handleClickOutSide);
       }

  },[isOpen , onClose]);

    if(!isOpen) return null



   return (
   <>
      <textarea className={twMerge("fixed bottom-40 right-20 w-100 h-100 shadow-lg bg-gradient-to-t from-indigo-100 to-purple-20 rounded-xl ",isOpen ? "block" : "hidden")}></textarea>
   </>
   )

}
export default ChatWindow;
import React, { act, useEffect, useState } from 'react'
import './ChatBotApp.css'

const ChatBotApp = ( {onGoBack, chats, setChats, activeChat, setActiveChat, onNewChat } ) => {
    const [inputValue, setInputValue] = useState('')
    const [messages, setMessages] = useState(chats[0] ?.messages || [])
    const [isTyping, setIsTyping] = useState(false)
    const [showEmojiPicker, setShowEmojiPicker] = useState(false)
    const [showChatList, setShowChatList] = useState(false)
    

    useEffect(() => {
        const activeChatObj = chats.find((chat) => chat.id === activeChat)
        setMessages(activeChatObj ? activeChatObj.messages : [])
    }, [activeChat, chats])

    useEffect(() => {
      if (activeChat) {
        const storedMessages =
          JSON.parse(localStorage.getItem(activeChat)) || [];

        setMessages(storedMessages);
      }
    }, [activeChat]);    

    const emojis = ["😀", "😂", "😍", "😊", "😭", "😎", "👍", "❤️", "🔥", "🎉"];

    const handleEmojiSelect = (emoji) => {
        setInputValue((prev) => prev+ emoji)
    }

    const handleInputChange = (e) => {
        setInputValue(e.target.value)
    }

    const sendMessage =async () => {
        if(inputValue.trim() === '') return  ;

        const newMessage = {
            type: "prompt",
            text: inputValue,
            timestamp: new Date().toLocaleTimeString(),

        }

        if(!activeChat) {
            onNewChat(inputValue)
            setInputValue('')
        } else {

            const updatedMessages = [...messages, newMessage];
            setMessages(updatedMessages);
            localStorage.setItem(activeChat, JSON.stringify(updatedMessages))
            setInputValue('')

            const updatedChats = chats.map((chat) => {
                if(chat.id === activeChat) {
                      return {...chat, messages: updatedMessages}
                }
                return chat;
            })
            setChats(updatedChats);
            localStorage.setItem("chats", JSON.stringify(updatedChats))
            setIsTyping(true)

            const response = await fetch(
              "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent",
              {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                  "x-goog-api-key": import.meta.env.VITE_GEMINI_API_KEY,
                },
                
                body: JSON.stringify({
                  contents: [
                    {
                      parts: [
                        {
                          text: inputValue,
                        },
                      ],
                    },
                  ],
                }),
              }
            );



            const data = await response.json();

            if (!response.ok) {
              console.error("Gemini API error:", data);
              throw new Error(data.error?.message || "Gemini API request failed");
            }

            const chatResponse =
              data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

            console.log(chatResponse);

            const newResponse = {
                type: 'response',
                text: chatResponse,
                timestamp : new Date().toLocaleTimeString(),
            }

            const updatedMessagesWithResponse = [...
                updatedMessages, newResponse
            ]

            setMessages(updatedMessagesWithResponse)
            localStorage.setItem(activeChat, JSON.stringify(updatedMessagesWithResponse))
            setIsTyping(false)


            const updatedChatsWithResponse = chats.map((chat) => {
                if(chat.id === activeChat) {
                    return {...chat, messages: updatedMessagesWithResponse}
                }
                return chat
            })
            setChats(updatedChatsWithResponse)
            localStorage.setItem("chats", JSON.stringify(updatedChatsWithResponse))
            
        }
    }

    const handleKeyDown = (e) => {
        if(e.key === 'Enter') {
            e.preventDefault()
            sendMessage()
        }

    }

    const handleSelectChat = (id) => {
        setActiveChat(id)
    }

    const handleDelteChat = (id) => {
        const updatedChats = chats.filter((chat)=> chat.id !== id)
        setChats(updatedChats)
        localStorage.setItem('chats', JSON.stringify(updatedChats))
        localStorage.removeItem(id)

        if(id === activeChat) {
            const newActiveChat = updatedChats.length > 0 ? updatedChats[0].id : null;
            setActiveChat(newActiveChat)
        }
    }

  return (
    <div className='chat-app'>
        <div className={`chat-list ${showChatList ? 'show': ''}`}>
            <div className='chat-list-header'>
                <h2>CHAT LIST</h2>
                <i className='bx bx-edit-alt new-chat'  onClick={() => onNewChat()}></i>
                <i className="bx bx-x-circle close-list" onClick={() => setShowChatList(false)}></i>

            </div>
            {chats.map((chat) => (
                <div key={chat.id} className={`chat-list-item 
                    ${chat.id === activeChat ? 'active' : ''}`}
                onClick={() => handleSelectChat(chat.id) }>
                    <h4>{chat.displayId}</h4>
                    <i className='bx bx-x-circle' onClick={(e) => {
                        e.stopPropagation()
                        handleDelteChat(chat.id)
                    }}></i>
                </div>                
            ) )}
        </div>
        <div className='chat-window'>
            <div className='chat-title'>
                <h3>Chat with AI</h3>
            <i
              className="bx bx-menu"
              onClick={() => setShowChatList(true)}
            ></i>            
                <i className='bx bx-arrow-back arrow' onClick={onGoBack}></i>
            </div>
            <div className='chat'>
                {messages.map((msg, index) => (
                    <div key={index} className={msg.type === "prompt" ? 'prompt' : 'response'}> 
                    {msg.text}<span> {msg.timestamp}</span>
                    </div>   
                    
                ))}
                {isTyping && <div className='typing'>Typing...</div>}

                                
            </div>
            <form className='msg-form' onSubmit={(e) => e.preventDefault()}>
                <i className="fa-solid fa-face-smile emoji" onClick={() => setShowEmojiPicker((prev) =>!prev)}></i>
                {showEmojiPicker && (
                    <div className="picker">
                        {emojis.map((emoji) => (
                          <button
                            key={emoji}
                            type="button"
                            onClick={() => handleEmojiSelect(emoji)}
                          >
                            {emoji}
                          </button>
                        ))}
                      </div>                    
                )}
                
                <input 
                type="text" 
                className='msg-input' 
                placeholder='Type a message...' 
                value={inputValue} 
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                onFocus={() => setShowEmojiPicker(false)}
                />
                <i className="fa-solid fa-paper-plane" onClick={sendMessage}></i>

            </form>
        </div>
    </div>
  )
}

export default ChatBotApp
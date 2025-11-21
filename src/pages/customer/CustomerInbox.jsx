import React, { useState, useEffect, useRef } from "react";
import searchB from "../../assets/search.svg";
import links from "../../assets/links.svg";
import send from "../../assets/send.svg";
import emojis from "../../assets/emojis.svg";
import customerAvatar1 from "../../assets/pfp.jpg";
import customerAvatar2 from "../../assets/pfp.jpg";
import customerAvatar3 from "../../assets/pfp.jpg";


const ChatContact = ({ name, lastMessage, time, unread, avatar, onClick, isSelected }) => (
    <div
        onClick={onClick}
        className={`flex items-center justify-between p-3 cursor-pointer transition ${isSelected ? "bg-gray-200" : "hover:bg-gray-100"
            }`}
    >
        <div className="flex items-center space-x-3">
            <img src={avatar} alt={name} className="w-12 h-12 rounded-full object-cover" />
            <div className="flex flex-col gap-1">
                <span className="text-sm font-semibold text-gray-900">{name}</span>
                <span className="text-xs text-gray-500 truncate max-w-[180px]">{lastMessage}</span>
            </div>
        </div>
        <div className="flex flex-col items-end">
            <span className="text-[10px] text-gray-400">{time}</span>
            {unread > 0 && (
                <div className="bg-blue-500 text-white text-[10px] font-medium rounded-full w-5 h-5 flex items-center justify-center mt-1">
                    {unread}
                </div>
            )}
        </div>
    </div>
);

const sampleEmojis = ["😀", "😂", "😍", "😎", "👍", "🙏", "💖", "🥳"];
//sample
const CustomerInbox = () => {
    const [contacts, setContacts] = useState([
        {
            name: "Charlie Orence",
            lastMessage: "Hey, how are you?",
            time: "10:45 AM",
            unread: 2,
            avatar: customerAvatar1, 
            isActive: true,
        },
        {
            name: "Carl Lomotos",
            lastMessage: "See you tomorrow!",
            time: "Yesterday",
            unread: 0,
            avatar: customerAvatar2, 
            isActive: false,
        },
    ]);


    const [selectedContact, setSelectedContact] = useState(null);
    const [messages, setMessages] = useState([]);
    const [message, setMessage] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [emojiPickerVisible, setEmojiPickerVisible] = useState(false);

    const emojiPickerRef = useRef(null);
    const fileInputRef = useRef(null);
    const currentUserId = 1;

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (emojiPickerRef.current && !emojiPickerRef.current.contains(event.target)) {
                setEmojiPickerVisible(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleEmojiClick = (emoji) => {
        setMessage((prev) => prev + emoji);
        setEmojiPickerVisible(false);
    };

    const handleSend = () => {
        if (!message.trim() || !selectedContact) return;

        const newMessage = {
            senderId: currentUserId,
            receiverId: selectedContact.id,
            content: message,
            timestamp: new Date().toISOString(),
        };

        setMessages((prev) => [...prev, newMessage]);

        setContacts((prevContacts) =>
            prevContacts.map((c) =>
                c.id === selectedContact.id
                    ? {
                        ...c,
                        lastMessage: message,
                        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
                    }
                    : c
            )
        );

        setMessage("");
    };

    const handleFileClick = () => fileInputRef.current.click();
    const handleFileChange = (e) => console.log("Selected files:", e.target.files);

    const filteredContacts = contacts.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="rounded-3xl m-5 h-[calc(104.8vh-80px)] flex">
            <div className="flex gap-2 w-full h-full">

                <div className="flex flex-col h-full w-[320px]">
                    <h1 className="py-3 font-semibold text-[23px] flex-shrink-0">Message Center</h1>

                    <div className="flex items-center bg-white border border-gray-300 rounded-xl h-[40px] px-[12px] mb-3 flex-shrink-0">
                        <img src={searchB} alt="search" className="w-4 h-4" />
                        <input
                            type="text"
                            className="flex-grow bg-transparent border-none outline-none text-gray-700 text-sm pl-2"
                            placeholder="Search Conversations..."
                        />
                    </div>

                    <div className="bg-white border border-gray-300 rounded-2xl rounded-r-none shadow-inner flex-1 overflow-y-auto">
                        {contacts.map((contact, index) => (
                            <ChatContact
                                key={index}
                                {...contact}
                                onClick={() => {
                                    setSelectedContact(contact);
                                    setMessages([]);
                                }}
                                isSelected={selectedContact?.name === contact.name}
                            />
                        ))}
                    </div>
                </div>


                <div className="flex-1 bg-white border-2 border-gray-200 rounded-2xl rounded-bl-none flex flex-col">
                    {selectedContact ? (
                        <>

                            <div className="flex items-center gap-3 p-4 border-b-2 border-gray-200 flex-shrink-0">
                                <img src={selectedContact.avatar} alt={selectedContact.name} className="w-12 h-12 rounded-full object-cover" />
                                <div className="flex flex-col">
                                    <span className="font-semibold text-gray-800 text-sm">{selectedContact.name}</span>
                                    <span className={`text-xs ${selectedContact.isActive ? "text-green-500" : "text-gray-400"}`}>
                                        {selectedContact.isActive ? "Active now" : "Offline"}
                                    </span>
                                </div>
                            </div>


                            <div className="flex-1 flex flex-col p-4 overflow-y-auto gap-2">
                                {messages.length === 0 ? (
                                    <div className="flex-1 flex items-center justify-center text-gray-400">Start Conversation</div>
                                ) : (
                                    messages.map((msg, idx) => (
                                        <div
                                            key={idx}
                                            className={`max-w-[70%] px-3 py-2 rounded-2xl break-words ${msg.senderId === 0 ? "bg-blue-500 text-white self-end rounded-br-none" : "bg-gray-200 text-gray-900 self-start rounded-bl-none"
                                                }`}
                                        >
                                            {msg.content}
                                            <div className="text-[10px] text-gray-400 mt-1 text-right">
                                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>


                            <div className="flex items-center border-t-2 border-gray-200 gap-3 p-3 flex-shrink-0 relative">

                                <div>
                                    <img
                                        src={links}
                                        alt="Upload files"
                                        className="h-6 cursor-pointer"
                                        onClick={handleFileClick}
                                    />
                                    <input
                                        type="file"
                                        ref={fileInputRef}
                                        style={{ display: "none" }}
                                        onChange={handleFileChange}
                                        multiple
                                    />
                                </div>

                                <div className="flex w-full border border-gray-300 rounded-xl px-3 py-1 items-center relative">
                                    <textarea
                                        placeholder="Type a message..."
                                        className="flex-grow resize-none outline-none bg-transparent h-8 py-1"
                                        style={{ lineHeight: "1.5rem" }}
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSend();
                                            }
                                        }}
                                    />
                                </div>

                                <div className="relative">
                                    <button onClick={() => setEmojiPickerVisible((prev) => !prev)}>
                                        <img src={emojis} alt="emoji" className="h-5 cursor-pointer" />
                                    </button>
                                    {emojiPickerVisible && (
                                        <div
                                            ref={emojiPickerRef}
                                            className="absolute bottom-full right-0 mb-2 bg-white p-2 rounded-xl shadow-md flex gap-2 flex-wrap w-[200px]"
                                        >
                                            {sampleEmojis.map((emoji, i) => (
                                                <button key={i} onClick={() => handleEmojiClick(emoji)} className="text-lg">
                                                    {emoji}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                <div
                                    className="p-2 rounded-lg flex items-center justify-center bg-blue-500 mr-2 cursor-pointer"
                                    onClick={handleSend}
                                >
                                    <img src={send} alt="send" className="h-4" />
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center text-gray-400">
                            Select a conversation to start messaging
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CustomerInbox;

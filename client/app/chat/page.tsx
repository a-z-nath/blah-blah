"use client";

import api from "@/lib/axios";
import {
  MessageSquare,
  Users,
  Settings,
  LogOut,
  Hash,
  Send,
  Paperclip,
  Smile,
  MoreVertical,
  Search,
  User,
} from "lucide-react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Message {
  id: string;
  userId: string;
  userName: string;
  avatar: string;
  content: string;
  timestamp: Date;
}

interface Conversation {
  id: string;
  name: string;
  type: "channel" | "dm";
  lastMessage?: string;
  unread?: number;
}

const mockConversations: Conversation[] = [
  {
    id: "1",
    name: "general",
    type: "channel",
    lastMessage: "Hey everyone!",
    unread: 3,
  },
  {
    id: "2",
    name: "announcements",
    type: "channel",
    lastMessage: "New update available",
  },
  {
    id: "3",
    name: "Sarah Chen",
    type: "dm",
    lastMessage: "Thanks for your help!",
  },
  {
    id: "4",
    name: "random",
    type: "channel",
    lastMessage: "Check this out",
    unread: 1,
  },
  {
    id: "5",
    name: "Mike Johnson",
    type: "dm",
    lastMessage: "See you tomorrow",
  },
];

const mockMessages: Message[] = [
  {
    id: "1",
    userId: "1",
    userName: "Sarah Chen",
    avatar: "SC",
    content: "Hey everyone! How's the project coming along?",
    timestamp: new Date(2026, 2, 8, 10, 30),
  },
  {
    id: "2",
    userId: "2",
    userName: "Mike Johnson",
    avatar: "MJ",
    content: "Going well! Just finished the UI mockups.",
    timestamp: new Date(2026, 2, 8, 10, 32),
  },
  {
    id: "3",
    userId: "3",
    userName: "Alex Rivera",
    avatar: "AR",
    content: "Nice! I'll review them this afternoon.",
    timestamp: new Date(2026, 2, 8, 10, 35),
  },
  {
    id: "4",
    userId: "1",
    userName: "Sarah Chen",
    avatar: "SC",
    content: "Perfect! Let me know if you need anything.",
    timestamp: new Date(2026, 2, 8, 10, 36),
  },
];

export default function ChatPage() {
  const navigate = useRouter();
  const [activeTab, setActiveTab] = useState<"messages" | "users">("messages");
  const [selectedConversation, setSelectedConversation] = useState(
    mockConversations[0],
  );
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState(mockMessages);

  const handleLogout = async () => {
    try {
      const res = await api.post("/api/v1/auth/logout");
      if (res.status === 200) {
        // Successfully logged out, you can clear any client-side auth state here if needed
        console.log("Logout successful");
      } else {
        console.error("Logout failed with status:", res.status);
      }
    } catch (error) {}

    navigate.push("/");
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageInput.trim()) return;

    const newMessage: Message = {
      id: String(messages.length + 1),
      userId: "current",
      userName: "You",
      avatar: "YO",
      content: messageInput,
      timestamp: new Date(),
    };

    setMessages([...messages, newMessage]);
    setMessageInput("");
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="h-screen bg-background text-foreground flex overflow-hidden">
      {/* Sidebar Navigation */}
      <motion.div
        className="w-20 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-6 gap-4"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {/* Logo */}
        <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center mb-4">
          <MessageSquare className="w-7 h-7 text-primary-foreground" />
        </div>

        <div className="flex-1 flex flex-col gap-3">
          {/* Messages Tab */}
          <button
            onClick={() => setActiveTab("messages")}
            className={`w-12 h-12 rounded-md flex items-center justify-center transition-all ${
              activeTab === "messages"
                ? "bg-primary text-primary-foreground"
                : "bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80"
            }`}
            title="Messages"
          >
            <MessageSquare className="w-6 h-6" />
          </button>

          {/* Users Tab */}
          <button
            onClick={() => setActiveTab("users")}
            className={`w-12 h-12 rounded-md flex items-center justify-center transition-all ${
              activeTab === "users"
                ? "bg-primary text-primary-foreground"
                : "bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80"
            }`}
            title="Users"
          >
            <Users className="w-6 h-6" />
          </button>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col gap-3">
          <button
            className="w-12 h-12 rounded-md bg-sidebar-accent text-sidebar-foreground hover:bg-sidebar-accent/80 flex items-center justify-center transition-all"
            title="Settings"
          >
            <Settings className="w-6 h-6" />
          </button>

          <button
            onClick={handleLogout}
            className="w-12 h-12 rounded-md bg-destructive/10 text-destructive hover:bg-destructive/20 flex items-center justify-center transition-all"
            title="Logout"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </motion.div>

      {/* Conversations List */}
      <motion.div
        className="w-80 bg-card border-r border-border flex flex-col"
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl">
              {activeTab === "messages" ? "Conversations" : "All Users"}
            </h2>
            <button className="w-8 h-8 rounded-md bg-secondary hover:bg-secondary/80 flex items-center justify-center transition-all">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-input-background border border-border rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
          </div>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {activeTab === "messages" ? (
            <div className="p-2">
              {mockConversations.map((conv, index) => (
                <motion.button
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv)}
                  className={`w-full p-3 rounded-md text-left transition-all mb-1 ${
                    selectedConversation.id === conv.id
                      ? "bg-primary/10 border border-primary/20"
                      : "hover:bg-secondary"
                  }`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-md flex items-center justify-center ${
                        conv.type === "channel"
                          ? "bg-secondary"
                          : "bg-primary/20"
                      }`}
                    >
                      {conv.type === "channel" ? (
                        <Hash className="w-5 h-5 text-muted-foreground" />
                      ) : (
                        <User className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-0.5">
                        <span className="font-medium truncate">
                          {conv.name}
                        </span>
                        {conv.unread && (
                          <span className="ml-2 px-2 py-0.5 bg-primary text-primary-foreground text-xs rounded-full">
                            {conv.unread}
                          </span>
                        )}
                      </div>
                      {conv.lastMessage && (
                        <p className="text-sm text-muted-foreground truncate">
                          {conv.lastMessage}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          ) : (
            <div className="p-2">
              {[
                "Sarah Chen",
                "Mike Johnson",
                "Alex Rivera",
                "Emma Wilson",
                "Chris Taylor",
              ].map((user, index) => (
                <motion.div
                  key={user}
                  className="p-3 rounded-md hover:bg-secondary transition-all mb-1 cursor-pointer"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-md bg-primary/20 flex items-center justify-center">
                      <span className="text-sm font-medium text-primary">
                        {user
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{user}</p>
                      <div className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full bg-green-500" />
                        <span className="text-xs text-muted-foreground">
                          Online
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <motion.div
        className="flex-1 flex flex-col"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        {/* Chat Header */}
        <div className="h-16 border-b border-border px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-secondary flex items-center justify-center">
              {selectedConversation.type === "channel" ? (
                <Hash className="w-5 h-5 text-muted-foreground" />
              ) : (
                <User className="w-5 h-5 text-primary" />
              )}
            </div>
            <div>
              <h3 className="font-medium">{selectedConversation.name}</h3>
              <p className="text-xs text-muted-foreground">
                {selectedConversation.type === "channel"
                  ? "12 members"
                  : "Active now"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="w-9 h-9 rounded-md hover:bg-secondary flex items-center justify-center transition-all">
              <Search className="w-5 h-5 text-muted-foreground" />
            </button>
            <button className="w-9 h-9 rounded-md hover:bg-secondary flex items-center justify-center transition-all">
              <MoreVertical className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              className="flex gap-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <div className="w-10 h-10 rounded-md bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-sm font-medium text-primary">
                  {message.avatar}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-medium">{message.userName}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatTime(message.timestamp)}
                  </span>
                </div>
                <p className="text-foreground leading-relaxed">
                  {message.content}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Message Input */}
        <div className="p-6 border-t border-border">
          <form onSubmit={handleSendMessage} className="flex items-end gap-3">
            <div className="flex-1">
              <div className="relative">
                <textarea
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder={`Message ${selectedConversation.name}`}
                  rows={1}
                  className="w-full bg-input-background border border-border rounded-md px-4 py-3 pr-24 focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage(e);
                    }
                  }}
                />
                <div className="absolute right-2 bottom-2 flex items-center gap-1">
                  <button
                    type="button"
                    className="w-8 h-8 rounded-md hover:bg-secondary flex items-center justify-center transition-all"
                  >
                    <Paperclip className="w-5 h-5 text-muted-foreground" />
                  </button>
                  <button
                    type="button"
                    className="w-8 h-8 rounded-md hover:bg-secondary flex items-center justify-center transition-all"
                  >
                    <Smile className="w-5 h-5 text-muted-foreground" />
                  </button>
                </div>
              </div>
            </div>
            <button
              type="submit"
              disabled={!messageInput.trim()}
              className="px-5 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}

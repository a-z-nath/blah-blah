"use client";
import { MessageSquare, Zap, Shield, Users } from "lucide-react";
import { motion } from "motion/react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* Hero Section */}
      <div className="relative">
        {/* Animated background gradient */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute top-1/3 -right-1/4 w-96 h-96 bg-accent/15 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.header
            className="flex items-center justify-between mb-24"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-display text-xl tracking-tight">
                Conversa
              </span>
            </div>
            <nav className="flex items-center gap-6">
              <Link
                href="/login"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-6 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all"
              >
                Get Started
              </Link>
            </nav>
          </motion.header>

          {/* Hero Content */}
          <div className="max-w-4xl mx-auto text-center space-y-8 py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h1 className="font-display text-7xl tracking-tight mb-6">
                Communication
                <br />
                <span className="text-primary">Reimagined</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                A real-time messaging platform designed for seamless
                collaboration, built with modern design principles and
                thoughtful interactions.
              </p>
            </motion.div>

            <motion.div
              className="flex items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                href="/login"
                className="px-8 py-4 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-all text-lg"
              >
                Start Chatting
              </Link>
              <button className="px-8 py-4 bg-card border border-border text-foreground rounded-md hover:bg-secondary transition-all text-lg">
                Learn More
              </button>
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto mt-32 mb-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description:
                  "Real-time messaging with instant delivery and seamless synchronization across all devices.",
              },
              {
                icon: Shield,
                title: "Secure & Private",
                description:
                  "End-to-end encryption ensures your conversations remain private and protected.",
              },
              {
                icon: Users,
                title: "Team Collaboration",
                description:
                  "Built for teams with channels, direct messages, and powerful organization tools.",
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                className="bg-card border border-border rounded-md p-8 hover:border-primary/50 transition-all group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

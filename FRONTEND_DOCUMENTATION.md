# Botmind AI - Frontend Documentation

This document provides a comprehensive overview of the Botmind AI frontend platform, its architecture, feature modules, and design philosophy.

## 🚀 Overview
Botmind AI is a premium SaaS platform designed for managing AI-driven customer interactions. It provides tools for training knowledge bases, managing leads, and deploying embeddable chat widgets with real-time monitoring and analytics.

---

## 🛠 Tech Stack
- **Framework**: React 19 with TypeScript
- **Styling**: Tailwind CSS (Utility-first) + Vanilla CSS (Custom Keyframes & Scrollbars)
- **State Management**: Zustand (Auth & UI State)
- **Data Fetching**: React Query (TanStack Query) for caching and synchronization
- **Icons**: Lucide React
- **Charts**: Recharts
- **Animations**: Framer Motion + CSS Keyframes
- **Build Tool**: Vite

---

## ✨ Core Feature Modules

### 1. Authentication Suite
A high-conversion, dual-pane authentication system featuring:
- **Premium Login/Signup**: Modern split-layout with glassmorphic input fields and interactive mesh gradients.
- **Form Validation**: Real-time feedback and secure password handling.
- **Session Management**: Persistent JWT-based authentication.

### 2. Intelligent Dashboard
A high-level command center for platform analytics:
- **Key Metrics Grid**: Real-time tracking of Requests, Tokens (Input/Output), Cost, and Cache Hits.
- **Intelligence Velocity Chart**: A premium, interactive area chart visualizing token distribution over a 7-day period.
- **System Status**: Live monitoring of API health and workspace configuration.

### 3. Knowledge Base Engine
The core training ground for your AI:
- **Multi-Source Ingestion**:
  - **Text**: Direct content input for quick snippets.
  - **URL**: Web scraping capability to ingest entire web pages.
  - **File Upload**: Support for PDF and text documents.
- **Processing Management**: Real-time status tracking for document chunking and embedding.

### 4. Conversations & History
A full-featured interface for auditing AI interactions:
- **Session Explorer**: Sidebar for navigating past chat sessions with pagination.
- **Transcript Viewer**: Elegant message bubbles with distinct styles for users and the AI assistant.
- **Timestamp Tracking**: Precise recording of every interaction.

### 5. Lead Management
Turn conversations into customers:
- **Contact CRM**: A specialized table for viewing leads captured by the widget.
- **Lead Scoring**: Classification system for "Hot", "Warm", and "Cold" prospects.
- **Search & Filter**: Real-time search and tag-based filtering.

### 6. Configuration & Developer Tools
- **API Key Management**: Secure generation and revocation of keys for programmatic access.
- **Webhook Integration**: 
  - Register endpoints for real-time event notifications.
  - Supports Slack, Zapier, and Custom Webhooks.
  - **Dispatch Testing**: Built-in tool to verify endpoint connectivity.

---

## 🧩 Embeddable Chatbot Widget
A standalone, lightweight JavaScript bundle designed for external integration:
- **Zero Dependencies**: IIFE bundle with absolute style isolation using **Shadow DOM**.
- **Dynamic Configuration**: Loads context based on `data-api-key` attributes.
- **Premium UI**: Smooth toggle animations and a refined chat interface.

---

## 🎨 Design Philosophy
The platform follows a **"Premium AI"** design language:
- **Glassmorphism**: Use of translucent backgrounds and `backdrop-blur` for depth.
- **Vibrant Aesthetic**: A curated palette centered around deep purples and indigo accents.
- **Micro-interactions**: Hover effects, entrance animations, and subtle keyframes to make the UI feel "alive".
- **Responsive Layout**: Fully optimized for Desktop and Tablet views with a collapsible sidebar system.

---

## 📂 Project Structure
```bash
src/
├── components/     # Reusable UI elements & Protected routes
├── pages/          # Full-page feature modules
├── services/       # API integration layer (Axios/Fetch)
├── store/          # Zustand state definitions
└── widget/         # Standalone chatbot widget source
```

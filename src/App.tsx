/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { User } from 'firebase/auth';
import { initAuth, googleSignIn, setAccessToken } from './firebase';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ChatInterface from './components/ChatInterface';
import LegalLibraryComponent from './components/LegalLibraryComponent';
import DocumentGeneratorComponent from './components/DocumentGeneratorComponent';
import LawyerDirectory from './components/LawyerDirectory';
import EmergencyHelpComponent from './components/EmergencyHelpComponent';
import DashboardComponent from './components/DashboardComponent';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import { ChatMessage } from './types';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeChatHistory, setActiveChatHistory] = useState<ChatMessage[] | null>(null);
  const [activeLibraryCategoryId, setActiveLibraryCategoryId] = useState<string | null>(null);

  // Initialize Auth state listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (user, token) => {
        setCurrentUser(user);
        if (token) {
          setAccessToken(token);
        }
      },
      () => {
        setCurrentUser(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleGoogleSignIn = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setCurrentUser(result.user);
      }
    } catch (err) {
      console.error('Login error in App:', err);
    }
  };

  const handleLogoutState = () => {
    setCurrentUser(null);
    setCurrentTab('home');
  };

  const handleNavigate = (tab: string, arg?: string) => {
    setCurrentTab(tab);
    if (tab === 'library') {
      setActiveLibraryCategoryId(arg || null);
    } else {
      setActiveLibraryCategoryId(null);
    }
    // Clear chat history resume if they browse manually back to assistant
    if (tab !== 'assistant') {
      setActiveChatHistory(null);
    }
  };

  const handleSelectSavedChat = (history: ChatMessage[]) => {
    setActiveChatHistory(history);
    setCurrentTab('assistant');
  };

  const handleNavigateToLibrary = (categoryId: string) => {
    setActiveLibraryCategoryId(categoryId);
    setCurrentTab('library');
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#030712]">
      {/* Header Navigation */}
      <Navbar
        currentTab={currentTab}
        onTabChange={(tab) => handleNavigate(tab)}
        currentUser={currentUser}
        onGoogleSignIn={handleGoogleSignIn}
      />

      {/* Main Screen Router */}
      <main className="flex-grow animate-in fade-in duration-300">
        {currentTab === 'home' && (
          <Hero
            onNavigate={(tab, arg) => handleNavigate(tab, arg)}
            currentUser={currentUser}
            onGoogleSignIn={handleGoogleSignIn}
          />
        )}

        {currentTab === 'assistant' && (
          <ChatInterface
            currentUser={currentUser}
            activeChatHistory={activeChatHistory}
            onChatSaved={() => {}}
          />
        )}

        {currentTab === 'library' && (
          <LegalLibraryComponent
            currentUser={currentUser}
            activeCategoryId={activeLibraryCategoryId}
          />
        )}

        {currentTab === 'documents' && (
          <DocumentGeneratorComponent
            currentUser={currentUser}
          />
        )}

        {currentTab === 'lawyers' && (
          <LawyerDirectory
            currentUser={currentUser}
          />
        )}

        {currentTab === 'emergency' && (
          <EmergencyHelpComponent />
        )}

        {currentTab === 'dashboard' && currentUser && (
          <DashboardComponent
            currentUser={currentUser}
            onLogout={handleLogoutState}
            onSelectSavedChat={handleSelectSavedChat}
            onNavigateToLibrary={handleNavigateToLibrary}
          />
        )}

        {currentTab === 'about' && (
          <AboutUs />
        )}

        {currentTab === 'contact' && (
          <ContactUs />
        )}
      </main>

      {/* Footer Disclaimer */}
      <Footer onTabChange={(tab) => handleNavigate(tab)} />
    </div>
  );
}


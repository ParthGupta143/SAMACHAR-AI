import { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { getCategories } from './api';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import ArticleDetail from './pages/ArticleDetail';
import QuizPage from './pages/QuizPage';
import WeeklyDigest from './pages/WeeklyDigest';
import ProfilePage from './pages/ProfilePage';

import LandingPage from './components/landing/LandingPage';

export default function App() {
  const { isSignedIn, isLoaded } = useUser();

  // -----------------------------
  // Existing dashboard state
  // -----------------------------
  const [currentArticle, setCurrentArticle] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showQuiz, setShowQuiz] = useState(false);
  const [showDigest, setShowDigest] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // -----------------------------
  // Load categories
  // -----------------------------
  useEffect(() => {
    getCategories()
      .then((r) => setCategories(r.data.categories || []))
      .catch(console.error);
  }, []);

  // -----------------------------
  // Return to dashboard home
  // -----------------------------
  const goHome = () => {
    setCurrentArticle(null);
    setShowQuiz(false);
    setShowDigest(false);
    setShowProfile(false);
    setSearchQuery('');
    setSelectedCategory(null);
  };

  // -----------------------------
  // Profile
  // -----------------------------
  const goProfile = () => {
    setShowProfile(true);
    setShowQuiz(false);
    setShowDigest(false);
    setCurrentArticle(null);
  };

  // -----------------------------
  // Wait for Clerk
  // -----------------------------
  if (!isLoaded) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white">
        <div className="text-sm text-slate-500">
          Loading Samachar.AI...
        </div>
      </div>
    );
  }

  // -----------------------------
  // NOT LOGGED IN
  // Show landing page
  // -----------------------------
  if (!isSignedIn) {
    return <LandingPage />;
  }

  // -----------------------------
  // LOGGED IN
  // Show dashboard
  // -----------------------------
  return (
    <div className="font-sans">
      <Navbar
        onSearch={setSearchQuery}
        onQuiz={() => {
          setShowQuiz(true);
          setShowDigest(false);
          setShowProfile(false);
          setCurrentArticle(null);
        }}
        onDigest={() => {
          setShowDigest(true);
          setShowQuiz(false);
          setShowProfile(false);
          setCurrentArticle(null);
        }}
        onHome={goHome}
        onProfile={goProfile}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />

      {showProfile ? (
        <ProfilePage onBack={goHome} />
      ) : showQuiz ? (
        <QuizPage onBack={goHome} />
      ) : showDigest ? (
        <WeeklyDigest
          onBack={goHome}
          onArticleClick={setCurrentArticle}
        />
      ) : currentArticle ? (
        <ArticleDetail
          articleId={currentArticle}
          onBack={goHome}
        />
      ) : (
        <Home
          onArticleClick={setCurrentArticle}
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
        />
      )}
    </div>
  );
}
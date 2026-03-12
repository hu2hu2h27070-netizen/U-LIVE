import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect } from 'react';
import { Toaster } from './components/ui/sonner';
import { LanguageProvider } from './contexts/LanguageContext';
import { AppSettingsProvider } from './contexts/AppSettingsContext';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { OfflineBanner } from './components/ui/OfflineBanner';
import { registerServiceWorker } from './utils/registerSW';
import { initPerformanceMonitoring } from './utils/performance';
import { Home } from './pages/Home';
import { ForYouFeed } from './pages/ForYouFeed';
import { FollowingFeed } from './pages/FollowingFeed';
import { Search } from './pages/Search';
import { Upload } from './pages/Upload';
import { Profile } from './pages/Profile';
import { Following } from './pages/Following';
import { Followers } from './pages/Followers';
import { Notifications } from './pages/Notifications';
import { Messages } from './pages/Messages';
import { Chat } from './pages/Chat';
import { Stories } from './pages/Stories';
import { SoundsLibrary } from './pages/SoundsLibrary';
import { Analytics } from './pages/Analytics';
import { Challenges } from './pages/Challenges';
import { Favorites } from './pages/Favorites';
import { LiveStream } from './pages/LiveStream';
import { VideoEditor } from './pages/VideoEditor';
import { Gifts } from './pages/Gifts';
import { Earnings } from './pages/Earnings';
import { Settings } from './pages/Settings';
import { Privacy } from './pages/Privacy';
import { Onboarding } from './pages/Onboarding';
import { SignupForm } from './components/SignupForm';
import { LoginForm } from './components/LoginForm';
import { BottomNav } from './components/BottomNav';
import { AdminLogin } from './pages/AdminLogin';
import { Dashboard } from './pages/Dashboard';
import { IconGallery } from './pages/IconGallery';
import { Rewards } from './pages/Rewards';
import { Shop } from './pages/Shop';
import { Cart } from './pages/Cart';
import { ProductDetails } from './pages/ProductDetails';
import { Orders } from './pages/Orders';
import { SellProduct } from './pages/SellProduct';
import { AIEditor } from './pages/AIEditor';
import { AudioRooms } from './pages/AudioRooms';
import { Courses } from './pages/Courses';
import { CourseDetails } from './pages/CourseDetails';
import { CreateCourse } from './pages/CreateCourse';
import { AvatarCreator } from './pages/AvatarCreator';
import { NFTMarketplace } from './pages/NFTMarketplace';
import { CreateNFT } from './pages/CreateNFT';
import { CreateDuet } from './pages/CreateDuet';
import { TwoFactorAuth } from './pages/TwoFactorAuth';
import { LiveStreams } from './pages/LiveStreams';
import { Leaderboards } from './pages/Leaderboards';
import { Communities } from './pages/Communities';

export default function App() {
  // تفعيل Service Worker وقياس الأداء
  useEffect(() => {
    // تسجيل Service Worker
    registerServiceWorker();
    
    // تهيئة قياس الأداء
    if (process.env.NODE_ENV === 'production') {
      initPerformanceMonitoring();
    }
    
    // إضافة ARIA attributes للتطبيق
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
  }, []);

  return (
    <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ThemeProvider>
        <LanguageProvider>
          <AppSettingsProvider>
            <AuthProvider>
              <OfflineBanner />
              
              <Routes>
                {/* صفحة الترحيب - الصفحة الرئيسية */}
                <Route path="/welcome" element={<Onboarding />} />
                
                {/* الصفحة الرئيسية مع التبويبات (لك / أتابعهم) */}
                <Route path="/" element={<MainLayout><Home /></MainLayout>} />
                <Route path="/feed" element={<MainLayout><Home /></MainLayout>} />
                
                {/* صفحة البحث */}
                <Route path="/search" element={<MainLayout><Search /></MainLayout>} />
                
                {/* صفحة رفع الفيديو */}
                <Route path="/upload" element={<MainLayout><Upload /></MainLayout>} />
                
                {/* صفحة الإشعارات */}
                <Route path="/notifications" element={<MainLayout><Notifications /></MainLayout>} />
                
                {/* صفحة الرسائل */}
                <Route path="/messages" element={<MainLayout><Messages /></MainLayout>} />
                
                {/* صفحة المحادثة */}
                <Route path="/chat/:conversationId" element={<Chat />} />
                
                {/* صفحة القصص */}
                <Route path="/stories" element={<Stories />} />
                
                {/* صفحة مكتبة الأصوات */}
                <Route path="/sounds" element={<MainLayout><SoundsLibrary /></MainLayout>} />
                
                {/* صفحة التحليلات */}
                <Route path="/analytics" element={<MainLayout><Analytics /></MainLayout>} />
                
                {/* صفحة التحديات */}
                <Route path="/challenges" element={<MainLayout><Challenges /></MainLayout>} />
                
                {/* صفحة الترتيب العام */}
                <Route path="/leaderboards" element={<MainLayout><Leaderboards /></MainLayout>} />
                
                {/* صفحة المجتمعات */}
                <Route path="/communities" element={<MainLayout><Communities /></MainLayout>} />
                
                {/* صفحة المفضلة */}
                <Route path="/favorites" element={<MainLayout><Favorites /></MainLayout>} />
                
                {/* صفحة البث المباشر */}
                <Route path="/live" element={<LiveStream />} />
                <Route path="/live/streams" element={<MainLayout><LiveStreams /></MainLayout>} />
                <Route path="/live/:streamId" element={<LiveStream />} />
                
                {/* صفحة محرر الفيديو */}
                <Route path="/editor" element={<VideoEditor />} />
                
                {/* صفحة الهدايا */}
                <Route path="/gifts" element={<MainLayout><Gifts /></MainLayout>} />
                
                {/* صفحة الأرباح */}
                <Route path="/earnings" element={<MainLayout><Earnings /></MainLayout>} />
                
                {/* صفحة الإعدادات */}
                <Route path="/settings" element={<MainLayout><Settings /></MainLayout>} />
                
                {/* صفحة الخصوصية */}
                <Route path="/privacy" element={<MainLayout><Privacy /></MainLayout>} />
                
                {/* صفحة البروفايل */}
                <Route path="/profile/:userId" element={<MainLayout><Profile /></MainLayout>} />
                
                {/* صفحات المتابعين والمتابَعين */}
                <Route path="/following/:userId" element={<MainLayout><Following /></MainLayout>} />
                <Route path="/followers/:userId" element={<MainLayout><Followers /></MainLayout>} />
                
                {/* صفحة تسجيل الدخول/التسجيل */}
                <Route path="/login" element={<SignupForm />} />
                <Route path="/signin" element={<LoginForm />} />
                
                {/* صفحة معرض الأيقونات */}
                <Route path="/icons" element={<MainLayout><IconGallery /></MainLayout>} />
                
                {/* صفحة المكافآت والنقاط */}
                <Route path="/rewards" element={<MainLayout><Rewards /></MainLayout>} />
                
                {/* صفحات المتجر */}
                <Route path="/shop" element={<MainLayout><Shop /></MainLayout>} />
                <Route path="/cart" element={<MainLayout><Cart /></MainLayout>} />
                <Route path="/product/:productId" element={<MainLayout><ProductDetails /></MainLayout>} />
                <Route path="/orders" element={<MainLayout><Orders /></MainLayout>} />
                <Route path="/sell" element={<MainLayout><SellProduct /></MainLayout>} />
                
                {/* محرر الفيديو بالذكاء الاصطناعي */}
                <Route path="/ai-editor" element={<AIEditor />} />
                
                {/* الغرف الصوتية */}
                <Route path="/audio-rooms" element={<MainLayout><AudioRooms /></MainLayout>} />
                
                {/* منصة الدورات */}
                <Route path="/courses" element={<MainLayout><Courses /></MainLayout>} />
                <Route path="/course/:courseId" element={<MainLayout><CourseDetails /></MainLayout>} />
                <Route path="/create-course" element={<MainLayout><CreateCourse /></MainLayout>} />
                
                {/* الأفاتار الرقمي */}
                <Route path="/avatar-creator" element={<AvatarCreator />} />
                
                {/* نظام NFT */}
                <Route path="/nft-marketplace" element={<MainLayout><NFTMarketplace /></MainLayout>} />
                <Route path="/create-nft" element={<CreateNFT />} />
                
                {/* ميزة Duet (الثنائي) */}
                <Route path="/duet/:videoId" element={<CreateDuet />} />
                
                {/* المصادقة الثنائية */}
                <Route path="/2fa" element={<MainLayout><TwoFactorAuth /></MainLayout>} />
                
                {/* صفحات الإدارة */}
                <Route path="/admin" element={<AdminLogin onLoginSuccess={() => {}} />} />
                <Route path="/admin/dashboard" element={<Dashboard onLogout={() => {}} />} />
                
                {/* إعادة توجيه أي مسار غير معروف */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              
              <Toaster position="top-center" richColors />
            </AuthProvider>
          </AppSettingsProvider>
        </LanguageProvider>
      </ThemeProvider>
    </Router>
  );
}

// Layout مع شريط التنقل السفلي
function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <BottomNav />
    </>
  );
}

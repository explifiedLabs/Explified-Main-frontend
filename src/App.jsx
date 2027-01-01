import { BrowserRouter, Routes, Route } from "react-router";
import { lazy, Suspense, useEffect } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { Provider, useDispatch } from "react-redux";
import store from "./redux/store.js";

import LandingLayout from "./components/layout/LandingLayout";
import Home from "./components/pages/Home";

import { CMSProvider } from "./hooks/useCMS.jsx";
import ExplifiedLabs from "./components/pages/LabsPage.jsx";
import Lurphfe from "./components/pages/LurphPage.jsx";
import MarketplaceDashboard from "./components/pages/Dashboard.jsx";
import ProtectedRoute from "./lib/ProtectedRoute.jsx";
import SummifyLanding from "./components/pages/SummifyLanding.jsx";
import LoginPage from "./components/pages/LoginPage.jsx";
import { restoreSession } from "./redux/authSlice";
import ContactPage from "./components/pages/contactUs.jsx";
import PricingPage from "./components/pages/PaymentPage.jsx";
import CheckoutPage from "./components/pages/Checkout.jsx";
import NeonDrift from "./components/pages/NenDrift.jsx";
import PalmReader from "./components/pages/PalmReader.jsx";
import GamesApp from "./components/pages/gamesApp.jsx";
import OrbitDash from "./components/pages/Orbitdash.jsx";
import PulseSync from "./components/pages/Pulsesync.jsx";
import CardlyticsLanding from "./components/pages/CardlyticsLanding.jsx";
import ZeroBGLanding from "./components/pages/ZeroBGLanding.jsx";
import RemoveBGLanding from "./components/pages/RemoveBGLanding.jsx";
import SectionBuilderLanding from "./components/pages/SectionBuilderLanding.jsx";
import SmartFlowLanding from "./components/pages/SmartFlowLanding.jsx";
import ToPathsLanding from "./components/pages/ToPathsLanding.jsx";
import WireframerAIV2Landing from "./components/pages/WireframerAIV2Landing.jsx";
import SkeletonLoaderLanding from "./components/pages/SkeletonLoaderLanding.jsx";
import StockerLanding from "./components/pages/StockerLanding.jsx";
import ThemeSwitcherLanding from "./components/pages/ThemeSwitcherLanding.jsx";
import SquishLanding from "./components/pages/SquishLanding.jsx";
import WireframerAILanding from "./components/pages/WireframerAILanding.jsx";
import VerdictLanding from "./components/pages/VerdictLanding.jsx";
import ProgrssLanding from "./components/pages/ProgrssLanding.jsx";
import SummifyLandingNew from "./components/pages/SummifyLandingNew.jsx";
import ConfettiFlowLanding from "./components/pages/ConfettiFlowLanding.jsx";
import UploadKitLanding from "./components/pages/UploadKitLanding.jsx";
import BoardBriefLanding from "./components/pages/BoardBriefLanding.jsx";
import SecureNotesLanding from "./components/pages/SecureNotesLanding.jsx";
import DownloaderLanding from "./components/pages/DownloaderLanding.jsx";
import BlogLiftLanding from "./components/pages/BlogLiftLanding.jsx";
import StockLynLanding from "./components/pages/StockLynLanding.jsx";
import LocaleMateLanding from "./components/pages/LocaleMateLanding.jsx";
import UpsellFlowLanding from "./components/pages/UpsellFlowLanding.jsx";
import CartMendLanding from "./components/pages/CartMendLanding.jsx";
import CrossCurrencyLanding from "./components/pages/CrossCurrencyLanding.jsx";
import FormMakerLanding from "./components/pages/FormMakerLanding.jsx";
import StockSignalLanding from "./components/pages/StockSignalLanding.jsx";
import AnnounceMateLanding from "./components/pages/AnnounceMateLanding.jsx";
import FigmaToCodeLanding from "./components/pages/FigmaToCodeLanding.jsx";
import GlyphLanding from "./components/pages/GlyphLanding.jsx";
import InteractionsCloneLanding from "./components/pages/InteractionsCloneLanding.jsx";
import IsomectiveLanding from "./components/pages/IsomectiveLanding.jsx";
import LinkToDocumentLanding from "./components/pages/LinkToDocumentLanding.jsx";
import MapsIntoFigmaLanding from "./components/pages/MapsIntoFigmaLanding.jsx";
import MobileUIKitBuilderLanding from "./components/pages/MobileUIKitBuilderLanding.jsx";
import FontDeckLanding from "./components/pages/FontDeckLanding.jsx";
import FrameEditLanding from "./components/pages/FrameEditLanding.jsx";
import SmartExporterLanding from "./components/pages/SmartExporterLanding.jsx";
import QRCodeCanvasLanding from "./components/pages/QRCodeCanvasLanding.jsx";
import GifExportLanding from "./components/pages/GifExportLanding.jsx";
import ComponentDifferenceLanding from "./components/pages/ComponentDifferenceLanding.jsx";
import IconGeneratorLanding from "./components/pages/IconGeneratorLanding.jsx";
import DesignTokenLanding from "./components/pages/DesignTokenLanding.jsx";
import TableFlowLanding from "./components/pages/TableFlowLanding.jsx";
import SlideFlowLanding from "./components/pages/SlideFlowLanding.jsx";
import ColorPaletteLanding from "./components/pages/ColorPaletteLanding.jsx";
import WavesCurvesLanding from "./components/pages/WavesCurvesLanding.jsx";
import PDFImageExtractorLanding from "./components/pages/PDFImageExtractorLanding.jsx";
import AvatarFlowLanding from "./components/pages/AvatarFlowLanding.jsx";
import TaskFlowLanding from "./components/pages/TaskFlowLanding.jsx";
import BoardDeclutterLanding from "./components/pages/BoardDeclutterLanding.jsx";
import SmartAttachmentsLanding from "./components/pages/SmartAttachmentsLanding.jsx";
import EasyApproveLanding from "./components/pages/EasyApproveLanding.jsx";
import QuickShotLanding from "./components/pages/QuickShotLanding.jsx";
import DocifyWebLanding from "./components/pages/DocifyWebLanding.jsx";
import PauseCardLanding from "./components/pages/PauseCardLanding.jsx";
import VidSumLanding from "./components/pages/VidSumLanding.jsx";
import CommentAILanding from "./components/pages/CommentAILanding.jsx";

const ExplifiedBlog = lazy(() => import("./components/pages/BlogPage"));
const BlogPostDetail = lazy(() => import("./components/pages/BlogPostDetail"));
const DynamicPage = lazy(() => import("./components/pages/DynamicPage"));
const AboutUs = lazy(() => import("./components/pages/About"));
const RefundTerms = lazy(() => import("./components/pages/RefundTerms"));
const Partners = lazy(() => import("./components/pages/Partners"));
const TermsOfService = lazy(() => import("./components/pages/TermsOfService"));
const PrivacyPolicy = lazy(() => import("./components/pages/PrivacyPolicy"));

const PageLoader = () => <div className="min-h-screen bg-transparent"></div>;

function AppRoutes() {
  const dispatch = useDispatch();

  // Restore session on every page load / refresh
  useEffect(() => {
    dispatch(restoreSession());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<LandingLayout />}>
            <Route index element={<Home />} />
            {/* Figma */}
            <Route path="zerobg" element={<ZeroBGLanding />} />
            <Route path="removebg" element={<RemoveBGLanding />} />
            <Route path="section-builder" element={<SectionBuilderLanding />} />
            <Route path="smartflow" element={<SmartFlowLanding />} />
            <Route path="to-paths" element={<ToPathsLanding />} />
            <Route path="skeleton-loader" element={<SkeletonLoaderLanding />} />
            <Route path="stocker" element={<StockerLanding />} />
            <Route path="theme-switcher" element={<ThemeSwitcherLanding />} />
            <Route path="squish" element={<SquishLanding />} />
            <Route path="wireframerai" element={<WireframerAIV2Landing />} />
            <Route path="figma-to-code" element={<FigmaToCodeLanding />} />
            <Route path="glyph" element={<GlyphLanding />} />
            <Route
              path="interactions-clone"
              element={<InteractionsCloneLanding />}
            />
            <Route path="isomective" element={<IsomectiveLanding />} />
            <Route
              path="link-to-document"
              element={<LinkToDocumentLanding />}
            />
            <Route path="maps-into-figma" element={<MapsIntoFigmaLanding />} />
            <Route
              path="mobile-ui-kit-builder"
              element={<MobileUIKitBuilderLanding />}
            />
            <Route path="fontdeck" element={<FontDeckLanding />} />
            <Route path="frameedit" element={<FrameEditLanding />} />
            <Route path="smart-explorer" element={<SmartExporterLanding />} />
            <Route path="qr-code-canvas" element={<QRCodeCanvasLanding />} />
            <Route path="avatarflow" element={<AvatarFlowLanding />} />
            <Route
              path="pdf-image-extractor"
              element={<PDFImageExtractorLanding />}
            />
            <Route path="waves-curves" element={<WavesCurvesLanding />} />
            <Route
              path="color-palette-generator"
              element={<ColorPaletteLanding />}
            />
            <Route path="slideflow" element={<SlideFlowLanding />} />
            <Route path="tableflow" element={<TableFlowLanding />} />
            <Route
              path="design-token-generator"
              element={<DesignTokenLanding />}
            />
            <Route path="icon-generator" element={<IconGeneratorLanding />} />
            <Route
              path="component-difference"
              element={<ComponentDifferenceLanding />}
            />
            <Route path="gif-export" element={<GifExportLanding />} />
            {/* Trello */}
            <Route path="boardbrief" element={<BoardBriefLanding />} />
            <Route path="cardlytics" element={<CardlyticsLanding />} />
            <Route path="downloader" element={<DownloaderLanding />} />
            <Route path="securenotes" element={<SecureNotesLanding />} />
            <Route path="taskflow" element={<TaskFlowLanding />} />
            <Route path="board-declutter" element={<BoardDeclutterLanding />} />
            <Route path="easy-approve" element={<EasyApproveLanding />} />
            <Route path="progress" element={<ProgrssLanding />} />
            <Route path="summify" element={<SummifyLandingNew />} />
            <Route
              path="smart-attachments"
              element={<SmartAttachmentsLanding />}
            />
            <Route path="quickshot" element={<QuickShotLanding />} />
            <Route path="docify-web" element={<DocifyWebLanding />} />
            <Route path="pause-card" element={<PauseCardLanding />} />
            <Route path="vidsum" element={<VidSumLanding />} />
            <Route path="comment-ai" element={<CommentAILanding />} />
            {/* Shopify */}
            <Route path="verdict" element={<VerdictLanding />} />
            <Route path="uploadkit" element={<UploadKitLanding />} />
            <Route path="confettiflow" element={<ConfettiFlowLanding />} />
            <Route path="bloglift" element={<BlogLiftLanding />} />
            <Route path="stocklyn" element={<StockLynLanding />} />
            <Route path="localemate" element={<LocaleMateLanding />} />
            <Route path="upsellflow" element={<UpsellFlowLanding />} />
            <Route path="cartmend" element={<CartMendLanding />} />
            <Route path="crosscurrency" element={<CrossCurrencyLanding />} />
            <Route path="formmaker" element={<FormMakerLanding />} />
            <Route path="stocksignal" element={<StockSignalLanding />} />
            <Route path="announcemate" element={<AnnounceMateLanding />} />
            {/* // */}
            <Route path="blog" element={<ExplifiedBlog />} />
            <Route path="blog/:slug" element={<BlogPostDetail />} />
            <Route path="about" element={<AboutUs />} />
            <Route path="refund-terms" element={<RefundTerms />} />
            <Route path="partners" element={<Partners />} />
            <Route path="terms-of-service" element={<TermsOfService />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="labs" element={<ExplifiedLabs />} />
            <Route path="pricing" element={<PricingPage />} />
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="cardlytics/checkout" element={<CheckoutPage />} />
            <Route path="apps" element={<GamesApp />} />{" "}
            <Route path="apps/neon-drift" element={<NeonDrift />} />
            <Route path="apps/palm-reader" element={<PalmReader />} />
            <Route path="apps/orbit-dash" element={<OrbitDash />} />
            <Route path="apps/pulse-sync" element={<PulseSync />} />
            <Route
              path="/trello/power-ups/summify"
              element={<SummifyLanding />}
            />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="/lurph" element={<Lurphfe />} />
            <Route path=":slug" element={<DynamicPage />} />
          </Route>

          <Route
            path="dashboard"
            element={
              <ProtectedRoute>
                <MarketplaceDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="login" element={<LoginPage />} />
        </Routes>
      </Suspense>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
        toastStyle={{
          backgroundColor: "#0f0f0f",
          color: "#ffffff",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
        progressStyle={{ background: "#23b5b5" }}
      />
    </BrowserRouter>
  );
}

function App() {
  return (
    <Provider store={store}>
      <CMSProvider>
        <AppRoutes />
      </CMSProvider>
    </Provider>
  );
}

export default App;

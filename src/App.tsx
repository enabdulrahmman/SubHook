import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Brain,
  Palette,
  GraduationCap,
  Briefcase,
  Compass,
  ShoppingBag,
  Sparkles,
  PenTool,
  Image,
  Video,
  Cpu,
  Feather,
  Layers,
  Clapperboard,
  Linkedin,
  Award,
  BookOpen,
  Presentation,
  Mail,
  Database,
  CheckSquare,
  Settings,
  FileText,
  Calendar,
  Megaphone,
  LineChart,
  Globe,
  Share2,
  ShieldAlert,
  Gift,
  Percent,
  Star,
  Check,
  Plus,
  Minus,
  Trash2,
  Search,
  User,
  Copy,
  Phone,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Volume2,
  CheckCircle2,
  MessageCircle,
  HelpCircle
} from 'lucide-react';
import { CATEGORIES, SERVICE_ITEMS, TESTIMONIALS, FAQS } from './data';
import { ServiceItem, InquiryItem } from './types';

// Matching icon components dynamically
const IconMap: { [key: string]: any } = {
  Brain,
  Palette,
  GraduationCap,
  Briefcase,
  Compass,
  ShoppingBag,
  Sparkles,
  MessageCircle,
  PenTool,
  Image,
  Video,
  Cpu,
  Feather,
  Layers,
  Clapperboard,
  Linkedin,
  Award,
  BookOpen,
  Presentation,
  Mail,
  Database,
  CheckSquare,
  Settings,
  FileText,
  Calendar,
  Megaphone,
  LineChart,
  Globe,
  Share2,
  ShieldAlert,
  Gift,
  Percent
};

export default function App() {
  // Navigation & UI States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedService, setExpandedService] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sound effects or feedback states
  const [copiedNumber, setCopiedNumber] = useState(false);

  // Cart / Inquiry State
  const [cart, setCart] = useState<InquiryItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customInquiryNotes, setCustomInquiryNotes] = useState('');
  const [isCartVisible, setIsCartVisible] = useState(false);

  // Alert/Notification State for interactive UX representation
  const [notification, setNotification] = useState<string | null>(null);

  const WHATSAPP_NUMBER = '+967772121616';

  // Floating notifications handler
  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  // Add item to custom inquiry builder
  const handleAddToInquiry = (service: ServiceItem) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.service.id === service.id);
      if (existing) {
        triggerNotification(`تم تحديث كمية: ${service.title} في سلة استفسارك`);
        return prevCart.map((item) =>
          item.service.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      triggerNotification(`تمت إضافة: ${service.title} لسلة استفسارك`);
      return [...prevCart, { service, quantity: 1, duration: '1month' }];
    });
    // Open cart drawer so user sees their smart selection immediately
    setIsCartVisible(true);
  };

  // Remove item from custom inquiry
  const handleRemoveFromInquiry = (serviceId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.service.id !== serviceId));
    triggerNotification('تم حذف الخدمة من طلبك');
  };

  // Quantity updates
  const handleUpdateQuantity = (serviceId: string, delta: number) => {
    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.service.id === serviceId) {
          const newQty = item.quantity + delta;
          return { ...item, quantity: newQty < 1 ? 1 : newQty };
        }
        return item;
      })
    );
  };

  // Duration updates
  const handleUpdateDuration = (serviceId: string, duration: '1month' | '3months' | '12months') => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.service.id === serviceId ? { ...item, duration } : item
      )
    );
    triggerNotification(`تم تعديل مدة الاشتراك بنجاح`);
  };

  // Calculate simulated estimate (some indicative pricing info as visual hook, keeping transparent warning in mind)
  const simulatedTotalEst = useMemo(() => {
    // Return mock total to show user simulated index, noting prices fluctuat depending on period
    return cart.reduce((acc, curr) => {
      let baseFactor = 1;
      if (curr.duration === '3months') baseFactor = 2.7; // discount
      if (curr.duration === '12months') baseFactor = 8.5; // bulk discount
      return acc + (curr.quantity * baseFactor);
    }, 0);
  }, [cart]);

  // Copy Engineer Number to clipboard
  const handleCopyNumber = () => {
    navigator.clipboard.writeText(WHATSAPP_NUMBER);
    setCopiedNumber(true);
    triggerNotification('تم نسخ رقم المهندس عبدالرحمن الريمي بنجاح!');
    setTimeout(() => setCopiedNumber(false), 3000);
  };

  // Build the pre-formatted beautifully aligned WhatsApp message in Arabic
  const handleInquiryCheckout = () => {
    if (cart.length === 0) {
      // Direct WhatsApp with general message
      const text = encodeURIComponent(
        `السلام عليكم مهندس عبدالرحمن الريمي، زرت موقع SubHook للاشتراكات والخدمات الرقمية وأود الاستفسار عن تفاصيل الأسعار والعروض المتوفرة حالياً.`
      );
      window.open(`https://wa.me/967772121616?text=${text}`, '_blank');
      return;
    }

    let messageText = `السلام عليكم ورحمة الله وبركاته،\n`;
    messageText += `أنا العميل: ${customerName ? customerName : 'زائر مهتم'}\n`;
    messageText += `أود الاستفسار وتأكيد حجز الخدمات التالية من منصة SubHook:\n\n`;

    cart.forEach((item, index) => {
      const durationLabel =
        item.duration === '1month'
          ? 'شهر واحد'
          : item.duration === '3months'
          ? '3 أشهر'
          : 'سنة كاملة (12 شهر)';
      messageText += `${index + 1}. *${item.service.title}*\n`;
      messageText += `   - الفئة: ${CATEGORIES.find((c) => c.id === item.service.category)?.name || ''}\n`;
      messageText += `   - المدة المطلوبة: ${durationLabel}\n`;
      messageText += `   - الكمية: ${item.quantity}\n`;
      messageText += `   - رمز وتصنيف الميزة: ${item.service.priceLabel}\n`;
      messageText += `------------------------------------\n`;
    });

    if (customInquiryNotes) {
      messageText += `\n✍️ *ملاحظات واستفسارات إضافية:*\n${customInquiryNotes}\n`;
    }

    messageText += `\n⚠️ _لقد قرأت بند تأكيد الأسعار والخصومات وأن التفعيل يتم رسمياً تماشياً مع متطلبات السعر الحالي والتوفر المباشر._\n`;
    messageText += `بانتظار تأكيد السعر النهائي ومباشرة التفعيل معكم. شكراً لكم.`;

    const encoded = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/967772121616?text=${encoded}`;
    window.open(whatsappUrl, '_blank');
  };

  // Filter service items based on Category Pill and Search input
  const filteredServices = useMemo(() => {
    return SERVICE_ITEMS.filter((service) => {
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      const matchesSearch =
        service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.features.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Dynamic quick categories listing helper
  const activeCategoryDetail = useMemo(() => {
    return CATEGORIES.find((c) => c.id === selectedCategory) || null;
  }, [selectedCategory]);

  return (
    <div className="min-h-screen bg-[#050505] text-slate-100 font-sans relative overflow-x-hidden">
      {/* Decorative Aurora Gradients */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-yellow-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] left-[10%] w-[600px] h-[600px] bg-yellow-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[30%] right-[5%] w-[450px] h-[450px] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-yellow-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Floating Notifications */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed bottom-24 right-4 left-4 md:left-auto md:right-8 z-50 glass-panel border-emerald-500/30 p-4 rounded-xl shadow-lg flex items-center gap-3 max-w-md"
          >
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
              <CheckCircle2 size={18} />
            </div>
            <p className="text-sm font-medium text-slate-100">{notification}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Sticky Navbar */}
      <header className="sticky top-0 z-40 w-full bg-black/50 backdrop-blur-md border-b border-white/10 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo with luxurious typography */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2 group">
              <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-yellow-500 to-yellow-600 flex items-center justify-center text-black border border-white/15 shadow-lg shadow-yellow-500/20 group-hover:shadow-yellow-500/40 transition-all duration-300">
                <Compass size={22} className="group-hover:rotate-45 transition-transform duration-300 text-black" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#050505] animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-white group-hover:text-yellow-500 transition-colors">
                  Sub<span className="bg-gradient-to-r from-yellow-500 to-yellow-600 bg-clip-text text-transparent">Hook</span>
                </span>
                <span className="text-[9px] text-yellow-500/80 font-semibold tracking-widest -mt-1">
                  الخيارات الرقمية الفاخرة
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <a href="#" className="text-sm font-semibold text-slate-200 hover:text-white transition-colors">الرئيسية</a>
            <a href="#catalog" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">دليل الميزات والاشتراكات</a>
            <a href="#calculator" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">المعالج الذكي للطلبات</a>
            <a href="#engineer" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">المهندس عبدالرحمن</a>
            <a href="#faqs" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">الأسئلة والضمانات</a>
          </nav>

          {/* Header Actions */}
          <div className="flex items-center gap-3">
            {/* Dynamic Cart Indicator Button */}
            <button
              id="cart-btn"
              onClick={() => setIsCartVisible(true)}
              className="relative p-2.5 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-yellow-500/30 transition-all text-slate-300 hover:text-white flex items-center gap-2"
            >
              <ShoppingBag size={20} className="text-yellow-500" />
              <span className="hidden md:inline text-xs font-semibold">سلة الاستفسارات</span>
              {cart.length > 0 && (
                <div className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                  {cart.length}
                </div>
              )}
            </button>

            {/* General Instant Chat */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold px-4.5 py-2.5 rounded-xl transition-all"
            >
              <MessageCircle size={16} />
              <span>استشارة فورية</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-slate-400 hover:text-white"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden w-full bg-[#050505] border-b border-white/10 overflow-hidden z-30"
          >
            <div className="px-4 py-6 space-y-4 flex flex-col">
              <a
                href="#"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-semibold text-white py-2 border-b border-white/5"
              >
                الرئيسية
              </a>
              <a
                href="#catalog"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-300 py-2 border-b border-white/5"
              >
                دليل الميزات والاشتراكات
              </a>
              <a
                href="#calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-300 py-2 border-b border-white/5"
              >
                المعالج الذكي للطلبات
              </a>
              <a
                href="#engineer"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-300 py-2 border-b border-white/5"
              >
                المهندس عبدالرحمن
              </a>
              <a
                href="#faqs"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-300 py-2"
              >
                الأسئلة والضمانات
              </a>

              <div className="pt-2 flex flex-col gap-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsCartVisible(true);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-black rounded-xl"
                >
                  <ShoppingBag size={18} />
                  <span>مراجعة سلة الطلبات ({cart.length})</span>
                </button>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl"
                >
                  <MessageCircle size={18} />
                  <span>تواصل عبر واتساب</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section id="hero" className="relative pt-8 pb-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero details */}
          <div className="lg:col-span-7 space-y-8 text-right">
            {/* Elegant Badge detailing seasonal discounts */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20 px-4 py-2 rounded-full shadow-inner">
              <Sparkles size={14} className="text-yellow-500 animate-pulse" />
              <span className="text-xs font-semibold bg-gradient-to-r from-yellow-400 to-amber-300 bg-clip-text text-transparent">
                عروض وخصومات موسمية كبرى تصل إلى 90% على الخدمات الفاخرة
              </span>
            </div>

            {/* Glowing Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight">
              كل اشتراكاتك وخدماتك الرقمية في{' '}
              <span className="block mt-2 bg-gradient-to-r from-yellow-500 via-amber-300 to-yellow-600 bg-clip-text text-transparent italic">
                منصة SubHook الممتازة
              </span>
            </h1>

            {/* Compelling secondary description */}
            <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed font-light max-w-2xl">
              نوفر لك تفعيلات آمنة ورسمية لأشهر تطبيقات الذكاء الاصطناعي، باقات التصميم والمونتاج، الحلول التعليمية، وحزم الأعمال والإنتاجية مع خدمات تسويقية متكاملة لتجهيز المتاجر وتواجدك الرقمي على شبكات التواصل بجودة استشارية هندسية فائقة.
            </p>

            {/* Compliant Badges emphasizing safety (Strict Anti-Ai-slop: Real human focus, No simulated system logs) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border-emerald-500/20 bg-emerald-500/[0.02]">
                <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                  <CheckCircle2 size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">تفعيل رسمي بالكامل</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">طرق ووسائل تفعيل مرخصة وقانونية</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border-amber-500/20 bg-amber-500/[0.02]">
                <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
                  <Percent size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">عروض تبدأ من 1$</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">للأعضاء الحصريين والطلاب</p>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl flex items-center gap-3 border-yellow-500/20 bg-yellow-500/[0.02]">
                <div className="p-2 bg-yellow-500/20 text-yellow-500 rounded-lg">
                  <ShieldAlert size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">حسابات شخصية حقيقية</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">سرية وثبات غير منقطع</p>
                </div>
              </div>
            </div>

            {/* Strategic Call to Action Section */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center pt-4">
              <a
                href="#catalog"
                className="glass-panel px-8 py-4 rounded-xl text-center font-bold text-black bg-gradient-to-r from-yellow-500 to-yellow-600 border-none hover:opacity-95 shadow-lg shadow-yellow-500/20 transition-all text-base"
              >
                تصفح العروض والخدمات المتاحة
              </a>
              <a
                href="#calculator"
                className="glass-panel px-8 py-4 rounded-xl text-center font-bold text-slate-200 hover:text-white border-slate-800 hover:border-yellow-500/20 transition-all text-base bg-slate-900/40"
              >
                بناء طلب تسوق واتساب
              </a>
            </div>

            {/* Important compliance check label */}
            <p className="text-xs text-slate-400/80 flex items-center gap-1.5 justify-start">
              <ShieldAlert size={13} className="text-amber-500 flex-shrink-0" />
              <span>
                نحن لا نوفر تفاعل وهمي أو متابعين مزيفين. نلتزم بنمو آمن وطبيعي لسلامة حساباتكم وجديتها.
              </span>
            </p>
          </div>

          {/* Hero interactive dashboard mock showcasing the services structure */}
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-500/10 to-yellow-600/10 rounded-3xl blur-2xl -z-10" />
            <div className="glass-panel bg-slate-900/60 rounded-3xl p-6 border-white/5 shadow-2xl space-y-5">
              {/* Fake dashboard header for SubHook stats */}
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-slate-300">نشط الآن</span>
                </div>
                <div className="flex gap-1.5 text-[11px] font-mono text-slate-400">
                  <span>من المتجر:</span>
                  <span className="text-violet-400 font-bold">7 فئات رئيسية</span>
                </div>
              </div>

              {/* Showcase items matching the requested style of prince.services */}
              <div className="space-y-3">
                <div className="p-3.5 bg-slate-950/80 border border-violet-500/15 rounded-2xl flex items-center justify-between hover:border-violet-500/30 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                      <Brain size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">الذكاء الاصطناعي</h4>
                      <p className="text-[10px] text-slate-400">ChatGPT, Midjourney $1...</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">عروض -90%</span>
                </div>

                <div className="p-3.5 bg-slate-950/80 border border-indigo-500/15 rounded-2xl flex items-center justify-between hover:border-indigo-500/30 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                      <Palette size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">باقات Adobe وتطبيقات التصميم</h4>
                      <p className="text-[10px] text-slate-400">Creative Cloud, Canva Pro</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-violet-400 bg-violet-500/10 px-2 py-0.5 rounded-md">رسمي بالكامل</span>
                </div>

                <div className="p-3.5 bg-slate-950/80 border border-yellow-500/15 rounded-2xl flex items-center justify-between hover:border-yellow-500/30 transition-all duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                      <GraduationCap size={18} />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">منصات التعليم والتطوير</h4>
                      <p className="text-[10px] text-slate-400">Coursera Plus, LinkedIn Learning</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">تفعيل آمن</span>
                </div>
              </div>

              {/* Special Offer Alert Block */}
              <div className="bg-gradient-to-tr from-amber-500/10 to-orange-500/10 border border-amber-500/20 p-4 rounded-2xl text-right relative overflow-hidden">
                <div className="absolute top-0 left-0 w-20 h-20 bg-amber-500/5 rounded-full blur-xl" />
                <h4 className="text-sm font-bold text-amber-300 flex items-center gap-1.5 justify-start">
                  <Sparkles size={16} className="text-amber-400" />
                  <span>تنويه الأسعار والعقود</span>
                </h4>
                <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                  الأسعار والخصومات تختلف وتخضع للتحديث حسب السوق وطريقة التفعيل. يتم تأكيد السعر النهائي وطريقة التفعيل مسبقاً قبل عملية الدفع وبمتابعة وإشراف مباشر من المهندس عبدالرحمن.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog Section - Filters & Dynamic Items */}
      <section id="catalog" className="bg-black/40 border-t border-b border-white/10 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <span className="text-xs font-bold tracking-widest text-yellow-500 uppercase bg-yellow-500/10 px-4 py-1.5 rounded-full">
              تصفح مستودع خدماتنا المباشرة
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-white">
              عالم حافل بالاشتراكات الرقمية والخدمات الآمنة
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              نوفر في SubHook خدمات أصلية موثوقة لحساباتك. اختر ما ينقصك اليوم، واستكشف ميزاته، ثم أضفه بلمسة واحدة لسلة طلب واتساب لتأكيد السعر وبدء تفعيله مباشرة.
            </p>
          </div>

          {/* Search Bar & Custom Categories Filter Pills */}
          <div className="space-y-6 max-w-5xl mx-auto mb-12">
            
            {/* Elegant Instant Search Input */}
            <div className="relative">
              <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                <Search size={20} />
              </div>
              <input
                type="text"
                placeholder="مثلاً: ChatGPT, Adobe, Canva, Google, زيادة الظهور أو اسم الخدمة..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-right bg-slate-950/80 border border-slate-800 focus:border-yellow-500 rounded-2xl pr-12 pl-4 py-4 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/20 transition-all font-medium text-sm md:text-base block shadow-xl"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500 hover:text-white"
                >
                  <X size={18} />
                </button>
              )}
            </div>

            {/* Responsive Categories Slide Bar */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                key="all"
                onClick={() => setSelectedCategory('all')}
                className={`relative px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm transition-all focus:outline-none ${
                  selectedCategory === 'all'
                    ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-md shadow-yellow-500/20'
                    : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-white'
                }`}
              >
                الكل ({SERVICE_ITEMS.length})
              </button>
              
              {CATEGORIES.map((category) => {
                const ItemIcon = IconMap[category.icon] || Compass;
                const count = SERVICE_ITEMS.filter((item) => item.category === category.id).length;
                const isSelected = selectedCategory === category.id;
                
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`relative px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm flex items-center gap-2 transition-all focus:outline-none ${
                      isSelected
                        ? 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black shadow-md shadow-yellow-500/20'
                        : 'bg-slate-900 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <ItemIcon size={16} />
                    <span>{category.name}</span>
                    <span className="text-[10px] bg-white/10 text-slate-300 px-1.5 py-0.5 rounded-md">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dynamic Active Description Banner */}
          {activeCategoryDetail && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-5xl mx-auto mb-8 p-4 bg-slate-900/40 border border-white/5 rounded-2xl flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-500/10 text-yellow-500 flex items-center justify-center flex-shrink-0">
                {React.createElement(IconMap[activeCategoryDetail.icon] || Compass, { size: 20 })}
              </div>
              <div>
                <h3 className="text-sm font-black text-slate-200">{activeCategoryDetail.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">{activeCategoryDetail.description}</p>
              </div>
            </motion.div>
          )}

          {/* Catalog Grid View */}
          {filteredServices.length === 0 ? (
            <div className="text-center py-16 max-w-xl mx-auto space-y-4">
              <Database size={48} className="mx-auto text-slate-600 animate-bounce" />
              <h3 className="text-lg font-bold text-slate-300">عذرًا، لم يتم العثور على أي خدمة مطابقة لبحثك</h3>
              <p className="text-xs text-slate-500">
                نوفر ميزات وحزم خاصة تناسب طلبك غير المدرجة. يمكنك التواصل مباشرة مع المهندس عبدالرحمن وسؤال وتنسيق تفعيل خدماتك المخصصة.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="px-5 py-2.5 bg-slate-900 border border-slate-800 text-slate-300 rounded-xl hover:text-white"
              >
                إظهار كافة الخدمات الرقمية
              </button>
            </div>
          ) : (
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredServices.map((service) => {
                  const ItemIcon = IconMap[service.icon] || Compass;
                  const isExpanded = expandedService === service.id;
                  const inCartCount = cart.find((item) => item.service.id === service.id)?.quantity || 0;

                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.25 }}
                      key={service.id}
                      className={`glass-panel rounded-2xl border-white/5 transition-all duration-300 shadow-lg hover:shadow-2xl hover:border-yellow-500/25 relative overflow-hidden flex flex-col justify-between ${
                        service.isPopular ? 'border-yellow-500/20 bg-gradient-to-b from-slate-900/70 to-slate-950/70' : ''
                      }`}
                    >
                      {/* Popular Indicator badge */}
                      {service.isPopular && (
                        <div className="absolute top-0 left-0 bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-bold text-[10px] font-sans px-3 py-1 rounded-br-xl select-none">
                          الأكثر طلباً واثباتاً
                        </div>
                      )}
                      {service.isSpecial && (
                        <div className="absolute top-0 left-0 bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold text-[10px] font-sans px-3 py-1 rounded-br-xl select-none">
                          عرض خاص حاد
                        </div>
                      )}

                      {/* Card Content Top */}
                      <div className="p-6 space-y-4">
                        {/* Title and Icon Area */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="w-12 h-12 rounded-2xl bg-slate-950/50 text-yellow-500 border border-white/5 flex items-center justify-center flex-shrink-0">
                            <ItemIcon size={22} className={service.isPopular ? 'animate-pulse' : ''} />
                          </div>
                          <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded-lg">
                            {service.priceLabel}
                          </span>
                        </div>

                        {/* Text and Title element */}
                        <div className="space-y-2 text-right">
                          <h3 className="text-lg font-black text-white hover:text-yellow-500 transition-colors">
                            {service.title}
                          </h3>
                          <p className="text-xs text-slate-400 font-light leading-relaxed">
                            {service.description}
                          </p>
                        </div>

                        {/* Display list of features / rules */}
                        <div className="space-y-2 pt-2">
                          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">
                            الميزات والشروط الفنية للتفعيل:
                          </span>
                          <ul className="space-y-1.5 text-right">
                            {service.features.slice(0, isExpanded ? undefined : 3).map((feat, idx) => (
                              <li key={idx} className="text-xs text-slate-300 flex items-start gap-1.5 justify-start">
                                <Check size={14} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                                <span>{feat}</span>
                              </li>
                            ))}
                          </ul>

                          {/* Expansion toggles */}
                          {service.features.length > 3 && (
                            <button
                              onClick={() => setExpandedService(isExpanded ? null : service.id)}
                              className="text-[11px] font-bold text-yellow-500 hover:text-yellow-400 flex items-center gap-1.5"
                            >
                              <span>{isExpanded ? 'عرض ميزات أقل' : `عرض ${service.features.length - 3} ميزات إضافية...`}</span>
                              <ChevronDown size={12} className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Card Action footer layout */}
                      <div className="p-6 bg-slate-950/45 border-t border-white/5 mt-auto flex items-center gap-2">
                        {/* Dynamic Cart Addition Button */}
                        <button
                          onClick={() => handleAddToInquiry(service)}
                          className={`flex-1 font-bold text-xs py-3 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
                            inCartCount > 0
                              ? 'bg-emerald-600/10 border border-emerald-500/30 text-emerald-400'
                              : 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-black shadow-lg shadow-yellow-500/10'
                          }`}
                        >
                          <ShoppingBag size={14} />
                          <span>{inCartCount > 0 ? `تمت الإضافة (${inCartCount})` : 'أضف لطلب الوتساب'}</span>
                        </button>

                        {/* Interactive WhatsApp instant info */}
                        <a
                          id={`direct-wa-${service.id}`}
                          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                            `السلام عليكم ورحمة الله وبركاته، مهندس عبد الرحمن الريمي، أود الاستفسار مباشرة عن تكلفة اشتراك وتفعيل خدمة: *${service.title}* وكيفية تفعيلها وحجزها للعمل.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-slate-900 border border-slate-800 p-3 rounded-xl hover:border-emerald-500/30 text-emerald-400 hover:bg-slate-900 transition-all flex items-center justify-center"
                          title="استفسار سريع"
                        >
                          <MessageCircle size={15} />
                        </a>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Trust Banner / No Fake social followers explanation */}
      <section className="bg-gradient-to-r from-yellow-950/10 via-[#050505] to-amber-950/10 py-12 border-b border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-4">
          <div className="inline-flex p-3 bg-rose-500/10 text-rose-400 rounded-2xl border border-rose-500/20">
            <ShieldAlert size={28} className="animate-pulse" />
          </div>
          <h3 className="text-xl md:text-2xl font-black text-white">
            مبدأ الشفافية والنزاهة المطلقة لشركة SubHook
          </h3>
          <p className="text-slate-300 text-xs md:text-sm leading-relaxed max-w-2xl mx-auto">
            ملاحظة صارمة لعملائنا الكرام والمستفيدين: <span className="text-rose-400 font-bold">لا نقدم خدمات تفاعل وهمي أو متابعين وهميين أو أي خدمة تخالف سياسات منصات التواصل الاجتماعي ومحركات البحث.</span> نركز بالكامل وحصرياً على النمو الآمن، التسويق الإلكتروني الحقيقي، وتجهيز صفحات الهبوط المتينة والمتاجر المصممة هندسياً لفرض الحضور والنمو الفعلي الطبيعي في السوق.
          </p>
        </div>
      </section>

      {/* Interactive Pricing Calculator & WhatsApp Bundle Custom Order Builder */}
      <section id="calculator" className="py-16 md:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel rounded-3xl p-6 md:p-10 border-white/5 shadow-2xl relative overflow-hidden">
          
          {/* Header background light effects */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-600/5 rounded-full blur-[80px] -z-10" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-600/5 rounded-full blur-[80px] -z-10" />

          {/* Section title */}
          <div className="text-center space-y-3 mb-8">
            <div className="inline-flex items-center gap-1 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-xs font-bold px-3 py-1 rounded-full">
              <Sparkles size={12} />
              <span>معالج حجز باقات الواتساب الذكي</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-white">بناء وتنسيق حزمة مشترياتك الرقمية</h2>
            <p className="text-slate-400 text-xs md:text-sm max-w-2xl mx-auto">
              اختر خدماتك من الكتالوج بالأعلى، ثم راجعها وعدلها هنا للحصول على حزمة منسقة ليرسلها المعالج سلفاً للمهندس عبدالرحمن الريمي مباشرة على الواتساب مع حسابات التخصيص.
            </p>
          </div>

          {/* Main Form content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Right side: Items selected in cart */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-sm font-bold text-slate-300 border-b border-white/5 pb-2">
                الخدمات التي تم اختيارها ({cart.length})
              </h3>

              {cart.length === 0 ? (
                <div className="py-12 text-center rounded-2xl bg-slate-950/60 border border-slate-900 flex flex-col items-center justify-center p-6 space-y-3">
                  <ShoppingBag size={36} className="text-slate-600" />
                  <p className="text-sm font-semibold text-slate-400">سلتك الاستفهامية فارغة حالياً</p>
                  <p className="text-xs text-slate-500">من فضلك توجه للكتالوج بالأعلى واضغط على "أضف لطلب الوتساب" لتظهر هنا وتتحكم بها.</p>
                  <a href="#catalog" className="px-5 py-2.5 bg-yellow-500/10 border border-yellow-500/30 text-yellow-500 text-xs font-bold rounded-xl hover:bg-yellow-500 hover:text-black hover:bg-yellow-500 transition-all">تصفح الخدمات بالأعلى</a>
                </div>
              ) : (
                <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
                  <AnimatePresence>
                    {cart.map((item) => {
                      const ServiceIcon = IconMap[item.service.icon] || Compass;
                      return (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          key={item.service.id}
                          className="p-4 bg-slate-950/70 border border-slate-900 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4"
                        >
                          {/* Item information */}
                          <div className="flex items-center gap-3 w-full md:w-auto">
                            <div className="w-10 h-10 rounded-xl bg-yellow-500/10 text-yellow-500 flex items-center justify-center flex-shrink-0">
                              <ServiceIcon size={18} />
                            </div>
                            <div className="text-right">
                              <h4 className="text-sm font-black text-white">{item.service.title}</h4>
                              <p className="text-[10px] text-slate-400">{item.service.priceLabel}</p>
                            </div>
                          </div>

                          {/* Control elements */}
                          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto justify-end">
                            
                            {/* Period selector */}
                            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-[10px] w-full sm:w-auto">
                              <button
                                onClick={() => handleUpdateDuration(item.service.id, '1month')}
                                className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-bold transition-all ${
                                  item.duration === '1month'
                                    ? 'bg-yellow-500 text-black shadow-sm'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                              >
                                شهر
                              </button>
                              <button
                                onClick={() => handleUpdateDuration(item.service.id, '3months')}
                                className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-bold transition-all ${
                                  item.duration === '3months'
                                    ? 'bg-yellow-500 text-black shadow-sm'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                              >
                                3 أشهر
                              </button>
                              <button
                                onClick={() => handleUpdateDuration(item.service.id, '12months')}
                                className={`flex-1 sm:flex-none px-3 py-1.5 rounded-lg font-bold transition-all ${
                                  item.duration === '12months'
                                    ? 'bg-yellow-500 text-black shadow-sm'
                                    : 'text-slate-400 hover:text-white'
                                }`}
                              >
                                سنة
                              </button>
                            </div>

                            {/* Quantity buttons */}
                            <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 p-1 rounded-xl">
                              <button
                                onClick={() => handleUpdateQuantity(item.service.id, -1)}
                                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="font-mono text-xs font-bold px-2 text-slate-200">{item.quantity}</span>
                              <button
                                onClick={() => handleUpdateQuantity(item.service.id, 1)}
                                className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            {/* Trash Delete button */}
                            <button
                              onClick={() => handleRemoveFromInquiry(item.service.id)}
                              className="p-2.5 text-rose-500 hover:bg-rose-500/10 rounded-xl transition-all border border-transparent hover:border-rose-500/20"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Left side: Client profile details & Preencoded Submit */}
            <div className="lg:col-span-5 space-y-6 bg-slate-950/80 p-6 rounded-2xl border border-white/5">
              <h3 className="text-sm font-bold text-slate-300 border-b border-white/5 pb-2">
                بيانات وجدولة تفعيل حجزك
              </h3>

              <div className="space-y-4">
                {/* Name Label */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 block text-right">أدخل اسمك الكريم (اختياري)</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-500">
                      <User size={16} />
                    </div>
                    <input
                      type="text"
                      placeholder="الأستاذ / العميل..."
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-right bg-slate-900 border border-slate-800 focus:border-yellow-500 rounded-xl pr-10 pl-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-yellow-500/30 transition-all font-medium"
                    />
                  </div>
                </div>

                {/* Notes Label */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 block text-right">أية متطلبات أو استفسارات للمهندس عبدالرحمن</label>
                  <textarea
                    placeholder="اكتب هنا بريدك المخصص للتفعيل، أو العروض التي تود السؤال عنها من أدوات الـ 1$ أو عروض الطلاب..."
                    value={customInquiryNotes}
                    onChange={(e) => setCustomInquiryNotes(e.target.value)}
                    rows={4}
                    className="w-full text-right bg-slate-900 border border-slate-800 focus:border-yellow-500 rounded-xl p-4 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-yellow-500/30 transition-all font-medium"
                  />
                </div>

                {/* Estimate indicator box */}
                <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 text-right space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">عدد الخدمات الرقمية:</span>
                    <span className="font-mono font-bold text-slate-200">{cart.length} خدمات مخصصة</span>
                  </div>
                  <div className="flex justify-between items-center text-xs border-t border-slate-800/80 pt-2">
                    <span className="text-slate-400">صلاحيات التفعيل:</span>
                    <span className="text-yellow-500 font-bold">باقات رسمية مع الضمان</span>
                  </div>
                </div>

                {/* Warning details */}
                <p className="text-[11px] text-amber-500/90 leading-relaxed font-medium bg-amber-500/10 border border-amber-500/20 p-3 rounded-xl">
                  تنبيه: يتغير توفر الحسابات الرقمية وقيمة خفض الأسعار (لمستويات تصل للأولار $1) حسب مدة الاشتراك والتوفر الفعلي. نضمن لكم تفعيلاً آمناً وتواصلاً مباشراً لتسليمه في الحال.
                </p>

                {/* Submition WhatsApp Checkout Button in emerald gradient */}
                <button
                  id="checkout-whatsapp-btn"
                  onClick={handleInquiryCheckout}
                  className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-black text-sm md:text-base py-4 px-6 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-emerald-500/20 group cursor-pointer"
                >
                  <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
                  <span>تأكيد الطلب والتواصل مباشرة للتفعيل</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Meet Engineer Abdulrahman Al-Reemi Section */}
      <section id="engineer" className="bg-[#050505] pb-16 pt-20 md:py-24 border-t border-b border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left column: Engineer profile photo / illustration badge */}
            <div className="lg:col-span-12 xl:col-span-5 relative flex justify-center">
              <div className="absolute inset-0 bg-yellow-600/5 rounded-3xl blur-3xl" />
              <div className="glass-panel text-center bg-slate-900/60 border-white/5 p-8 rounded-3xl shadow-2xl relative max-w-sm w-full space-y-4">
                {/* Mock image container indicating professional representation with Cairo look and badge */}
                <div className="relative w-40 h-40 mx-auto rounded-3xl overflow-hidden bg-gradient-to-tr from-yellow-500 to-yellow-600 border-2 border-slate-800 flex items-center justify-center shadow-lg">
                  <User size={72} className="text-black" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent flex items-end justify-center pb-2">
                    <span className="text-[10px] uppercase tracking-widest text-[#eab308] font-black">SubHook Founder</span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-xl font-black text-white">المهندس / عبدالرحمن الريمي</h3>
                  <p className="text-xs text-yellow-500 font-semibold">مستشار الحلول والتقنيات الرقمية المعتمد</p>
                  <div className="flex justify-center items-center gap-1.5 text-xs text-slate-400">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>متاح حالياً للرد والتفعيل المباشر</span>
                  </div>
                </div>

                {/* Fast action contacts */}
                <div className="pt-4 grid grid-cols-2 gap-2">
                  <button
                    onClick={handleCopyNumber}
                    className="p-3 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 hover:border-yellow-500/30 rounded-xl text-xs font-bold transition-all text-slate-300 flex items-center justify-center gap-1.5"
                  >
                    <Copy size={12} />
                    <span>{copiedNumber ? 'تم النسخ!' : 'نسخ الرقم'}</span>
                  </button>
                  <a
                    href={`tel:${WHATSAPP_NUMBER}`}
                    className="p-3 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 hover:border-yellow-500/30 rounded-xl text-xs font-bold transition-all text-slate-300 flex items-center justify-center gap-1.5"
                  >
                    <Phone size={12} />
                    <span>اتصال هاتفي</span>
                  </a>
                </div>

                {/* Subtitle link info */}
                <div className="text-[10px] text-slate-500 mt-2">
                  الموقع الرسمي ومؤسس خدمات SubHook في اليمن والشرق الأوسط
                </div>
              </div>
            </div>

            {/* Right column: Description of profile and values */}
            <div className="lg:col-span-7 space-y-6 text-right">
              <span className="text-xs font-bold text-yellow-500 bg-yellow-500/10 px-4 py-1.5 rounded-full">
                صاحب المنصة والمشرف العام
              </span>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight">
                تواصل مباشر مع مهندس التقنيات لخدمة مخصصة كلياً
              </h2>
              <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                نحن في SubHook نعمل بشعار الفخامة، النزاهة والعملية. يتم قيادة وتسيير باقة الاشتراكات تحت إشراف وتدقيق كاملين من <span className="font-bold text-yellow-500">المهندس عبدالرحمن الريمي</span>، والذي يضمن أن يطابق تفعيل جهازك المعايير الأمنية وخلوه من أخطاء التحديث، بالإضافة لتقديم الاستشارات العالية لنمو السوشيال ميديا وحزم المتاجر ومواقع المشاريع لضمان نموها كأفضل ما يكون.
              </p>

              {/* Core metrics highlighting why dealing with Ahmed / Abdulrahman */}
              <div className="space-y-4 pt-2">
                <div className="flex gap-3 items-start text-right justify-start">
                  <div className="p-2 bg-yellow-600/10 text-yellow-500 rounded-lg flex-shrink-0 mt-0.5">
                    <Check size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">تخصيص دقيق ومضمون</h4>
                    <p className="text-xs text-slate-400">نفعل الاشتراكات رسمياً وفق بريدك لتكون مالكاً أصيلاً للبرنامج.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-right justify-start">
                  <div className="p-2 bg-yellow-600/10 text-yellow-500 rounded-lg flex-shrink-0 mt-0.5">
                    <Check size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">نزاهة في التسعير والتفعيل</h4>
                    <p className="text-xs text-slate-400">نؤكد الثمن وندعم الدفع للمحفظات المحلية وتأكيد الضمان ومتابعتك حتى بعد البيع.</p>
                  </div>
                </div>

                <div className="flex gap-3 items-start text-right justify-start">
                  <div className="p-2 bg-yellow-600/10 text-yellow-500 rounded-lg flex-shrink-0 mt-0.5">
                    <Check size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">استشارة نمو وتطوير مجانية للمشاريع</h4>
                    <p className="text-xs text-slate-400">عند تفعيل المتاجر وصفحات الهبوط، يتم رسم قالب حركة مخصصة وتكامل أزرار تواصلك مجاناً.</p>
                  </div>
                </div>
              </div>

              {/* Direct big green action link */}
              <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-start">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-lg shadow-emerald-500/20 w-full sm:w-auto"
                >
                  <MessageCircle size={20} />
                  <span>تواصل المباشر مع المهندس الآن</span>
                </a>
                <span className="text-xs font-mono text-slate-400">أو اتصل بنا مباشرة: +967 772121616</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Review Matrix Section */}
      <section id="testimonials" className="py-16 md:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-12">
          <span className="text-xs font-bold text-yellow-500 bg-yellow-500/10 px-4 py-1.5 rounded-full">
            قصص نجاح وموثوقية
          </span>
          <h2 className="text-2xl md:text-3xl font-black text-white">آراء العملاء حوّل خدمات ودعم SubHook</h2>
          <p className="text-slate-400 text-xs md:text-sm">
            نفخر بمساندة مئات أصحاب المشروعات، الطلاب، والمصممين المستقلين في رحلتهم الرقمية وتسهيل تسيير أعمالهم.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((test, index) => (
            <div key={index} className="glass-panel p-6 rounded-2xl border-white/5 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                {/* Score rating star display */}
                <div className="flex gap-1 justify-start">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                {/* Content */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light text-right">
                  "{test.content}"
                </p>
              </div>

              {/* Profile bottom info */}
              <div className="flex items-center gap-3 justify-start border-t border-white/5 pt-4">
                <div className="w-10 h-10 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 flex items-center justify-center font-bold font-mono text-sm leading-none">
                  {test.name[0]}
                </div>
                <div className="text-right">
                  <h4 className="text-xs font-bold text-white">{test.name}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{test.role}</p>
                </div>
                <span className="text-[9px] text-slate-500 mr-auto">{test.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Accordion FAQ Grid */}
      <section id="faqs" className="bg-black/30 py-16 md:py-24 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 mb-12">
            <span className="text-xs font-bold text-yellow-500 bg-yellow-500/10 px-4 py-1.5 rounded-full">
              إزالة الغموض وإجابة الاستفسارات
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white">الأسئلة الشائعة وضوابط الضمان</h2>
            <p className="text-slate-400 text-xs md:text-sm">
              نجيب بشفافية تامة عن أكثر التساؤلات المتكررة حول طريقة تفعيل حزم واشتراكات SubHook وشروط الضمان.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div
                key={index}
                className="glass-panel rounded-2xl border-white/5 p-5 text-right space-y-3 hover:border-yellow-500/20 transition-all duration-300"
              >
                <h3 className="text-sm md:text-base font-black text-white flex items-center gap-2 justify-start">
                  <span className="w-6 h-6 rounded-lg bg-yellow-500/10 text-yellow-500 flex items-center justify-center text-xs font-bold font-mono">
                    {index + 1}
                  </span>
                  <span>{faq.q}</span>
                </h3>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed font-light pr-8">
                  {faq.ans}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Responsive WhatsApp Sliding drawer for instant pricing checks */}
      <AnimatePresence>
        {isCartVisible && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            {/* Backdrop filter */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartVisible(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Core Drawer Panel */}
            <div className="absolute inset-y-0 left-0 max-w-full flex pr-10 border-r border-white/10">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-[#050505] shadow-2xl relative flex flex-col justify-between"
              >
                {/* Header widget */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-slate-900/40">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="text-yellow-500" size={20} />
                    <h2 className="text-base font-black text-white">سلة استفسارات وتفعيلات SubHook</h2>
                  </div>
                  <button
                    onClick={() => setIsCartVisible(false)}
                    className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Items collection list */}
                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                  {cart.length === 0 ? (
                    <div className="py-24 text-center space-y-4">
                      <ShoppingBag size={48} className="mx-auto text-slate-700 animate-pulse" />
                      <p className="text-sm font-semibold text-slate-400">سلتك خالية تماماً للميزات</p>
                      <p className="text-xs text-slate-500">من فضلك تفحص كتالوج الخدمات المتاحة أولاً ثم أضف خدماتك المطلوبة.</p>
                      <button
                        onClick={() => {
                          setIsCartVisible(false);
                          const el = document.getElementById('catalog');
                          if (el) el.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-5 py-2.5 bg-gradient-to-r from-yellow-500 to-yellow-600 font-bold text-xs rounded-xl text-black"
                      >
                        عرض الاشتراسات الرقمية
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item) => {
                        const ServiceIcon = IconMap[item.service.icon] || Compass;
                        return (
                          <div key={item.service.id} className="p-4 bg-slate-950/80 border border-white/5 rounded-xl space-y-3">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <ServiceIcon size={16} className="text-yellow-500" />
                                <span className="text-xs font-black text-white">{item.service.title}</span>
                              </div>
                              <button
                                onClick={() => handleRemoveFromInquiry(item.service.id)}
                                className="text-rose-500 hover:text-rose-400 text-xs"
                              >
                                حذف
                              </button>
                            </div>

                            {/* Options adjust */}
                            <div className="flex items-center justify-between pt-1">
                              <div className="flex items-center gap-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
                                <button
                                  onClick={() => handleUpdateQuantity(item.service.id, -1)}
                                  className="p-1 text-slate-400 rounded hover:bg-slate-800"
                                >
                                  <Minus size={10} />
                                </button>
                                <span className="font-mono text-[11px] font-bold px-1.5 text-slate-200">{item.quantity}</span>
                                <button
                                  onClick={() => handleUpdateQuantity(item.service.id, 1)}
                                  className="p-1 text-slate-400 rounded hover:bg-slate-800"
                                >
                                  <Plus size={10} />
                                </button>
                              </div>

                              <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-[9px] text-slate-400">
                                <button
                                  onClick={() => handleUpdateDuration(item.service.id, '1month')}
                                  className={`px-2 py-1 rounded transition-all ${item.duration === '1month' ? 'bg-yellow-500 text-black font-bold' : ''}`}
                                >
                                  شهر
                                </button>
                                <button
                                  onClick={() => handleUpdateDuration(item.service.id, '3months')}
                                  className={`px-2 py-1 rounded transition-all ${item.duration === '3months' ? 'bg-yellow-500 text-black font-bold' : ''}`}
                                >
                                  3 أشهر
                                </button>
                                <button
                                  onClick={() => handleUpdateDuration(item.service.id, '12months')}
                                  className={`px-2 py-1 rounded transition-all ${item.duration === '12months' ? 'bg-yellow-500 text-black font-bold' : ''}`}
                                >
                                  سنة
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Footer submission action info */}
                {cart.length > 0 && (
                  <div className="p-6 border-t border-white/5 space-y-4 bg-slate-900/40">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-slate-400">قائمة العناصر:</span>
                      <span className="text-white font-mono font-bold">{cart.length} أنواع</span>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 block text-right">الاسم الكريم للطلب:</label>
                      <input
                        type="text"
                        placeholder="الأستاذ / العميل..."
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full text-right bg-slate-950 border border-slate-800 rounded-lg p-2 md:p-3 text-xs text-slate-200 placeholder-slate-600 focus:outline-none"
                      />
                    </div>

                    <button
                      onClick={handleInquiryCheckout}
                      className="w-full bg-[#10b981] hover:bg-[#059669] text-white font-black text-sm py-4.5 rounded-xl flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                    >
                      <MessageCircle size={18} />
                      <span>إرسال الطلب للمهندس عبر واتساب</span>
                    </button>

                    <p className="text-[10px] text-slate-500 text-center leading-relaxed">
                      الأسعار والخصومات تختلف وتخضع للتحديث حسب السوق وطريقة التفعيل. يتم تزويدكم بالتكلفة الحقيقية وضوابطها مسبقاً قبل أي دفع.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer layout */}
      <footer className="bg-[#050505] py-12 border-t border-white/5 relative z-10 text-right">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Grid of contents info */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Column 1 info */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-yellow-500 to-yellow-600 flex items-center justify-center text-black font-black font-sans text-sm">
                  S
                </div>
                <span className="text-lg font-black text-white">
                  Sub<span className="text-yellow-500">Hook</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 font-light leading-relaxed max-w-md">
                منصتكم المفضلة وخياركم الآمن للاستفادة بتفعيلات مرخصة للاشتراكات والخدمات الرقمية وتصميم المتاجر الإلكترونية وحزم صفحات الهبوط الموجهة ترويجياً للمبيعات تحت إشراف وتطبيق المهندس عبدالرحمن الريمي.
              </p>
            </div>

            {/* Column 2 links */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-200 border-r-2 border-yellow-500 pr-2">تنقل سريع</h4>
              <ul className="space-y-2 text-xs">
                <li><a href="#" className="text-slate-400 hover:text-white">الرئيسية بسب هوك</a></li>
                <li><a href="#catalog" className="text-slate-400 hover:text-white">الاشتراكات والحلول الرقمية</a></li>
                <li><a href="#calculator" className="text-slate-400 hover:text-white font-semibold text-yellow-500">آلة تنسيق طلب المبيعات</a></li>
                <li><a href="#engineer" className="text-slate-400 hover:text-white">المهندس عبدالرحمن الريمي</a></li>
              </ul>
            </div>

            {/* Column 3 specifications and warnings */}
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-200 border-r-2 border-amber-500 pr-2">سياسات وإرشادات</h4>
              <ul className="space-y-2 text-xs">
                <li className="text-slate-400 flex items-start gap-1 justify-start">
                  <Check size={12} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>تفعيل رسمي برخص بريدك الشخصي</span>
                </li>
                <li className="text-rose-400 flex items-start gap-1 justify-start">
                  <X size={12} className="text-rose-400 mt-0.5 flex-shrink-0" />
                  <span>لا ندعم أو نبيع أي متابعين وهميين</span>
                </li>
                <li className="text-amber-400 flex items-start gap-1 justify-start">
                  <ShieldAlert size={12} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <span>الأسعار تعتمد على نوع وعرض السوق للتفعيل</span>
                </li>
              </ul>
            </div>
          </div>

          <hr className="border-white/5" />

          {/* Copyrights and numbers */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              © {new Date().getFullYear()} SubHook. جميع الحقوق محفوظة لشركة سب هوك والمهندس عبدالرحمن الريمي.
            </div>
            <div className="flex items-center gap-4">
              <span>رقم التفعيل: +967 772121616</span>
              <span>•</span>
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} className="text-emerald-400 hover:text-emerald-300">واتساب مباشر</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Bottom WhatsApp Floating Button for Mobiles */}
      <div className="fixed bottom-6 left-6 z-40 hidden md:block">
        <a
          id="desktop-floating-wa"
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-14 h-14 bg-[#10b981] text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 text-xl group cursor-pointer"
          title="تواصل مباشر واتساب مع المهندس"
        >
          {/* Pulse Waves */}
          <div className="absolute inset-0 bg-[#10b981]/80 rounded-full animate-pulse-ring" />
          <MessageCircle size={24} className="relative z-10 group-hover:rotate-12 transition-transform" />
        </a>
      </div>

      {/* Mobile Sticky CTA Footer (Optimized touch targets as requested) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-[#050505]/95 backdrop-blur-md border-t border-white/5 p-3.5 flex items-center gap-3 md:hidden">
        {/* Cart access button */}
        <button
          id="mobile-bottom-cart-btn"
          onClick={() => setIsCartVisible(true)}
          className="relative bg-slate-900 border border-slate-800 p-3 rounded-xl text-slate-300 active:bg-slate-800 flex items-center justify-center transform transition-transform active:scale-95"
        >
          <ShoppingBag size={22} className="text-yellow-500" />
          {cart.length > 0 && (
            <div className="absolute -top-1 -right-1 bg-yellow-500 text-black font-mono text-[9px] w-4.5 h-4.5 rounded-full flex items-center justify-center font-bold">
              {cart.length}
            </div>
          )}
        </button>

        {/* Big WhatsApp interactive action pinned to mobile bottom */}
        <a
          id="mobile-bottom-wa-btn"
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-black py-4.5 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shadow-lg leading-none transition-all active:scale-98"
        >
          <MessageCircle size={18} />
          <span>تواصل مباشر عبر واتساب</span>
        </a>
      </div>

      {/* Spacer for bottom pinned area on mobile preview */}
      <div className="h-24 md:hidden" />
    </div>
  );
}

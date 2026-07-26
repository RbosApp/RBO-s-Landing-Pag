import { useState, useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Privacy from './Privacy'

type Language = 'en' | 'fr'

const translations = {
  en: {
    nav: {
      services: 'Services',
      demo: 'Demo',
      approach: 'Approach',
      contact: 'Contact',
      launchProject: 'Launch My Project ↗'
    },
    hero: {
      headlineLine1: 'We build your digital ecosystem',
      headlineLine2: 'Driven by AI',
      subheadline: 'From high-converting acquisition (SMM, Ads, UGC) to custom modern web and no-code app development.',
      ourServices: 'Our Services',
      seeDemo: 'See Demo'
    },
    services: {
      title: 'Our Services',
      subtitle: 'Complete digital solutions for your business',
      smm: {
        title: 'SMM & Paid Advertising',
        description: 'Maximize your ROI with data-driven targeted campaigns across Facebook, Instagram, Google Ads, and YouTube. We focus on audience targeting, conversion optimization, and measurable results.'
      },
      ugc: {
        title: 'UGC Content',
        description: 'High-quality video content creation for social feeds that engages and converts.'
      },
      website: {
        title: 'Website Creation',
        description: 'Modern, lightning-fast showcase & e-commerce websites built for speed, SEO, and high conversion.',
        link: 'Sleek & Fast Design →'
      },
      noCode: {
        title: 'No-Code Apps & AI Integration',
        description: 'AI Chatbot 24/7 customer support, Bespoke software development, UI/UX Design, and Mobile & Web apps.',
        badge: '● Hybrid AI Technology Active'
      }
    },
    demo: {
      title: 'Discover our AI Technology',
      subtitle: 'See how our artificial intelligence can revolutionize your business',
      playButton: 'Click to launch the demo'
    },
    approach: {
      title: 'From idea to launch — in weeks, not quarters.',
      steps: [
        {
          number: '01',
          title: 'Discover',
          items: ['Audit & Scoping', 'Problem test', 'Strategy alignment']
        },
        {
          number: '02',
          title: 'Design & Ship',
          items: ['Weekly demos', 'No-code agility', 'Rapid deployment']
        },
        {
          number: '03',
          title: 'Optimize',
          items: ['Data-driven iterations', 'CAC reduction', 'Conversion growth']
        }
      ]
    },
    contact: {
      badge: 'Contact',
      title: "Let's Build Together",
      subtitle: 'Our team is ready to help you bring your digital projects to life.',
      description: 'Ready to transform your digital presence? We\'re here to help you achieve your goals with cutting-edge solutions tailored to your needs.',
      descriptionLine1: 'Ready to transform your digital presence?',
      descriptionLine2: "We're here to help you achieve your goals with cutting-edge solutions tailored to your needs.",
      email: 'rbo-services@byrbo.net',
      emailLabel: 'Email',
      locationLabel: 'Location',
      locationValue: 'Global Remote Team',
      responseTimeLabel: 'Response Time',
      responseTimeValue: 'Within 24 Hours',
      nameLabel: 'Full Name or Company',
      namePlaceholder: 'John Doe',
      emailFieldLabel: 'E-mail or WhatsApp',
      emailFieldPlaceholder: 'john@example.com / +33...',
      serviceLabel: 'Service Interested In',
      servicePlaceholder: 'Select a service',
      services: {
        ads: 'SMM & Paid Advertising',
        ugc: 'UGC Content',
        website: 'Website Creation',
        noCode: 'No-Code Apps & AI'
      },
      messageLabel: 'Message (optional)',
      messagePlaceholder: 'Tell us about your project...',
      submit: 'Send Message / Launch Project',
      successMessage: 'Message sent successfully! We\'ll get back to you soon.',
      errorMessage: 'Something went wrong. Please try again.',
      sending: 'Sending...'
    },
    modal: {
      webSolutions: 'Web Solutions',
      solutions: [
        'Showcase Sites',
        'E-commerce',
        'High-converting Landing Pages',
        'Portfolios'
      ],
      close: 'Close',
      aiBadge: 'SMM & AI App under active development — Live Soon',
      aiCapabilities: 'Core capabilities include advanced AI-driven automation, intelligent chatbots, and predictive analytics.'
    },
    privacy: {
      title: 'Privacy Policy, Terms of Service & Refund Policy',
      lastUpdated: 'Last updated: July 2026',
      intro: "By accessing or using the website, applications, and services provided by **RBO's Services & more**, you agree to these terms.",
      section1: {
        title: '1. Privacy Policy',
        accountInfo: '**Account Information:** We collect information required for account creation and communication (login credentials, email address, contact details).',
        payments: '**Payment Processing:** Financial transactions are securely processed by third-party payment processors. We do not store or process your full credit card details or banking information on our servers.',
        dataUsage: '**Data Usage & Sharing:** Basic usage data (log files, functional cookies) is used solely to maintain application performance. We do not sell or rent personal data to third parties.'
      },
      section2: {
        title: '2. Terms of Service',
        intellectualProperty: '**Intellectual Property:** All content, branding, logos, and software related to RBO\'s Services & more and its applications remain the exclusive property of the brand.',
        governingLaw: '**Governing Law:** These terms are governed by the laws of the **United States**.'
      },
      section3: {
        title: '3. Cancellation, Support & Refund Policy',
        customServices: '**Custom Services (Web & Marketing):** Any down payment made to initiate a custom project or service is non-refundable once work has commenced. If a client cancels, future payments will cease, but amounts already paid are non-refundable.',
        subscriptionsTitle: '**Subscriptions & Applications (Cancellation):**',
        subscriptionsDefault: '* By default, subscriptions automatically renew. Users may disable auto-renewal at any time within their account settings.',
        subscriptionsTiming: '* Cancellations must be made at least **24 to 48 hours prior** to the billing date to take effect before the next cycle.',
        subscriptionsLate: '* If an auto-renewal charge occurs due to late cancellation (less than 24 hours before renewal), the cancellation will apply to the following month, and no refund will be issued for the current billing cycle.',
        reportingTitle: '**Reporting an Issue:** If you experience a major technical issue upon subscribing or right after a plan renewal, you must report it to our team at `support@byrbo.net`.',
        responseTime: '**Response Time:** We aim to respond to all support requests within **24 to 72 hours** (and within **3 to 5 business days** during peak volumes).',
        guaranteeTitle: '**Service Access Guarantee (Issues reported within the first 15 days):**',
        guaranteeText: '* If a major technical issue on our end occurs within the first 15 days of your billing cycle, **is explicitly reported to our support team during this same period**, and cannot be resolved in a timely manner, **your subscription period will be automatically extended**. Your payment will be applied to the following month. **Please note:** If no issue is reported to support within these 15 days, the service is deemed fully functional, and no subscription extension will be granted.',
      },
      section4: {
        title: '**Mid-Cycle Usage (After 15 days of usage):**',
        text: '* If an issue arises after you have already used the service for at least 15 days during the current month (representing the majority of the billing cycle), please report it so our team can address it. However, because the service was largely accessible during the active period, the current billing cycle will remain unchanged without an additional cycle extension.'
      },
      contact: '**Contact Support for any concerns, issues or help at :** `support@byrbo.net`',
      footerLink: 'Privacy & Terms'
    }
  },
  fr: {
    nav: {
      services: 'Services',
      demo: 'Démo',
      approach: 'Approche',
      contact: 'Contact',
      launchProject: 'Lancer Mon Projet ↗'
    },
    hero: {
      headlineLine1: 'Nous construisons votre écosystème numérique',
      headlineLine2: 'Propulsé par l\'IA',
      subheadline: 'De l\'acquisition à haute conversion (SMM, Publicité, UGC) au développement web moderne et d\'applications no-code sur mesure.',
      ourServices: 'Nos Services',
      seeDemo: 'Voir la Démo'
    },
    services: {
      title: 'Nos Services',
      subtitle: 'Solutions digitales complètes pour votre entreprise',
      smm: {
        title: 'SMM & Publicité Payante',
        description: 'Maximisez votre ROI avec des campagnes ciblées basées sur les données sur Facebook, Instagram, Google Ads et YouTube. Nous nous concentrons sur le ciblage d\'audience, l\'optimisation des conversions et des résultats mesurables.'
      },
      ugc: {
        title: 'Contenu UGC',
        description: 'Création de contenu vidéo de haute qualité pour les réseaux sociaux qui engage et convertit.'
      },
      website: {
        title: 'Création de Sites Web',
        description: 'Sites vitrines et e-commerce modernes, ultra-rapides construits pour la vitesse, le SEO et la haute conversion.',
        link: 'Design Élégant & Rapide →'
      },
      noCode: {
        title: 'Apps No-Code & Intégration IA',
        description: 'Chatbot IA 24/7 support client, Développement logiciel sur mesure, Design UI/UX, et Apps Mobile & Web.',
        badge: '● Technologie IA Hybride Active'
      }
    },
    demo: {
      title: 'Découvrez notre Technologie IA',
      subtitle: 'Voyez comment notre intelligence artificielle peut révolutionner votre entreprise',
      playButton: 'Cliquez pour lancer la démo'
    },
    approach: {
      title: 'De l\'idée au lancement — en semaines, pas en trimestres.',
      steps: [
        {
          number: '01',
          title: 'Découverte',
          items: ['Audit & Définition', 'Test du problème', 'Alignement stratégique']
        },
        {
          number: '02',
          title: 'Design & Livraison',
          items: ['Démonstrations hebdomadaires', 'Agilité no-code', 'Déploiement rapide']
        },
        {
          number: '03',
          title: 'Optimisation',
          items: ['Itérations basées sur les données', 'Réduction du CAC', 'Croissance des conversions']
        }
      ]
    },
    contact: {
      badge: 'Contact',
      title: 'Construisons ensemble',
      subtitle: 'Notre équipe est prête à vous aider à concrétiser vos projets digitaux.',
      description: 'Prêt à transformer votre présence numérique ? Nous sommes là pour vous aider à atteindre vos objectifs avec des solutions de pointe adaptées à vos besoins.',
      descriptionLine1: 'Prêt à transformer votre présence numérique ?',
      descriptionLine2: 'Nous sommes là pour vous aider à atteindre vos objectifs avec des solutions de pointe adaptées à vos besoins.',
      email: 'rbo-services@byrbo.net',
      emailLabel: 'E-mail',
      locationLabel: 'Localisation',
      locationValue: 'Équipe à distance internationale',
      responseTimeLabel: 'Délai de réponse',
      responseTimeValue: 'Sous 24 heures',
      nameLabel: 'Nom complet ou Entreprise',
      namePlaceholder: 'Jean Dupont',
      emailFieldLabel: 'E-mail ou WhatsApp',
      emailFieldPlaceholder: 'jean@example.com / +33...',
      serviceLabel: 'Service souhaité',
      servicePlaceholder: 'Sélectionnez un service',
      services: {
        ads: 'SMM & Publicité Payante',
        ugc: 'Création de Contenu UGC',
        website: 'Création de Sites Web',
        noCode: 'Applications No-Code & IA'
      },
      messageLabel: 'Message (optionnel)',
      messagePlaceholder: 'Parlez-nous de votre projet...',
      submit: 'Envoyer le message / Lancer le projet',
      successMessage: 'Message envoyé avec succès !',
      errorMessage: 'Une erreur est survenue. Veuillez réessayer.',
      sending: 'Envoi en cours...'
    },
    modal: {
      webSolutions: 'Solutions Web',
      solutions: [
        'Sites Vitrines',
        'E-commerce',
        'Landing Pages à Haute Conversion',
        'Portfolios'
      ],
      close: 'Fermer',
      aiBadge: 'App SMM & IA en développement actif — En Direct Bientôt',
      aiCapabilities: 'Les capacités principales incluent l\'automatisation avancée par IA, des chatbots intelligents et des analyses prédictives.'
    },
    privacy: {
      title: 'Politique de Confidentialité, Conditions d\'Utilisation & Remboursement',
      lastUpdated: 'Dernière mise à jour : Juillet 2026',
      intro: "En accédant ou en utilisant le site web, les applications et les services de **RBO's Services & more**, vous acceptez les présentes conditions.",
      section1: {
        title: '1. Politique de Confidentialité',
        accountInfo: '**Informations de compte :** Nous collectons les informations nécessaires à la création de votre compte et à la communication (identifiants, adresse e-mail, coordonnées).',
        payments: '**Paiements :** Les transactions financières sont traitées de manière sécurisée par des prestataires de paiement tiers spécialisés. Nous ne stockons ni ne traitons vos coordonnées bancaires ou numéros de carte de crédit sur nos serveurs.',
        dataUsage: '**Utilisation et partage des données :** Les données d\'utilisation basiques (fichiers journaux, cookies fonctionnels) sont utilisées pour assurer le bon fonctionnement de nos applications. Nous ne vendons et ne louons aucune donnée personnelle à des tiers.'
      },
      section2: {
        title: '2. Conditions d\'Utilisation',
        intellectualProperty: '**Propriété intellectuelle :** Tous les contenus, marques, logos et logiciels associés à RBO\'s Services & more et à ses applications restent la propriété exclusive de la marque.',
        governingLaw: '**Droit applicable :** Les présentes conditions sont régies par les lois des **États-Unis**.'
      },
      section3: {
        title: '3. Annulation, Assistance Technique & Remboursement',
        customServices: '**Services sur-mesure (Web & Marketing) :** Tout acompte versé pour le démarrage d\'un projet ou d\'un service sur-mesure est non remboursable une fois le travail entamé. Si le client décide d\'annuler le service en cours de route, les paiements futurs seront interrompus, mais les sommes déjà versées restent acquises.',
        subscriptionsTitle: '**Abonnements & Applications (Annulation) :**',
        subscriptionsDefault: '* Par défaut, le renouvellement des abonnements est automatique. Les utilisateurs ont la possibilité de désactiver le prélèvement automatique à tout moment depuis les paramètres de leur compte.',
        subscriptionsTiming: '* Pour qu\'une annulation prenne effet avant la prochaine échéance, elle doit être effectuée au moins **24 à 48 heures avant la date de renouvellement**.',
        subscriptionsLate: '* Si une annulation est effectuée moins de 24 heures avant l\'échéance ou après le prélèvement, la demande sera prise en compte pour le cycle de facturation du mois suivant. Aucun remboursement ne sera accordé pour la période en cours.',
        reportingTitle: '**Signaler un problème :** Si vous rencontrez une difficulté technique majeure dès votre inscription ou juste après le renouvellement de votre forfait, vous devez obligatoirement la signaler à notre équipe à `support@byrbo.net`.',
        responseTime: '**Délai de réponse :** Nous répondons à toutes les demandes sous **24 à 72 heures** (et sous **3 à 5 jours ouvrés** en période de forte affluence).',
        guaranteeTitle: '**Garantie d\'accès au service (Pannes signalées durant les 15 premiers jours) :**',
        guaranteeText: '* Si un souci technique majeur imputable à nos systèmes survient au cours des 15 premiers jours suivant la facturation, **qu\'il est dûment signalé à notre support durant cette même période**, et qu\'il ne peut pas être résolu dans un délai adapté, **votre période d\'abonnement sera automatiquement prolongée**. Votre paiement sera réappliqué sur le mois suivant. **Attention :** Si aucun problème n\'est signalé au support dans ce délai de 15 jours, l\'application est considérée comme fonctionnelle et aucune prolongation ne pourra être appliquée.',
      },
      section4: {
        title: '**Utilisation en cours de mois (Plus de 15 jours d\'utilisation) :**',
        text: '* Si l\'incident survient alors que vous avez déjà pu utiliser le service pendant au moins 15 jours au cours du mois (soit la majeure partie du cycle de facturation), veuillez tout de même nous le signaler pour résolution. Toutefois, comme le service a été largement accessible sur la période engagée, l\'abonnement en cours restera actif jusqu\'à son échéance sans prolongation du cycle.'
      },
      contact: '**Contactez l\'assistance pour toute préoccupation, problème ou aide à :** `support@byrbo.net`',
      footerLink: 'Confidentialité & Conditions'
    }
  }
}

function App() {
  const [language, setLanguage] = useState<Language>('en')
  const [webModalOpen, setWebModalOpen] = useState(false)
  const [aiModalOpen, setAiModalOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  })
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [formMessage, setFormMessage] = useState('')
  const [currentYear, setCurrentYear] = useState('')

  useEffect(() => {
    setCurrentYear(new Date().getFullYear().toString())
  }, [])

  const t = translations[language]

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setFormStatus('submitting')
    setFormMessage('')

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'c8749254-2cf0-4101-90d6-67a409ccf1d2',
          name: formData.name,
          email: formData.email,
          service: formData.service,
          message: formData.message,
        }),
      })

      const result = await response.json()

      if (result.success) {
        setFormStatus('success')
        setFormMessage(t.contact.successMessage)
        setFormData({ name: '', email: '', service: '', message: '' })
      } else {
        setFormStatus('error')
        setFormMessage(t.contact.errorMessage)
      }
    } catch (error) {
      setFormStatus('error')
      setFormMessage(t.contact.errorMessage)
    }
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <Routes>
      <Route path="/" element={
        <div className="min-h-screen bg-slate-950">
          {/* Header */}
          <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-xl">R</span>
                </div>
                <span className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                  RBO's Services & More
                </span>
              </div>
              <nav className="hidden md:flex gap-8">
                <button onClick={() => scrollToSection('services')} className="text-gray-300 hover:text-cyan-400 transition-colors">{t.nav.services}</button>
                <button onClick={() => scrollToSection('demo')} className="text-gray-300 hover:text-cyan-400 transition-colors">{t.nav.demo}</button>
                <button onClick={() => scrollToSection('approach')} className="text-gray-300 hover:text-cyan-400 transition-colors">{t.nav.approach}</button>
                <button onClick={() => scrollToSection('contact')} className="text-gray-300 hover:text-cyan-400 transition-colors">{t.nav.contact}</button>
              </nav>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setLanguage(language === 'en' ? 'fr' : 'en')}
                  className="px-3 py-1 text-sm font-medium text-gray-300 hover:text-cyan-400 border border-slate-700 rounded-lg transition-all"
                >
                  {language === 'en' ? 'EN' : 'FR'}
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-6 py-2 rounded-lg font-medium transition-all shadow-lg shadow-indigo-500/25"
                >
                  {t.nav.launchProject}
                </button>
              </div>
            </div>
          </header>

          {/* Hero Section */}
          <section className="min-h-screen flex items-center justify-center px-6">
            <div className="max-w-7xl mx-auto text-center">
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span className="text-white block">{t.hero.headlineLine1}</span>
                <span className="text-white block">{t.hero.headlineLine2}</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-10">
                {t.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => scrollToSection('services')}
                  className="bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50"
                >
                  {t.hero.ourServices}
                </button>
                <button
                  onClick={() => scrollToSection('demo')}
                  className="border border-indigo-500/50 text-indigo-300 hover:bg-indigo-500/10 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
                >
                  {t.hero.seeDemo}
                </button>
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="services" className="min-h-screen flex items-center justify-center px-6 py-16">
            <div className="max-w-7xl mx-auto w-full">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-white">
                {t.services.title}
              </h2>
              <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
                {t.services.subtitle}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* SMM & Paid Advertising */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 border border-indigo-500/20 hover:border-indigo-500/40 transition-all flex flex-col justify-between relative overflow-hidden">
                  {/* Growth Chart Watermark */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-35 pointer-events-none">
                    <svg className="w-48 h-48 text-blue-400 drop-shadow-md" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                    </svg>
                  </div>
                  
                  <div className="relative z-10 flex flex-col items-start gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold text-white">{t.services.smm.title}</h3>
                    </div>
                    <p className="text-gray-400 text-sm">{t.services.smm.description}</p>
                  </div>
                  
                  <div className="flex gap-3 justify-center relative z-10">
                    <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg flex items-center justify-center transition-all" style={{backgroundColor: '#1877F2'}}>
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg flex items-center justify-center transition-all" style={{background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)'}}>
                      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                    <a href="https://ads.google.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white rounded-lg flex items-center justify-center transition-all hover:bg-gray-100">
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                      </svg>
                    </a>
                    <a href="https://www.youtube.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg flex items-center justify-center transition-all" style={{backgroundColor: '#FF0000'}}>
                      <svg className="w-5 h-5" viewBox="0 0 24 24">
                        <path fill="#FF0000" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"/>
                        <path fill="white" d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* UGC Content */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 border border-indigo-500/20 hover:border-indigo-500/40 transition-all flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-indigo-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white">{t.services.ugc.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-3">{t.services.ugc.description}</p>
                  <div className="bg-slate-950 rounded-xl overflow-hidden relative">
                    <video
                      className="w-full h-full object-cover"
                      controls
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                    >
                      <source src="/videos/ugc.mp4" type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  </div>
                </div>

                {/* Website Creation */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 border border-indigo-500/20 hover:border-indigo-500/40 transition-all flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white">{t.services.website.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">{t.services.website.description}</p>
                  <button
                    onClick={() => setWebModalOpen(true)}
                    className="text-cyan-400 hover:text-cyan-300 font-medium transition-colors flex items-center gap-2"
                  >
                    {t.services.website.link}
                  </button>
                </div>

                {/* No-Code Apps & AI Integration */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-5 border border-indigo-500/20 hover:border-indigo-500/40 transition-all flex flex-col">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-white text-yellow-400">{t.services.noCode.title}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-4">{t.services.noCode.description}</p>
                  <button
                    onClick={() => setAiModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white text-sm font-medium rounded-full hover:from-yellow-400 hover:to-yellow-500 transition-all"
                  >
                    {t.services.noCode.badge}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Demo Section */}
          <section id="demo" className="py-12 md:py-16 px-4">
            <div className="max-w-4xl mx-auto w-full bg-slate-900/80 p-6 rounded-2xl border border-slate-800 shadow-xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                {t.demo.title}
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto mb-6">
                {t.demo.subtitle}
              </p>
              <video
                className="h-[360px] md:h-[420px] w-full object-cover rounded-xl mt-4"
                controls
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                src="/videos/demo.mp4"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </section>

          {/* Approach Section */}
          <section id="approach" className="py-12 md:py-16 px-6">
            <div className="max-w-7xl mx-auto w-full">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
                {t.approach.title}
              </h2>
              
              <div className="grid md:grid-cols-3 gap-8">
                {t.approach.steps.map((step, index) => (
                  <div key={index} className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 border border-indigo-500/20 hover:border-indigo-500/40 transition-all">
                    <div className="text-5xl font-bold text-cyan-400 mb-4">{step.number}</div>
                    <h3 className="text-2xl font-bold text-white mb-6">{step.title}</h3>
                    <ul className="space-y-3">
                      {step.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-center gap-3 text-gray-300">
                          <span className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="min-h-screen flex flex-col justify-center items-center py-16 px-4">
            <div className="max-w-6xl mx-auto w-full">
              <div className="text-center mb-12">
                <span className="inline-block px-4 py-2 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-indigo-400 text-sm font-medium mb-4">
                  {t.contact.badge}
                </span>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                  {t.contact.title}
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                  {t.contact.subtitle}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                {/* Left Side - Contact Info */}
                <div className="space-y-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-4">{t.contact.title}</h3>
                    <p className="text-gray-400 leading-relaxed">
                      {t.contact.descriptionLine1}<br />
                      {t.contact.descriptionLine2}
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">{t.contact.emailLabel}</p>
                        <a href={`mailto:${t.contact.email}`} className="text-white hover:text-cyan-400 transition-colors font-medium">
                          {t.contact.email}
                        </a>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">{t.contact.locationLabel}</p>
                        <p className="text-white font-medium">{t.contact.locationValue}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-sm text-gray-400">{t.contact.responseTimeLabel}</p>
                        <p className="text-white font-medium">{t.contact.responseTimeValue}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <a
                      href="https://www.facebook.com/share/1AfJpygZtg/?mibextid=wwXIfr"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#1877F2]/20 text-[#1877F2] border border-[#1877F2]/40 hover:bg-[#1877F2] hover:text-white transition-all rounded-xl flex items-center justify-center"
                    >
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a
                      href="https://www.instagram.com/rbosservices/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center text-gray-400 hover:text-white transition-all"
                      style={{background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)'}}
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Right Side - Inquiry Form */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 border border-indigo-500/20">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {formStatus === 'success' && (
                      <div className="bg-green-500/20 border border-green-500/40 rounded-xl p-4 text-green-400 text-center">
                        {formMessage}
                      </div>
                    )}
                    {formStatus === 'error' && (
                      <div className="bg-red-500/20 border border-red-500/40 rounded-xl p-4 text-red-400 text-center">
                        {formMessage}
                      </div>
                    )}
                    
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gradient-to-br from-slate-950 to-slate-900 border border-indigo-500/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                        placeholder={t.contact.namePlaceholder}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                        {t.contact.emailFieldLabel}
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gradient-to-br from-slate-950 to-slate-900 border border-indigo-500/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                        placeholder={t.contact.emailFieldPlaceholder}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-gray-300 mb-2">
                        {t.contact.serviceLabel}
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-gradient-to-br from-slate-950 to-slate-900 border border-indigo-500/30 rounded-xl text-white focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                      >
                        <option value="">{t.contact.servicePlaceholder}</option>
                        <option value="ads">{t.contact.services.ads}</option>
                        <option value="ugc">{t.contact.services.ugc}</option>
                        <option value="website">{t.contact.services.website}</option>
                        <option value="noCode">{t.contact.services.noCode}</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                        {t.contact.messageLabel}
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 bg-gradient-to-br from-slate-950 to-slate-900 border border-indigo-500/30 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                        placeholder={t.contact.messagePlaceholder}
                      />
                    </div>
                    
                    <button
                      type="submit"
                      disabled={formStatus === 'submitting'}
                      className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                    >
                      {formStatus === 'submitting' ? t.contact.sending : t.contact.submit}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-6 py-12">
              <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-cyan-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold">R</span>
                  </div>
                  <span className="text-xl font-bold text-white">RBO's Services & More</span>
                </div>
                <div className="flex gap-6">
                  <a href="#services" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Services</a>
                  <a href="#demo" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Demo</a>
                  <a href="#approach" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Approach</a>
                  <a href="#contact" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">Contact</a>
                  <Link to="/privacy" className="text-gray-400 hover:text-cyan-400 transition-colors text-sm">
                    {t.privacy.footerLink}
                  </Link>
                </div>
                <p className="text-gray-500 text-sm">
                  © {currentYear} RBO's Services & More. All rights reserved.
                </p>
              </div>
            </div>
          </footer>

          {/* Web Solutions Modal */}
          {webModalOpen && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setWebModalOpen(false)}>
              <div className="bg-slate-900 rounded-2xl p-8 max-w-md w-full border border-indigo-500/20" onClick={(e) => e.stopPropagation()}>
                <h3 className="text-2xl font-bold text-white mb-6">{t.modal.webSolutions}</h3>
                <ul className="space-y-3 mb-6">
                  {t.modal.solutions.map((solution, index) => (
                    <li key={index} className="flex items-center gap-3 text-gray-300">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                      {solution}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setWebModalOpen(false)}
                  className="w-full bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white px-6 py-3 rounded-xl font-medium transition-all"
                >
                  {t.modal.close}
                </button>
              </div>
            </div>
          )}

          {/* AI Badge Modal */}
          {aiModalOpen && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4" onClick={() => setAiModalOpen(false)}>
              <div className="bg-slate-900 rounded-2xl p-8 max-w-md w-full border border-indigo-500/20" onClick={(e) => e.stopPropagation()}>
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-4 text-center">{t.modal.aiBadge}</h3>
                <p className="text-gray-400 text-center mb-6">{t.modal.aiCapabilities}</p>
                <button
                  onClick={() => setAiModalOpen(false)}
                  className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-white px-6 py-3 rounded-xl font-medium transition-all"
                >
                  {t.modal.close}
                </button>
              </div>
            </div>
          )}
        </div>
      } />
      <Route path="/privacy" element={<Privacy language={language} setLanguage={setLanguage} />} />
    </Routes>
  )
}

export default App

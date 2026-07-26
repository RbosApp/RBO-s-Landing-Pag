import { Link } from 'react-router-dom'

type Language = 'en' | 'fr'

const translations = {
  en: {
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
    backToHome: '← Back to Home'
  },
  fr: {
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
    backToHome: '← Retour à l\'accueil'
  }
}

interface PrivacyProps {
  language: Language
  setLanguage: (lang: Language) => void
}

function Privacy({ language, setLanguage }: PrivacyProps) {
  const t = translations[language]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-white font-bold text-xl">
            RBO's Services
          </Link>
          <div className="flex gap-4">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                language === 'en' 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('fr')}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                language === 'fr' 
                  ? 'bg-indigo-600 text-white' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              FR
            </button>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <Link to="/" className="inline-flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors mb-8">
          {t.backToHome}
        </Link>

        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {t.title}
        </h1>
        <p className="text-gray-400 mb-8 italic">
          {t.lastUpdated}
        </p>
        <p className="text-gray-300 leading-relaxed mb-8">
          {t.intro}
        </p>

        {/* Section 1 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">{t.section1.title}</h2>
          <ul className="space-y-3 text-gray-300 leading-relaxed">
            <li className="pl-4 border-l-2 border-indigo-500">{t.section1.accountInfo}</li>
            <li className="pl-4 border-l-2 border-indigo-500">{t.section1.payments}</li>
            <li className="pl-4 border-l-2 border-indigo-500">{t.section1.dataUsage}</li>
          </ul>
        </div>

        {/* Section 2 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">{t.section2.title}</h2>
          <ul className="space-y-3 text-gray-300 leading-relaxed">
            <li className="pl-4 border-l-2 border-indigo-500">{t.section2.intellectualProperty}</li>
            <li className="pl-4 border-l-2 border-indigo-500">{t.section2.governingLaw}</li>
          </ul>
        </div>

        {/* Section 3 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">{t.section3.title}</h2>
          <ul className="space-y-3 text-gray-300 leading-relaxed">
            <li className="pl-4 border-l-2 border-indigo-500">{t.section3.customServices}</li>
            <li className="pl-4 border-l-2 border-indigo-500">
              {t.section3.subscriptionsTitle}
              <ul className="mt-2 space-y-2 ml-4">
                <li className="pl-4 border-l border-cyan-500/50">{t.section3.subscriptionsDefault}</li>
                <li className="pl-4 border-l border-cyan-500/50">{t.section3.subscriptionsTiming}</li>
                <li className="pl-4 border-l border-cyan-500/50">{t.section3.subscriptionsLate}</li>
              </ul>
            </li>
            <li className="pl-4 border-l-2 border-indigo-500">{t.section3.reportingTitle}</li>
            <li className="pl-4 border-l-2 border-indigo-500">{t.section3.responseTime}</li>
            <li className="pl-4 border-l-2 border-indigo-500">
              {t.section3.guaranteeTitle}
              <p className="mt-2 ml-4">{t.section3.guaranteeText}</p>
            </li>
          </ul>
        </div>

        {/* Section 4 */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">{t.section4.title}</h2>
          <p className="text-gray-300 leading-relaxed pl-4 border-l-2 border-indigo-500">
            {t.section4.text}
          </p>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-indigo-500/20">
          <p className="text-gray-300 leading-relaxed">
            {t.contact}
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} RBO's Services & more. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default Privacy

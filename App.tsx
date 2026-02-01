import React, { useState, useEffect } from 'react';
import { jsPDF } from "jspdf";
import { 
  Briefcase, 
  ChevronRight, 
  AlertCircle, 
  CheckCircle2, 
  Building2, 
  Users, 
  Palmtree, 
  Truck, 
  Factory, 
  Wheat, 
  Cpu, 
  Hammer, 
  Shirt, 
  Leaf,
  Globe,
  ArrowRight,
  Filter,
  XCircle,
  MessageCircle,
  ArrowLeft,
  CheckSquare,
  Square,
  Mail,
  User,
  Phone,
  MapPin,
  Box,
  BarChart3,
  Wifi,
  Award,
  Plane,
  Ship,
  TrendingUp,
  Landmark,
  MousePointerClick,
  FileText,
  Download,
  Check
} from 'lucide-react';

import { FormData, ProgramId, EntityType, ContactInfo, Program } from './types';
import { SECTORS, TURNOVER_RANGES, PROGRAMS } from './data';
import { calculateEligibility } from './logic';

// --- CONFIGURATION ---
// URL mise à jour avec le lien de déploiement fourni
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbytweCRkazjiBxUu2UVUHX97CTDqU_Cru1kwRgI9MYVA7i4WB_B1B3Y2WfrrAoaiTCy/exec";

// --- Data for Go Siyaha Questionnaire ---

const GO_SIYAHA_CATEGORIES = [
  { id: 'restaurant', label: 'Les restaurants touristiques classés', type: 'BOTH' },
  { id: 'animation', label: 'L’animation touristique', type: 'BOTH' },
  { id: 'agency', label: 'Les agences de voyages (Organisateur-Distributeur)', type: 'TECH_ONLY', checkLabel: 'Avez-vous une licence d\'agent de voyages ?' },
  { id: 'transport', label: 'Les transporteurs touristiques', type: 'TECH_ONLY', checkLabel: 'Avez-vous un agrément valable ?' },
];

const NEEDS_TECH = [
  "Montage du dossier de financement",
  "Accompagnement à la structuration financière",
  "Optimisation de la politique de tarification (Yield Management)",
  "Mise en œuvre de la structure organisationnelle et processus",
  "Accompagnement à la certification",
  "Accompagnement à l'obtention d'un Label",
  "Appui à la gestion des ressources humaines",
  "Instaurer le Lean management",
  "Stratégie de développement marché",
  "Stratégies collectives",
  "Développement de réseaux de distribution / franchises",
  "Stratégie de développement digitale",
  "Appui au référencement en ligne & mise en valeur de l'offre",
  "Création de plateforme transactionnelle et site web",
  "Acquisition et intégration de solutions TI",
  "Accompagnement à la cyber-sécurité"
];

const NEEDS_GREEN = [
  "Adoption d’une démarche de développement durable",
  "Accompagnement à la certification (vert)",
  "Accompagnement à l'obtention d'un Label vert"
];

// --- Data for PME Logistics Questionnaire ---

const PME_LOGISTICS_CATEGORIES = [
  { id: 'road_transport', label: 'Transporteurs routiers de marchandises pour compte d’autrui' },
  { id: 'freight_forwarders', label: 'Commissionnaires de transport / Freight Forwarders' },
  { id: 'last_mile', label: 'Opérateurs de la messagerie et logisticiens du dernier kilomètre' },
  { id: 'warehousing', label: 'Entreposage' },
];

const PME_LOGISTICS_NEEDS = [
  { id: 'warehouse', title: 'Performance Warehouse', desc: 'Améliorer la performance des entrepôts', icon: Box },
  { id: 'digital', title: 'Digital Consulting', desc: 'Digitaliser et moderniser les processus logistiques', icon: BarChart3 },
  { id: 'cloud', title: 'Cloud Logistics', desc: 'Améliorer la gestion logistique via des solutions numériques', icon: Wifi },
  { id: 'qse', title: 'QSE Certifications', desc: 'Structurer et certifier les systèmes de management', icon: Award },
  { id: 'green', title: 'Green Consulting', desc: 'Réduire l’impact environnemental des activités logistiques', icon: Leaf },
];

// --- Data for PME Associations Questionnaire ---

const PME_ASSOC_CATEGORIES = [
  { id: 'federation', label: 'Fédération' },
  { id: 'assoc_sectorielle', label: 'Association professionnelle sectorielle' },
  { id: 'assoc_filiere', label: 'Association de filière' },
];

const PME_ASSOC_NEEDS = [
  "Diagnostic de la chaîne logistique de la filière",
  "Cartographie de la chaîne de valeur de la filière (flux – coûts – délais)",
  "Conception du plan de progrès logistique type de la filière",
  "Benchmark sur les pratiques logistiques des opérateurs de la filière et compréhension des contraintes/enjeux",
  "Outillage des entreprises de la filière pour une meilleure planification et prise en main de la fonction et des opérations logistiques",
  "Identification des opportunités d’amélioration sur le plan logistique"
];

// --- Data for Export Questionnaire (Power Export & Export Morocco Now) ---

const EXPORT_NEEDS = [
  { 
    id: 'analyse_potentiel', 
    label: 'Une analyse du potentiel export de l’entreprise (capacité productive, positionnement international, forces/faiblesses).',
    program: 'POWER_EXPORT',
    coverage: '80%'
  },
  { 
    id: 'feuille_route', 
    label: 'Une feuille de route ou plan d’action recommandant les étapes prioritaires pour s’exporter.',
    program: 'POWER_EXPORT',
    coverage: '80%'
  },
  { 
    id: 'eval_adaptation', 
    label: 'Une évaluation du niveau d’adaptation nécessaire aux marchés cibles (produit, normes, distribution...).',
    program: 'POWER_EXPORT',
    coverage: '80%'
  },
  { 
    id: 'dev_ventes', 
    label: 'Développement des ventes aux marchés internationaux',
    program: 'EXPORT_MOROCCO_NOW',
    coverage: '100%'
  },
  { 
    id: 'certif_marketing', 
    label: 'Certification, conformité ou marketing international (sous réserve de critères d’éligibilité)',
    program: 'EXPORT_MOROCCO_NOW',
    coverage: '100%'
  },
  { 
    id: 'veille', 
    label: 'Veille et analyse des marchés-filières',
    program: 'EXPORT_MOROCCO_NOW',
    coverage: '100%'
  },
  { 
    id: 'acces_marches', 
    label: 'Accès aux marchés',
    program: 'EXPORT_MOROCCO_NOW',
    coverage: '100%'
  },
  { 
    id: 'seminaires', 
    label: 'Séminaires thématiques d’information : Cycles de séminaires sur l’export',
    program: 'EXPORT_MOROCCO_NOW',
    coverage: '100%'
  },
  { 
    id: 'promotion', 
    label: 'Promotion, prospection et démarchage',
    program: 'BOTH',
    coverage: '80% - 100%'
  },
];

// --- Components ---

const IconMapper = ({ name, className }: { name: string; className?: string }) => {
  const icons: Record<string, React.ReactNode> = {
    Palmtree: <Palmtree className={className} />,
    Truck: <Truck className={className} />,
    Factory: <Factory className={className} />,
    Wheat: <Wheat className={className} />,
    Cpu: <Cpu className={className} />,
    Hammer: <Hammer className={className} />,
    Shirt: <Shirt className={className} />,
    Leaf: <Leaf className={className} />,
    Briefcase: <Briefcase className={className} />,
  };
  return <>{icons[name] || <Briefcase className={className} />}</>;
};

// --- Ineligible Modal Component ---

const IneligibleModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-3xl shadow-2xl max-w-lg w-full p-8 z-10 transform transition-all scale-100 animate-fade-in-up">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 hover:text-gray-800 transition-colors"
        >
          <XCircle size={20} />
        </button>
        
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mb-6 shadow-sm border border-red-100 animate-pulse">
            <XCircle size={40} />
          </div>
          
          <h3 className="text-2xl font-bold text-gray-900 mb-3">Non éligible</h3>
          
          <p className="text-gray-600 mb-8 leading-relaxed text-lg">
            D'après votre profil (secteur, adhésion ou activité export), vous ne semblez pas correspondre aux critères des programmes publics actuels.
          </p>
          
          <div className="bg-morocco-sand/30 p-6 rounded-2xl border border-morocco-ochre/20 w-full mb-6">
            <p className="font-bold text-gray-800 mb-4 text-lg">
              Une solution alternative existe !
            </p>
            <p className="text-gray-600 mb-4 text-sm">
              Bénéficiez d’un accompagnement sur mesure hors dispositif étatique.
            </p>
            
            <div className="flex flex-col gap-3">
              <a 
                href="https://wa.me/212688164547"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20bd5a] text-white w-full py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                <MessageCircle size={24} />
                CONTACTER PAR WHATSAPP
              </a>
              
              <a 
                href="mailto:CONTACT@PERFORMANCEMARKET.MA"
                className="bg-morocco-clay hover:bg-orange-700 text-white w-full py-4 rounded-xl font-bold transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                <Mail size={24} />
                CONTACTER PAR EMAIL
              </a>
            </div>
          </div>
          
          <button 
            onClick={onClose} 
            className="text-gray-400 hover:text-gray-600 font-medium text-sm underline decoration-gray-300 underline-offset-4"
          >
            Je souhaite modifier mes réponses
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Success Modal Component ---

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  contactInfo: ContactInfo;
  formData: FormData;
  eligiblePrograms: ProgramId[];
}

const SuccessModal = ({ isOpen, onClose, contactInfo, formData, eligiblePrograms }: SuccessModalProps) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPos = 20;

    // --- Header ---
    doc.setFillColor(193, 39, 45); // Morocco Red
    doc.rect(0, 0, pageWidth, 10, 'F');
    doc.setFillColor(0, 98, 51); // Morocco Green
    doc.rect(0, 10, pageWidth, 2, 'F');

    yPos = 30;
    doc.setFontSize(22);
    doc.setTextColor(0, 98, 51);
    doc.setFont("helvetica", "bold");
    doc.text("RAPPORT D'ELIGIBILITE", pageWidth / 2, yPos, { align: "center" });
    
    yPos += 10;
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.setFont("helvetica", "normal");
    doc.text("Moukawala Assist - Simulateur de Subventions", pageWidth / 2, yPos, { align: "center" });

    // --- Date and Status ---
    yPos += 20;
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yPos, pageWidth - margin, yPos);
    
    yPos += 10;
    const today = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    doc.setFontSize(10);
    doc.text(`Date : ${today}`, margin, yPos);
    
    // --- Company Info Box ---
    yPos += 15;
    doc.setFillColor(248, 248, 248);
    doc.rect(margin, yPos, pageWidth - (margin * 2), 45, 'F');
    doc.setDrawColor(220, 220, 220);
    doc.rect(margin, yPos, pageWidth - (margin * 2), 45, 'S');

    yPos += 10;
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "bold");
    doc.text("INFORMATIONS ENTREPRISE", margin + 5, yPos);

    yPos += 10;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text(`Entreprise : ${contactInfo.companyName || 'N/A'}`, margin + 5, yPos);
    doc.text(`Responsable : ${contactInfo.fullName || 'N/A'}`, margin + 100, yPos);
    
    yPos += 8;
    doc.text(`Secteur : ${formData.sector ? formData.sector.charAt(0).toUpperCase() + formData.sector.slice(1) : 'N/A'}`, margin + 5, yPos);
    doc.text(`Email : ${contactInfo.email || 'N/A'}`, margin + 100, yPos);
    
    yPos += 8;
    doc.text(`Siège : ${contactInfo.headquarters || 'N/A'}`, margin + 5, yPos);
    doc.text(`Tel : ${contactInfo.phone || 'N/A'}`, margin + 100, yPos);

    // --- Results Section ---
    yPos += 25;
    doc.setFontSize(16);
    doc.setTextColor(193, 39, 45); // Red
    doc.setFont("helvetica", "bold");
    doc.text("RESULTAT DE L'ANALYSE", margin, yPos);

    yPos += 10;
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.setFont("helvetica", "normal");
    const introText = "Suite a l'analyse de vos reponses, votre entreprise est eligible aux programmes suivants :";
    doc.text(introText, margin, yPos);

    // --- Programs List ---
    yPos += 15;
    eligiblePrograms.forEach((progId) => {
      const prog = PROGRAMS.find(p => p.id === progId);
      if (prog) {
        // Draw bullet point
        doc.setFillColor(0, 98, 51);
        doc.circle(margin + 2, yPos - 1, 1, 'F');
        
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0, 98, 51);
        doc.text(prog.name, margin + 8, yPos);
        
        yPos += 6;
        doc.setFont("helvetica", "normal");
        doc.setTextColor(60, 60, 60);
        doc.setFontSize(10);
        
        // Simple word wrap logic for description
        const splitDesc = doc.splitTextToSize(prog.description, pageWidth - margin - 40);
        doc.text(splitDesc, margin + 8, yPos);
        
        yPos += (splitDesc.length * 5) + 8;
      }
    });

    // --- Footer ---
    const footerY = doc.internal.pageSize.getHeight() - 30;
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, footerY, pageWidth - margin, footerY);
    
    doc.setFontSize(9);
    doc.setTextColor(150, 150, 150);
    doc.text("Ce document est genere automatiquement par Moukawala Assist.", margin, footerY + 10);
    doc.text("Il est delivre a titre indicatif et ne vaut pas accord de financement.", margin, footerY + 15);

    // Save
    doc.save("Rapport_Eligibilite_MoukawalaAssist.pdf");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative bg-white rounded-[2rem] shadow-2xl max-w-lg w-full overflow-hidden z-10 animate-fade-in-up border-4 border-white">
        {/* Decorative Header with Zellige */}
        <div className="h-32 bg-zellige-pattern relative flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-b from-morocco-green/90 to-morocco-green/95 mix-blend-multiply"></div>
            <button 
              onClick={onClose} 
              className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/30 rounded-full text-white transition-colors backdrop-blur-sm"
            >
              <XCircle size={24} />
            </button>
        </div>

        {/* Floating Icon */}
        <div className="relative px-8">
           <div className="-mt-12 flex justify-center mb-6">
              <div className="p-3 bg-white rounded-full shadow-lg">
                  <div className="w-20 h-20 bg-gradient-to-br from-morocco-green to-green-600 rounded-full flex items-center justify-center shadow-inner text-white border-4 border-white">
                      <Check size={40} strokeWidth={4} />
                  </div>
              </div>
           </div>
           
           <div className="text-center pb-8">
              <h3 className="text-3xl font-bold text-gray-900 mb-2">Félicitations !</h3>
              <p className="text-morocco-ochre font-semibold mb-6 uppercase tracking-widest text-xs">Dossier Éligible</p>
              
              <div className="space-y-4 mb-8">
                <p className="text-gray-600 leading-relaxed text-lg">
                  Votre simulation a été enregistrée avec succès.
                </p>
                <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 flex items-start gap-3 text-left">
                  <FileText className="text-morocco-clay shrink-0 mt-1" size={20} />
                  <p className="text-gray-600 text-sm">
                    Un récapitulatif PDF complet de votre dossier et des programmes éligibles est prêt à être téléchargé.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                 <button 
                   onClick={handleDownload}
                   className="w-full relative overflow-hidden group bg-morocco-red text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 border border-red-800/10"
                 >
                   <div className="absolute inset-0 bg-zellige-pattern opacity-10 group-hover:opacity-20 transition-opacity"></div>
                   <span className="relative flex items-center gap-3">
                     <Download size={24} />
                     TÉLÉCHARGER LE RAPPORT PDF
                   </span>
                 </button>
                 
                 <p className="text-xs text-gray-400 mt-4">
                   Merci de conserver ce document pour la suite de vos démarches.
                 </p>
              </div>
           </div>
        </div>
        
        {/* Footer Stripe */}
        <div className="h-3 bg-zellige-pattern opacity-30"></div>
      </div>
    </div>
  );
};

// --- BottomNav Component ---

const BottomNav = ({ 
  onBack, 
  onNext, 
  canNext = true, 
  nextLabel = "SUIVANT",
  backLabel = "PRÉCÉDENT",
  hideNext = false,
  hideBack = false
}: {
  onBack?: () => void;
  onNext?: () => void;
  canNext?: boolean;
  nextLabel?: string;
  backLabel?: string;
  hideNext?: boolean;
  hideBack?: boolean;
}) => (
  <div className="fixed bottom-0 left-0 w-full bg-white border-t border-gray-200 px-6 py-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-[60] flex items-center justify-between">
    <div className="w-32">
      {!hideBack && (
        <button 
          onClick={onBack}
          className="px-4 md:px-6 py-2.5 rounded-lg border border-gray-300 text-gray-600 font-bold hover:bg-gray-50 hover:border-gray-400 transition-all uppercase tracking-wide text-xs md:text-sm"
        >
          {backLabel}
        </button>
      )}
    </div>
    
    <div className="hidden md:flex flex-col items-center text-center px-4">
      <span className="font-bold text-gray-800 text-sm mb-0.5">Simulateur Subventions Maroc</span>
      <span className="text-[10px] text-gray-400 max-w-md leading-tight">Les résultats sont fournis à titre indicatif et ne constituent pas un engagement</span>
    </div>

    <div className="w-32 flex justify-end">
      {!hideNext && (
        <button 
          onClick={onNext}
          disabled={!canNext}
          className={`px-6 md:px-8 py-2.5 rounded-lg font-bold text-white transition-all uppercase tracking-wide text-xs md:text-sm shadow-md
            ${canNext ? 'bg-morocco-red hover:bg-red-700 hover:shadow-lg transform hover:-translate-y-0.5' : 'bg-gray-300 cursor-not-allowed'}`}
        >
          {nextLabel}
        </button>
      )}
    </div>
  </div>
);

// --- Pre-Qualification Component ---

const PreQualify = ({ onNext, onBack }: { onNext: (type: 'TECH' | 'INVEST') => void, onBack: () => void }) => {
  const [isPrivate, setIsPrivate] = useState<boolean | null>(null);
  const [selectedType, setSelectedType] = useState<'TECH' | 'INVEST' | null>(null);

  const handleNext = () => {
    if (!selectedType) return;
    
    if (selectedType === 'INVEST') {
      alert("Ce module sera disponible prochainement. Veuillez sélectionner l'Assistance Technique pour le moment.");
      return;
    }
    
    onNext(selectedType);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans animate-fade-in pb-28">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 h-16 sticky top-0 z-50 shadow-sm">
         <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex justify-between items-center">
           <div className="flex items-center gap-2 cursor-pointer" onClick={onBack}>
              <img src="https://site.performancemarket.ma/storage/logo.png" alt="Performance Market" className="h-10 w-auto object-contain" />
           </div>
         </div>
      </header>

      <div className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Intro Section */}
        <div className="mb-10 animate-fade-in-up">
           <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Identifiez les programmes les plus pertinents pour votre entreprise.</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Gratuit', 'Sans engagement', 'Diagnostic instantané', 'Assistance personnalisée disponible'].map((item, i) => (
                 <div key={i} className="flex items-center gap-3 bg-white px-4 py-3 rounded-xl border border-gray-100 shadow-sm">
                    <div className="text-morocco-green bg-green-50 p-1 rounded-full"><CheckCircle2 size={18} /></div>
                    <span className="font-medium text-gray-700 text-sm">{item}</span>
                 </div>
              ))}
           </div>
        </div>

        {/* Actionnariat Question */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 mb-10 animate-fade-in-up delay-100">
           <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
             <Building2 className="text-morocco-majorelle" size={24} />
             Actionnariat 100% privé
           </h3>
           <div className="flex gap-4">
              <button 
                onClick={() => setIsPrivate(true)}
                className={`px-8 py-3 rounded-xl border-2 font-bold transition-all transform hover:scale-105 ${isPrivate === true ? 'border-morocco-green bg-morocco-green text-white shadow-md' : 'border-gray-200 bg-gray-50 hover:bg-white hover:border-morocco-green/50 text-gray-700'}`}
              >
                OUI
              </button>
              <button 
                onClick={() => setIsPrivate(false)}
                 className={`px-8 py-3 rounded-xl border-2 font-bold transition-all transform hover:scale-105 ${isPrivate === false ? 'border-morocco-red bg-morocco-red text-white shadow-md' : 'border-gray-200 bg-gray-50 hover:bg-white hover:border-morocco-red/50 text-gray-700'}`}
              >
                NON
              </button>
           </div>
           
           {isPrivate === false && (
              <div className="mt-4 p-4 bg-red-50 text-red-700 rounded-lg flex items-center gap-3 border border-red-100 animate-fade-in">
                 <AlertCircle size={24} className="shrink-0" />
                 <span className="font-medium">Désolé, ce simulateur est réservé aux entreprises à capitaux privés, conformément aux critères d'éligibilité des programmes étatiques.</span>
              </div>
           )}
        </div>

        {/* Selection Cards */}
        {isPrivate === true && (
          <div className="mb-8 animate-fade-in-up delay-200">
            <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Quel type d’accompagnement correspond à votre besoin actuel ?</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Assistance Technique Card */}
              <div 
                onClick={() => setSelectedType('TECH')}
                className={`border-2 rounded-3xl p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 relative overflow-hidden group
                ${selectedType === 'TECH' 
                  ? 'bg-amber-50 border-morocco-ochre shadow-xl scale-[1.02]' 
                  : 'bg-white border-gray-200 hover:border-amber-200 hover:shadow-lg'}`}
              >
                 <div className={`absolute top-0 right-0 w-32 h-32 rounded-full mix-blend-multiply filter blur-2xl opacity-50 -translate-y-10 translate-x-10 transition-transform ${selectedType === 'TECH' ? 'bg-amber-200' : 'bg-gray-100'}`}></div>
                 
                 {selectedType === 'TECH' && (
                   <div className="absolute top-4 right-4 bg-morocco-ochre text-white rounded-full p-1">
                     <CheckCircle2 size={24} />
                   </div>
                 )}

                 <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3 relative z-10">
                       <div className={`p-2 rounded-lg ${selectedType === 'TECH' ? 'bg-amber-200 text-amber-800' : 'bg-gray-100 text-gray-600'}`}><Briefcase size={24} /></div>
                       Assistance technique
                    </h3>
                    <p className="text-gray-700 mb-8 leading-relaxed relative z-10">
                       Un accompagnement sur mesure pour améliorer vos performances et développer votre entreprise, couvrant la stratégie, l’excellence opérationnelle, le développement commercial, la transformation digitale, la conformité et les certifications.
                    </p>
                 </div>
              </div>

              {/* Appui à l'investissement Card */}
              <div 
                onClick={() => setSelectedType('INVEST')}
                className={`border-2 rounded-3xl p-8 flex flex-col justify-between cursor-pointer transition-all duration-300 relative overflow-hidden group
                ${selectedType === 'INVEST' 
                  ? 'bg-green-50 border-morocco-green shadow-xl scale-[1.02]' 
                  : 'bg-white border-gray-200 hover:border-green-200 hover:shadow-lg'}`}
              >
                 <div className={`absolute top-0 right-0 w-32 h-32 rounded-full mix-blend-multiply filter blur-2xl opacity-50 -translate-y-10 translate-x-10 transition-transform ${selectedType === 'INVEST' ? 'bg-green-200' : 'bg-gray-100'}`}></div>
                 
                 {selectedType === 'INVEST' && (
                   <div className="absolute top-4 right-4 bg-morocco-green text-white rounded-full p-1">
                     <CheckCircle2 size={24} />
                   </div>
                 )}

                 <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3 relative z-10">
                       <div className={`p-2 rounded-lg ${selectedType === 'INVEST' ? 'bg-green-200 text-green-800' : 'bg-gray-100 text-gray-600'}`}><TrendingUp size={24} /></div>
                       Appui à l’investissement
                    </h3>
                    <p className="text-gray-700 mb-8 leading-relaxed relative z-10">
                       C’est une aide financière ou un accompagnement pour vos projets d’investissement. Cela peut inclure des subventions, des aides pour financer du matériel, moderniser vos outils ou rendre votre projet plus viable et attractif auprès des investisseurs.
                    </p>
                 </div>
              </div>

            </div>
          </div>
        )}
      </div>

      <BottomNav 
        onBack={onBack}
        onNext={handleNext}
        canNext={!!selectedType}
      />
    </div>
  );
};

// --- Contact Form Component ---

const ContactForm = ({ info, setInfo, onNext, onBack }: { 
  info: ContactInfo, 
  setInfo: (i: ContactInfo) => void, 
  onNext: () => void,
  onBack: () => void 
}) => {
  const [errors, setErrors] = useState<Partial<Record<keyof ContactInfo, string>>>({});

  const validate = () => {
    const newErrors: any = {};
    if (!info.email) newErrors.email = "L'email est obligatoire.";
    else if (!/\S+@\S+\.\S+/.test(info.email)) newErrors.email = "Format d'email invalide.";
    
    // Optional: Add other validations if needed, but only email was marked strictly mandatory in prompt
    // if (!info.fullName) newErrors.fullName = "Le nom est requis.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      onNext();
    }
  };

  const handleChange = (field: keyof ContactInfo, value: string) => {
    setInfo({ ...info, [field]: value });
    // Clear error when user types
    if (errors[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-28 animate-fade-in">
       <button onClick={onBack} className="flex items-center text-gray-500 hover:text-morocco-green m-6 font-medium transition-colors">
        <ArrowLeft size={20} className="mr-2" /> Retour
      </button>

      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="bg-morocco-ochre/5 p-8 border-b border-morocco-ochre/10">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Identifiez-vous</h2>
            <p className="text-gray-600">Pour débuter la simulation, veuillez renseigner les informations de votre entreprise.</p>
          </div>

          <form className="p-8 space-y-6">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Nom et Prénom */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Nom et Prénom</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-morocco-ochre/20 focus:border-morocco-ochre outline-none transition-all"
                    placeholder="Votre nom complet"
                    value={info.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                  />
                </div>
              </div>

              {/* Téléphone */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Numéro de téléphone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="tel" 
                    className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-morocco-ochre/20 focus:border-morocco-ochre outline-none transition-all"
                    placeholder="06..."
                    value={info.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                  />
                </div>
              </div>

              {/* Email - Mandatory */}
              <div className="col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Email <span className="text-red-500">*</span></label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="email" 
                    className={`w-full pl-10 p-3 border rounded-lg outline-none transition-all ${errors.email ? 'border-red-500 focus:ring-red-200' : 'border-gray-200 focus:ring-2 focus:ring-morocco-ochre/20 focus:border-morocco-ochre'}`}
                    placeholder="votre@email.com"
                    value={info.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                  />
                </div>
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                <p className="text-xs text-gray-500 mt-2 bg-blue-50 p-2 rounded border border-blue-100 flex items-center gap-2">
                  <AlertCircle size={14} className="text-blue-500" />
                  NB: obligatoire pour l'envoi des résultats dans cette phase
                </p>
              </div>

              {/* Nom de l'entreprise */}
              <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Nom de l'entreprise</label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-morocco-ochre/20 focus:border-morocco-ochre outline-none transition-all"
                    placeholder="Raison sociale"
                    value={info.companyName}
                    onChange={(e) => handleChange('companyName', e.target.value)}
                  />
                </div>
              </div>

               {/* Siège Social */}
               <div className="col-span-2 md:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2">Siège Social</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                  <input 
                    type="text" 
                    className="w-full pl-10 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-morocco-ochre/20 focus:border-morocco-ochre outline-none transition-all"
                    placeholder="Ville (ex: Casablanca)"
                    value={info.headquarters}
                    onChange={(e) => handleChange('headquarters', e.target.value)}
                  />
                </div>
              </div>
            </div>

          </form>
        </div>
      </div>
      
      <BottomNav 
        onBack={onBack}
        onNext={handleNext}
      />
    </div>
  );
};

// --- Go Siyaha Questionnaire Component ---

const GoSiyahaDetails = ({ onBack, onValidate }: { onBack: () => void, onValidate: (details: any) => void }) => {
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<string | null>(null);
  const [subCheck, setSubCheck] = useState<boolean | null>(null); // For License/Agreement
  const [hasCert, setHasCert] = useState<boolean | null>(null);
  const [certName, setCertName] = useState('');
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);

  const currentCategory = GO_SIYAHA_CATEGORIES.find(c => c.id === category);

  const toggleNeed = (need: string) => {
    setSelectedNeeds(prev => 
      prev.includes(need) ? prev.filter(n => n !== need) : [...prev, need]
    );
  };

  const handleValidate = () => {
    onValidate({
      category: category,
      hasLicense: subCheck,
      hasCertification: hasCert,
      certificationName: certName,
      selectedNeeds: selectedNeeds
    });
  };

  // Logic to determine if user is blocked
  const isBlocked = (category === 'agency' && subCheck === false) || (category === 'transport' && subCheck === false);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Removed Top Retour Button */}

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-morocco-majorelle/5 p-8 border-b border-morocco-majorelle/10">
          <div className="flex items-center gap-3 mb-2">
             <span className="bg-morocco-majorelle text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Maroc PME</span>
             <span className="text-morocco-majorelle font-semibold text-sm">Tourisme</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">GO SIYAHA</h1>
          <p className="text-gray-600">Configuration de votre accompagnement sur mesure.</p>
        </div>

        <div className="p-8">
          
          {/* STEP 1: CATEGORY */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">1</span>
              Votre entreprise appartient-elle à l'une des catégories suivantes ?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-9">
              {GO_SIYAHA_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setCategory(cat.id); setSubCheck(null); }}
                  className={`p-4 rounded-xl border-2 text-left transition-all relative overflow-hidden
                    ${category === cat.id 
                      ? 'border-morocco-majorelle bg-morocco-majorelle/5 text-morocco-majorelle font-bold' 
                      : 'border-gray-100 hover:border-gray-300 text-gray-600'}`}
                >
                  {cat.label}
                  {category === cat.id && <div className="absolute top-0 right-0 p-1 bg-morocco-majorelle text-white rounded-bl-lg"><CheckCircle2 size={16} /></div>}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: SUB-CHECK (License/Agreement) */}
          {currentCategory?.checkLabel && (
            <div className="mb-10 ml-9 bg-gray-50 p-6 rounded-xl border border-gray-200 animate-fade-in">
              <h3 className="text-md font-bold text-gray-800 mb-4">{currentCategory.checkLabel}</h3>
              <div className="flex gap-4">
                <button
                  onClick={() => setSubCheck(true)}
                  className={`px-6 py-2 rounded-lg border-2 font-medium transition-all
                    ${subCheck === true ? 'border-green-500 bg-green-500 text-white' : 'border-gray-300 bg-white'}`}
                >
                  OUI
                </button>
                <button
                  onClick={() => setSubCheck(false)}
                  className={`px-6 py-2 rounded-lg border-2 font-medium transition-all
                    ${subCheck === false ? 'border-red-500 bg-red-500 text-white' : 'border-gray-300 bg-white'}`}
                >
                  NON
                </button>
              </div>
            </div>
          )}

          {/* BLOCKING STATE */}
          {isBlocked && (
            <div className="ml-9 mb-10 bg-red-50 border border-red-100 rounded-xl p-6 flex flex-col gap-4 animate-fade-in">
               <div className="flex items-start gap-4">
                  <XCircle className="text-red-500 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="font-bold text-red-800 mb-1">Non éligible au programme Go Siyaha</h4>
                    <p className="text-red-600 text-sm">La détention d'une licence ou d'un agrément est obligatoire pour ce dispositif.</p>
                  </div>
               </div>
               
               <div className="w-full bg-white p-4 rounded-lg border border-red-100 shadow-sm flex flex-col gap-4 mt-2">
                 <p className="font-bold text-gray-800 text-sm text-center sm:text-left">
                   Souhaitez-vous bénéficier d’un accompagnement hors dispositif étatique ?
                 </p>
                 <div className="flex flex-col sm:flex-row gap-3">
                   <a 
                     href="https://wa.me/212688164547"
                     target="_blank"
                     rel="noopener noreferrer"
                     className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white px-5 py-2.5 rounded-lg font-bold transition-all shadow hover:shadow-md flex items-center justify-center gap-2 text-sm"
                   >
                     <MessageCircle size={18} />
                     WHATSAPP
                   </a>
                   <a 
                     href="mailto:CONTACT@PERFORMANCEMARKET.MA"
                     className="flex-1 bg-morocco-clay hover:bg-orange-700 text-white px-5 py-2.5 rounded-lg font-bold transition-all shadow hover:shadow-md flex items-center justify-center gap-2 text-sm"
                   >
                     <Mail size={18} />
                     EMAIL
                   </a>
                 </div>
               </div>
            </div>
          )}

          {/* CONTINUE IF NOT BLOCKED AND CATEGORY SELECTED */}
          {category && !isBlocked && (subCheck === true || !currentCategory?.checkLabel) && (
            <div className="animate-fade-in">
              
              {/* STEP 3: CERTIFICATES */}
              <div className="mb-10">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">2</span>
                  Avez-vous des Certificats ou labels ?
                </h3>
                <div className="ml-9 space-y-4">
                  <div className="flex gap-4">
                    <button onClick={() => setHasCert(true)} className={`px-4 py-2 rounded border ${hasCert === true ? 'bg-morocco-green text-white border-morocco-green' : 'bg-white'}`}>Oui</button>
                    <button onClick={() => setHasCert(false)} className={`px-4 py-2 rounded border ${hasCert === false ? 'bg-gray-500 text-white border-gray-500' : 'bg-white'}`}>Non</button>
                  </div>
                  {hasCert === true && (
                    <input 
                      type="text" 
                      placeholder="Lequel ? (Question Ouverte)" 
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-morocco-green focus:border-morocco-green outline-none"
                      value={certName}
                      onChange={(e) => setCertName(e.target.value)}
                    />
                  )}
                </div>
              </div>

              {/* STEP 4: NEEDS SELECTION */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                  <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">3</span>
                  Pour quel type d'accompagnement ?
                </h3>
                
                <div className="ml-9 grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Assistance Technique Column - Always visible for eligible categories */}
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <h4 className="font-bold text-morocco-majorelle mb-4 flex items-center gap-2">
                      <Briefcase size={20} /> Assistance Technique
                    </h4>
                    <div className="space-y-3">
                      {NEEDS_TECH.map((need, idx) => (
                        <label key={idx} className="flex items-start gap-3 cursor-pointer group">
                          <div className={`mt-0.5 w-5 h-5 border-2 rounded flex items-center justify-center flex-shrink-0 transition-colors ${selectedNeeds.includes(need) ? 'bg-morocco-majorelle border-morocco-majorelle' : 'border-gray-300 bg-white'}`}>
                            {selectedNeeds.includes(need) && <CheckSquare size={14} className="text-white" />}
                          </div>
                          <input type="checkbox" className="hidden" onChange={() => toggleNeed(need)} checked={selectedNeeds.includes(need)} />
                          <span className="text-sm text-gray-700 group-hover:text-gray-900">{need}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Croissance Verte Column - Only for specific categories */}
                  {currentCategory?.type === 'BOTH' && (
                    <div className="bg-green-50 p-6 rounded-xl border border-green-200">
                      <h4 className="font-bold text-morocco-green mb-4 flex items-center gap-2">
                        <Leaf size={20} /> Croissance Verte
                      </h4>
                      <div className="space-y-3">
                        {NEEDS_GREEN.map((need, idx) => (
                          <label key={idx} className="flex items-start gap-3 cursor-pointer group">
                            <div className={`mt-0.5 w-5 h-5 border-2 rounded flex items-center justify-center flex-shrink-0 transition-colors ${selectedNeeds.includes(need) ? 'bg-morocco-green border-morocco-green' : 'border-gray-300 bg-white'}`}>
                              {selectedNeeds.includes(need) && <CheckSquare size={14} className="text-white" />}
                            </div>
                            <input type="checkbox" className="hidden" onChange={() => toggleNeed(need)} checked={selectedNeeds.includes(need)} />
                            <span className="text-sm text-gray-700 group-hover:text-gray-900">{need}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
      
      {/* Integrated Bottom Nav - Hiding next button if blocked */}
      {!isBlocked && (
         <BottomNav 
           onBack={onBack}
           onNext={handleValidate}
           nextLabel="VALIDER"
         />
      )}
    </div>
  );
};

// --- PME Logistics Questionnaire Component ---

const PmeLogisticsDetails = ({ onBack, onValidate }: { onBack: () => void, onValidate: (details: any) => void }) => {
  const [category, setCategory] = useState<string | null>(null);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);

  const toggleNeed = (needId: string) => {
    setSelectedNeeds(prev => 
      prev.includes(needId) ? prev.filter(n => n !== needId) : [...prev, needId]
    );
  };

  const handleValidate = () => {
    onValidate({
      category: category,
      selectedNeeds: selectedNeeds
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Removed Top Retour Button */}

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-morocco-majorelle/5 p-8 border-b border-morocco-majorelle/10">
          <div className="flex items-center gap-3 mb-2">
             <span className="bg-morocco-majorelle text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Maroc PME</span>
             <span className="text-morocco-majorelle font-semibold text-sm">Logistique</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">PME SUPPLY CHAIN</h1>
          <p className="text-gray-600">Accompagnement et Assistance Technique pour les PME Logistiques.</p>
        </div>

        <div className="p-8">
          
          {/* STEP 1: CATEGORY */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">1</span>
              Votre entreprise appartient-elle à l'une des catégories suivantes ?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-9">
              {PME_LOGISTICS_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all relative overflow-hidden flex items-start gap-3
                    ${category === cat.id 
                      ? 'border-morocco-majorelle bg-morocco-majorelle/5 text-morocco-majorelle font-bold' 
                      : 'border-gray-100 hover:border-gray-300 text-gray-600'}`}
                >
                   <div className={`mt-1 flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center
                     ${category === cat.id ? 'border-morocco-majorelle' : 'border-gray-300'}`}>
                     {category === cat.id && <div className="w-2 h-2 rounded-full bg-morocco-majorelle" />}
                   </div>
                  <span className="text-sm">{cat.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: NEEDS SELECTION (NOW ALWAYS VISIBLE) */}
          <div className="animate-fade-in">
            <div className="mb-10">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">2</span>
                Pour quelle type d'accompagnement ?
              </h3>
              
              <div className="ml-9 grid grid-cols-1 md:grid-cols-2 gap-4">
                {PME_LOGISTICS_NEEDS.map((need) => {
                  const Icon = need.icon;
                  const isSelected = selectedNeeds.includes(need.id);
                  return (
                    <div 
                      key={need.id} 
                      onClick={() => toggleNeed(need.id)}
                      className={`p-5 rounded-xl border-2 cursor-pointer transition-all hover:shadow-md
                        ${isSelected ? 'border-morocco-green bg-green-50' : 'border-gray-100 bg-white hover:border-green-100'}`}
                    >
                        <div className="flex items-start justify-between mb-2">
                          <div className={`p-2 rounded-lg ${isSelected ? 'bg-morocco-green text-white' : 'bg-gray-100 text-gray-500'}`}>
                              <Icon size={24} />
                          </div>
                          <div className={`w-6 h-6 rounded border-2 flex items-center justify-center
                            ${isSelected ? 'bg-morocco-green border-morocco-green' : 'border-gray-300 bg-white'}`}>
                            {isSelected && <CheckSquare size={16} className="text-white" />}
                          </div>
                        </div>
                        <h4 className={`font-bold text-lg mb-1 ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>{need.title}</h4>
                        <p className="text-sm text-gray-500 leading-relaxed">{need.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            <BottomNav 
              onBack={onBack}
              onNext={handleValidate}
              nextLabel="VALIDER"
            />
          </div>

        </div>
      </div>
    </div>
  );
};

// --- PME Associations Questionnaire Component ---

const PmeAssocDetails = ({ onBack, onValidate }: { onBack: () => void, onValidate: (details: any) => void }) => {
  const [category, setCategory] = useState<string | null>(null);
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);

  const toggleNeed = (need: string) => {
    setSelectedNeeds(prev => 
      prev.includes(need) ? prev.filter(n => n !== need) : [...prev, need]
    );
  };

  const handleValidate = () => {
    onValidate({
      category: category,
      selectedNeeds: selectedNeeds
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Removed Top Retour Button */}

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-morocco-majorelle/5 p-8 border-b border-morocco-majorelle/10">
          <div className="flex items-center gap-3 mb-2">
             <span className="bg-morocco-majorelle text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">Maroc PME</span>
             <span className="text-morocco-majorelle font-semibold text-sm">Logistique (Associations)</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">PME SUPPLY CHAIN</h1>
          <p className="text-gray-600">Accompagnement pour les Fédérations et Associations du secteur.</p>
        </div>

        <div className="p-8">
          
          {/* STEP 1: NATURE (Category) */}
          <div className="mb-10">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">1</span>
              Veuillez indiquer la nature de votre structure :
            </h3>
            <div className="grid grid-cols-1 gap-4 ml-9">
              {PME_ASSOC_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  className={`p-4 rounded-xl border-2 text-left transition-all relative overflow-hidden flex items-center gap-3
                    ${category === cat.id 
                      ? 'border-morocco-majorelle bg-morocco-majorelle/5 text-morocco-majorelle font-bold' 
                      : 'border-gray-100 hover:border-gray-300 text-gray-600'}`}
                >
                   <div className={`flex-shrink-0 w-4 h-4 rounded-full border-2 flex items-center justify-center
                     ${category === cat.id ? 'border-morocco-majorelle' : 'border-gray-300'}`}>
                     {category === cat.id && <div className="w-2 h-2 rounded-full bg-morocco-majorelle" />}
                   </div>
                  <span className="text-sm flex items-center gap-2">
                    <Landmark size={18} />
                    {cat.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: NEEDS SELECTION (NOW ALWAYS VISIBLE) */}
          <div className="animate-fade-in">
            <div className="mb-10">
              <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">2</span>
                Pour quel type d'accompagnement ?
              </h3>
              
              <div className="ml-9 space-y-3">
                {PME_ASSOC_NEEDS.map((need, idx) => {
                  const isSelected = selectedNeeds.includes(need);
                  return (
                    <div 
                      key={idx} 
                      onClick={() => toggleNeed(need)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-sm
                        ${isSelected ? 'border-morocco-green bg-green-50' : 'border-gray-100 bg-white hover:border-green-100'}`}
                    >
                        <div className="flex items-start gap-4">
                          <div className={`mt-0.5 w-5 h-5 border-2 rounded flex items-center justify-center flex-shrink-0 transition-colors
                            ${isSelected ? 'bg-morocco-green border-morocco-green' : 'border-gray-300 bg-white'}`}>
                            {isSelected && <CheckSquare size={14} className="text-white" />}
                          </div>
                          <span className={`text-sm font-medium ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>{need}</span>
                        </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <BottomNav 
              onBack={onBack}
              onNext={handleValidate}
              nextLabel="VALIDER"
            />
          </div>

        </div>
      </div>
    </div>
  );
};


// --- Export Questionnaire Component (Power Export / Export Morocco Now) ---

const ExportDetails = ({ onBack, onValidate, programId }: { onBack: () => void, onValidate: (details: any) => void, programId: ProgramId | null }) => {
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);

  const toggleNeed = (needId: string) => {
    setSelectedNeeds(prev => 
      prev.includes(needId) ? prev.filter(n => n !== needId) : [...prev, needId]
    );
  };

  const handleValidate = () => {
    onValidate({
      selectedNeeds: selectedNeeds
    });
  };

  const programName = programId === 'EXPORT_MOROCCO_NOW' ? 'EXPORT MOROCCO NOW' : 'POWER EXPORT';
  const agencyName = programId === 'EXPORT_MOROCCO_NOW' ? 'AMDIE' : 'Maroc PME';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in pb-28">
      {/* Removed Top Retour Button */}

      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="bg-blue-900/5 p-8 border-b border-blue-900/10">
          <div className="flex items-center gap-3 mb-2">
             <span className="bg-blue-800 text-white px-3 py-1 rounded text-xs font-bold uppercase tracking-wider">{agencyName}</span>
             <span className="text-blue-800 font-semibold text-sm">Export</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{programName}</h1>
          <p className="text-gray-600">Configuration de votre programme d'accélération à l'international.</p>
        </div>

        <div className="p-8">
          
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <span className="bg-morocco-ochre text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-3">1</span>
              Pour quel type d'accompagnement ?
            </h3>
            
            <div className="ml-9 space-y-3">
              {EXPORT_NEEDS.map((need) => {
                const isSelected = selectedNeeds.includes(need.id);
                // Highlight logic based on program selected vs item target
                const matchesCurrentProgram = 
                  (programId === 'POWER_EXPORT' && (need.program === 'POWER_EXPORT' || need.program === 'BOTH')) ||
                  (programId === 'EXPORT_MOROCCO_NOW' && (need.program === 'EXPORT_MOROCCO_NOW' || need.program === 'BOTH'));

                return (
                  <div 
                    key={need.id} 
                    onClick={() => toggleNeed(need.id)}
                    className={`p-4 rounded-xl border-2 cursor-pointer transition-all hover:shadow-sm
                      ${isSelected 
                        ? 'border-blue-600 bg-blue-50' 
                        : 'border-gray-100 bg-white hover:border-blue-200'}`}
                  >
                     <div className="flex items-start gap-4">
                        <div className={`mt-0.5 w-5 h-5 border-2 rounded flex items-center justify-center flex-shrink-0 transition-colors
                          ${isSelected ? 'bg-blue-600 border-blue-600' : 'border-gray-300 bg-white'}`}>
                          {isSelected && <CheckSquare size={14} className="text-white" />}
                        </div>
                        <div className="flex-1">
                          <span className={`text-sm font-medium ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>{need.label}</span>
                          {/* Optional: Show coverage tag if selected */}
                          {isSelected && (
                            <div className="mt-2 flex gap-2">
                               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                 Couverture: {need.coverage}
                               </span>
                               {!matchesCurrentProgram && (
                                 <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                                   Recommandé pour: {need.program === 'POWER_EXPORT' ? 'Power Export' : 'Export Morocco Now'}
                                 </span>
                               )}
                            </div>
                          )}
                        </div>
                     </div>
                  </div>
                );
              })}
            </div>
          </div>

          <BottomNav 
            onBack={onBack}
            onNext={handleValidate}
            nextLabel="VALIDER"
          />

        </div>
      </div>
    </div>
  );
};

export default function App() {
  // Navigation State - Added PRE_QUALIFY
  const [view, setView] = useState<'WELCOME' | 'PRE_QUALIFY' | 'CONTACT_FORM' | 'SIMULATOR' | 'DETAILS'>('WELCOME');
  
  // New State for Selected Program Details
  const [selectedProgramId, setSelectedProgramId] = useState<ProgramId | null>(null);
  
  // Contact Info State
  const [contactInfo, setContactInfo] = useState<ContactInfo>({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    headquarters: ''
  });

  // Form State
  const [formData, setFormData] = useState<FormData>({
    entityType: null,
    isCgemMember: null,
    age: null,
    turnover: null,
    sector: null,
    isExporter: null,
    hasCertification: null,
  });

  // Calculated State
  const [eligiblePrograms, setEligiblePrograms] = useState<ProgramId[]>([]);
  
  // Track if we should show the "Non éligible" message explicitly
  const [showIneligibleMessage, setShowIneligibleMessage] = useState(false);
  const [isIneligibleModalOpen, setIsIneligibleModalOpen] = useState(false);
  
  // Success Modal State
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  useEffect(() => {
    // Real-time calculation
    const eligible = calculateEligibility(formData);
    setEligiblePrograms(eligible);

    // Determine Ineligibility State
    let isDeadEnd = false;

    // Case 1: Association NOT member of CGEM
    if (formData.entityType === 'Association' && formData.isCgemMember === false) {
      isDeadEnd = true;
    }

    // Case 2: Other Sectors NOT Exporter
    // Only if sector is selected and it's not Tourism/Logistics (where export isn't the primary filter)
    const exportSectors = ['industrie', 'it', 'agro', 'textile', 'artisanat', 'green', 'autre'];
    if (formData.sector && exportSectors.includes(formData.sector) && formData.isExporter === false && formData.entityType !== 'Association') {
      isDeadEnd = true;
    }

    // Case 3: Age < 2 years BUT not Tourism
    if (formData.age === 'less_than_2' && formData.sector && formData.sector !== 'tourisme') {
      isDeadEnd = true;
    }

    setShowIneligibleMessage(isDeadEnd);

  }, [formData]);

  // Handle Modal Open/Close based on Eligibility State
  useEffect(() => {
    if (showIneligibleMessage) {
      setIsIneligibleModalOpen(true);
    } else {
      setIsIneligibleModalOpen(false);
    }
  }, [showIneligibleMessage]);

  const updateField = (field: keyof FormData, value: any) => {
    // Reset dependent fields if parent changes could lead to inconsistency
    let newData = { ...formData, [field]: value };
    
    // If changing entity type, reset CGEM
    if (field === 'entityType') {
      newData.isCgemMember = null;
      newData.isExporter = null;
    }
    // If changing sector, reset export
    if (field === 'sector') {
      newData.isExporter = null;
    }

    setFormData(newData);
  };

  const handleStart = () => {
    setView('PRE_QUALIFY'); // UPDATED: Goes to Pre-qualify instead of Contact
  };

  const handleValidation = (specificDetails?: any) => {
    // 1. Show Modal immediately for UX
    setIsSuccessModalOpen(true);

    // 2. Prepare Payload - FLATTENED for Google Sheets
    // Aplatir l'objet pour qu'il soit compatible avec le script Google Sheets simple
    const payload = {
      Timestamp: new Date().toLocaleString('fr-MA'),
      Nom_Complet: contactInfo.fullName,
      Email: contactInfo.email,
      Telephone: contactInfo.phone,
      Entreprise: contactInfo.companyName,
      Siege: contactInfo.headquarters,
      
      Nature_Juridique: formData.entityType,
      Membre_CGEM: formData.isCgemMember ? 'Oui' : 'Non',
      Anciennete: formData.age === 'less_than_2' ? '< 2 ans' : '>= 2 ans',
      CA_Range: formData.turnover,
      Secteur: formData.sector,
      Exportateur: formData.isExporter ? 'Oui' : 'Non',
      
      Programmes_Eligibles: eligiblePrograms.join(', '),
      Programme_Choisi: selectedProgramId,
      
      Details_Specifiques: specificDetails ? JSON.stringify(specificDetails) : ''
    };

    console.log("Envoi des données vers Google Sheets...", payload);

    // 3. Send to Google Sheets (Fire and Forget)
    if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith('https://script.google.com')) {
       fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors', // Important: Google Script response is opaque
          headers: {
             'Content-Type': 'text/plain' // Pas de charset pour éviter le preflight
          },
          body: JSON.stringify(payload)
       }).then(() => {
          console.log("Requête envoyée (vérifiez les logs Apps Script)");
       }).catch(err => {
          console.error("Erreur d'envoi", err);
       });
    } else {
      alert("Erreur: URL du script Google invalide.");
    }
  };

  const handleProgramClick = (programId: ProgramId) => {
    setSelectedProgramId(programId);
    
    // Route to appropriate details view
    if (programId === 'GO_SIYAHA_TECH' || programId === 'GO_SIYAHA_GREEN') {
      setView('DETAILS');
    } else if (programId === 'PME_SUPPLY_LOGISTICS') {
      setView('DETAILS');
    } else if (programId === 'PME_SUPPLY_ASSOC') {
      setView('DETAILS');
    } else if (programId === 'POWER_EXPORT' || programId === 'EXPORT_MOROCCO_NOW') {
      setView('DETAILS');
    } else {
      // For others, we might just stay or show a generic alert for now
      // console.log("Detail view not implemented for this program yet");
    }
  };

  // ... (Rest of the App component: Sorting Logic, Sub-components, etc.)

  // --- Sorting Logic ---
  const sortedPrograms = [...PROGRAMS].sort((a, b) => {
    const isAEligible = eligiblePrograms.includes(a.id);
    const isBEligible = eligiblePrograms.includes(b.id);
    
    if (isAEligible && !isBEligible) return -1;
    if (!isAEligible && isBEligible) return 1;
    return 0; 
  });

  // --- Sub-components for Form Sections ---

  const EntitySelection = () => (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-morocco-ochre text-white flex items-center justify-center text-xs">1</span>
        Nature
      </label>
      <div className="flex gap-2 h-[72px]">
        {(['Entreprise', 'Cooperative', 'Association'] as EntityType[]).map((type) => (
          <button
            key={type}
            onClick={() => updateField('entityType', type)}
            className={`flex-1 px-2 rounded-lg border text-sm font-medium transition-all flex flex-col items-center justify-center gap-1 h-full
              ${formData.entityType === type 
                ? 'border-morocco-green bg-morocco-green text-white shadow-md' 
                : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
          >
            {type === 'Entreprise' && <Building2 size={18} />}
            {type === 'Cooperative' && <Users size={18} />}
            {type === 'Association' && <Users size={18} />}
            <span className="text-xs">{type}</span>
          </button>
        ))}
      </div>
    </div>
  );

  const CgemSelection = () => {
    if (formData.entityType !== 'Association') return null;

    return (
      <div className="flex flex-col gap-3 animate-fade-in col-span-1 md:col-span-2 lg:col-span-4 bg-orange-50 p-4 rounded-xl border border-orange-100">
        <label className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-morocco-ochre text-white flex items-center justify-center text-xs">!</span>
          Êtes-vous membre de la CGEM ou d'une Fédération ?
        </label>
        <div className="flex gap-4">
          <button
            onClick={() => updateField('isCgemMember', true)}
            className={`px-6 py-2 rounded-lg border text-sm font-medium transition-all
              ${formData.isCgemMember === true 
                ? 'border-morocco-green bg-morocco-green text-white shadow-md' 
                : 'border-gray-200 bg-white text-gray-600 hover:bg-white'}`}
          >
            Oui, membre
          </button>
          <button
            onClick={() => updateField('isCgemMember', false)}
            className={`px-6 py-2 rounded-lg border text-sm font-medium transition-all
              ${formData.isCgemMember === false 
                ? 'border-red-500 bg-red-500 text-white shadow-md' 
                : 'border-gray-200 bg-white text-gray-600 hover:bg-white'}`}
          >
            Non
          </button>
        </div>
      </div>
    );
  };

  const AgeSelection = () => (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
        <span className="w-5 h-5 rounded-full bg-morocco-ochre text-white flex items-center justify-center text-xs">2</span>
        Ancienneté
      </label>
      <div className="flex gap-2 h-[72px]">
        <button
          onClick={() => updateField('age', 'less_than_2')}
          className={`flex-1 px-2 rounded-lg border text-sm font-medium transition-all h-full flex items-center justify-center
            ${formData.age === 'less_than_2' 
              ? 'border-morocco-green bg-morocco-green text-white shadow-md' 
              : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
        >
          &lt; 2 ans
        </button>
        <button
          onClick={() => updateField('age', 'more_than_2')}
          className={`flex-1 px-2 rounded-lg border text-sm font-medium transition-all h-full flex items-center justify-center
            ${formData.age === 'more_than_2' 
              ? 'border-morocco-green bg-morocco-green text-white shadow-md' 
              : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
        >
          &ge; 2 ans
        </button>
      </div>
    </div>
  );

  const TurnoverSelection = () => {
    if (formData.entityType === 'Association' || formData.age === 'less_than_2') {
      return null;
    }
    return (
      <div className="flex flex-col gap-3">
        <label className="text-sm font-semibold text-gray-700 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-morocco-ochre text-white flex items-center justify-center text-xs">4</span>
          Chiffre d'Affaires
        </label>
        <select 
          className="w-full p-3 border border-gray-200 rounded-lg focus:border-morocco-green focus:ring-1 focus:ring-morocco-green outline-none bg-white text-sm text-gray-700"
          value={formData.turnover || ''}
          onChange={(e) => updateField('turnover', e.target.value)}
        >
          <option value="" disabled>Sélectionnez...</option>
          {TURNOVER_RANGES.map(range => (
            <option key={range.id} value={range.id}>{range.label}</option>
          ))}
        </select>
      </div>
    );
  };

  const ExportSelection = () => {
    const exportSectors = ['industrie', 'it', 'agro', 'textile', 'artisanat', 'green', 'autre'];
    
    if (!formData.sector || !exportSectors.includes(formData.sector)) return null;
    if (formData.entityType === 'Association') return null;
    if (formData.age === 'less_than_2') return null;

    return (
      <div className="flex flex-col gap-3 animate-fade-in col-span-1 md:col-span-2 lg:col-span-4 bg-blue-50 p-4 rounded-xl border border-blue-100">
        <label className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-morocco-ochre text-white flex items-center justify-center text-xs">5</span>
          Êtes-vous une entreprise exportatrice ou souhaitez-vous exporter ?
        </label>
        <div className="flex gap-4">
           <button
            onClick={() => updateField('isExporter', true)}
            className={`px-6 py-2 rounded-lg border text-sm font-medium transition-all
              ${formData.isExporter === true
                ? 'border-morocco-clay bg-morocco-clay text-white shadow-md' 
                : 'border-gray-200 bg-white text-gray-600 hover:bg-white'}`}
          >
            Oui
          </button>
          <button
            onClick={() => updateField('isExporter', false)}
            className={`px-6 py-2 rounded-lg border text-sm font-medium transition-all
              ${formData.isExporter === false
                ? 'border-gray-500 bg-gray-500 text-white shadow-md' 
                : 'border-gray-200 bg-white text-gray-600 hover:bg-white'}`}
          >
            Non
          </button>
        </div>
      </div>
    );
  };

  // --- Main Layouts ---

  if (view === 'WELCOME') {
    return (
      <div className="min-h-screen bg-zellige-pattern bg-fixed flex flex-col font-sans">
        <header className="bg-white/95 backdrop-blur-md shadow-sm border-b border-morocco-ochre/20 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <img src="https://site.performancemarket.ma/storage/logo.png" alt="Performance Market" className="h-12 w-auto object-contain" />
            </div>
            <div className="text-xs font-semibold text-morocco-ochre uppercase tracking-wider border border-morocco-ochre/30 px-2 py-1 rounded">Bêta</div>
          </div>
        </header>

        <main className="flex-grow flex items-center justify-center p-6">
          <div className="max-w-3xl w-full bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-gray-100 flex flex-col items-center text-center p-8 md:p-14 relative">
             <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-morocco-green via-morocco-ochre to-morocco-red"></div>

            <h1 className="text-3xl md:text-5xl font-bold mb-6 text-gray-900 leading-tight">
              Vérifiez votre éligibilité aux <span className="text-morocco-green">Programmes de Subventions</span>
            </h1>

            <p className="text-gray-600 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed">
              Découvrez les dispositifs d'aide des <span className="font-semibold text-morocco-majorelle">Ministères</span> en partenariat avec les Agences Nationales (Maroc PME, AMDIE, ADD...). Ce simulateur intelligent analyse votre profil pour identifier les aides financières et techniques adaptées à votre entreprise.
            </p>

            <div className="grid md:grid-cols-1 gap-4 text-left bg-gray-50 p-6 rounded-2xl border border-gray-200 mb-10 w-full max-w-xl">
               <div className="flex items-start gap-4 p-2">
                  <div className="bg-morocco-ochre/10 p-2 rounded-full text-morocco-ochre shrink-0"><CheckCircle2 size={24} /></div>
                  <span className="text-gray-800 font-semibold text-lg">Subventions d'investissement et primes à l'emploi</span>
               </div>
               <div className="flex items-start gap-4 p-2">
                  <div className="bg-morocco-ochre/10 p-2 rounded-full text-morocco-ochre shrink-0"><CheckCircle2 size={24} /></div>
                  <span className="text-gray-800 font-semibold text-lg">Assistance technique prise en charge jusqu'à 90%</span>
               </div>
               <div className="flex items-start gap-4 p-2">
                  <div className="bg-morocco-ochre/10 p-2 rounded-full text-morocco-ochre shrink-0"><CheckCircle2 size={24} /></div>
                  <span className="text-gray-800 font-semibold text-lg">Programmes d'accélération à l'export</span>
               </div>
            </div>

            <button 
              onClick={handleStart}
              className="group bg-morocco-red hover:bg-red-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1 flex items-center gap-3 animate-fade-in-up"
            >
              Commencer
              <ArrowRight className="group-hover:translate-x-1 transition-transform" strokeWidth={3} />
            </button>
            
          </div>
        </main>
      </div>
    );
  }

  // --- Simulator View (Single Page Layout) ---

  return (
    <div className="min-h-screen bg-zellige-pattern bg-fixed font-sans pb-20 relative">
      <div className="absolute inset-0 bg-gray-50/95 pointer-events-none z-0"></div>
      
      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 h-16 sticky top-0 z-50 shadow-sm relative z-10">
        <div className="max-w-6xl mx-auto h-full px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('WELCOME')}>
             <img src="https://site.performancemarket.ma/storage/logo.png" alt="Performance Market" className="h-10 w-auto object-contain" />
          </div>
          <div className="text-sm font-medium text-gray-500 flex items-center gap-2">
             <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
             Simulateur Actif
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-8 space-y-8 relative z-10">
        
        {/* SECTION 1: CONFIGURATION (Top Dashboard) */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 px-6 py-4 flex items-center gap-2">
            <Filter size={20} className="text-morocco-ochre" />
            <h2 className="font-bold text-gray-800">Configurez votre profil</h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-6">
              
              {/* Profile Inputs Grid */}
              <EntitySelection />
              <CgemSelection />
              <AgeSelection />
              <TurnoverSelection />
              
              {/* Sector - Full Width */}
              <div className="col-span-1 md:col-span-2 lg:col-span-4 mt-2">
                <label className="text-sm font-semibold text-gray-700 flex items-center gap-2 mb-3">
                  <span className="w-5 h-5 rounded-full bg-morocco-ochre text-white flex items-center justify-center text-xs">3</span>
                  Secteur d'activité
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                  {SECTORS.map((sector) => (
                    <button
                      key={sector.id}
                      onClick={() => updateField('sector', sector.id)}
                      className={`p-3 rounded-xl border transition-all duration-200 flex flex-col items-center text-center gap-2 h-24 justify-center relative overflow-hidden
                        ${formData.sector === sector.id 
                          ? 'border-morocco-majorelle bg-morocco-majorelle/5 text-morocco-majorelle font-bold ring-2 ring-morocco-majorelle ring-offset-1' 
                          : 'border-gray-100 bg-white hover:border-morocco-ochre/30 text-gray-500 hover:bg-gray-50'}`}
                    >
                      <IconMapper name={sector.iconName} className={formData.sector === sector.id ? "text-morocco-majorelle" : "text-gray-400"} />
                      <span className="text-[10px] sm:text-xs leading-tight font-medium">{sector.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Questions Panel (Export, etc) */}
              <ExportSelection />

            </div>
          </div>
        </section>

        {/* SECTION 2: RESULTS (Sorted) */}
        <section id="results-section">
          <div className="flex items-end justify-between mb-6">
            <div>
               <h2 className="text-2xl font-bold text-gray-900">Programmes Disponibles</h2>
               <p className="text-gray-500 text-sm">Les programmes adaptés s'affichent en premier</p>
            </div>
            <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-gray-200 text-sm font-bold text-morocco-green">
              {eligiblePrograms.length} Résultat(s)
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sortedPrograms.map((program) => {
              const isActive = eligiblePrograms.includes(program.id);
              
              return (
                <div 
                  key={program.id}
                  className={`group relative rounded-2xl p-6 border-2 transition-all duration-700 ease-in-out transform
                    ${isActive 
                      ? 'bg-white border-morocco-green shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] order-first scale-100 opacity-100 hover:scale-[1.01] hover:border-morocco-majorelle' 
                      : 'bg-white/60 border-transparent shadow-none scale-[0.98] opacity-50 grayscale hover:grayscale-0 hover:opacity-80 order-last cursor-not-allowed'
                    }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className={`text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-2
                        ${isActive ? 'text-morocco-ochre' : 'text-gray-400'}`}>
                        {program.agency}
                        {isActive && <span className="bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded-full normal-case">Compatible</span>}
                      </div>
                      <h3 className={`text-xl font-bold ${isActive ? 'text-gray-800 group-hover:text-morocco-majorelle transition-colors' : 'text-gray-500'}`}>
                        {program.name}
                      </h3>
                    </div>
                    {isActive ? (
                      <div className="w-10 h-10 rounded-full bg-morocco-green text-white flex items-center justify-center shadow-lg shadow-green-200 animate-pulse-slow">
                        <CheckCircle2 size={20} />
                      </div>
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-300 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-gray-300"></div>
                      </div>
                    )}
                  </div>
                  
                  <p className={`text-sm mb-6 leading-relaxed ${isActive ? 'text-gray-600' : 'text-gray-400'}`}>
                    {program.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {program.tags.map(tag => (
                      <span key={tag} className={`px-3 py-1 rounded-full text-xs font-medium border
                        ${isActive ? 'bg-gray-50 text-gray-600 border-gray-100' : 'bg-transparent text-gray-400 border-transparent'}`}>
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>
        </section>

      </main>

      <IneligibleModal 
        isOpen={isIneligibleModalOpen}
        onClose={() => setIsIneligibleModalOpen(false)}
      />

      <SuccessModal 
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
        contactInfo={contactInfo}
        formData={formData}
        eligiblePrograms={eligiblePrograms}
      />

      <BottomNav 
        onBack={() => setView('CONTACT_FORM')}
        onNext={() => {
           if (eligiblePrograms.length > 0) {
             const bestProgram = sortedPrograms.find(p => eligiblePrograms.includes(p.id));
             if (bestProgram) {
               handleProgramClick(bestProgram.id);
             }
           } else {
             const resultsSection = document.getElementById('results-section');
             if (resultsSection) {
               resultsSection.scrollIntoView({ behavior: 'smooth' });
             }
           }
        }}
        nextLabel="SUIVANT"
        canNext={eligiblePrograms.length > 0}
      />
    </div>
  );
}
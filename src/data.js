import { C } from './tokens';

export const MONTHS = [
  {
    month: 'Jan', emoji: '❄️', cur: false,
    top: [
      { code: 'TH', country: 'Thaïlande', flag: '🇹🇭', reason: 'Plages paradisiaques', trend: 94, tags: ['Plage', 'Culture', 'Gastronomie'], ai: "La Thaïlande en janvier est idéale : climat parfait, soleil sans pluie. Les plages de Koh Samui et Phuket atteignent leur pic de beauté, et les prix restent attractifs avant la haute saison de février." },
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Hiver & onsen', trend: 81, tags: ['Culture', 'Onsen', 'Neige'], ai: "Le Japon en janvier offre les stations de ski de Hokkaido et les onsen enneigés de Tohoku. Tokyo est animée par les décorations du Nouvel An japonais." },
      { code: 'MX', country: 'Mexique', flag: '🇲🇽', reason: 'Soleil hivernal', trend: 76, tags: ['Plage', 'Culture', 'Gastronomie'], ai: "Janvier au Mexique, c'est la saison sèche parfaite sur la Riviera Maya. Tulum et Cancún sont au sommet." },
    ],
  },
  {
    month: 'Fév', emoji: '🌸', cur: false,
    top: [
      { code: 'MA', country: 'Maroc', flag: '🇲🇦', reason: 'Désert & traditions', trend: 88, tags: ['Aventure', 'Culture', 'Désert'], ai: "Février est le mois idéal pour le Sahara : douces températures le jour, nuits étoilées magiques. Les festivals berbères battent leur plein à Marrakech." },
      { code: 'IT', country: 'Italie', flag: '🇮🇹', reason: 'Carnaval de Venise', trend: 83, tags: ['Culture', 'Art', 'Gastronomie'], ai: "Février à Venise c'est le Carnaval — masques, costumes et fête dans les ruelles." },
      { code: 'PE', country: 'Pérou', flag: '🇵🇪', reason: 'Amazonie luxuriante', trend: 71, tags: ['Nature', 'Trek', 'Aventure'], ai: "Février est la haute saison pour l'Amazonie péruvienne : végétation dense, faune abondante." },
    ],
  },
  {
    month: 'Mar', emoji: '🌸', cur: true,
    top: [
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Cerisiers en fleur', trend: 97, tags: ['Nature', 'Culture', 'Sakura'], ai: "Mars marque le début du hanami — la contemplation des cerisiers. Tokyo, Kyoto et Osaka se parent de rose pâle. Réservez tôt : les ryokans affichent complet dès novembre." },
      { code: 'PT', country: 'Portugal', flag: '🇵🇹', reason: 'Printemps précoce', trend: 84, tags: ['Ville', 'Surf', 'Gastronomie'], ai: "Mars au Portugal : le printemps arrive avant l'Espagne. Lisbonne et Porto s'éveillent, les spots de surf sont moins fréquentés." },
      { code: 'NZ', country: 'Nouvelle-Zélande', flag: '🇳🇿', reason: 'Automne doré', trend: 79, tags: ['Nature', 'Randonnée', 'Wildlife'], ai: "Mars en Nouvelle-Zélande c'est l'automne austral — les paysages se teintent d'or et d'ocre." },
    ],
  },
  {
    month: 'Avr', emoji: '🌷', cur: false,
    top: [
      { code: 'IS', country: 'Islande', flag: '🇮🇸', reason: 'Aurores & volcans', trend: 82, tags: ['Nature', 'Aventure', 'Photo'], ai: "Avril en Islande offre la rareté de voir aurores boréales et soleil de minuit naissant." },
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Sakura tardif & fêtes', trend: 91, tags: ['Nature', 'Sakura', 'Culture'], ai: "Début avril, les sakuras atteignent leur plein épanouissement à Kyoto et dans les régions du nord." },
      { code: 'NL', country: 'Pays-Bas', flag: '🇳🇱', reason: 'Tulipes en fleur', trend: 87, tags: ['Nature', 'Vélo', 'Art'], ai: "Avril aux Pays-Bas c'est la saison des champs de tulipes multicolores de Keukenhof." },
    ],
  },
  {
    month: 'Mai', emoji: '🌿', cur: false,
    top: [
      { code: 'PT', country: 'Portugal', flag: '🇵🇹', reason: 'Printemps & azulejos', trend: 79, tags: ['Ville', 'Gastronomie', 'Art'], ai: "Le Portugal en mai est magique : températures douces, Lisbonne et Porto en fleurs." },
      { code: 'HR', country: 'Croatie', flag: '🇭🇷', reason: 'Côte avant la foule', trend: 84, tags: ['Plage', 'Histoire', 'Voile'], ai: "Mai en Croatie : Dubrovnik et Split s'éveillent avant l'afflux estival." },
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Golden Week & verdure', trend: 76, tags: ['Culture', 'Nature', 'Gastronomie'], ai: "Début mai au Japon, la Golden Week anime tout le pays de festivals." },
    ],
  },
  {
    month: 'Jun', emoji: '☀️', cur: false,
    top: [
      { code: 'GR', country: 'Grèce', flag: '🇬🇷', reason: 'Îles turquoise', trend: 91, tags: ['Plage', 'Histoire', 'Gastronomie'], ai: "Juin en Grèce — avant la canicule de juillet — est le secret des connaisseurs." },
      { code: 'IS', country: 'Islande', flag: '🇮🇸', reason: 'Soleil de minuit', trend: 85, tags: ['Nature', 'Photo', 'Randonnée'], ai: "Juin en Islande : le soleil ne se couche presque plus." },
      { code: 'MA', country: 'Maroc', flag: '🇲🇦', reason: 'Côte atlantique fraîche', trend: 72, tags: ['Plage', 'Culture', 'Surf'], ai: "Juin sur la côte atlantique marocaine : Agadir et Essaouira bénéficient de brises fraîches." },
    ],
  },
  {
    month: 'Jul', emoji: '🏖️', cur: false,
    top: [
      { code: 'CA', country: 'Canada', flag: '🇨🇦', reason: 'Parcs & grands espaces', trend: 85, tags: ['Nature', 'Randonnée', 'Wildlife'], ai: "Juillet dans les Rocheuses canadiennes : Banff et Jasper révèlent leurs lacs turquoise." },
      { code: 'NO', country: 'Norvège', flag: '🇳🇴', reason: 'Fjords lumineux', trend: 80, tags: ['Nature', 'Fjords', 'Randonnée'], ai: "Juillet en Norvège : les fjords brillent sous un soleil presque permanent." },
      { code: 'HR', country: 'Croatie', flag: '🇭🇷', reason: 'Fêtes & Adriatique', trend: 88, tags: ['Plage', 'Fêtes', 'Histoire'], ai: "Juillet en Croatie c'est la pleine saison : festivals de musique, plages cristallines." },
    ],
  },
  {
    month: 'Aoû', emoji: '🌊', cur: false,
    top: [
      { code: 'NO', country: 'Norvège', flag: '🇳🇴', reason: 'Midnight sun magic', trend: 71, tags: ['Nature', 'Randonnée', 'Photo'], ai: "Août en Norvège : les fjords atteignent leur splendeur maximale." },
      { code: 'GR', country: 'Grèce', flag: '🇬🇷', reason: 'Pleine saison îles', trend: 89, tags: ['Plage', 'Fêtes', 'Gastronomie'], ai: "Août en Grèce c'est la haute saison absolue. Mykonos, Paros et Rhodes sont vivantes 24h/24." },
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Festivals & feux artifice', trend: 77, tags: ['Fêtes', 'Culture', 'Gastronomie'], ai: "Août au Japon : les festivals d'été et les feux d'artifice géants transforment chaque ville en spectacle." },
    ],
  },
  {
    month: 'Sep', emoji: '🍂', cur: false,
    top: [
      { code: 'IT', country: 'Italie', flag: '🇮🇹', reason: 'Vendanges & dolce vita', trend: 86, tags: ['Gastronomie', 'Culture', 'Vin'], ai: "Septembre est la renaissance italienne : foules parties, températures parfaites, vendanges en Toscane." },
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Automne & momiji', trend: 82, tags: ['Nature', 'Culture', 'Automne'], ai: "Fin septembre, les premiers érables du nord du Japon commencent leur transformation écarlate." },
      { code: 'PT', country: 'Portugal', flag: '🇵🇹', reason: 'Mer chaude & villes calmes', trend: 78, tags: ['Plage', 'Ville', 'Gastronomie'], ai: "Septembre au Portugal : la mer est à sa température maximale, les foules estivales sont reparties." },
    ],
  },
  {
    month: 'Oct', emoji: '🍁', cur: false,
    top: [
      { code: 'PE', country: 'Pérou', flag: '🇵🇪', reason: 'Machu Picchu sec', trend: 83, tags: ['Aventure', 'Histoire', 'Trek'], ai: "Octobre marque la fin de la saison sèche péruvienne — dernière chance de voir Machu Picchu sans brouillard." },
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Feuillages rouges', trend: 95, tags: ['Nature', 'Automne', 'Culture'], ai: "Octobre au Japon c'est le koyo — la saison des feuillages rouges et orangés." },
      { code: 'MA', country: 'Maroc', flag: '🇲🇦', reason: 'Désert en douceur', trend: 80, tags: ['Désert', 'Trek', 'Culture'], ai: "Octobre au Maroc : le Sahara retrouve des températures agréables après l'été caniculaire." },
    ],
  },
  {
    month: 'Nov', emoji: '🌧️', cur: false,
    top: [
      { code: 'VN', country: 'Vietnam', flag: '🇻🇳', reason: 'Plages & cuisine', trend: 77, tags: ['Plage', 'Gastronomie', 'Culture'], ai: "Novembre est la fenêtre dorée au Vietnam : le centre et le sud jouissent d'un temps parfait." },
      { code: 'JP', country: 'Japon', flag: '🇯🇵', reason: 'Automne intense', trend: 90, tags: ['Automne', 'Nature', 'Culture'], ai: "Mi-novembre au Japon : le koyo atteint son apogée à Kyoto et Tokyo." },
      { code: 'TH', country: 'Thaïlande', flag: '🇹🇭', reason: 'Saison sèche nord', trend: 82, tags: ['Culture', 'Temples', 'Gastronomie'], ai: "Novembre marque le début de la saison sèche en Thaïlande du nord." },
    ],
  },
  {
    month: 'Déc', emoji: '🎄', cur: false,
    top: [
      { code: 'MX', country: 'Mexique', flag: '🇲🇽', reason: 'Soleil & festivités', trend: 89, tags: ['Plage', 'Culture', 'Fêtes'], ai: "Décembre au Mexique allie fêtes de fin d'année ensoleillées et Riviera Maya éblouissante." },
      { code: 'TH', country: 'Thaïlande', flag: '🇹🇭', reason: 'Plein été tropical', trend: 87, tags: ['Plage', 'Fêtes', 'Culture'], ai: "Décembre en Thaïlande : la haute saison bat son plein sur les îles du golfe." },
      { code: 'MA', country: 'Maroc', flag: '🇲🇦', reason: 'Froid doux & souks', trend: 75, tags: ['Culture', 'Gastronomie', 'Désert'], ai: "Décembre au Maroc offre un hiver doux et lumineux. Marrakech et Fès sont idéales." },
    ],
  },
];

export const CUR_MONTH_IDX = 2;

export const LIVE_ALERTS = [
  { id: 1, type: 'danger', icon: '⚠️', cat: 'Sécurité', title: 'Zone à éviter — Sud de Shinjuku', desc: 'Kabukicho après 23h : pickpockets signalés. Restez sur les artères principales et évitez les ruelles non éclairées.', time: 'Il y a 18 min' },
  { id: 2, type: 'sante', icon: '💧', cat: 'Santé', title: "Eau du robinet non recommandée", desc: "Tokyo : l'eau est techniquement potable mais goût chloré. Privilégiez les bouteilles ou les fontaines filtrées dans les konbini.", time: 'Conseil local' },
  { id: 3, type: 'warning', icon: '🍢', cat: 'Alimentation', title: 'Street food — précautions', desc: "Yakitori et takoyaki des stands non réfrigérés : consommez immédiatement. Évitez si l'odeur semble rance.", time: 'Conseil santé' },
  { id: 4, type: 'meteo', icon: '🌧️', cat: 'Météo', title: 'Pluie prévue cet après-midi', desc: 'Averses 15h–18h sur Tokyo. Emportez un parapluie compact — les konbini en vendent à ¥500 si besoin.', time: 'Dans 3h' },
  { id: 5, type: 'info', icon: '🚇', cat: 'Transport', title: 'Grève partielle — ligne Chuo', desc: 'Service réduit 17h–19h. Privilégiez la ligne Yamanote ou le bus pour rejoindre Shibuya ce soir.', time: 'Il y a 5 min' },
  { id: 6, type: 'info', icon: '💴', cat: 'Finance', title: 'DAB recommandé — 7-Eleven', desc: 'Les DAB Japan Post et 7-Eleven acceptent les cartes étrangères sans frais cachés.', time: 'Conseil local' },
];

export const ALERT_CFG = {
  danger:  { color: C.coral,  bg: 'rgba(255,107,107,0.08)',  border: 'rgba(255,107,107,0.25)' },
  warning: { color: C.amber,  bg: 'rgba(245,166,35,0.08)',   border: 'rgba(245,166,35,0.25)'  },
  sante:   { color: '#7EC8E3', bg: 'rgba(126,200,227,0.08)', border: 'rgba(126,200,227,0.25)' },
  meteo:   { color: C.teal,   bg: 'rgba(78,205,196,0.08)',   border: 'rgba(78,205,196,0.25)'  },
  info:    { color: C.purple, bg: 'rgba(155,127,232,0.08)',  border: 'rgba(155,127,232,0.25)' },
};

export const ACTIVITIES = [
  { name: 'Fushimi Inari', loc: 'Kyoto', dur: '3h', price: null, free: true, emoji: '⛩️', rating: 4.9 },
  { name: 'TeamLab Planets', loc: 'Tokyo', dur: '2h', price: '¥3,200', free: false, emoji: '🌊', rating: 4.8 },
  { name: 'Forêt de bambous', loc: 'Arashiyama', dur: '1h30', price: null, free: true, emoji: '🎋', rating: 4.7 },
  { name: 'Dotonbori Food Tour', loc: 'Osaka', dur: '2h', price: '¥2,000', free: false, emoji: '🍜', rating: 4.8 },
  { name: 'Parc de Nara', loc: 'Nara', dur: '3h', price: null, free: true, emoji: '🦌', rating: 4.9 },
  { name: 'Onsen Hakone', loc: 'Hakone', dur: '4h', price: '¥1,800', free: false, emoji: '♨️', rating: 4.7 },
  { name: 'Marché Tsukiji', loc: 'Tokyo', dur: '2h', price: '¥1,500', free: false, emoji: '🐟', rating: 4.6 },
  { name: "Château d'Osaka", loc: 'Osaka', dur: '2h', price: '¥600', free: false, emoji: '🏯', rating: 4.5 },
  { name: 'Shibuya Crossing', loc: 'Tokyo', dur: '30min', price: null, free: true, emoji: '🚶', rating: 4.8 },
  { name: 'Kinkaku-ji', loc: 'Kyoto', dur: '1h', price: '¥500', free: false, emoji: '🏅', rating: 4.7 },
];

export const CHALLENGES = [
  { icon: '📸', color: C.gold, title: '100 Photos au Japon', desc: 'Capturez 100 moments uniques de votre voyage.', xp: 500, progress: 0.65, done: false, cat: 'Photo' },
  { icon: '🗺️', color: C.teal, title: "L'itinéraire parfait", desc: 'Planifiez un voyage complet avec au moins 4 villes.', xp: 300, progress: 1, done: true, cat: 'Itinéraire' },
  { icon: '🤝', color: C.purple, title: 'Hello Local !', desc: 'Engagez une vraie conversation avec 3 habitants locaux.', xp: 200, progress: 0.33, done: false, cat: 'Social' },
  { icon: '🍜', color: C.coral, title: 'Gastronome aventurier', desc: 'Goûtez 10 plats locaux inédits pendant ce voyage.', xp: 350, progress: 0.4, done: false, cat: 'Food' },
  { icon: '🚶', color: C.amber, title: 'Marcheur urbain', desc: 'Parcourez 50 km à pied au total durant votre séjour.', xp: 400, progress: 0.78, done: false, cat: 'Sport' },
  { icon: '✍️', color: C.teal, title: 'Journal de bord', desc: 'Rédigez une note chaque jour de votre voyage.', xp: 150, progress: 1, done: true, cat: 'Écriture' },
];

export const TODO_ITEMS = [
  { id: 1, title: 'Vaccin hépatite A+B', desc: 'Recommandé pour le Japon — à faire 4 semaines avant le départ.', priority: 'Urgent', cat: 'Santé', done: false },
  { id: 2, title: 'Passeport valide 6 mois', desc: "Vérifier la date d'expiration. Minimum 6 mois après votre retour.", priority: 'Urgent', cat: 'Administratif', done: true },
  { id: 3, title: 'Assurance voyage', desc: 'Couverture rapatriement + annulation + frais médicaux.', priority: 'Important', cat: 'Sécurité', done: false },
  { id: 4, title: 'JR Pass à commander', desc: 'Disponible uniquement hors Japon — commander en ligne avant départ.', priority: 'Important', cat: 'Transport', done: false },
  { id: 5, title: 'Cartes offline téléchargées', desc: 'Google Maps en mode offline pour Tokyo, Kyoto, Osaka.', priority: 'Pratique', cat: 'Logistique', done: true },
  { id: 6, title: 'Réserver ryokan Hakone', desc: "Les meilleures adresses se remplissent 3 mois à l'avance.", priority: 'Important', cat: 'Hébergement', done: false },
  { id: 7, title: '10 mots japonais essentiels', desc: 'Arigatou, sumimasen, onegaishimasu — vos alliés du quotidien.', priority: 'Pratique', cat: 'Culture', done: false },
  { id: 8, title: 'Convertir en Yens ¥', desc: 'Le Japon est très cash. Prévoir au moins ¥50,000 en liquide.', priority: 'Important', cat: 'Finance', done: false },
];

export const PRIORITY_CFG = { Urgent: C.coral, Important: C.amber, Pratique: C.teal };

export const BUDGET_CATS = [
  { lbl: 'Hébergement', icon: '🏨', spent: 68000, total: 100000, color: C.purple },
  { lbl: 'Transport', icon: '🚄', spent: 52000, total: 65000, color: C.teal },
  { lbl: 'Restauration', icon: '🍜', spent: 31000, total: 40000, color: C.coral },
  { lbl: 'Activités', icon: '🎭', spent: 18000, total: 30000, color: C.gold },
  { lbl: 'Shopping', icon: '🛍️', spent: 24000, total: 35000, color: C.amber },
  { lbl: 'Divers', icon: '💼', spent: 7000, total: 15000, color: C.muted },
];

export const TRANSACTIONS = [
  { date: '20 Avr', name: 'Hotel Shinjuku Excel', amt: '−¥18,400', icon: '🏨' },
  { date: '20 Avr', name: 'Izakaya Shinjuku', amt: '−¥4,200', icon: '🍜' },
  { date: '19 Avr', name: 'JR Pass 14 jours', amt: '−¥50,000', icon: '🚄' },
  { date: '19 Avr', name: 'Tsukiji Market', amt: '−¥3,200', icon: '🐟' },
  { date: '18 Avr', name: 'TeamLab Planets', amt: '−¥3,200', icon: '🎨' },
];

export const MAP_PINS = [
  { x: 210, y: 100, label: 'Paris', type: 'visited' },
  { x: 196, y: 108, label: 'Madrid', type: 'visited' },
  { x: 218, y: 107, label: 'Rome', type: 'visited' },
  { x: 318, y: 124, label: 'Tokyo', type: 'visited' },
  { x: 302, y: 138, label: 'Bangkok', type: 'visited' },
  { x: 172, y: 118, label: 'Casablanca', type: 'planned' },
  { x: 124, y: 85, label: 'Montréal', type: 'planned' },
  { x: 196, y: 78, label: 'Reykjavik', type: 'wishlist' },
  { x: 166, y: 175, label: 'Lima', type: 'wishlist' },
  { x: 340, y: 184, label: 'Sydney', type: 'wishlist' },
];

export const INIT_MSGS = [
  { role: 'ai', text: "Bonjour ! Je suis Travlia IA ✦\n\nJe peux construire votre itinéraire complet, suggérer des activités, gérer votre budget, et anticiper vos besoins logistiques.\n\nOù souhaitez-vous aller, et pour combien de temps ?" },
  { role: 'user', text: "Je veux faire le Japon en mars, 12 jours." },
  { role: 'ai', text: "Excellent choix ! 🌸 Voici votre itinéraire — Sakura Edition :\n\n📍 Jours 1–3 : Tokyo\nShinjuku, Akihabara, Shibuya Crossing\n\n📍 Jours 4–5 : Hakone\nVue sur le Fuji, onsen traditionnel, ryokan\n\n📍 Jours 6–9 : Kyoto\nFushimi Inari, Arashiyama, Higashiyama\n\n📍 Jours 10–11 : Osaka\nDotonbori, street food, Château d'Osaka\n\n📍 Jour 12 : Retour depuis KIX" },
  { role: 'user', text: "Super ! Tu peux ajouter Nara ?" },
  { role: 'ai', text: "Bien sûr ! J'insère Nara entre Kyoto et Osaka :\n\n📍 Demi-journée à Nara\nDaim en liberté, Tōdai-ji et son Grand Bouddha en bronze, balade dans le Nara-kōen.\n\nPartez tôt depuis Kyoto (30 min en train). Vous avez des préférences budget ou gastronomiques ?" },
];

export const QUICK_REPLIES = ['Budget hôtels', 'Resto végétarien', 'JR Pass utile ?', 'Météo mars'];

export const AI_RESPONSES = {
  'Budget hôtels': "Pour 12 jours au Japon, budget hébergement conseillé :\n\n🏨 Économique : ¥3,000–5,000/nuit (capsule hotels)\n🏩 Milieu de gamme : ¥8,000–15,000/nuit (business hotels)\n🏯 Luxe : ¥25,000+ (ryokans avec onsen)\n\nJe recommande 1–2 nuits en ryokan à Hakone pour l'expérience authentique.",
  'Resto végétarien': "Le Japon végétarien, c'est possible ! 🥢\n\n• Shojin ryori — cuisine bouddhiste 100% vegan\n• Mos Burger / Freshness Burger — burgers végé\n• Nishiki Market (Kyoto) — légumes marinés\n\nApp utile : HappyCow pour localiser les restos.",
  'JR Pass utile ?': "Pour votre itinéraire, le JR Pass 14 jours vaut clairement l'investissement :\n\n✅ Shinkansen Tokyo↔Kyoto×2 : ¥28,000\n✅ Hakone↔Osaka : ¥6,000\n✅ Nara : ¥2,000\n\nTotal sans pass : ~¥52,000\nJR Pass 14j : ¥50,000\n\n→ Économie de ¥2,000 + flexibilité totale.",
  'Météo mars': "Météo Japon en mars 🌸\n\n🌡 Tokyo : 5–13°C (vestes légères)\n🌡 Kyoto : 4–14°C (même)\n🌸 Cerisiers : débuts fin mars à Tokyo\n\nConseils :\n• Layering essentiel — les matins sont froids\n• Parapluie compact toujours utile",
};

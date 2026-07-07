import { createFileRoute } from '@tanstack/react-router'
import 'leaflet/dist/leaflet.css'
import type * as Leaflet from 'leaflet'
import { useEffect, useRef, useState } from 'react'

type Lang = 'fr' | 'en'

const heroImage = '/villa-les-palmiers-piscine.webp'
const hostImage = '/villa-gallery/accueil-hotes-piscine.png'
const fiveStarLogo = '/classement-meuble-tourisme-5-etoiles.png'
const airbnbUrl = 'https://www.airbnb.fr/h/lavilladespalmiers'
const contactEmail = 'Laurent.jerome@gmail.com'
const villaCoordinates: [number, number] = [43.276913, 6.547202]
const directionsUrl = 'https://www.google.com/maps/search/?api=1&query=244+route+du+Plan+de+la+Tour,+83310+Grimaud'
const siteUrl = 'https://villalespalmiers-grimaud.com/'

const aerialImages = [
  {
    src: '/villa-gallery/vue-aerienne-domaine-vignes.jpeg',
    altFr: 'Vue aérienne du domaine privé de la Villa Les Palmiers',
    altEn: 'Aerial view of the private Villa Les Palmiers estate',
  },
  {
    src: '/villa-gallery/vue-aerienne-1.jpg',
    altFr: 'Vue aérienne de la villa, de sa piscine et du jardin',
    altEn: 'Aerial view of the villa, pool and garden',
  },
  {
    src: '/villa-gallery/vue-aerienne-2.jpg',
    altFr: 'Vue drone de la maison et de ses extérieurs',
    altEn: 'Drone view of the house and outdoor spaces',
  },
]

const galleryGroups = [
  {
    titleFr: 'Extérieurs, piscine et jardin',
    titleEn: 'Outdoor spaces, pool and garden',
    introFr: 'La piscine, les terrasses et les palmiers composent les espaces de détente au soleil.',
    introEn: 'The pool, terraces and palm trees shape the sunlit outdoor living areas.',
    images: [
      { src: '/villa-gallery/exterieur-10.jpg', altFr: 'Extérieur de la villa avec piscine', altEn: 'Villa exterior with pool' },
      { src: '/villa-gallery/exterieur-villa-1.png', altFr: 'Façade contemporaine de la villa', altEn: 'Contemporary villa facade' },
      { src: '/villa-gallery/exterieur-piscine-2.png', altFr: 'Espace piscine bordé de palmiers', altEn: 'Pool area lined with palm trees' },
      { src: '/villa-gallery/terrasse-piscine-2.png', altFr: 'Coin détente extérieur', altEn: 'Outdoor lounge corner' },
    ],
  },
  {
    titleFr: 'Entrée et pièces de vie',
    titleEn: 'Entrance and living areas',
    introFr: 'Les espaces intérieurs restent lumineux, ouverts et directement connectés aux extérieurs.',
    introEn: 'The interiors stay bright, open and directly connected to the outdoor areas.',
    images: [
      { src: '/villa-gallery/entree.jpg', altFr: 'Entrée de la Villa Les Palmiers', altEn: 'Entrance of Villa Les Palmiers' },
      { src: '/villa-gallery/sejour-soiree.jpeg', altFr: 'Salon en soirée avec vue sur le jardin éclairé', altEn: 'Evening living room with a view of the lit garden' },
    ],
  },
  {
    titleFr: 'Cuisine et salle à manger',
    titleEn: 'Kitchen and dining room',
    introFr: 'La cuisine ouverte et la salle à manger accompagnent les repas en famille ou entre amis.',
    introEn: 'The open kitchen and dining room support relaxed meals with family or friends.',
    images: [
      { src: '/villa-gallery/cuisine-salle-a-manger-3.jpg', altFr: 'Espace cuisine et repas', altEn: 'Kitchen and dining space' },
      { src: '/villa-gallery/cuisine-salle-a-manger-1.jpg', altFr: 'Salle à manger ouverte', altEn: 'Open dining room' },
      { src: '/villa-gallery/cuisine-salle-a-manger-6.jpg', altFr: 'Plan de travail et salle à manger', altEn: 'Worktop and dining area' },
    ],
  },
]

type VillaPhoto = { src: string; altFr: string; altEn: string }

const sectionPhotos: Record<string, VillaPhoto[]> = {
  villa: [
    { src: '/villa-gallery/jardin-facade-palmiers.jpeg', altFr: 'Façade de la villa ouverte sur le jardin paysager', altEn: 'Villa facade opening onto the landscaped garden' },
    { src: '/villa-gallery/terrasse-salon-ete.jpeg', altFr: 'Salon d’été donnant sur la piscine', altEn: 'Summer lounge overlooking the pool' },
  ],
  confort: [
    { src: '/villa-gallery/sejour-6.jpg', altFr: 'Séjour lumineux ouvert sur les extérieurs', altEn: 'Bright living room opening to the outdoors' },
    { src: '/villa-gallery/cuisine-salle-a-manger-4.jpg', altFr: 'Cuisine contemporaine et salle à manger', altEn: 'Contemporary kitchen and dining room' },
  ],
  chambres: [
    { src: '/villa-gallery/chambre-1-2.jpg', altFr: 'Chambre parentale de la villa', altEn: 'Villa master bedroom' },
    { src: '/villa-gallery/chambre-2-3.jpg', altFr: 'Chambre modulable préparée en lit double', altEn: 'Flexible bedroom prepared as a double bed' },
    { src: '/villa-gallery/chambre-3-8.jpg', altFr: 'Troisième chambre de la villa', altEn: 'Villa third bedroom' },
    { src: '/villa-gallery/chambre-2-1.jpg', altFr: 'Salle de bain avec douche à l’italienne', altEn: 'Bathroom with walk-in shower' },
    { src: '/villa-gallery/salle-de-bain-1.jpeg', altFr: 'Salle de bain avec double vasque', altEn: 'Bathroom with double vanity' },
    { src: '/villa-gallery/salle-de-bain-3.png', altFr: 'Troisième salle de bain de la villa', altEn: 'Villa third bathroom' },
  ],
  sejour: [
    { src: '/villa-gallery/guide-accueil-piscine.jpeg', altFr: 'Guide d’accueil près de la piscine', altEn: 'Welcome guide by the pool' },
  ],
  important: [
    { src: '/villa-gallery/exterieur-piscine-1.png', altFr: 'Piscine et terrasse de la villa', altEn: 'Villa pool and terrace' },
  ],
}

const content = {
  fr: {
    langLabel: 'English version',
    reserve: 'Réserver',
    discover: 'Découvrir',
    eyebrow: 'Grimaud · Golfe de Saint-Tropez',
    tagline: 'Une villa contemporaine au cœur d’un domaine privé et sécurisé.',
    nav: [
      ['villa', 'La Villa'],
      ['confort', 'Confort'],
      ['chambres', 'Chambres'],
      ['galerie', 'Photos'],
      ['sejour', 'Séjour'],
      ['services', 'Services Premium'],
      ['domaine', 'Domaine'],
      ['localisation', 'Localisation'],
      ['faq', 'FAQ'],
      ['plan', 'Plan'],
      ['contact', 'Contact'],
    ],
    sections: [
      {
        id: 'villa',
        label: 'Villa Les Palmiers',
        title: 'Bienvenue à la Villa Les Palmiers',
        body: [
          'Bienvenue à la Villa Les Palmiers, une élégante villa contemporaine nichée au cœur du prestigieux Golfe de Saint-Tropez.',
          'Située à Grimaud, dans un domaine privé et sécurisé, la propriété bénéficie d’un environnement exceptionnel, entre les vignobles, les pins parasols et le village médiéval de Grimaud, à seulement quelques minutes des plages, de Port Grimaud et de Saint-Tropez.',
          'Ouverte sur un magnifique jardin paysager agrémenté d’une vingtaine de palmiers, d’oliviers, d’un grenadier et de pins parasols en bordure, elle conjugue architecture contemporaine, élégance et douceur de vivre provençale.',
          'Pensée comme une maison de vacances familiale, la villa accueille famille et amis dans une atmosphère chaleureuse, lumineuse et raffinée. Les larges baies vitrées ouvrent généreusement les espaces de vie sur le jardin et la piscine, créant une parfaite continuité entre intérieur et extérieur.',
        ],
      },
      {
        id: 'confort',
        label: 'Des espaces de vie pensés pour votre confort',
        title: 'Des espaces de vie pensés pour votre confort',
        body: [
          'Le vaste séjour, baigné de lumière, s’ouvre directement sur les terrasses et les espaces extérieurs.',
          'La villa est entièrement climatisée et dispose d’une connexion fibre très haut débit, de télévisions connectées, d’un coffre-fort ainsi que de deux places de stationnement couvertes.',
        ],
      },
      {
        id: 'chambres',
        label: 'Trois chambres avec salle de bain privative',
        title: 'Trois chambres avec salle de bain privative',
        body: [
          'La villa dispose de trois chambres, chacune avec sa salle d’eau privative.',
          'La chambre parentale dispose d’un lit Queen Size, d’une télévision, de nombreux rangements et d’une salle de bains avec douche à l’italienne.',
          'Les deux autres chambres sont modulables et peuvent être préparées en lit double ou en deux lits simples selon vos besoins.',
          'Toutes les salles de bains sont équipées de sèche-serviettes, de sèche-cheveux Dyson et d’un système audio Bluetooth intégré.',
          'Deux toilettes indépendantes complètent les espaces de nuit.',
          'Le linge de lit, les serviettes de toilette, les serviettes de piscine ainsi que les serviettes de plage sont fournis pendant toute la durée du séjour.',
        ],
      },
      {
        id: 'accessibilite',
        label: 'Accessibilité',
        title: 'Accessibilité',
        body: [
          'La Villa Les Palmiers facilite l’accès aux personnes à mobilité réduite. Toutes les pièces, y compris les toilettes, sont accessibles sans marche.',
          'Les salles de bains disposent de douches à l’italienne. Leur ouverture est toutefois de 80 cm, ce qui peut ne pas convenir à tous les fauteuils roulants. Nous vous invitons à vérifier que cette configuration répond à vos besoins avant toute réservation.',
        ],
      },
      {
        id: 'sejour',
        label: 'Votre séjour',
        title: 'Votre séjour',
        body: [
          'Les voyageurs bénéficient d’un accès exclusif à l’ensemble de la propriété et de ses équipements.',
          'L’arrivée peut s’effectuer en toute autonomie grâce à une serrure connectée sécurisée, ou être organisée avec un accueil personnalisé.',
          'L’entretien du jardin et de la piscine est assuré chaque semaine afin que vous puissiez profiter pleinement de votre séjour.',
          'Avant votre arrivée et tout au long de vos vacances, nous restons disponibles pour répondre à vos questions et partager nos meilleures adresses, plages, restaurants et activités du Golfe de Saint-Tropez. Un guide exclusif réalisé par nos soins est également mis à votre disposition pour vous faire découvrir la région comme un véritable local.',
        ],
      },
      {
        id: 'important',
        label: 'Informations importantes',
        title: 'Informations importantes',
        body: [
          'La piscine est utilisée sous l’entière responsabilité des voyageurs. Les enfants doivent rester sous la surveillance permanente d’un adulte.',
        ],
      },
    ],
    exteriorTitle: 'Les extérieurs invitent pleinement à la détente',
    exteriorItems: [
      'piscine à débordement chauffée',
      'vaste terrasse avec pergola',
      'salon et salle à manger d’été',
      'terrain de pétanque éclairé',
      'table de ping-pong',
      'jardin méditerranéen entièrement paysager',
    ],
    kitchenTitle: 'La cuisine contemporaine, entièrement équipée, comprend notamment',
    kitchenItems: [
      'four traditionnel',
      'four micro-ondes',
      'lave-vaisselle',
      'machine à café Nespresso',
      'réfrigérateur américain avec distributeur de glaçons',
      'cave à vin réfrigérée',
      'plancha électrique',
    ],
    servicesTitle: 'Services Premium',
    servicesIntro: 'La Villa Les Palmiers réunit les équipements attendus d’une location villa Grimaud haut de gamme : confort, calme, services suivis et accès rapide aux adresses du Golfe de Saint-Tropez.',
    classificationTitle: 'Meublé de Tourisme 5 étoiles',
    classificationBody: 'La Villa Les Palmiers est officiellement classée Meublé de Tourisme 5 étoiles par la Ville de Grimaud, une distinction récompensant son haut niveau de confort, d’équipements et de prestations pour vous offrir un séjour d’exception.',
    aerialTitle: 'Le Domaine des Vignes de Grimaud',
    aerialIntro: 'Entourée des vignobles de Grimaud, la Villa Les Palmiers profite d’un emplacement calme au sein du Domaine des Vignes de Grimaud, un petit domaine privé de seulement huit villas. Vue du ciel, la propriété se niche dans un cadre verdoyant où les rangs de vignes, les palmiers et la nature provençale composent un décor paisible et dépaysant, et d’où l’on distingue Port Grimaud à l’entrée du golfe. À quelques minutes des plages et de Saint-Tropez, la villa est l’endroit idéal pour se ressourcer au cœur d’un vrai terroir provençal, dans un esprit de tranquillité et de convivialité.',
    locationTitle: 'Une villa à Grimaud près de Saint-Tropez',
    locationIntro: 'Depuis le Domaine des Vignes de Grimaud, la villa permet de rejoindre facilement Port Grimaud, Saint-Tropez, Sainte-Maxime, Ramatuelle et les plages de Pampelonne. Sa situation convient aux voyageurs qui recherchent une villa de luxe à Grimaud, une location villa avec piscine dans le Var et un point de départ paisible pour explorer le Golfe de Saint-Tropez.',
    locationItems: [
      'Grimaud et son village provençal médiéval, entre ruelles, restaurants et vues sur le golfe',
      'Port Grimaud, ses canaux, ses terrasses au bord de l’eau et ses départs vers Saint-Tropez',
      'Saint-Tropez, Ramatuelle et Pampelonne pour les plages, les clubs, les marchés et les soirées d’été',
      'Sainte-Maxime, les vignobles du Var, les villages provençaux et les activités nautiques du Golfe de Saint-Tropez',
    ],
    faqTitle: 'Questions fréquentes',
    faqItems: [
      ['Où se situe la Villa Les Palmiers ?', 'La villa se situe au Domaine des Vignes de Grimaud, 244 Route du Plan de la Tour, à Grimaud dans le Golfe de Saint-Tropez.'],
      ['Combien de voyageurs peut accueillir la villa ?', 'La Villa Les Palmiers accueille jusqu’à 6 voyageurs dans 3 chambres avec salles de bains privatives.'],
      ['La piscine est-elle chauffée ?', 'Oui, la villa dispose d’une piscine à débordement chauffée, proposée selon la saison et les conditions de séjour.'],
      ['La villa est-elle adaptée aux personnes à mobilité réduite ?', 'La villa est de plain-pied et accessible sans marche. Les douches à l’italienne ont une ouverture de 80 cm, à vérifier selon le fauteuil utilisé.'],
      ['La villa est-elle proche de Saint-Tropez ?', 'Oui, la villa se trouve à Grimaud, à proximité de Port Grimaud, des plages et de Saint-Tropez.'],
      ['Le domaine est-il sécurisé ?', 'Oui, la propriété est située dans un domaine privé et sécurisé composé de seulement huit villas.'],
      ['Y a-t-il une borne de recharge pour véhicule électrique ?', 'Oui, une borne de recharge pour véhicule électrique est disponible en option pendant le séjour.'],
      ['Quels services sont proposés pendant le séjour ?', 'Le ménage de fin de séjour, l’entretien du jardin et de la piscine, les recommandations locales et une conciergerie sur demande sont proposés.'],
    ],
    galleryTitle: 'Photos intérieures et extérieures',
    galleryIntro: 'Découvrez les terrasses, le jardin, la piscine et les espaces de vie intérieurs de la Villa Les Palmiers.',
    servicesItems: [
      'séjour minimum : 7 nuits',
      'ménage de fin de séjour : 400 €',
      'entretien hebdomadaire du jardin et de la piscine inclus',
      'chauffage de la piscine disponible en option',
      'borne de recharge pour véhicule électrique disponible en option',
      'location d’un scooter Honda PCX 125 (casques et gants fournis, assurance personnelle requise)',
      'jardin paysager avec une vingtaine de palmiers, des oliviers, un grenadier et des pins parasols en bordure',
      'recommandations locales pour plages, restaurants, vignobles et activités nautiques',
    ],
    contactTitle: 'Contact et réservation',
    contactIntro: 'Pour réserver, utilisez le lien Airbnb ou contactez directement Jérôme ou Gérard.',
    phoneJerome: 'Jérôme : +33 (0)6 09 27 73 82',
    phoneGerard: 'Gérard : +33 (0)6 12 29 41 37',
    airbnbCta: 'Réserver votre séjour',
    hostPhotoAlt: 'Jérôme et Gérard à la Villa Les Palmiers',
    addressTitle: 'Adresse Du Domaine',
    address: 'Domaine Des Vignes De Grimaud, 244 Route Du Plan De La Tour, 83310 Grimaud',
    addressLines: [
      'Domaine Des Vignes De Grimaud',
      '244 Route Du Plan De La Tour',
      '83310 Grimaud',
    ],
  },
  en: {
    langLabel: 'Version française',
    reserve: 'Book',
    discover: 'Discover',
    eyebrow: 'Grimaud · Gulf of Saint-Tropez',
    tagline: 'A contemporary villa in a private and secure estate.',
    nav: [
      ['villa', 'The Villa'],
      ['confort', 'Comfort'],
      ['chambres', 'Bedrooms'],
      ['galerie', 'Photos'],
      ['sejour', 'Stay'],
      ['services', 'Premium Services'],
      ['domaine', 'Estate'],
      ['localisation', 'Location'],
      ['faq', 'FAQ'],
      ['plan', 'Floor plan'],
      ['contact', 'Contact'],
    ],
    sections: [
      {
        id: 'villa',
        label: 'Villa Les Palmiers',
        title: 'Welcome to Villa Les Palmiers',
        body: [
          'Welcome to Villa Les Palmiers, an elegant contemporary villa nestled in the heart of the prestigious Gulf of Saint-Tropez.',
          'Located in Grimaud, within a private and secure estate, the property enjoys an exceptional setting among vineyards, umbrella pines and the medieval village of Grimaud, just a few minutes from the beaches, Port Grimaud and Saint-Tropez.',
          'Opening onto a beautifully landscaped garden with around twenty palm trees, olive trees, a pomegranate tree and umbrella pines along the edge, it combines contemporary architecture, elegance and the gentle Provençal way of life.',
          'Designed as a family holiday home, the villa welcomes family and friends in a warm, bright and refined atmosphere. Large picture windows open the living spaces generously onto the garden and pool, creating a perfect flow between indoors and outdoors.',
        ],
      },
      {
        id: 'confort',
        label: 'Living spaces designed for comfort',
        title: 'Living spaces designed for comfort',
        body: [
          'The spacious, light-filled living room opens directly onto the terraces and outdoor areas.',
          'The villa is fully air-conditioned and offers high-speed fibre internet, smart TVs, a safe and two covered parking spaces.',
        ],
      },
      {
        id: 'chambres',
        label: 'Three bedrooms with private bathrooms',
        title: 'Three bedrooms with private bathrooms',
        body: [
          'The villa has three bedrooms, each with its own private shower room.',
          'The master bedroom has a Queen Size bed, television, generous storage and a bathroom with a walk-in shower.',
          'The two other bedrooms are flexible and can be prepared as a double bed or two single beds according to your needs.',
          'All bathrooms are fitted with heated towel rails, Dyson hair dryers and an integrated Bluetooth audio system.',
          'Two separate toilets complete the sleeping areas.',
          'Bed linen, bath towels, pool towels and beach towels are provided throughout your stay.',
        ],
      },
      {
        id: 'accessibilite',
        label: 'Accessibility',
        title: 'Accessibility',
        body: [
          'Villa Les Palmiers makes access easier for guests with reduced mobility. All rooms, including toilets, are accessible without steps.',
          'The bathrooms have walk-in showers. Their opening is 80 cm wide, which may not suit all wheelchairs. Please check that this configuration meets your needs before booking.',
        ],
      },
      {
        id: 'sejour',
        label: 'Your stay',
        title: 'Your stay',
        body: [
          'Guests have exclusive access to the entire property and all its facilities.',
          'Arrival can be fully self-guided thanks to a secure smart lock, or arranged with a personalised welcome.',
          'Garden and pool maintenance is provided every week so you can fully enjoy your stay.',
          'Before your arrival and throughout your holiday, we remain available to answer your questions and share our favourite addresses, beaches, restaurants and activities around the Gulf of Saint-Tropez. An exclusive guide created by us is also provided to help you discover the region like a local.',
        ],
      },
      {
        id: 'important',
        label: 'Important information',
        title: 'Important information',
        body: [
          'The pool is used under the full responsibility of guests. Children must remain under the constant supervision of an adult.',
        ],
      },
    ],
    exteriorTitle: 'The outdoor spaces are made for relaxation',
    exteriorItems: [
      'heated infinity pool',
      'large terrace with pergola',
      'summer lounge and dining area',
      'lit petanque court',
      'ping-pong table',
      'fully landscaped Mediterranean garden',
    ],
    kitchenTitle: 'The fully equipped contemporary kitchen includes',
    kitchenItems: [
      'traditional oven',
      'microwave oven',
      'dishwasher',
      'Nespresso coffee machine',
      'American-style refrigerator with ice dispenser',
      'refrigerated wine cellar',
      'electric plancha grill',
    ],
    servicesTitle: 'Premium Services',
    servicesIntro: 'Villa Les Palmiers combines the essentials of a high-end Grimaud villa rental: comfort, privacy, attentive services and quick access to the Gulf of Saint-Tropez.',
    classificationTitle: '5-star furnished tourism classification',
    classificationBody: 'Villa Les Palmiers is officially classified as a 5-star Meublé de Tourisme by the Town of Grimaud, recognising its high level of comfort, equipment and services for an exceptional stay.',
    aerialTitle: 'Domaine des Vignes de Grimaud',
    aerialIntro: 'Surrounded by Grimaud vineyards, Villa Les Palmiers enjoys a peaceful setting within Domaine des Vignes de Grimaud, a small private and secure estate of only eight villas. From above, the property sits in a green Mediterranean landscape of vines, palms and Provençal nature, with Port Grimaud visible near the entrance to the gulf. Minutes from the beaches and Saint-Tropez, the villa is an ideal base for a quiet stay close to the region’s most sought-after addresses.',
    locationTitle: 'A villa in Grimaud near Saint-Tropez',
    locationIntro: 'From Domaine des Vignes de Grimaud, the villa offers easy access to Port Grimaud, Saint-Tropez, Sainte-Maxime, Ramatuelle and Pampelonne beaches. It is a quiet base for discovering the Gulf of Saint-Tropez, Provençal villages, vineyards, restaurants and water activities.',
    locationItems: [
      'Grimaud and its medieval village, with narrow streets, restaurants and views over the gulf',
      'Port Grimaud, its canals, waterfront terraces and boat links toward Saint-Tropez',
      'Saint-Tropez, Ramatuelle and Pampelonne for beaches, beach clubs, markets and summer evenings',
      'Sainte-Maxime, Var vineyards, Provençal villages and water activities around the Gulf of Saint-Tropez',
    ],
    faqTitle: 'Frequently asked questions',
    faqItems: [
      ['Where is Villa Les Palmiers located?', 'The villa is located at Domaine des Vignes de Grimaud, 244 Route du Plan de la Tour, in Grimaud in the Gulf of Saint-Tropez.'],
      ['How many guests can the villa accommodate?', 'Villa Les Palmiers accommodates up to 6 guests in 3 bedrooms with private bathrooms.'],
      ['Is the pool heated?', 'Yes, the villa has a heated infinity pool, available according to the season and stay conditions.'],
      ['Is the villa suitable for guests with reduced mobility?', 'The villa is single-storey and step-free. The walk-in showers have an 80 cm opening, to be checked depending on the wheelchair used.'],
      ['Is the villa close to Saint-Tropez?', 'Yes, the villa is in Grimaud, close to Port Grimaud, the beaches and Saint-Tropez.'],
      ['Is the estate secure?', 'Yes, the property is located in a private, secure estate of only eight villas.'],
      ['Is there an electric vehicle charging point?', 'Yes, an electric vehicle charging point is available as an option during the stay.'],
      ['What services are offered during the stay?', 'End-of-stay cleaning, garden and pool maintenance, local recommendations and concierge services on request are available.'],
    ],
    galleryTitle: 'Interior and exterior photos',
    galleryIntro: 'Explore the terraces, garden, pool and interior living spaces of Villa Les Palmiers.',
    servicesItems: [
      'minimum stay: 7 nights',
      'end-of-stay cleaning: €400',
      'weekly garden and pool maintenance included',
      'pool heating available as an option',
      'electric vehicle charging station available as an option',
      'Honda PCX 125 scooter rental (helmets and gloves provided, personal insurance required)',
      'landscaped garden with around twenty palm trees, olive trees, a pomegranate tree and umbrella pines along the edge',
      'local recommendations for beaches, restaurants, vineyards and water activities',
    ],
    contactTitle: 'Contact and booking',
    contactIntro: 'To book, use the Airbnb listing or contact Jérôme or Gérard directly.',
    phoneJerome: 'Jérôme: +33 (0)6 09 27 73 82',
    phoneGerard: 'Gérard: +33 (0)6 12 29 41 37',
    airbnbCta: 'Book your stay',
    hostPhotoAlt: 'Jérôme and Gérard at Villa Les Palmiers',
    addressTitle: 'Adresse Du Domaine',
    address: 'Domaine Des Vignes De Grimaud, 244 Route Du Plan De La Tour, 83310 Grimaud',
    addressLines: [
      'Domaine Des Vignes De Grimaud',
      '244 Route Du Plan De La Tour',
      '83310 Grimaud',
    ],
  },
} satisfies Record<Lang, Record<string, unknown>>

function useScrolled(threshold = 48) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [threshold])

  return scrolled
}

function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) entry.target.classList.add('revealed')
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -48px 0px' },
    )

    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body text-[11px] tracking-[0.28em] uppercase text-bronze mb-5 flex items-center gap-3">
      <span className="w-8 h-px bg-bronze opacity-70 inline-block" />
      {children}
    </p>
  )
}

function Title({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="font-display font-light leading-[0.98] text-charbon"
      style={{ fontSize: 'clamp(40px, 5.4vw, 76px)' }}
    >
      {children}
    </h2>
  )
}

function PhotoCard({
  src,
  alt,
  className = '',
  imgClassName = 'object-contain',
  loading = 'lazy',
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  loading?: 'eager' | 'lazy'
}) {
  return (
    <figure className={`img-zoom bg-travertin ${className}`}>
      <img src={src} alt={alt} className={`h-full w-full ${imgClassName}`} loading={loading} decoding="async" />
    </figure>
  )
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3">
      {items.map(item => (
        <li key={item} className="flex gap-3">
          <span className="mt-[0.72em] h-1.5 w-1.5 flex-none rounded-full bg-bronze" />
          <span className="font-body font-light leading-[1.75] text-[15px] text-taupe">
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}

function InternalLinks({ lang }: { lang: Lang }) {
  const links = lang === 'fr'
    ? [
        ['villa', 'présentation de la villa'],
        ['galerie', 'galerie photos'],
        ['services', 'services premium'],
        ['domaine', 'domaine privé'],
        ['localisation', 'Golfe de Saint-Tropez'],
        ['contact', 'contact et réservation'],
      ]
    : [
        ['villa', 'villa presentation'],
        ['galerie', 'photo gallery'],
        ['services', 'premium services'],
        ['domaine', 'private estate'],
        ['localisation', 'Gulf of Saint-Tropez'],
        ['contact', 'contact and booking'],
      ]

  return (
    <nav className="flex flex-wrap gap-3" aria-label={lang === 'fr' ? 'Liens internes' : 'Internal links'}>
      {links.map(([href, label]) => (
        <a
          key={href}
          href={`#${href}`}
          className="border border-bronze/35 px-4 py-2 font-body text-[10px] tracking-[0.16em] uppercase text-charbon/70 transition-colors duration-300 hover:border-bronze hover:text-charbon focus:outline-none focus:ring-2 focus:ring-bronze/45"
        >
          {label}
        </a>
      ))}
    </nav>
  )
}

function ClassificationSection({ lang }: { lang: Lang }) {
  const t = content[lang]

  return (
    <section id="classement" className="py-18 lg:py-24 bg-ivory border-y border-bronze/20">
      <div className="max-w-[980px] mx-auto px-7 lg:px-16">
        <div className="reveal grid gap-7 sm:grid-cols-[88px_1fr] sm:items-center">
          <img
            src={fiveStarLogo}
            alt={lang === 'fr' ? 'Logo du classement Meublé de Tourisme 5 étoiles de la Villa Les Palmiers' : 'Villa Les Palmiers 5-star furnished tourism classification logo'}
            className="h-20 w-20 object-contain"
            loading="lazy"
            decoding="async"
          />
          <div>
            <SectionLabel>{t.classificationTitle as string}</SectionLabel>
            <h2 className="font-display text-[34px] font-light leading-tight text-charbon sm:text-[42px]">
              {t.classificationTitle as string}
            </h2>
            <p className="mt-4 font-body font-light leading-[1.9] text-[15px] text-taupe">
              {t.classificationBody as string}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function AirbnbMark() {
  return (
    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#ff385c] text-white" aria-hidden="true">
      <svg viewBox="0 0 32 32" className="h-4 w-4 fill-current">
        <path d="M16 5.2c1.15 0 2.1.68 2.9 2.08l6.36 11.1c1.26 2.2.7 4.93-1.34 6.5-1.94 1.5-4.68 1.35-6.44-.35L16 23.12l-1.48 1.41c-1.76 1.7-4.5 1.85-6.44.35-2.04-1.57-2.6-4.3-1.34-6.5l6.36-11.1c.8-1.4 1.75-2.08 2.9-2.08Zm0 4.38-3.6 6.28c-1.12 1.95-.78 4.37.83 5.94.43.42.88.62 1.32.62.5 0 .96-.24 1.45-.71.49.47.95.71 1.45.71.44 0 .89-.2 1.32-.62 1.61-1.57 1.95-3.99.83-5.94L16 9.58Zm0 5.2c.92 0 1.66.75 1.66 1.67A1.66 1.66 0 0 1 16 18.1a1.66 1.66 0 0 1-1.66-1.65c0-.92.74-1.67 1.66-1.67Z" />
      </svg>
    </span>
  )
}

function Navigation({
  lang,
  setLang,
  scrolled,
}: {
  lang: Lang
  setLang: (lang: Lang) => void
  scrolled: boolean
}) {
  const [open, setOpen] = useState(false)
  const t = content[lang]
  const solid = scrolled || open

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${solid ? 'nav-solid' : 'nav-transparent'}`}>
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16 h-[72px] flex items-center justify-between gap-5">
        <a href="#" className={`font-display tracking-wide text-[19px] transition-colors duration-300 ${solid ? 'text-charbon' : 'text-white'}`}>
          Villa Les Palmiers
        </a>
        <div className="hidden xl:flex items-center gap-8">
          {(t.nav as string[][]).map(([href, label]) => (
            <a
              key={href}
              href={`#${href}`}
              className={`font-body text-[10.5px] tracking-[0.16em] uppercase transition-colors duration-300 ${solid ? 'text-taupe hover:text-charbon' : 'text-white/75 hover:text-white'}`}
            >
              {label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
            className={`flag-button ${solid ? 'border-charbon/25 bg-charbon/5 text-charbon' : 'border-white/55 bg-white/10 text-white'}`}
            aria-label={t.langLabel as string}
            title={t.langLabel as string}
          >
            <span aria-hidden="true">{lang === 'fr' ? '🇬🇧' : '🇫🇷'}</span>
          </button>
          <a
            href="#contact"
            className={`hidden sm:inline-block font-body text-[10px] tracking-[0.2em] uppercase px-5 py-3 border transition-all duration-300 ${solid ? 'border-charbon text-charbon hover:bg-travertin' : 'border-white/70 text-white hover:bg-white hover:text-charbon'}`}
          >
            {t.reserve as string}
          </a>
          <button className="xl:hidden flex flex-col justify-center gap-[5px] p-2" onClick={() => setOpen(!open)} aria-label="Menu">
            <span className={`block w-6 h-px transition-all duration-300 ${solid ? 'bg-charbon' : 'bg-white'} ${open ? 'rotate-45 translate-y-[6px]' : ''}`} />
            <span className={`block w-6 h-px transition-all duration-300 ${solid ? 'bg-charbon' : 'bg-white'} ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-px transition-all duration-300 ${solid ? 'bg-charbon' : 'bg-white'} ${open ? '-rotate-45 -translate-y-[6px]' : ''}`} />
          </button>
        </div>
      </div>
      <div className={`xl:hidden bg-ivory overflow-hidden transition-all duration-400 ${open ? 'max-h-[520px] pb-8' : 'max-h-0'}`}>
        <div className="px-7 pt-2">
          {(t.nav as string[][]).map(([href, label]) => (
            <a
              key={href}
              href={`#${href}`}
              className="block font-body text-[11px] tracking-[0.18em] uppercase text-charbon py-4 border-b border-travertin"
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

function Hero({ lang }: { lang: Lang }) {
  const t = content[lang]

  return (
    <section className="relative h-screen min-h-[650px] flex flex-col overflow-hidden">
      <div className="hero-img absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})`, backgroundColor: '#E8DDD0' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-900/45 via-stone-900/15 to-stone-900/58" />
      <div className="relative z-10 flex flex-col h-full max-w-[1440px] mx-auto px-7 lg:px-16 w-full">
        <div className="flex-1 flex flex-col justify-end items-center text-center pb-28 lg:pb-32">
          <p className="ha-0 font-body text-[10.5px] tracking-[0.32em] uppercase text-white/75 mb-5">{t.eyebrow as string}</p>
          <h1 className="ha-1 font-display font-light text-white leading-[0.92]" style={{ fontSize: 'clamp(54px, 9vw, 120px)' }}>
            Villa<br />Les Palmiers
          </h1>
          <div className="ha-2 w-10 h-px bg-bronze mt-8 mb-6" />
          <p className="ha-3 font-display font-light italic text-white/90" style={{ fontSize: 'clamp(18px, 2.2vw, 28px)' }}>
            {t.tagline as string}
          </p>
          <div className="ha-4 flex flex-wrap justify-center gap-3 mt-9 w-full">
            <a href="#villa" className="font-body text-[10px] tracking-[0.22em] uppercase px-7 py-4 border border-white/70 text-white hover:bg-white hover:text-charbon transition-all duration-300">
              {t.discover as string}
            </a>
            <a href="#contact" className="font-body text-[10px] tracking-[0.22em] uppercase px-7 py-4 bg-bronze text-white border border-bronze hover:bg-bronze-light transition-all duration-300">
              {t.reserve as string}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function TextSection({
  section,
  index,
  lang,
}: {
  section: { id: string; label: string; title: string; body: string[] }
  index: number
  lang: Lang
}) {
  const warm = index % 2 === 1
  const photos = sectionPhotos[section.id] ?? []
  const hasPhotos = photos.length > 0

  return (
    <section id={section.id} className={`py-24 lg:py-32 ${warm ? 'bg-travertin/70' : 'bg-ivory'}`}>
      <div className="max-w-[1180px] mx-auto px-7 lg:px-16">
        <div className="grid lg:grid-cols-[0.72fr_1fr] gap-12 lg:gap-24">
          <div className="reveal-left">
            <SectionLabel>{section.label}</SectionLabel>
            <Title>{section.title}</Title>
          </div>
          <div className="reveal grid gap-8">
            <div className="space-y-6">
              {section.body.map(paragraph => (
                <p key={paragraph} className="font-body font-light leading-[2] text-[15px] text-taupe">
                  {paragraph}
                </p>
              ))}
            </div>
            {hasPhotos ? (
              <div className={`inline-photo-grid ${photos.length === 1 ? 'inline-photo-grid-single' : ''}`}>
                {photos.map(photo => (
                  <PhotoCard
                    key={photo.src}
                    src={photo.src}
                    alt={lang === 'fr' ? photo.altFr : photo.altEn}
                    className="reveal-scale inline-photo-card"
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}

function AerialSection({ lang }: { lang: Lang }) {
  const t = content[lang]
  const [mainAerial, ...secondaryAerials] = aerialImages

  return (
    <section id="domaine" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-[1280px] mx-auto px-7 lg:px-16">
        <div className="grid lg:grid-cols-[0.55fr_1fr] gap-12 lg:gap-20 items-end mb-12">
          <div className="reveal-left">
            <SectionLabel>{t.aerialTitle as string}</SectionLabel>
            <Title>{t.aerialTitle as string}</Title>
          </div>
          <p className="reveal font-body font-light leading-[2] text-[15px] text-taupe max-w-2xl">
            {t.aerialIntro as string}
          </p>
        </div>
        <PhotoCard
          src={mainAerial.src}
          alt={lang === 'fr' ? mainAerial.altFr : mainAerial.altEn}
          className="reveal-scale full-width-photo aerial-domain-photo"
        />
        <div className="mt-6 grid md:grid-cols-2 gap-5 lg:gap-7">
          {secondaryAerials.map(image => (
            <PhotoCard
              key={image.src}
              src={image.src}
              alt={lang === 'fr' ? image.altFr : image.altEn}
              className="reveal-scale aspect-[3/2]"
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function GallerySection({ lang }: { lang: Lang }) {
  const t = content[lang]

  return (
    <section id="galerie" className="py-24 lg:py-32 bg-travertin/70 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-7 lg:px-16">
        <div className="grid lg:grid-cols-[0.62fr_1fr] gap-10 lg:gap-20 mb-12">
          <div className="reveal-left">
            <SectionLabel>{t.galleryTitle as string}</SectionLabel>
            <Title>{t.galleryTitle as string}</Title>
          </div>
          <p className="reveal font-body font-light leading-[2] text-[15px] text-taupe max-w-2xl">
            {t.galleryIntro as string}
          </p>
        </div>
        <div className="space-y-16 lg:space-y-20">
          {galleryGroups.map((group, groupIndex) => (
            <section key={group.titleFr} className="gallery-group reveal">
              <div className="mb-7 grid gap-3 sm:grid-cols-[0.7fr_1fr] sm:items-end">
                <div>
                  <p className="font-body text-[10px] tracking-[0.24em] uppercase text-bronze mb-3">
                    {lang === 'fr' ? `Thème ${groupIndex + 1}` : `Theme ${groupIndex + 1}`}
                  </p>
                  <h3 className="font-display font-light text-charbon leading-tight" style={{ fontSize: 'clamp(28px, 3.2vw, 46px)' }}>
                    {lang === 'fr' ? group.titleFr : group.titleEn}
                  </h3>
                </div>
                <p className="font-body font-light leading-[1.85] text-[14px] text-taupe sm:max-w-xl">
                  {lang === 'fr' ? group.introFr : group.introEn}
                </p>
              </div>
              <div className="gallery-mosaic">
                {group.images.map((image, index) => (
                  <PhotoCard
                    key={image.src}
                    src={image.src}
                    alt={lang === 'fr' ? image.altFr : image.altEn}
                    className={`reveal-scale gallery-tile gallery-tile-${index % 7}`}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}

function PlanSection({ lang }: { lang: Lang }) {
  return (
    <section id="plan" className="py-24 lg:py-32 bg-travertin/70 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-7 lg:px-16">
        <section className="gallery-group reveal">
          <div className="mb-7 grid gap-3 sm:grid-cols-[0.7fr_1fr] sm:items-end">
            <div>
              <p className="font-body text-[10px] tracking-[0.24em] uppercase text-bronze mb-3">
                {lang === 'fr' ? 'Plan' : 'Floor plan'}
              </p>
              <h2 className="font-display font-light text-charbon leading-tight" style={{ fontSize: 'clamp(28px, 3.2vw, 46px)' }}>
                {lang === 'fr' ? 'Plans de la propriété' : 'Property plans'}
              </h2>
            </div>
          </div>
          <div className="grid gap-7">
            <PhotoCard
              src="/villa-gallery/plan-masse-villa-les-palmiers.jpeg"
              alt={lang === 'fr' ? 'Plan masse de la Villa Les Palmiers' : 'Villa Les Palmiers site plan'}
              className="reveal-scale full-width-photo site-plan-photo"
            />
            <PhotoCard
              src="/villa-gallery/plan-villa-les-palmiers.jpeg"
              alt={lang === 'fr' ? 'Plan de la Villa Les Palmiers' : 'Villa Les Palmiers floor plan'}
              className="reveal-scale full-width-photo floor-plan-photo"
            />
          </div>
        </section>
      </div>
    </section>
  )
}

function ListBand({ lang }: { lang: Lang }) {
  const t = content[lang]

  return (
    <section className="py-24 lg:py-32 bg-travertin">
      <div className="max-w-[1180px] mx-auto px-7 lg:px-16 grid lg:grid-cols-2 gap-14 lg:gap-24">
        <div className="reveal">
          <SectionLabel>{t.exteriorTitle as string}</SectionLabel>
          <BulletList items={t.exteriorItems as string[]} />
        </div>
        <div className="reveal reveal-delay-1">
          <SectionLabel>{t.kitchenTitle as string}</SectionLabel>
          <BulletList items={t.kitchenItems as string[]} />
        </div>
      </div>
    </section>
  )
}

function ServicesSection({ lang }: { lang: Lang }) {
  const t = content[lang]

  return (
    <section id="services" className="py-24 lg:py-32 bg-travertin">
      <div className="max-w-[1180px] mx-auto px-7 lg:px-16 grid lg:grid-cols-[0.72fr_1fr] gap-12 lg:gap-24">
        <div className="reveal-left">
          <SectionLabel>{t.servicesTitle as string}</SectionLabel>
          <Title>{t.servicesTitle as string}</Title>
        </div>
        <div className="reveal grid gap-7">
          <p className="font-body font-light leading-[2] text-[15px] text-taupe">
            {t.servicesIntro as string}
          </p>
          <BulletList items={t.servicesItems as string[]} />
          <InternalLinks lang={lang} />
        </div>
      </div>
    </section>
  )
}

function LocationSection({ lang }: { lang: Lang }) {
  const t = content[lang]

  return (
    <section id="localisation" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-[1180px] mx-auto px-7 lg:px-16 grid lg:grid-cols-[0.72fr_1fr] gap-12 lg:gap-24">
        <div className="reveal-left">
          <SectionLabel>{t.locationTitle as string}</SectionLabel>
          <Title>{t.locationTitle as string}</Title>
        </div>
        <div className="reveal grid gap-7">
          <p className="font-body font-light leading-[2] text-[15px] text-taupe">
            {t.locationIntro as string}
          </p>
          <BulletList items={t.locationItems as string[]} />
          <InternalLinks lang={lang} />
          <div className="flex flex-wrap gap-3 pt-2">
            {['villa de luxe Grimaud', 'location villa Golfe de Saint-Tropez', 'villa avec piscine chauffée Grimaud', 'villa vacances Port Grimaud'].map(term => (
              <a
                key={term}
                href="#contact"
                className="border border-bronze/35 px-4 py-2 font-body text-[10px] tracking-[0.16em] uppercase text-charbon/70 transition-colors duration-300 hover:border-bronze hover:text-charbon"
              >
                {term}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FaqSection({ lang }: { lang: Lang }) {
  const t = content[lang]
  const items = t.faqItems as string[][]

  return (
    <section id="faq" className="py-24 lg:py-32 bg-travertin/70">
      <div className="max-w-[1180px] mx-auto px-7 lg:px-16">
        <div className="grid lg:grid-cols-[0.72fr_1fr] gap-12 lg:gap-24">
          <div className="reveal-left">
            <SectionLabel>{t.faqTitle as string}</SectionLabel>
            <Title>{t.faqTitle as string}</Title>
          </div>
          <div className="reveal divide-y divide-bronze/25 border-y border-bronze/25">
            {items.map(([question, answer]) => (
              <details key={question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-display text-[25px] font-light leading-tight text-charbon">
                  <span>{question}</span>
                  <span className="mt-1 text-bronze transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="pt-4 font-body text-[15px] font-light leading-[1.9] text-taupe">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StructuredData() {
  const data = [
    {
      '@context': 'https://schema.org',
      '@type': ['LodgingBusiness', 'LocalBusiness'],
      '@id': `${siteUrl}#villa-les-palmiers`,
      name: 'Villa Les Palmiers',
      url: siteUrl,
      image: `${siteUrl}villa-les-palmiers-og.jpg`,
      description:
        'Villa contemporaine de location saisonnière haut de gamme avec piscine chauffée à Grimaud, dans le Golfe de Saint-Tropez.',
      slogan: 'Villa contemporaine 5 étoiles avec piscine chauffée à Grimaud',
      priceRange: 'Sur demande',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Domaine des Vignes de Grimaud, 244 Route du Plan de la Tour',
        postalCode: '83310',
        addressLocality: 'Grimaud',
        addressCountry: 'FR',
      },
      areaServed: ['Grimaud', 'Port Grimaud', 'Saint-Tropez', 'Golfe de Saint-Tropez', 'Var'],
      geo: {
        '@type': 'GeoCoordinates',
        latitude: villaCoordinates[0],
        longitude: villaCoordinates[1],
      },
      amenityFeature: [
        'Piscine chauffée',
        'Domaine privé sécurisé',
        'Jardin méditerranéen',
        'Terrasse',
        'Pergola',
        'Terrain de pétanque',
        'Table de ping-pong',
        'Fibre très haut débit',
        'Climatisation',
        'Borne de recharge véhicule électrique',
        'Plain-pied',
        'Scooter 125 cc en option',
      ].map(name => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': `${siteUrl}#local-business`,
      name: 'Villa Les Palmiers',
      url: siteUrl,
      image: `${siteUrl}villa-les-palmiers-og.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Domaine des Vignes de Grimaud, 244 Route du Plan de la Tour',
        postalCode: '83310',
        addressLocality: 'Grimaud',
        addressRegion: "Provence-Alpes-Côte d'Azur",
        addressCountry: 'FR',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VacationRental',
      '@id': `${siteUrl}#vacation-rental`,
      name: 'Villa Les Palmiers',
      url: siteUrl,
      image: `${siteUrl}villa-les-palmiers-og.jpg`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Domaine des Vignes de Grimaud, 244 Route du Plan de la Tour',
        postalCode: '83310',
        addressLocality: 'Grimaud',
        addressRegion: "Provence-Alpes-Côte d'Azur",
        addressCountry: 'FR',
      },
      numberOfBedrooms: 3,
      numberOfBathroomsTotal: 3,
      accommodationCategory: 'Villa contemporaine de location saisonnière haut de gamme',
      occupancy: {
        '@type': 'QuantitativeValue',
        value: 6,
        unitText: 'voyageurs',
      },
      floorSize: {
        '@type': 'QuantitativeValue',
        value: 190,
        unitCode: 'MTK',
      },
      amenityFeature: [
        'Piscine chauffée',
        'Terrain de pétanque',
        'Table de ping-pong',
        'Fibre très haut débit',
        'Climatisation',
        'Borne de recharge véhicule électrique',
        'Jardin méditerranéen',
      ].map(name => ({ '@type': 'LocationFeatureSpecification', name, value: true })),
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Terrain', value: 'Environ 2 000 m²' },
        { '@type': 'PropertyValue', name: 'Classement', value: 'Meublé de Tourisme 5 étoiles par la Ville de Grimaud' },
        { '@type': 'PropertyValue', name: 'Domaine', value: 'Domaine privé sécurisé de seulement 8 villas' },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'Villa Les Palmiers',
      url: siteUrl,
      inLanguage: ['fr-FR', 'en'],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: siteUrl },
        { '@type': 'ListItem', position: 2, name: 'Villa Les Palmiers', item: `${siteUrl}#villa` },
        { '@type': 'ListItem', position: 3, name: 'Galerie photos', item: `${siteUrl}#galerie` },
        { '@type': 'ListItem', position: 4, name: 'Services Premium', item: `${siteUrl}#services` },
        { '@type': 'ListItem', position: 5, name: 'Localisation', item: `${siteUrl}#localisation` },
        { '@type': 'ListItem', position: 6, name: 'Contact et réservation', item: `${siteUrl}#contact` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (content.fr.faqItems as string[][]).map(([name, text]) => ({
        '@type': 'Question',
        name,
        acceptedAnswer: {
          '@type': 'Answer',
          text,
        },
      })),
    },
  ]

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

function VillaMap({ title }: { title: string }) {
  const mapNodeRef = useRef<HTMLDivElement | null>(null)
  const mapRef = useRef<Leaflet.Map | null>(null)

  useEffect(() => {
    if (!mapNodeRef.current || mapRef.current) return

    let isMounted = true

    import('leaflet').then(L => {
      if (!isMounted || !mapNodeRef.current || mapRef.current) return

      const map = L.map(mapNodeRef.current, {
        center: villaCoordinates,
        zoom: 11,
        minZoom: 9,
        maxZoom: 18,
        zoomControl: false,
        attributionControl: false,
        scrollWheelZoom: true,
        dragging: true,
      })

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap',
      }).addTo(map)

      L.control.zoom({ position: 'bottomright' }).addTo(map)
      L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map)

      const villaIcon = L.divIcon({
        className: 'villa-map-marker',
        html: '<span class="villa-map-marker-pin" aria-hidden="true"><span class="villa-map-marker-house"></span></span>',
        iconSize: [42, 42],
        iconAnchor: [21, 21],
        popupAnchor: [0, -26],
      })

      L.marker(villaCoordinates, { icon: villaIcon, title })
        .addTo(map)
        .bindPopup(
          `<div class="villa-map-popup">
            <p class="villa-map-popup-title">Villa Les Palmiers</p>
            <p>Domaine Des Vignes De Grimaud<br />244 Route Du Plan De La Tour<br />83310 Grimaud</p>
            <a href="${directionsUrl}" target="_blank" rel="noreferrer">Obtenir l'itinéraire</a>
          </div>`,
          { closeButton: false, className: 'villa-map-popup-shell' },
        )

      window.setTimeout(() => {
        if (!isMounted) return
        map.flyTo(villaCoordinates, 12, { duration: 1.6, easeLinearity: 0.22 })
      }, 350)

      mapRef.current = map
    })

    return () => {
      isMounted = false
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [title])

  return (
    <div className="villa-map-frame">
      <div ref={mapNodeRef} className="villa-map-canvas" role="img" aria-label={title} />
    </div>
  )
}

function ContactSection({ lang }: { lang: Lang }) {
  const t = content[lang]
  const addressLines = t.addressLines as string[]

  return (
    <section id="contact" className="py-24 lg:py-32 bg-ivory">
      <div className="max-w-[1180px] mx-auto px-7 lg:px-16">
        <div className="grid lg:grid-cols-[0.72fr_1fr] gap-12 lg:gap-24 mb-14">
          <div className="reveal-left">
            <SectionLabel>{t.contactTitle as string}</SectionLabel>
            <Title>{t.contactTitle as string}</Title>
          </div>
          <div className="reveal space-y-6">
            <p className="font-body font-light leading-[2] text-[15px] text-taupe">{t.contactIntro as string}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {[t.phoneJerome, t.phoneGerard].map(item => (
                <div key={item as string} className="border border-bronze/25 bg-travertin/45 px-5 py-5">
                  <p className="font-body text-[12px] leading-relaxed text-charbon">{item as string}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={airbnbUrl} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 border border-[#ff385c] bg-[#ff385c] px-6 py-4 font-body text-[10px] tracking-[0.2em] uppercase text-white transition-all duration-300 hover:bg-white hover:text-[#ff385c]">
                <AirbnbMark />
                {t.airbnbCta as string}
              </a>
              <a href={`mailto:${contactEmail}`} className="inline-flex items-center justify-center border border-bronze px-6 py-4 font-body text-[10px] tracking-[0.2em] uppercase text-charbon transition-all duration-300 hover:bg-travertin">
                {contactEmail}
              </a>
            </div>
            <div className="pt-6">
              <p className="font-body font-semibold text-[10px] tracking-[0.22em] uppercase text-bronze mb-4">{t.addressTitle as string}</p>
              <p className="font-display font-light text-charbon text-[28px] leading-[1.18]">
                {addressLines.map(line => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
        <div className="reveal-scale map-shell">
          <VillaMap title={t.address as string} />
        </div>
        <figure className="reveal mt-10 ml-auto max-w-[260px] border border-bronze/25 bg-travertin/45 p-3 sm:max-w-[300px]">
          <img
            src={hostImage}
            alt={t.hostPhotoAlt as string}
            className="aspect-[3/4] w-full object-cover"
            loading="lazy"
            decoding="async"
          />
        </figure>
      </div>
    </section>
  )
}

function Footer({ lang }: { lang: Lang }) {
  const label = lang === 'fr' ? 'Grimaud · Golfe de Saint-Tropez' : 'Grimaud · Gulf of Saint-Tropez'

  return (
    <footer className="bg-travertin border-t border-bronze/20">
      <div className="max-w-[1440px] mx-auto px-7 lg:px-16 py-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        <div>
          <p className="font-display text-charbon text-[22px] tracking-wide mb-1.5">Villa Les Palmiers</p>
          <p className="font-body text-[9.5px] tracking-[0.25em] uppercase text-bronze">{label}</p>
        </div>
        <p className="font-body text-[9.5px] tracking-[0.1em] text-charbon/45">© 2026 Villa Les Palmiers</p>
      </div>
    </footer>
  )
}

function VillaPage() {
  const [lang, setLang] = useState<Lang>('fr')
  const scrolled = useScrolled()
  useScrollReveal()

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const t = content[lang]
  const sections = t.sections as Array<{ id: string; label: string; title: string; body: string[] }>

  return (
    <div className="min-h-screen bg-ivory">
      <StructuredData />
      <Navigation lang={lang} setLang={setLang} scrolled={scrolled} />
      <Hero lang={lang} />
      <TextSection section={sections[0]} index={0} lang={lang} />
      <ClassificationSection lang={lang} />
      <ListBand lang={lang} />
      <TextSection section={sections[1]} index={1} lang={lang} />
      <TextSection section={sections[2]} index={2} lang={lang} />
      <GallerySection lang={lang} />
      {sections.slice(3).map((section, index) => (
        <TextSection key={section.id} section={section} index={index + 3} lang={lang} />
      ))}
      <ServicesSection lang={lang} />
      <AerialSection lang={lang} />
      <LocationSection lang={lang} />
      <FaqSection lang={lang} />
      <PlanSection lang={lang} />
      <ContactSection lang={lang} />
      <Footer lang={lang} />
    </div>
  )
}

export const Route = createFileRoute('/')({ component: VillaPage })

import { PrismaClient, UserRole, KycStatus, ProductAvailability, Market } from '@prisma/client';
import * as bcrypt from 'bcryptjs';
import { fakerFR as faker } from '@faker-js/faker';
import * as dotenv from 'dotenv';
import * as path from 'path';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { Logger } from '@nestjs/common';

const logger = new Logger('Seeder');

// 1. Configuration de l'environnement
const envPath = path.join(__dirname, '../.env');
dotenv.config({ path: envPath });

const databaseUrl = process.env.DATABASE_URL || '';
const isAccelerate = databaseUrl.startsWith('prisma://') || databaseUrl.startsWith('prisma+');

const prisma = isAccelerate
  ? new PrismaClient({ accelerateUrl: databaseUrl } as any)
  : new PrismaClient({
      adapter: new PrismaPg(
        new Pool({
          connectionString: databaseUrl,
        }) as any,
      ),
    });

interface SeedProductTemplate {
  nameFr: string;
  nameEn: string;
  nameSw: string;
  descriptionFr: string;
  descriptionEn: string;
  descriptionSw: string;
  priceRange: [number, number];
  unit?: string;
  images: string[];
}

const CATALOG_BY_CATEGORY: Record<string, SeedProductTemplate[]> = {
  'Électronique': [
    {
      nameFr: 'Tecno Spark 20 Pro (256Go / 8Go RAM)',
      nameEn: 'Tecno Spark 20 Pro (256GB / 8GB RAM)',
      nameSw: 'Simu Tecno Spark 20 Pro (256GB / 8GB RAM)',
      descriptionFr: 'Smartphone neuf scellé, écran 120Hz, batterie 5000mAh et caméra 108MP avec garantie locale.',
      descriptionEn: 'Brand new sealed smartphone, 120Hz display, 5000mAh battery and 108MP camera with warranty.',
      descriptionSw: 'Simu mpya kabisa, skrini 120Hz, betri 5000mAh na kamera 108MP yenye dhamana.',
      priceRange: [120, 155],
      images: [
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800',
      ],
    },
    {
      nameFr: 'Samsung Galaxy A15 (128Go / Dual SIM)',
      nameEn: 'Samsung Galaxy A15 (128GB / Dual SIM)',
      nameSw: 'Samsung Galaxy A15 (128GB / Laini mbili)',
      descriptionFr: 'Écran Super AMOLED 90Hz, triple caméra 50MP, compatible 4G et charge rapide 25W.',
      descriptionEn: 'Super AMOLED 90Hz screen, 50MP triple camera, 4G ready with 25W fast charging.',
      descriptionSw: 'Skrini Super AMOLED 90Hz, kamera tatu 50MP na chaji ya haraka 25W.',
      priceRange: [140, 175],
      images: [
        'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800',
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
      ],
    },
    {
      nameFr: 'Écouteurs Sans Fil Bluetooth ANC',
      nameEn: 'Wireless ANC Bluetooth Earbuds',
      nameSw: 'Vipokea Sauti vya Bluetooth ANC',
      descriptionFr: 'Réduction active du bruit, boîtier de charge 35h d’autonomie et son haute fidélité.',
      descriptionEn: 'Active noise cancelling, 35h charging case battery life and crisp audio quality.',
      descriptionSw: 'Kipunguza kelele, betri ya masaa 35 na sauti safi isiyo na waya.',
      priceRange: [18, 35],
      images: [
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      ],
    },
    {
      nameFr: 'Casque Audio Studio Bluetooth Pro',
      nameEn: 'Bluetooth Studio Headphones Pro',
      nameSw: 'Kofia ya Sauti Studio Bluetooth',
      descriptionFr: 'Coussinets confortables, basses profondes, prise jack auxiliaire et câble USB-C inclus.',
      descriptionEn: 'Comfortable ear cushions, deep bass, aux cable and USB-C charging cable included.',
      descriptionSw: 'Spika za kichwani za kisasa, sauti nzito na waya wa USB-C.',
      priceRange: [30, 65],
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
        'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
      ],
    },
    {
      nameFr: 'Smart TV LED 43 Pouces Full HD',
      nameEn: '43-Inch Full HD Smart LED TV',
      nameSw: 'Televisheni ya Kisasa 43" Full HD',
      descriptionFr: 'Téléviseur connecté Wi-Fi avec ports HDMI/USB et protection contre les variations de tension.',
      descriptionEn: 'Wi-Fi connected smart TV with HDMI/USB ports and voltage surge protection.',
      descriptionSw: 'Televisheni ya Wi-Fi yenye HDMI/USB na ulinzi wa umeme.',
      priceRange: [210, 290],
      images: [
        'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800',
        'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=800',
      ],
    },
  ],
  'Énergie': [
    {
      nameFr: 'Panneau Solaire Monocristallin 350W',
      nameEn: '350W Monocrystalline Solar Panel',
      nameSw: 'Paneli ya Jua ya 350W Monocrystalline',
      descriptionFr: 'Cellules haute efficacité grade A pour alimentation domestique et commerciale anti-délestage.',
      descriptionEn: 'Grade A high-efficiency solar cells built for reliable home and shop backup power.',
      descriptionSw: 'Paneli imara ya jua kwa umeme wa nyumbani na dukani.',
      priceRange: [105, 145],
      images: [
        'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800',
        'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=800',
      ],
    },
    {
      nameFr: 'Kit Solaire Complet 500W + Régulateur MPPT',
      nameEn: '500W Complete Solar Kit + MPPT Controller',
      nameSw: 'Mfumo Kamili wa Jua 500W + MPPT',
      descriptionFr: 'Kit complet prêt à installer avec câblage solaire, régulateur MPPT et support de toiture.',
      descriptionEn: 'Ready-to-install solar kit with cables, MPPT charge controller and roof mounting.',
      descriptionSw: 'Mfumo kamili wa umeme wa jua tayari kufungwa nyumbani.',
      priceRange: [180, 260],
      unit: 'Kit',
      images: [
        'https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=800',
        'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800',
      ],
    },
    {
      nameFr: 'Batterie Solaire Gel Cycle Profond 150Ah 12V',
      nameEn: '150Ah 12V Deep Cycle Gel Solar Battery',
      nameSw: 'Betri ya Jua Gel 150Ah 12V',
      descriptionFr: 'Batterie sans entretien conçue pour résister aux coupures fréquentes, durée de vie 8 ans.',
      descriptionEn: 'Maintenance-free deep cycle battery designed for daily solar backup use.',
      descriptionSw: 'Betri imara ya mfumo wa jua isiyohitaji matengenezo.',
      priceRange: [175, 225],
      images: [
        'https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800',
        'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?w=800',
      ],
    },
    {
      nameFr: 'Station d’Énergie Portable & Power Bank 30000mAh',
      nameEn: 'Portable Power Bank Station 30000mAh',
      nameSw: 'Benki ya Nguvu ya Kubebeka 30000mAh',
      descriptionFr: 'Recharge rapide téléphones, routeur Wi-Fi et lampes LED lors des délestages.',
      descriptionEn: 'Fast backup charging for smartphones, Wi-Fi routers and LED lamps.',
      descriptionSw: 'Chaji ya dharura kwa simu, Wi-Fi na taa za LED.',
      priceRange: [28, 55],
      images: [
        'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800',
        'https://images.unsplash.com/photo-1558449028-b53a39d100fc?w=800',
      ],
    },
  ],
  'Alimentation': [
    {
      nameFr: 'Sac de Riz Basmati Long Grain — 25 kg',
      nameEn: 'Long Grain Basmati Rice Bag — 25 kg',
      nameSw: 'Gunia la Mchele Basmati — Kilo 25',
      descriptionFr: 'Riz parfumé de qualité supérieure, sac scellé 25 kg idéal pour famille et commerce.',
      descriptionEn: 'Premium aromatic long grain rice, sealed 25 kg bag for household and retail.',
      descriptionSw: 'Mchele mzuri wa Basmati katika gunia lililofungwa la kilo 25.',
      priceRange: [32, 42],
      unit: 'Sac 25 kg',
      images: [
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800',
        'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800',
      ],
    },
    {
      nameFr: 'Panier de Vivres Frais & Légumes du Kivu',
      nameEn: 'Fresh Kivu Vegetables & Groceries Basket',
      nameSw: 'Kikapu cha Mboga Mbichi za Kivu',
      descriptionFr: 'Assortiment quotidien de légumes frais récoltés dans le Nord-Kivu et livrés le jour même.',
      descriptionEn: 'Daily assortment of fresh farm produce harvested in North Kivu.',
      descriptionSw: 'Mboga mbichi za kila siku zilizovunwa Kivu Kaskazini.',
      priceRange: [12, 24],
      unit: 'Panier',
      images: [
        'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800',
        'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
      ],
    },
    {
      nameFr: 'Café Arabica du Kivu Torréfié — 1 kg',
      nameEn: 'Roasted Kivu Arabica Coffee — 1 kg',
      nameSw: 'Kahawa ya Arabica ya Kivu — Kilo 1',
      descriptionFr: 'Grains 100% Arabica cultivés sur les rives du lac Kivu, torréfaction artisanale.',
      descriptionEn: '100% Arabica beans grown around Lake Kivu, artisan medium roast.',
      descriptionSw: 'Kahawa halisi ya Arabica kutoka Kivu iliyokaangwa vizuri.',
      priceRange: [10, 18],
      unit: 'Paquet 1 kg',
      images: [
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800',
        'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800',
      ],
    },
    {
      nameFr: 'Lot Pâtes Alimentaires & Épicerie Familiale',
      nameEn: 'Family Pasta & Pantry Pack',
      nameSw: 'Pakiti ya Tambi na Mahitaji ya Jikoni',
      descriptionFr: 'Carton de pâtes, sauce tomate et condiments essentiels pour cuisine quotidienne.',
      descriptionEn: 'Carton of pasta, tomato paste and essential pantry staples.',
      descriptionSw: 'Sanduku la tambi na viungo muhimu vya kupikia nyumbani.',
      priceRange: [15, 28],
      unit: 'Carton',
      images: [
        'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800',
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=800',
      ],
    },
  ],
  'Mode': [
    {
      nameFr: 'Ensemble Prêt-à-Porter Femme Moderne',
      nameEn: 'Modern Women Two-Piece Outfit',
      nameSw: 'Vazi la Kisasa la Wanawake',
      descriptionFr: 'Coupe élégante en coton respirant, finition soignée pour bureau et sorties à Goma.',
      descriptionEn: 'Tailored breathable cotton outfit suited for work and casual outings.',
      descriptionSw: 'Vazi zuri la pamba lenye mtindo wa kisasa.',
      priceRange: [25, 55],
      images: [
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
      ],
    },
    {
      nameFr: 'Collection Robes & Tenues de Ville',
      nameEn: 'City Dresses & Boutique Collection',
      nameSw: 'Mkusanyiko wa Magauni ya Mjini',
      descriptionFr: 'Tissus légers et coutures renforcées, disponibles en tailles S à XXL.',
      descriptionEn: 'Lightweight fabrics with durable stitching, available in sizes S to XXL.',
      descriptionSw: 'Nguo nyepesi na imara zinazopatikana kwa saizi S hadi XXL.',
      priceRange: [22, 48],
      images: [
        'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
      ],
    },
    {
      nameFr: 'Chemise Homme Coton Coupe Ajustée',
      nameEn: 'Men Slim Fit Cotton Shirt',
      nameSw: 'Shati la Kiume la Pamba',
      descriptionFr: 'Chemise manches longues en pur coton peigné, idéale pour cérémonies et travail.',
      descriptionEn: 'Long-sleeve combed cotton shirt ideal for office and formal events.',
      descriptionSw: 'Shati safi la mikono mirefu kwa ofisi na sherehe.',
      priceRange: [15, 30],
      images: [
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800',
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      ],
    },
    {
      nameFr: 'Baskets Running Confort Semelle Souple',
      nameEn: 'Comfort Soft-Sole Running Sneakers',
      nameSw: 'Viatu vya Michezo Vyeusi na Vyepesi',
      descriptionFr: 'Pointures 39 à 45, maille respirante et semelle antidérapante résistante.',
      descriptionEn: 'Sizes 39 to 45 with breathable mesh upper and non-slip rubber sole.',
      descriptionSw: 'Viatu vyepesi saizi 39 hadi 45 vyenye soli imara.',
      priceRange: [28, 60],
      unit: 'Paire',
      images: [
        'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
        'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800',
      ],
    },
    {
      nameFr: 'Montre Classique Bracelet Cuir & Acier',
      nameEn: 'Classic Leather & Steel Wristwatch',
      nameSw: 'Saa ya Mkononi ya Ngozi na Chuma',
      descriptionFr: 'Cadran minimaliste étanche 3ATM livré dans son coffret cadeau.',
      descriptionEn: 'Minimalist 3ATM water-resistant dial delivered in a gift box.',
      descriptionSw: 'Saa maridadi isiyoingia maji ndani ya boksi la zawadi.',
      priceRange: [20, 45],
      images: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800',
      ],
    },
  ],
  'Maison': [
    {
      nameFr: 'Canapé Salon 3 Places Tissu Résistant',
      nameEn: '3-Seater Living Room Fabric Sofa',
      nameSw: 'Kochi la Sebuleni la Watu 3',
      descriptionFr: 'Structure en bois dur du Kivu et mousse haute densité très confortable.',
      descriptionEn: 'Solid Kivu hardwood frame with high-density foam seating.',
      descriptionSw: 'Kochi imara la mbao ngumu na godoro laini la kisasa.',
      priceRange: [280, 460],
      images: [
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
      ],
    },
    {
      nameFr: 'Fauteuil Scandinave Design & Pieds Bois',
      nameEn: 'Scandinavian Accent Armchair',
      nameSw: 'Kiti cha Mapumziko cha Kisasa',
      descriptionFr: 'Assise ergonomique idéale pour salon, chambre ou bureau de direction.',
      descriptionEn: 'Ergonomic upholstered chair ideal for living room, bedroom or office.',
      descriptionSw: 'Kiti kizuri cha starehe kwa sebule au ofisi.',
      priceRange: [95, 165],
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
      ],
    },
    {
      nameFr: 'Table à Manger Bois Massif 6 Couverts',
      nameEn: '6-Seater Solid Wood Dining Table',
      nameSw: 'Meza ya Chakula ya Mbao kwa Watu 6',
      descriptionFr: 'Bois massif traité et vernis satiné résistant à l’humidité.',
      descriptionEn: 'Treated hardwood dining table with durable satin varnish finish.',
      descriptionSw: 'Meza imara ya mbao asilia iliyopakwa vanishi nzuri.',
      priceRange: [190, 340],
      images: [
        'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800',
        'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800',
      ],
    },
  ],
  'Agriculture': [
    {
      nameFr: 'Semences Améliorées & Plants Maraîchers',
      nameEn: 'Improved Vegetable Seeds & Seedlings',
      nameSw: 'Mbegu Bora za Mboga na Kilimo',
      descriptionFr: 'Variétés sélectionnées à haut rendement adaptées au climat volcanique du Nord-Kivu.',
      descriptionEn: 'High-yield selected varieties adapted to North Kivu volcanic soil.',
      descriptionSw: 'Mbegu zilizochaguliwa zenye mavuno mengi kwa udongo wa Kivu.',
      priceRange: [12, 35],
      unit: 'Lot',
      images: [
        'https://images.unsplash.com/photo-1595855759920-86582396756a?w=800',
        'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
      ],
    },
    {
      nameFr: 'Sac de Céréales & Maïs Sec — 50 kg',
      nameEn: 'Dry Maize & Grain Harvest Sack — 50 kg',
      nameSw: 'Gunia la Mahindi Makavu — Kilo 50',
      descriptionFr: 'Récolte triée et séchée au soleil, prête pour transformation ou revente en gros.',
      descriptionEn: 'Cleaned and sun-dried harvest ready for milling or wholesale.',
      descriptionSw: 'Mahindi safi yaliyokaushwa vizuri tayari kwa kusaga au kuuza.',
      priceRange: [28, 45],
      unit: 'Sac 50 kg',
      images: [
        'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800',
        'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
      ],
    },
    {
      nameFr: 'Cageot Récolte Maraîchère de Saison — 20 kg',
      nameEn: 'Seasonal Farm Produce Crate — 20 kg',
      nameSw: 'Kreti la Mazao Mabichi ya Shambani — Kilo 20',
      descriptionFr: 'Tomates, poivrons et légumes frais en direct des producteurs de Rutshuru et Masisi.',
      descriptionEn: 'Fresh tomatoes, peppers and produce direct from local farms.',
      descriptionSw: 'Nyanya na mboga mbichi moja kwa moja kutoka shambani.',
      priceRange: [18, 32],
      unit: 'Cageot 20 kg',
      images: [
        'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=800',
        'https://images.unsplash.com/photo-1595855759920-86582396756a?w=800',
      ],
    },
  ],
  'Automobile': [
    {
      nameFr: 'Moto Utilitaire 150cc Transport & Livraison',
      nameEn: '150cc Utility Commuter Motorcycle',
      nameSw: 'Pikipiki ya Biashara 150cc',
      descriptionFr: 'Moteur 4 temps robuste, faible consommation et pièces disponibles partout à Goma.',
      descriptionEn: 'Durable 4-stroke engine, low fuel usage and readily available spare parts.',
      descriptionSw: 'Pikipiki imara ya biashara yenye matumizi madogo ya mafuta.',
      priceRange: [950, 1450],
      images: [
        'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=800',
        'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
      ],
    },
    {
      nameFr: 'Kit Révision Moteur, Filtres & Plaquettes',
      nameEn: 'Engine Service Kit, Filters & Brake Pads',
      nameSw: 'Vifaa vya Huduma ya Injini na Breki',
      descriptionFr: 'Pièces détachées d’origine pour entretien SUV, berlines et véhicules utilitaires.',
      descriptionEn: 'Genuine replacement filters and brake pads for SUVs and sedans.',
      descriptionSw: 'Vipuri halisi vya magari kwa matengenezo ya injini na breki.',
      priceRange: [35, 110],
      unit: 'Kit',
      images: [
        'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800',
      ],
    },
    {
      nameFr: 'Véhicule Berline Occasion Inspectée',
      nameEn: 'Inspected Pre-Owned Sedan Car',
      nameSw: 'Gari la Kutembelea Lililokaguliwa',
      descriptionFr: 'Contrôle mécanique complet effectué à Goma, papiers en règle et climatisation.',
      descriptionEn: 'Full mechanical inspection completed, clean paperwork and working A/C.',
      descriptionSw: 'Gari safi lililokaguliwa kiufundi na nyaraka zote halali.',
      priceRange: [1800, 2500],
      images: [
        'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800',
        'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800',
      ],
    },
  ],
  'Beauté & Bien-être': [
    {
      nameFr: 'Coffret Maquillage & Soin Visage Éclat',
      nameEn: 'Radiant Skincare & Makeup Set',
      nameSw: 'Seti ya Vipodozi na Utunzaji wa Ngozi',
      descriptionFr: 'Formule douce enrichie en ingrédients naturels, adaptée à tous types de peaux.',
      descriptionEn: 'Gentle natural-enriched skincare and makeup essentials for all skin types.',
      descriptionSw: 'Vipodozi bora vilivyotengenezwa kwa viungo asilia kwa ngozi zote.',
      priceRange: [18, 45],
      unit: 'Coffret',
      images: [
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800',
        'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800',
      ],
    },
    {
      nameFr: 'Eau de Parfum Longue Tenue — 100 ml',
      nameEn: 'Long-Lasting Eau de Parfum — 100 ml',
      nameSw: 'Manukato ya Kudumu — Mililita 100',
      descriptionFr: 'Fragrance boisée et florale authentique en flacon vaporisateur 100 ml.',
      descriptionEn: 'Authentic woody floral fragrance in a 100 ml spray bottle.',
      descriptionSw: 'Manukato halisi yanayodumu siku nzima kwenye chupa ya 100 ml.',
      priceRange: [25, 65],
      images: [
        'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800',
        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800',
      ],
    },
    {
      nameFr: 'Huile Hydratante & Sérum Naturel Karité',
      nameEn: 'Natural Shea Hydrating Oil & Serum',
      nameSw: 'Mafuta Asilia ya Ngozi na Nywele',
      descriptionFr: 'Soin nourrissant peau et cheveux pressé à froid, sans parabènes.',
      descriptionEn: 'Cold-pressed nourishing skin and hair serum, paraben-free.',
      descriptionSw: 'Mafuta safi ya kulainisha ngozi na nywele bila kemikali.',
      priceRange: [12, 28],
      images: [
        'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=800',
        'https://images.unsplash.com/photo-1541643600914-78b084683601?w=800',
      ],
    },
  ],
  'Services': [
    {
      nameFr: 'Diagnostic & Réparation Express Smartphone',
      nameEn: 'Express Smartphone Diagnostics & Repair',
      nameSw: 'Matengenezo ya Haraka ya Simu',
      descriptionFr: 'Remplacement écran, batterie ou connecteur de charge en 45 min avec garantie.',
      descriptionEn: 'Screen, battery or charging port replacement within 45 minutes with warranty.',
      descriptionSw: 'Kubadilisha kioo, betri au sehemu ya chaji ndani ya dakika 45.',
      priceRange: [15, 60],
      unit: 'Service',
      images: [
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800',
        'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800',
      ],
    },
    {
      nameFr: 'Maintenance Électrique & Installation Solaire',
      nameEn: 'Electrical Maintenance & Solar Installation',
      nameSw: 'Ufundi wa Umeme na Kufunga Sola',
      descriptionFr: 'Intervention à domicile ou en boutique partout à Goma par technicien certifié.',
      descriptionEn: 'Certified technician intervention for homes and shops across Goma.',
      descriptionSw: 'Huduma ya ufundi wa umeme na mifumo ya jua nyumbani au dukani.',
      priceRange: [25, 95],
      unit: 'Intervention',
      images: [
        'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=800',
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800',
      ],
    },
    {
      nameFr: 'Solution Encaissement & Gestion Boutique',
      nameEn: 'Retail POS Setup & Shop Support',
      nameSw: 'Huduma ya Usimamizi na Malipo ya Duka',
      descriptionFr: 'Mise en place de caisse, lecteur code-barres et formation du personnel.',
      descriptionEn: 'POS counter setup, barcode scanner installation and staff onboarding.',
      descriptionSw: 'Ufungaji wa mfumo wa mauzo na mafunzo kwa wafanyakazi wa duka.',
      priceRange: [40, 120],
      unit: 'Forfait',
      images: [
        'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800',
        'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800',
      ],
    },
  ],
  'Informatique': [
    {
      nameFr: 'PC Portable Ultrabook Core i5 (16Go / 512Go SSD)',
      nameEn: 'Core i5 Ultrabook Laptop (16GB / 512GB SSD)',
      nameSw: 'Kompyuta Mpakato Core i5 (16GB / 512GB SSD)',
      descriptionFr: 'Ordinateur rapide et léger avec écran Full HD 14", batterie 8h et chargeur original.',
      descriptionEn: 'Fast lightweight laptop with 14" Full HD display, 8h battery and original charger.',
      descriptionSw: 'Kompyuta nyepesi yenye kasi kubwa, skrini 14" na chaja halisi.',
      priceRange: [380, 620],
      images: [
        'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=800',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800',
      ],
    },
    {
      nameFr: 'Laptop Pro 15.6" Bureautique & Développement',
      nameEn: '15.6" Pro Laptop for Office & Dev',
      nameSw: 'Kompyuta ya Kazi 15.6" Pro',
      descriptionFr: 'Idéal pour bureautique avancée, comptabilité, graphisme et gestion d’entreprise.',
      descriptionEn: 'Built for office productivity, accounting, design and business workloads.',
      descriptionSw: 'Inafaa kwa kazi za ofisi, uhasibu na ubunifu wa picha.',
      priceRange: [420, 750],
      images: [
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800',
        'https://images.unsplash.com/photo-1593642532973-d31b6557fa68?w=800',
      ],
    },
    {
      nameFr: 'Clavier Mécanique Rétroéclairé AZERTY/QWERTY',
      nameEn: 'Backlit Mechanical Keyboard',
      nameSw: 'Kibodi ya Kisasa yenye Mwanga',
      descriptionFr: 'Frappe précise silencieuse avec châssis robuste et câble USB tressé.',
      descriptionEn: 'Responsive tactile switches with durable chassis and braided USB cable.',
      descriptionSw: 'Kibodi imara yenye taa kwa matumizi ya ofisi na michezo.',
      priceRange: [25, 65],
      images: [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800',
        'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=800',
      ],
    },
  ],
  'Sport & Loisirs': [
    {
      nameFr: 'Ballon de Football Match Taille 5 Cousu Main',
      nameEn: 'Size 5 Hand-Stitched Match Football',
      nameSw: 'Mpira wa Miguu Saizi 5 wa Mechi',
      descriptionFr: 'Cuir synthétique résistant aux terrains secs et synthétiques, vessie butyle.',
      descriptionEn: 'Durable synthetic leather cover with butyl bladder for consistent bounce.',
      descriptionSw: 'Mpira imara wa ngozi ya kisasa kwa viwanja vyote.',
      priceRange: [15, 35],
      images: [
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
      ],
    },
    {
      nameFr: 'Kit Haltères Réglables Musculation 20 kg',
      nameEn: 'Adjustable Dumbbell Fitness Set 20 kg',
      nameSw: 'Seti ya Vyuma vya Mazoezi Kilo 20',
      descriptionFr: 'Disques modulables avec barres antidérapantes pour entraînement à domicile.',
      descriptionEn: 'Modular weight plates with non-slip grip bars for home workouts.',
      descriptionSw: 'Vyuma vya mazoezi vya nyumbani vinavyoweza kubadilishwa uzito.',
      priceRange: [45, 85],
      unit: 'Kit',
      images: [
        'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800',
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      ],
    },
    {
      nameFr: 'Vélo Tout-Terrain VTT 26 Pouces 21 Vitesses',
      nameEn: '26-Inch 21-Speed Mountain Bike',
      nameSw: 'Baiskeli ya Milimani 26" Gia 21',
      descriptionFr: 'Cadre acier renforcé, freins à disque avant/arrière et suspension fourche.',
      descriptionEn: 'Reinforced frame with front suspension and dual disc brakes.',
      descriptionSw: 'Baiskeli imara yenye gia 21 na breki za diski.',
      priceRange: [160, 270],
      images: [
        'https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800',
        'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=800',
      ],
    },
  ],
  'Bébé & Enfants': [
    {
      nameFr: 'Poussette Pliable Légère Multi-Positions',
      nameEn: 'Lightweight Foldable Multi-Position Stroller',
      nameSw: 'Kigari cha Mtoto Kinachokunjwa',
      descriptionFr: 'Harnais 5 points, pare-soleil réglable et panier de rangement spacieux.',
      descriptionEn: '5-point safety harness, adjustable canopy and roomy storage basket.',
      descriptionSw: 'Kigari salama na chepesi chenye kivuli cha jua na kikapu.',
      priceRange: [75, 145],
      images: [
        'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800',
        'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800',
      ],
    },
    {
      nameFr: 'Trousseau Bébé Coton Bio 5 Pièces',
      nameEn: '5-Piece Organic Cotton Baby Set',
      nameSw: 'Seti ya Nguo za Mtoto Pamba Halisi',
      descriptionFr: 'Doux pour la peau sensible de bébé, coutures plates et lavage facile.',
      descriptionEn: 'Soft breathable organic cotton gentle on sensitive newborn skin.',
      descriptionSw: 'Nguo laini za pamba safi kwa ngozi nyororo ya mtoto.',
      priceRange: [18, 38],
      unit: 'Lot',
      images: [
        'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=800',
        'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800',
      ],
    },
    {
      nameFr: 'Jeux d’Éveil & Jouets Éducatifs Enfant',
      nameEn: 'Educational Kids Play & Learning Toy Set',
      nameSw: 'Vichezeo vya Elimu na Akili kwa Watoto',
      descriptionFr: 'Matériaux sûrs sans BPA pour stimuler la motricité et la créativité.',
      descriptionEn: 'BPA-free safe toys designed to boost motor skills and creativity.',
      descriptionSw: 'Vichezeo salama vinavyomsaidia mtoto kujifunza na kukua.',
      priceRange: [15, 40],
      images: [
        'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?w=800',
        'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800',
      ],
    },
  ],
  'Construction': [
    {
      nameFr: 'Lot Matériaux & Équipement Chantier Goma',
      nameEn: 'Building Materials & Site Equipment Pack',
      nameSw: 'Vifaa vya Ujenzi na Simenti',
      descriptionFr: 'Matériaux certifiés pour gros œuvre et finitions, livraison directe chantier.',
      descriptionEn: 'Certified construction supplies with direct site delivery in Goma.',
      descriptionSw: 'Vifaa bora vya ujenzi vinavyoletwa moja kwa moja kazini.',
      priceRange: [65, 220],
      unit: 'Lot',
      images: [
        'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800',
        'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800',
      ],
    },
    {
      nameFr: 'Perceuse Sans Fil 20V + 2 Batteries Lithium',
      nameEn: '20V Cordless Drill + 2 Lithium Batteries',
      nameSw: 'Drili isiyo na Waya 20V + Betri 2',
      descriptionFr: 'Perceuse-visseuse à percussion pour bois, métal et béton léger avec coffret.',
      descriptionEn: 'Hammer drill driver for wood, metal and masonry in carry case.',
      descriptionSw: 'Drili imara kwa mbao, chuma na ukuta ikiwa na sanduku lake.',
      priceRange: [55, 115],
      images: [
        'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800',
        'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800',
      ],
    },
    {
      nameFr: 'Caisse à Outils Professionnelle 85 Pièces',
      nameEn: '85-Piece Professional Tool Kit',
      nameSw: 'Sanduku la Vifaa vya Ufundi Vipande 85',
      descriptionFr: 'Clés, tournevis, pinces et douilles chrome-vanadium pour artisans et maçons.',
      descriptionEn: 'Chrome-vanadium wrenches, screwdrivers, pliers and sockets.',
      descriptionSw: 'Vifaa kamili vya chuma imara kwa mafundi na wajenzi.',
      priceRange: [45, 95],
      unit: 'Coffret',
      images: [
        'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=800',
        'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800',
      ],
    },
  ],
  'Immobilier': [
    {
      nameFr: 'Maison Moderne 4 Chambres — Quartier Himbi',
      nameEn: 'Modern 4-Bedroom House — Himbi',
      nameSw: 'Nyumba ya Kisasa Vyumba 4 — Himbi',
      descriptionFr: 'Parcelle clôturée avec citerne d’eau, panneau solaire et titre foncier vérifié.',
      descriptionEn: 'Fenced compound with water tank, solar backup and verified title deed.',
      descriptionSw: 'Nyumba yenye uzio, tanki la maji, umeme wa jua na hati halali.',
      priceRange: [1500, 2500],
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
      ],
    },
    {
      nameFr: 'Villa Résidentielle avec Jardin — Les Volcans',
      nameEn: 'Residential Villa with Garden — Les Volcans',
      nameSw: 'Nyumba Kubwa yenye Bustani — Les Volcans',
      descriptionFr: 'Architecture contemporaine lumineuse, parking 3 véhicules et accès asphalté.',
      descriptionEn: 'Bright contemporary villa with 3-car parking and paved road access.',
      descriptionSw: 'Nyumba nzuri ya kisasa yenye nafasi ya magari 3 na barabara ya lami.',
      priceRange: [1800, 2500],
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      ],
    },
    {
      nameFr: 'Appartement Meublé 2 Chambres — Centre-Ville',
      nameEn: 'Furnished 2-Bedroom Apartment — City Center',
      nameSw: 'Fleti ya Vyumba 2 yenye Samani — Katikati ya Mji',
      descriptionFr: 'Appartement sécurisé 24h/24 proche des commerces et bureaux, loyer mensuel.',
      descriptionEn: '24/7 secured apartment close to shops and offices, monthly rental.',
      descriptionSw: 'Fleti salama karibu na maduka na ofisi, kodi ya mwezi.',
      priceRange: [450, 950],
      unit: 'Mois',
      images: [
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      ],
    },
  ],
  'Éducation & Formation': [
    {
      nameFr: 'Pack Manuels Scolaires & Livres de Référence',
      nameEn: 'School Textbooks & Reference Books Pack',
      nameSw: 'Pakiti ya Vitabu vya Shule na Marejeo',
      descriptionFr: 'Ouvrages programme national RDC pour primaire, secondaire et préparation examens.',
      descriptionEn: 'DRC curriculum textbooks for primary, secondary and exam preparation.',
      descriptionSw: 'Vitabu vya mtaala wa DRC kwa shule za msingi na sekondari.',
      priceRange: [15, 45],
      unit: 'Pack',
      images: [
        'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
        'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800',
      ],
    },
    {
      nameFr: 'Kit Rentrée Scolaire Complet (Cahiers & Stylos)',
      nameEn: 'Complete Back-to-School Stationery Kit',
      nameSw: 'Vifaa Kamili vya Shule (Madaftari na Kalamu)',
      descriptionFr: '10 cahiers 200 pages, stylos, trousse, géométrie et crayons de couleur.',
      descriptionEn: '10 notebooks, pens, pencil case, geometry set and colored pencils.',
      descriptionSw: 'Madaftari 10, kalamu, mkoba wa kalamu na vifaa vya hisabati.',
      priceRange: [12, 28],
      unit: 'Kit',
      images: [
        'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800',
        'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
      ],
    },
    {
      nameFr: 'Formation Pratique Bureautique & Informatique',
      nameEn: 'Practical Office & Computer Skills Training',
      nameSw: 'Mafunzo ya Vitendo ya Kompyuta na Ofisi',
      descriptionFr: 'Module certifiant de 4 semaines (Word, Excel, Gestion digitale) en présentiel à Goma.',
      descriptionEn: '4-week certified hands-on course in Goma covering Word, Excel and digital tools.',
      descriptionSw: 'Kozi ya wiki 4 ya cheti huko Goma (Word, Excel na uendeshaji kidijitali).',
      priceRange: [35, 85],
      unit: 'Formation',
      images: [
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800',
        'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800',
      ],
    },
  ],
};

const GOMA_MARKETS: Array<{ location: string; market: Market }> = [
  { location: 'Quartier Birere, Av. Commerciale', market: Market.BIRERE },
  { location: 'Marché Virunga, Goma', market: Market.VIRUNGA },
  { location: 'Centre-Ville, Rond-Point Signers', market: Market.CENTRE_VILLE },
  { location: 'Marché Katindo, Goma', market: Market.KATINDO },
  { location: 'Marché Kituku, Goma', market: Market.KITUKU },
  { location: 'Marché Majengo, Goma', market: Market.MAJENGO },
];

async function main() {
  logger.log('🚀 Démarrage du Seeding (150 produits alignés sur les 15 catégories)...');

  // Nettoyage des données existantes
  logger.log('🧹 Nettoyage de la base de données...');
  try {
    await prisma.$executeRawUnsafe(
      `TRUNCATE TABLE "Notification", "Order", "RefreshToken", "Follow", "PushSubscription", "Product", "Category", "User", "HeroSlide", "HowItWorksStep" CASCADE;`,
    );
    logger.log('✅ Base de données nettoyée avec TRUNCATE CASCADE.');
  } catch (error) {
    logger.warn('⚠️ Le TRUNCATE a échoué, utilisation de deleteMany en séquentiel...');
    await prisma.notification.deleteMany();
    await prisma.order.deleteMany();
    await prisma.refreshToken.deleteMany();
    await prisma.follow.deleteMany();
    await prisma.pushSubscription.deleteMany();
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    await prisma.user.deleteMany();
    await prisma.heroSlide.deleteMany();
    await prisma.howItWorksStep.deleteMany();
  }

  // 1. Setup Admin
  logger.log('👤 Création de l\'administrateur...');
  const hashedPassword = await bcrypt.hash('Admin123!', 10);
  await prisma.user.upsert({
    where: { email: 'wapibeapp@gmail.com' },
    update: {
      password: hashedPassword,
    },
    create: {
      email: 'wapibeapp@gmail.com',
      password: hashedPassword,
      fullName: 'WapiBei Admin',
      phone: '+243990000000',
      province: 'Nord-Kivu',
      commune: 'Goma',
      role: UserRole.ADMIN,
      isVerified: true,
      kycStatus: KycStatus.NOT_REQUIRED,
      trustScore: 100,
      country: 'RD Congo',
    },
  });
  logger.log('✅ Administrateur configuré (wapibeapp@gmail.com / Admin123!)');

  // 2. Setup des 15 Catégories (noms + icônes Lucide alignés avec le frontend)
  logger.log('🏷️ Création des 15 catégories...');
  const categoriesData = [
    { name: 'Électronique',          icon: 'smartphone',     colorClass: 'text-blue-500',    bgClass: 'bg-blue-50'    },
    { name: 'Énergie',               icon: 'sun',            colorClass: 'text-amber-500',   bgClass: 'bg-amber-50'   },
    { name: 'Alimentation',          icon: 'utensils',       colorClass: 'text-orange-500',  bgClass: 'bg-orange-50'  },
    { name: 'Mode',                  icon: 'shirt',          colorClass: 'text-pink-500',    bgClass: 'bg-pink-50'    },
    { name: 'Maison',                icon: 'sofa',           colorClass: 'text-purple-500',  bgClass: 'bg-purple-50'  },
    { name: 'Agriculture',           icon: 'sprout',         colorClass: 'text-emerald-500', bgClass: 'bg-emerald-50' },
    { name: 'Automobile',            icon: 'car',            colorClass: 'text-slate-500',   bgClass: 'bg-slate-50'   },
    { name: 'Beauté & Bien-être',    icon: 'heart-pulse',    colorClass: 'text-rose-500',    bgClass: 'bg-rose-50'    },
    { name: 'Services',              icon: 'wrench',         colorClass: 'text-indigo-500',  bgClass: 'bg-indigo-50'  },
    { name: 'Informatique',          icon: 'laptop',         colorClass: 'text-cyan-500',    bgClass: 'bg-cyan-50'    },
    { name: 'Sport & Loisirs',       icon: 'dumbbell',       colorClass: 'text-teal-500',    bgClass: 'bg-teal-50'    },
    { name: 'Bébé & Enfants',        icon: 'baby',           colorClass: 'text-sky-500',     bgClass: 'bg-sky-50'     },
    { name: 'Construction',          icon: 'hammer',         colorClass: 'text-stone-500',   bgClass: 'bg-stone-50'   },
    { name: 'Immobilier',            icon: 'building-2',     colorClass: 'text-zinc-500',    bgClass: 'bg-zinc-50'    },
    { name: 'Éducation & Formation', icon: 'graduation-cap', colorClass: 'text-violet-500',  bgClass: 'bg-violet-50'  },
  ];

  for (const cat of categoriesData) {
    await prisma.category.create({ data: cat });
  }
  const dbCategories = await prisma.category.findMany({ orderBy: { id: 'asc' } });

  // 3. Setup Vendeurs (12 vendeurs pour varier les boutiques)
  logger.log('📦 Création des vendeurs...');
  const vendors = [];
  const boutiqueNames = [
    'Kivu Tech Pro',
    'Quincaillerie Alpha',
    'Ets Maman Sifa',
    'Style Goma 243',
    'Goma Mobile Hub',
    'Solaire Kivu Service',
    'Dépôt Kivu Frais',
    'Maison Horizon Goma',
    'Agri-Kivu Coopérative',
    'Auto Parts Birere',
    'Beauté Virunga',
    'Congo Connect Store',
  ];

  for (let i = 0; i < 12; i++) {
    const v = await prisma.user.create({
      data: {
        email: `vendeur${i + 1}@wapibei.cd`,
        password: hashedPassword,
        fullName: faker.person.fullName(),
        phone: `+24399${String(1000000 + i * 11111).slice(0, 7)}`,
        province: 'Nord-Kivu',
        commune: 'Goma',
        role: UserRole.VENDOR,
        boutiqueName: boutiqueNames[i],
        isVerified: i < 10,
        trustScore: faker.number.int({ min: 82, max: 100 }),
        avatarUrl: `https://i.pravatar.cc/150?u=wapibei-vendor-${i + 1}`,
      },
    });
    vendors.push(v);
  }

  // 3.5 Vendeur sans produits (pour tester les cas d'affichage vide)
  logger.log('👻 Création d\'un vendeur sans produits...');
  await prisma.user.create({
    data: {
      email: 'vide@wapibei.com',
      password: hashedPassword,
      fullName: 'Boutique Fantôme',
      phone: '+243991111111',
      province: 'Nord-Kivu',
      commune: 'Goma',
      role: UserRole.VENDOR,
      boutiqueName: 'Boutique Sans Produits',
      isVerified: true,
      trustScore: 85,
      avatarUrl: 'https://i.pravatar.cc/150?u=vide',
    },
  });

  // 4. Setup Produits (150 articles : 10 par catégorie, nom + image toujours cohérents)
  logger.log('🛍️ Création de 150 produits...');
  const totalProducts = 150;

  for (let i = 0; i < totalProducts; i++) {
    const category = dbCategories[i % dbCategories.length];
    const templates = CATALOG_BY_CATEGORY[category.name];
    if (!templates || templates.length === 0) {
      throw new Error(`Aucun template produit défini pour la catégorie "${category.name}"`);
    }

    const templateIndex = Math.floor(i / dbCategories.length) % templates.length;
    const template = templates[templateIndex];
    const vendor = vendors[(i + templateIndex) % vendors.length];
    const marketSpot = GOMA_MARKETS[i % GOMA_MARKETS.length];

    const [minPrice, maxPrice] = template.priceRange;
    const price = faker.number.int({ min: minPrice, max: maxPrice });
    const isOnSale = i % 3 === 0;
    const originalPrice = isOnSale ? Math.round(price * 1.18) : null;
    const totalSales = faker.number.int({ min: 2, max: i % 5 === 0 ? 180 : 35 });

    const isNew = i % 5 < 2;
    const createdAt = isNew
      ? faker.date.recent({ days: 7 })
      : faker.date.past({ years: 1 });

    await prisma.product.create({
      data: {
        name: template.nameFr,
        description: template.descriptionFr,
        nameFr: template.nameFr,
        nameEn: template.nameEn,
        nameSw: template.nameSw,
        descriptionFr: template.descriptionFr,
        descriptionEn: template.descriptionEn,
        descriptionSw: template.descriptionSw,
        price,
        originalPrice,
        isOnSale,
        totalSales,
        stockQuantity: faker.number.int({ min: 2, max: 30 }),
        unit: template.unit || 'Pièce',
        displayPrice: `${price} $`,
        location: marketSpot.location,
        market: marketSpot.market,
        city: 'Goma',
        country: 'RD Congo',
        image: template.images[0],
        images: template.images,
        availability: ProductAvailability.IN_STOCK,
        categoryId: category.id,
        userId: vendor.id,
        createdAt,
      },
    });
  }

  // 5. Hero Slides & Steps
  logger.log('🎬 Finalisation des éléments visuels...');
  const heroSlides = [
    {
      title: "L'excellence à portée de main",
      imageUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200',
      label: 'PREMIUM',
      order: 1,
    },
    {
      title: "L'élégance du détail",
      imageUrl: 'https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?w=1200',
      label: 'LUXE',
      order: 2,
    },
  ];

  for (const slide of heroSlides) {
    await prisma.heroSlide.create({ data: { ...slide, id: faker.string.uuid() } });
  }

  const steps = [
    {
      icon: 'search',
      title: 'Trouvez vos produits favoris',
      description:
        'Explorez un vaste catalogue de produits locaux et internationaux (électronique, énergie, alimentation, mode). Ajoutez vos coups de cœur à votre panier en un clic.',
      order: 1,
    },
    {
      icon: 'shopping_cart',
      title: 'Achetez en toute simplicité',
      description:
        'Validez votre panier instantanément sur la plateforme. Le vendeur reçoit immédiatement une alerte sur son tableau de bord pour préparer votre commande.',
      order: 2,
    },
    {
      icon: 'notifications_active',
      title: 'Restez toujours informé',
      description:
        "Suivez l'état de votre commande (Confirmée, Expédiée) en temps réel. Discutez directement avec le vendeur sur WhatsApp pour le moindre détail.",
      order: 3,
    },
    {
      icon: 'inventory_2',
      title: 'Recevez et profitez',
      description:
        'Le vendeur vous expédie votre colis. Réceptionnez vos achats, vérifiez la qualité et finalisez la transaction en toute confiance.',
      order: 4,
    },
  ];

  for (const step of steps) {
    await prisma.howItWorksStep.create({ data: { ...step, id: faker.string.uuid() } });
  }

  logger.log('✅ Base de données remplie avec succès (15 catégories, 150 produits cohérents) !');
}

main()
  .catch((e) => {
    logger.error('❌ Erreur:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

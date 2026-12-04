"use client";

const CATEGORY_NAME_KEYS: Record<string, string> = {
  'Électronique':          'home.categories.names.electronique',
  'Énergie':               'home.categories.names.energie',
  'Alimentation':          'home.categories.names.alimentation',
  'Mode':                  'home.categories.names.mode',
  'Maison':                'home.categories.names.maison',
  'Agriculture':           'home.categories.names.agriculture',
  'Automobile':            'home.categories.names.automobile',
  'Beauté & Bien-être':    'home.categories.names.beauteBienetre',
  'Services':              'home.categories.names.services',
  'Informatique':          'home.categories.names.informatique',
  'Sport & Loisirs':       'home.categories.names.sportLoisirs',
  'Bébé & Enfants':        'home.categories.names.bebeEnfants',
  'Construction':          'home.categories.names.construction',
  'Immobilier':            'home.categories.names.immobilier',
  'Éducation & Formation': 'home.categories.names.educationFormation',
};

export const translateCategoryName = (
  name: string,
  t: (key: string) => string,
): string => {
  const key = CATEGORY_NAME_KEYS[name];
  if (!key) return name;
  const translated = t(key);
  // Si la clé de traduction n'existe pas encore, retourner le nom brut
  return translated.startsWith('home.categories.names.') ? name : translated;
};

export default translateCategoryName;

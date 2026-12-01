import type { DefiHebdo, DefiVolet, Milestone } from './types'

export const APP_NAME = 'Selah Infinity Challenge'

export const JOURS_FR = ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'] as const
export const JOURS_FR_LONG = [
  'Dimanche',
  'Lundi',
  'Mardi',
  'Mercredi',
  'Jeudi',
  'Vendredi',
  'Samedi',
] as const
export const MOIS_FR = [
  'janv.',
  'févr.',
  'mars',
  'avr.',
  'mai',
  'juin',
  'juil.',
  'août',
  'sept.',
  'oct.',
  'nov.',
  'déc.',
] as const
export const MOIS_FR_LONG = [
  'Janvier',
  'Février',
  'Mars',
  'Avril',
  'Mai',
  'Juin',
  'Juillet',
  'Août',
  'Septembre',
  'Octobre',
  'Novembre',
  'Décembre',
] as const

export const NOTES = [
  { val: 3 as const, color: '#5E8C61', label: 'Fait' },
  { val: 1 as const, color: '#D9A441', label: 'Moyennement' },
  { val: 0 as const, color: '#B85C5C', label: 'Pas fait' },
]

export const ACCENTS = [
  '#C9A96E',
  '#B8935A',
  '#D9BF94',
  '#9C7A45',
  '#A67C52',
  '#C2A878',
  '#B69368',
  '#DCC49A',
]

/** Valeurs suggérées à la première config — modifiables ensuite. */
export const DEFAULT_VOLETS: DefiVolet[] = [
  {
    id: 'fitness',
    nom: 'Fitness & Wellness',
    accent: '#C9A96E',
    items: [
      { id: 'sommeil', label: 'Sommeil — 6 h minimum' },
      { id: 'nutrition', label: 'Nutrition équilibrée (zéro friture / gras)' },
      { id: 'hydratation', label: "Hydratation — 1,5 L d'eau" },
      { id: 'sport', label: 'Sport — 1 h de marche et/ou 1 000 cordes' },
      { id: 'gratitude', label: 'Action de grâce — 3 gratitudes du soir' },
      { id: 'mental', label: 'Check-in santé mentale (comment je me sens /5)' },
    ],
  },
  {
    id: 'spirituel',
    nom: 'Croissance spirituelle',
    accent: '#B8935A',
    items: [
      { id: 'commande', label: 'Commande au matin' },
      { id: 'midi', label: 'Midi des assoiffés' },
      { id: 'priereSoir', label: 'Temps de prière du soir' },
      { id: 'jeune', label: 'Jeûne respecté', jeuneSeulement: true },
      { id: 'plans', label: 'Mes 3 plans de lecture' },
      { id: 'meditation', label: 'Méditation écrite' },
      { id: 'proclamation', label: 'Proclamations' },
    ],
  },
  {
    id: 'relationnel',
    nom: 'Relationnel',
    accent: '#D9BF94',
    items: [
      { id: 'nouvelles', label: "Nouvelles d'une personne (brebis, famille…)" },
      { id: 'prierPour', label: 'Prier pour au moins une personne' },
      { id: 'bienveillance', label: "Manifester de la bienveillance à quelqu'un" },
      {
        id: 'lectureRel',
        label: 'Lecture relationnelle (Comment se faire des amis…)',
      },
    ],
  },
  {
    id: 'deepwork',
    nom: 'Deep Work & Excellence',
    accent: '#9C7A45',
    items: [
      { id: 'blocMatin', label: 'Bloc matin 2 h — projet prioritaire' },
      { id: 'blocSoir', label: 'Bloc soir 2 h (après 20 h) — activité secondaire' },
      { id: 'lectureStrat', label: 'Lecture stratégique (livre du mois)' },
      { id: 'shadowFr', label: 'Shadowing français — élocution' },
      { id: 'shadowEn', label: 'Shadowing anglais — prononciation' },
      { id: 'revue', label: 'Revue du jour + cotation' },
    ],
  },
]

export const DEFAULT_HEBDO: DefiHebdo[] = [
  {
    id: 'versets',
    label: 'Versets mémorisés — 1 par jour, du lundi au vendredi',
  },
  {
    id: 'presence',
    label:
      "Présence de Dieu — 6 h d'affilée, sans interruption (1 jour de la semaine)",
  },
  {
    id: 'sortie',
    label:
      "Lors d'une sortie cette semaine, j'ai fait l'effort d'aller vers un inconnu",
  },
]

export const MILESTONES: Milestone[] = [
  { n: 7, label: '1 semaine', icone: '🌱' },
  { n: 14, label: '2 semaines', icone: '🔥' },
  { n: 21, label: '3 semaines', icone: '🌿' },
  { n: 30, label: '1 mois', icone: '🏆' },
  { n: 45, label: '45 jours', icone: '💎' },
  { n: 60, label: '2 mois', icone: '👑' },
]

export const SEUIL_REUSSITE = 70
export const OR = '#C9A96E'
export const BLUSH = '#D9A5A0'
export const BRUN = '#4A3826'

export const ENCOURAGEMENTS = [
  'Un jour à la fois, une victoire à la fois.',
  "La constance bat l'intensité, toujours.",
  'Ce que tu répètes aujourd\'hui, tu le deviens demain.',
  'Petit pas, grande direction.',
  "Ta discipline d'aujourd'hui est la liberté de demain.",
  'Reste fidèle sur ce que personne ne voit.',
  "Le feu ne s'éteint pas, il s'entretient.",
  'Tu bâtis quelque chose que le temps seul peut révéler.',
]

/** Clés localStorage (compatibles avec le dépôt Selah standalone). */
export const CONFIG_KEY = 'selah-infinity-config'
export const DATA_KEY = 'selah-infinity-data'

import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'gasfluss-c1',
    front: 'Boyle-Mariotte-Gesetz?',
    back: 'Bei konstanter Temperatur: p · V = konstant.\nDruck und Volumen umgekehrt proportional (Hyperbel).',
  },
  {
    id: 'gasfluss-c2',
    front: 'Gay-Lussac (Charles) und Amontons?',
    back: 'Charles (p konstant): V / T = konstant.\nAmontons (V konstant): p / T = konstant.\nStets absolute Temperatur (Kelvin).',
  },
  {
    id: 'gasfluss-c3',
    front: 'Allgemeine Gasgleichung und Avogadro?',
    back: 'p · V = n · R · T.\nAvogadro: gleiche Volumina → gleiche Teilchenzahl; 1 mol ≈ 22,4 L bei Normbedingungen.',
  },
  {
    id: 'gasfluss-c4',
    front: 'Was ist die kritische Temperatur?',
    back: 'Temperatur, oberhalb derer ein Gas durch Druck allein nicht mehr verflüssigbar ist.\nDarüber existiert nur die Gasphase.',
  },
  {
    id: 'gasfluss-c5',
    front: 'Kritische Temperaturen: O₂, N₂O, CO₂?',
    back: 'O₂ −118 °C → stets komprimiertes Gas.\nN₂O 36,5 °C und CO₂ 31 °C → bei Raumtemperatur verflüssigbar (Flüssigkeit + Dampf).',
  },
  {
    id: 'gasfluss-c6',
    front: 'Was ist der Sättigungsdampfdruck?',
    back: 'Druck des Dampfes im Gleichgewicht mit seiner Flüssigkeit.\nHängt nur von der Temperatur ab, nicht von der Menge.\nKonstant, solange Flüssigkeit vorhanden ist.',
  },
  {
    id: 'gasfluss-c7',
    front: 'Sauerstoffzylinder: Druck vs. Inhalt?',
    back: 'Komprimiertes Gas → Druck fällt linear mit dem Inhalt (Boyle).\nManometer zeigt den Vorrat zuverlässig an. Voll ≈ 137 bar.',
  },
  {
    id: 'gasfluss-c8',
    front: 'Lachgaszylinder: Druck vs. Inhalt?',
    back: 'Flüssigkeit + Dampf → Manometer zeigt konstanten Sättigungsdampfdruck (~44 bar bei 20 °C).\nKein Maß für den Inhalt; Vorrat durch Wägung.\nDruck fällt erst, wenn Flüssigkeit verbraucht (spätes Warnsignal).',
  },
  {
    id: 'gasfluss-c9',
    front: 'Was ist das Füllungsverhältnis (filling ratio)?',
    back: 'Eingefüllte Masse relativ zum Fassungsvermögen (gemäßigt ~0,75).\nVerhindert gefährlichen Druckanstieg durch Flüssigkeitsausdehnung bei Erwärmung.',
  },
  {
    id: 'gasfluss-c10',
    front: 'Warum kühlt sich ein genutzter Lachgas-/Verdampfergehäuse ab?',
    back: 'Die Verdampfung benötigt latente Verdampfungswärme.\nDer Entzug kühlt den Zylinder/das Gehäuse; es kann Reif entstehen.',
  },
  {
    id: 'gasfluss-c11',
    front: 'Daltonsches Gesetz?',
    back: 'Gesamtdruck = Summe der Partialdrücke.\nPartialdruck = Gesamtdruck × Volumenanteil.',
  },
  {
    id: 'gasfluss-c12',
    front: 'Sauerstoffpartialdruck trockener Luft auf Meereshöhe?',
    back: '21 % × 760 mmHg ≈ 160 mmHg.\nStickstoff 78 % ≈ 593 mmHg.',
  },
  {
    id: 'gasfluss-c13',
    front: 'Warum entsteht in großer Höhe Hypoxie?',
    back: 'Der Volumenanteil O₂ bleibt 21 %, aber der Gesamtdruck sinkt.\nDamit sinkt der O₂-Partialdruck — dieser treibt die Diffusion, nicht der Anteil.',
  },
  {
    id: 'gasfluss-c14',
    front: 'Laminare vs. turbulente Strömung: Fluss-Druck-Beziehung?',
    back: 'Laminar: Fluss ∝ Druckdifferenz, parabolisches Profil.\nTurbulent: Fluss ∝ √Druckdifferenz, flaches Profil, höherer Widerstand.',
  },
  {
    id: 'gasfluss-c15',
    front: 'Gesetz von Hagen-Poiseuille?',
    back: 'Q = π · Δp · r⁴ / (8 · η · L).\nFluss ∝ r⁴, umgekehrt ∝ Länge und Viskosität.',
  },
  {
    id: 'gasfluss-c16',
    front: 'Klinische Bedeutung der r⁴-Abhängigkeit?',
    back: 'Radius ×2 → Fluss ×16.\nKurze dicke Venenkanüle liefert viel mehr Fluss; kleine Atemwegsschwellung steigert Widerstand drastisch.',
  },
  {
    id: 'gasfluss-c17',
    front: 'Reynolds-Zahl: Formel und Bedeutung?',
    back: 'Re = ρ · v · d / η (dimensionslos).\n< 2000 laminar, > 4000 turbulent, dazwischen Übergang.',
  },
  {
    id: 'gasfluss-c18',
    front: 'Wie wirkt Heliox über die Reynolds-Zahl?',
    back: 'Geringe Dichte (ρ) senkt Re.\nHält die Strömung bei Atemwegsobstruktion eher laminar → geringerer Widerstand.',
  },
  {
    id: 'gasfluss-c19',
    front: 'Bernoulli-Prinzip?',
    back: 'p + ½ρv² = konstant entlang der Strömung.\nWo die Geschwindigkeit steigt, fällt der statische Druck.',
  },
  {
    id: 'gasfluss-c20',
    front: 'Venturi-Effekt und seine Anwendungen?',
    back: 'In einer Engstelle fällt der Druck und saugt ein zweites Fluid an.\nVenturi-O₂-Masken (feste FiO₂), Jet-Ventilation, Vernebler.',
  },
  {
    id: 'gasfluss-c21',
    front: 'Gesetze von Graham und Fick?',
    back: 'Graham: Diffusionsrate ∝ 1/√Molekülmasse (leichte Gase schneller).\nFick: Fluss ∝ Fläche × Partialdruckgradient / Dicke.',
  },
  {
    id: 'gasfluss-c22',
    front: 'Gesetz von Henry?',
    back: 'Gelöste Gasmenge ∝ Partialdruck über der Flüssigkeit.\nErklärt Aufnahme der Inhalationsanästhetika (Blut-Gas-Koeffizient) und Dekompressionskrankheit.',
  },
]

export default cards

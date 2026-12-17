import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  { id: 'narkosegeraet-c1', front: 'Druckbereiche im Narkosegerät?', back: 'Hochdruck: Flasche (O₂ bis 200 bar).\nMitteldruck: nach Druckminderer bzw. zentrale Versorgung (≈ 5 bar).\nNiederdruck: hinter den Dosierventilen.' },
  { id: 'narkosegeraet-c2', front: 'Funktion des Druckminderers?', back: 'Reduziert den fallenden Flaschendruck auf einen konstanten Arbeitsdruck.\nFederbelastete Membran regelt ein Ventil gegen den Ausgangsdruck.' },
  { id: 'narkosegeraet-c3', front: 'Gasvorrat und Laufzeit einer O₂-Flasche?', back: 'Vorrat = Wasservolumen × Fülldruck (Boyle).\n10 L × 200 bar = 2000 L.\nLaufzeit = Vorrat / Flow.' },
  { id: 'narkosegeraet-c4', front: 'Schutz vor Gasverwechslung?', back: 'Pin-Index an kleinen Flaschen, gasartspezifische Schlauchkupplungen (NIST), Farbkennzeichnung der Flaschenschulter.' },
  { id: 'narkosegeraet-c5', front: 'Europäische Farbkennzeichnung der Flaschenschulter?', back: 'Sauerstoff weiß, Lachgas blau, Druckluft schwarz-weiß.' },
  { id: 'narkosegeraet-c6', front: 'Messprinzip des Rotameters?', back: 'Variable Öffnung, konstante Druckdifferenz.\nDruckdifferenz = Gewicht des Schwimmers / Fläche.\nAblesung an der Oberkante, bei Kugel in der Mitte.' },
  { id: 'narkosegeraet-c7', front: 'Rotameter: wovon hängt die Anzeige ab?', back: 'Niedriger Fluss: laminar → Viskosität.\nHoher Fluss: turbulent → Dichte.\nDaher gasspezifisch kalibriert.' },
  { id: 'narkosegeraet-c8', front: 'Warum wird O₂ als letztes Gas ins Sammelrohr geleitet?', back: 'Ein Leck in einem anderen Rotameter kann dann kein hypoxisches Gemisch erzeugen.' },
  { id: 'narkosegeraet-c9', front: 'Prinzip des Bypass-Verdampfers?', back: 'Ein kleiner Teil des Frischgases sättigt sich in der Kammer mit Dampf, der Rest strömt im Bypass vorbei.\nDas Teilungsverhältnis bestimmt die Konzentration.' },
  { id: 'narkosegeraet-c10', front: 'Kammeranteil für 2 % Sevofluran?', back: 'Sättigung ≈ 157/760 ≈ 21 %.\nNur knapp 8 % des Frischgases müssen die Kammer passieren.' },
  { id: 'narkosegeraet-c11', front: 'Temperaturkompensation im Verdampfer?', back: 'Verdunstung kühlt → Dampfdruck sinkt.\nMetallblock als Wärmepuffer; Bimetall oder Dehnstoff vergrößert bei Abkühlung den Kammeranteil.' },
  { id: 'narkosegeraet-c12', front: 'Desfluran-Verdampfer?', back: 'Siedepunkt 22,8 °C, Dampfdruck nahe Atmosphärendruck.\nElektrisch beheizt (≈ 39 °C, ≈ 2 bar); reiner Dampf wird dosiert zugemischt.' },
  { id: 'narkosegeraet-c13', front: 'Falsches Volatile im Verdampfer?', back: 'Höherer Dampfdruck als kalibriert → Überdosierung (z. B. Isofluran im Sevofluran-Verdampfer).\nNiedrigerer → Unterdosierung.' },
  { id: 'narkosegeraet-c14', front: 'Mapleson A (Magill)?', back: 'Ventil patientennah, Beutel frischgasnah.\nSpontan: FGF ≈ 1 × AMV (effizientestes).\nKontrolliert: > 3 × AMV (ineffizient).' },
  { id: 'narkosegeraet-c15', front: 'Mapleson D (Bain)?', back: 'Frischgas patientennah, Ventil am Beutel.\nKontrolliert effizient (1–2 × AMV); spontan 2–3 × AMV.\nBain: koaxiale Frischgaszufuhr.' },
  { id: 'narkosegeraet-c16', front: 'Mapleson E und F?', back: 'E: Ayre-T-Stück, ohne Beutel und Ventil.\nF: Jackson-Rees, T-Stück mit offenem Beutel.\nKinderanästhesie, geringer Widerstand.' },
  { id: 'narkosegeraet-c17', front: 'Aufbau des Kreissystems?', back: 'Zwei Richtungsventile, CO₂-Absorber, Frischgaseinlass hinter dem Absorber, APL im Exspirationsschenkel.\nTotraum nur ab Y-Stück.' },
  { id: 'narkosegeraet-c18', front: 'Chemie der CO₂-Absorption?', back: 'CO₂ + H₂O → H₂CO₃.\nH₂CO₃ + 2 NaOH → Na₂CO₃ + 2 H₂O + Wärme.\nNa₂CO₃ + Ca(OH)₂ → CaCO₃ + 2 NaOH.' },
  { id: 'narkosegeraet-c19', front: 'Gefahr bei ausgetrocknetem Atemkalk?', back: 'Desfluran → Kohlenmonoxid.\nSevofluran → vermehrt Compound A.\nStarke Erwärmung.' },
  { id: 'narkosegeraet-c20', front: 'Spitzen- vs. Plateaudruck?', back: 'Spitze = PEEP + Vt/C + R · Flow.\nPlateau = PEEP + Vt/C (kein Flow).\nNur Spitze ↑ → Resistance; beide ↑ → Compliance ↓.' },
  { id: 'narkosegeraet-c21', front: 'Zeitkonstante der Exspiration?', back: 'τ = R · C.\n1τ: 63 %, 3τ: 95 %, 5τ: > 99 % ausgeatmet.\nTe < 3τ → Air Trapping, intrinsischer PEEP.' },
  { id: 'narkosegeraet-c22', front: 'Sauerstoffmangelsignal und Lachgassperre?', back: 'Akustischer Alarm bei fallendem O₂-Druck, vom O₂-Druck selbst gespeist.\nLachgassperre unterbricht N₂O bei O₂-Mangel.' },
  { id: 'narkosegeraet-c23', front: 'Hypoxieschutz?', back: 'Mechanische oder pneumatische Kopplung von N₂O- und O₂-Fluss, FiO₂ im Frischgas ≥ 0,25.\nVersagt bei drittem Gas oder Leck hinter dem Flowmeter → FiO₂-Messung bleibt nötig.' },
  {
    id: 'brody',
    front: 'Sauerstoffaufnahme nach Brody?',
    back: '10 · kg^0,75 in ml/min.\n75 kg: etwa 250 ml/min.\nDies ist die einzige Größe, die dem Kreissystem wirklich Volumen entzieht.',
  },
  {
    id: 'flussstufen',
    front: 'Stufen des Frischgasflusses?',
    back: 'Low-Flow etwa 1 l/min, Minimal-Flow etwa 0,5 l/min, darunter Metabolic Flow.\nRückatmung bei 1 l/min und 6 l/min Minutenvolumen: fünf Sechstel.',
  },
  {
    id: 'systemzeitkonstante',
    front: 'Zeitkonstante des Kreissystems?',
    back: 'Systemvolumen (6–8 l) geteilt durch Fluss minus Aufnahme.\n4 l/min: etwa 2 min. 1 l/min: etwa 10 min. 0,5 l/min: über 20 min.\nDrei Zeitkonstanten bis zur weitgehenden Änderung.',
  },
  {
    id: 'o2-im-frischgas',
    front: 'Sauerstoffanteil im Frischgas bei niedrigem Fluss?',
    back: 'Bei 1 l/min und 250 ml/min Aufnahme etwa 55 % für inspiratorisch 40 %.\nBei 0,5 l/min etwa 70 %.\nGrund: Die Aufnahme entzieht nur Sauerstoff, alles andere reichert sich an.',
  },
  {
    id: 'fremdgase',
    front: 'Was reichert sich bei langem niedrigem Fluss an?',
    back: 'Stickstoff, Argon und Methan aus dem Körper, Aceton bei entgleistem Diabetes.\nGelegentlich ist eine Spülung des Systems nötig.',
  },
  {
    id: 'lachgasflasche',
    front: 'Warum zeigt eine Lachgasflasche konstanten Druck?',
    back: 'Kritische Temperatur 36,5 °C: Lachgas liegt flüssig vor.\nManometerdruck = Dampfdruck, konstant bis die Flüssigkeit verbraucht ist.\nInhalt nur durch Wiegen bestimmbar.',
  },
  {
    id: 'farbkodierung',
    front: 'Farbkodierung der Flaschenschulter in Europa?',
    back: 'Sauerstoff weiß, Lachgas blau, Druckluft schwarz-weiß, Kohlendioxid grau, Helium braun, Stickstoff schwarz.\nIn den USA Sauerstoff grün: verbindlich ist die Beschriftung.',
  },
  {
    id: 'pin-index-grenzen',
    front: 'Grenzen von Pin-Index und NIST?',
    back: 'Sie scheitern an falsch befüllten Flaschen und an untergelegten Dichtringen.\nLetzte unabhängige Schicht ist die inspiratorische Sauerstoffmessung.',
  },
  {
    id: 'kalk-chemie',
    front: 'Chemie der CO₂-Absorption?',
    back: 'CO₂ + H₂O → Kohlensäure, neutralisiert vom Alkalihydroxid, Carbonat reagiert mit Ca(OH)₂ zu CaCO₃ und setzt Hydroxid frei.\nJe Mol CO₂ ein Mol Wasser, exotherm.\n1 kg bindet 120–150 l CO₂.',
  },
  {
    id: 'kalk-co',
    front: 'Wann entsteht Kohlenmonoxid im Absorber?',
    back: 'Ausgetrockneter Kalk mit starken Basen plus Anästhetikum mit CHF₂-Gruppe (Desfluran > Enfluran > Isofluran).\nTypisch beim ersten Patienten nach dem Wochenende.',
  },
  {
    id: 'kalk-schutz',
    front: 'Schutz vor Austrocknen des Atemkalks?',
    back: 'Frischgas abstellen, wenn das Gerät ruht.\nAbsorber wechseln, wenn er trocken gelaufen sein könnte.\nAbsorber ohne NaOH und KOH verwenden.',
  },
  {
    id: 'blasebalg',
    front: 'Aufsteigender gegen absteigenden Blasebalg?',
    back: 'Aufsteigend: füllt sich vom Patientengas, fällt bei Leckage sichtbar zusammen.\nAbsteigend: sinkt durch Eigengewicht, zieht Raumluft, verbirgt die Leckage.',
  },
  {
    id: 'antriebsarten',
    front: 'Kolben und Turbine gegen Blasebalg?',
    back: 'Kein Treibgasverbrauch, genauere Volumina, leiser.\nTurbine liefert hohe Flüsse für assistierte Modi.\nNachteil: Leckage nicht sichtbar.',
  },
  {
    id: 'kompressionsvolumen',
    front: 'Kompressionsvolumen?',
    back: 'Etwa 2–4 ml je cmH₂O; bei 25 cmH₂O also 50–100 ml.\nBeim Erwachsenen 10–20 % Verlust, beim Säugling ein Vielfaches des Hubvolumens.\nGeräte kompensieren über die Systemcompliance.',
  },
  {
    id: 'frischgasentkopplung',
    front: 'Frischgasentkopplung?',
    back: 'Ohne sie addiert sich das während der Inspiration einströmende Frischgas zum Hubvolumen (bei 6 l/min rund 140 ml je Hub).\nModerne Geräte leiten es in ein Reservoir oder regeln es aus.',
  },
  {
    id: 'check-reihenfolge',
    front: 'Reihenfolge des Gerätechecks?',
    back: '1. Notfallausrüstung, 2. Gasversorgung und Alarme, 3. Niederdrucksystem, 4. Verdampfer, 5. Atemsystem und Dichtigkeit, 6. Monitoring und Alarmgrenzen.',
  },
  {
    id: 'check-niederdruck',
    front: 'Warum eine eigene Prüfung des Niederdrucksystems?',
    back: 'Leckagen am Verdampfersockel oder an O-Ringen liegen stromaufwärts des Atemsystems.\nSie entgehen der Dichtigkeitsprüfung des Atemsystems.',
  },
]

export default cards

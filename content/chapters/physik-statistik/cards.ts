import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'statistik-c1',
    front: 'Skalenniveaus?',
    back: 'Nominal: Kategorien ohne Rangfolge.\nOrdinal: Rangfolge ohne gleiche Abstände.\nIntervall: gleiche Abstände, kein Nullpunkt.\nVerhältnis: mit absolutem Nullpunkt.',
  },
  {
    id: 'statistik-c2',
    front: 'Lagemaße bei Rechtsschiefe?',
    back: 'Modus < Median < Mittelwert.\nBeschreibung mit Median und Interquartilsabstand.',
  },
  {
    id: 'statistik-c3',
    front: 'Anteile der Normalverteilung?',
    back: '±1 SD ≈ 68 %.\n±1,96 SD = 95 %.\n±3 SD ≈ 99,7 %.',
  },
  {
    id: 'statistik-c4',
    front: 'SD vs. SEM?',
    back: 'SD: Streuung der Einzelwerte.\nSEM = SD / √n: Genauigkeit des Mittelwerts.\nVierfache Fallzahl halbiert den SEM.',
  },
  {
    id: 'statistik-c5',
    front: '95-%-Konfidenzintervall des Mittelwerts?',
    back: 'Mittelwert ± 1,96 · SEM.\nZeigt Größe und Präzision eines Effekts.',
  },
  {
    id: 'statistik-c6',
    front: 'Definition p-Wert?',
    back: 'Wahrscheinlichkeit eines mindestens so extremen Ergebnisses, wenn H₀ zutrifft.\nNicht die Wahrscheinlichkeit von H₀, kein Maß der Effektgröße.',
  },
  {
    id: 'statistik-c7',
    front: 'Fehler 1. und 2. Art?',
    back: '1. Art (α): falsch positiv, H₀ fälschlich verworfen.\n2. Art (β): falsch negativ, Effekt übersehen.',
  },
  {
    id: 'statistik-c8',
    front: 'Einflussgrößen der Teststärke?',
    back: 'Power = 1 − β.\nSteigt mit Effektgröße, Fallzahl, α.\nSinkt mit der Streuung.',
  },
  {
    id: 'statistik-c9',
    front: 'Bonferroni-Korrektur?',
    back: 'α geteilt durch die Zahl der Tests.\nBegrenzt falsch positive Befunde bei multiplen Vergleichen.',
  },
  {
    id: 'statistik-c10',
    front: 'Parametrische Tests und ihre nichtparametrischen Gegenstücke?',
    back: 't-Test ungepaart → Mann-Whitney-U.\nt-Test gepaart → Wilcoxon-Vorzeichen-Rang.\nANOVA → Kruskal-Wallis.\nANOVA mit Messwiederholung → Friedman.',
  },
  {
    id: 'statistik-c11',
    front: 'Tests für Häufigkeiten?',
    back: 'Chi²-Test.\nKleine erwartete Häufigkeiten: exakter Test nach Fisher.\nVerbunden: McNemar.',
  },
  {
    id: 'statistik-c12',
    front: 'Ereigniszeitanalyse?',
    back: 'Kaplan-Meier-Kurve, Vergleich mit dem Log-Rank-Test.',
  },
  {
    id: 'statistik-c13',
    front: 'Sensitivität und Spezifität?',
    back: 'Sensitivität = RP / (RP + FN).\nSpezifität = RN / (RN + FP).\nTesteigenschaften, prävalenzunabhängig.',
  },
  {
    id: 'statistik-c14',
    front: 'Prädiktive Werte?',
    back: 'PPV = RP / (RP + FP).\nNPV = RN / (RN + FN).\nAbhängig von der Prävalenz.',
  },
  {
    id: 'statistik-c15',
    front: 'Likelihood Ratios?',
    back: 'LR+ = Sens / (1 − Spez).\nLR− = (1 − Sens) / Spez.\nVortest-Odds · LR = Nachtest-Odds.',
  },
  {
    id: 'statistik-c16',
    front: 'ROC-Kurve und AUC?',
    back: 'Sensitivität gegen 1 − Spezifität für alle Grenzwerte.\nAUC 0,5 = Zufall, 1 = perfekt, > 0,8 gut.',
  },
  {
    id: 'statistik-c17',
    front: 'RR, ARR, RRR, NNT?',
    back: 'RR = Rate Therapie / Rate Kontrolle.\nARR = Rate Kontrolle − Rate Therapie.\nRRR = 1 − RR.\nNNT = 1 / ARR.',
  },
  {
    id: 'statistik-c18',
    front: 'Odds Ratio?',
    back: 'Quotient der Odds (Ereignisse / Nichtereignisse).\nMaß der Fall-Kontroll-Studie und logistischen Regression.\n≈ RR bei seltenen Ereignissen.',
  },
  {
    id: 'statistik-c19',
    front: 'Fall-Kontroll- vs. Kohortenstudie?',
    back: 'Fall-Kontroll: von der Erkrankung zurück zur Exposition; seltene Erkrankungen; OR.\nKohorte: von der Exposition zum Ereignis; Inzidenz, RR.',
  },
  {
    id: 'statistik-c20',
    front: 'Schutz vor Bias im RCT?',
    back: 'Randomisierung und verdeckte Zuteilung: Selektionsbias.\nVerblindung: Performance- und Detection-Bias.\nITT: Attrition-Bias.',
  },
  {
    id: 'statistik-c21',
    front: 'Intention-to-treat vs. Per-Protocol?',
    back: 'ITT: alle in zugeteilter Gruppe, erhält Randomisierung.\nPer-Protocol: nur protokollgerecht Behandelte, kann Effekt überschätzen.',
  },
  {
    id: 'statistik-c22',
    front: 'Forest-Plot?',
    back: 'Kästchen: Punktschätzer, Größe = Gewicht.\nLinie: 95-%-KI.\nRaute: gepoolter Effekt.\nLog-Skala, Linie bei 1 = kein Effekt.',
  },
  {
    id: 'statistik-c23',
    front: 'Heterogenität und Publikationsbias?',
    back: 'I² > 50 %: erhebliche Heterogenität, Random-Effects-Modell.\nFunnel-Plot-Asymmetrie: Publikationsbias.',
  },
  {
    id: 'statistik-c24',
    front: 'Korrelation vs. Bland-Altman?',
    back: 'Korrelation: Stärke des Zusammenhangs (r, r²).\nBland-Altman: Übereinstimmung zweier Messverfahren, Bias ± 1,96 SD.',
  },
]

export default cards

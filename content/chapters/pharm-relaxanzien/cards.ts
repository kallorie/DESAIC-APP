import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'nmb-reserve',
    front: 'Was besagt die Sicherheitsreserve der Endplatte für das Monitoring?',
    back: 'Die Einzelzuckung fällt erst ab etwa 75 % Rezeptorbesetzung und ist bei etwa 95 % erloschen.\nBeim Erwachen ist sie wieder voll, während noch rund 75 % besetzt sind.\nDeshalb schließt eine volle Zuckung keine Restblockade aus.',
  },
  {
    id: 'nmb-fade',
    front: 'Wodurch entsteht der Fade?',
    back: 'Durch Blockade präsynaptischer nikotinerger Rezeptoren, die die Nachlieferung von Acetylcholin steuern.\nBei schneller Reizfolge wird jede weitere Antwort kleiner.\nNur bei nichtdepolarisierender Blockade und beim Phase-II-Block.',
  },
  {
    id: 'nmb-ed95',
    front: 'Was ist die ED95, und wie wird daraus die Intubationsdosis?',
    back: 'ED95: Dosis, die die Einzelzuckung um 95 % senkt.\nIntubationsdosis: zwei- bis dreifache ED95.\nGrund: Stimmbänder und Zwerchfell sind weniger empfindlich als der Daumen.',
  },
  {
    id: 'nmb-dosis-wirkung',
    front: 'Wie wirkt eine Dosissteigerung auf Anschlag und Wirkdauer?',
    back: 'Anschlag wird kürzer, Wirkdauer länger.\nRocuronium 0,6 mg/kg: etwa 90 s Anschlag, 35 min Wirkung.\nRocuronium 1,2 mg/kg: etwa 60 s bis zu Intubationsbedingungen, aber über 60 min Wirkung.',
  },
  {
    id: 'nmb-sux-wirkung',
    front: 'Wie wirkt Succinylcholin, und wodurch endet die Wirkung?',
    back: 'Agonist am nikotinergen Rezeptor: Dauerdepolarisation der Endplatte, Faszikulationen, kein Fade.\nEnde der Wirkung durch Abfließen aus dem Spalt und Abbau durch die Plasmacholinesterase.\nDas Enzym kommt am Wirkort selbst nicht vor.',
  },
  {
    id: 'nmb-sux-dosis',
    front: 'Dosis, Anschlag und Wirkdauer von Succinylcholin?',
    back: '1,0 mg/kg nach tatsächlichem Körpergewicht.\nAnschlag etwa 45 s, Wirkdauer etwa 8 min.\nBei Kindern höherer Bedarf pro Kilogramm wegen größerem Verteilungsvolumen.',
  },
  {
    id: 'nmb-dibucain',
    front: 'Was misst die Dibucainzahl?',
    back: 'Die Beschaffenheit der Plasmacholinesterase, nicht ihre Menge.\nHomozygot typisch 70 bis 80, heterozygot 50 bis 60, homozygot atypisch 20 bis 30.\nHomozygot atypisch bei etwa 1 von 3000: Lähmung über Stunden.',
  },
  {
    id: 'nmb-sux-kalium',
    front: 'Wann ist Succinylcholin wegen Hyperkaliämie gefährlich?',
    back: 'Bei hochregulierten extrajunktionalen Rezeptoren, ab etwa 24 bis 48 h nach dem Ereignis, über Monate.\nQuerschnittlähmung, Schlaganfall, Verbrennung, lange Immobilisierung, kritische Erkrankung, Muskeldystrophie.\nAnstieg bis 5 bis 10 mmol/l möglich.',
  },
  {
    id: 'nmb-phase2',
    front: 'Was ist ein Phase-II-Block?',
    back: 'Übergang der depolarisierenden in eine nichtdepolarisierend wirkende Blockade.\nNach etwa 3 bis 5 mg/kg Succinylcholin insgesamt.\nZeichen: Fade und posttetanische Potenzierung, verzögerte Erholung.',
  },
  {
    id: 'nmb-klassen',
    front: 'Welche zwei chemischen Klassen der nichtdepolarisierenden Relaxanzien gibt es?',
    back: 'Aminosteroide: Rocuronium, Vecuronium, Pancuronium. Abbau hepatisch und renal, mit Sugammadex aufhebbar.\nBenzylisochinoline: Atracurium, Cisatracurium, Mivacurium. Hofmann-Elimination oder Plasmacholinesterase, kein Sugammadex.',
  },
  {
    id: 'nmb-hofmann',
    front: 'Was ist die Hofmann-Elimination?',
    back: 'Spontaner chemischer Zerfall bei Körpertemperatur und physiologischem pH, ohne Enzym und ohne Organ.\nBetrifft Atracurium und Cisatracurium.\nVerlangsamt bei Hypothermie und Azidose; Metabolit Laudanosin klinisch ohne Bedeutung.',
  },
  {
    id: 'nmb-rocuronium',
    front: 'Kenndaten von Rocuronium?',
    back: 'ED95 0,3 mg/kg, Intubationsdosis 0,6 mg/kg, Anschlag etwa 90 s, Wirkdauer etwa 35 min.\nFür die Blitzeinleitung 1,2 mg/kg, Intubationsbedingungen nach etwa 60 s.\nAusscheidung überwiegend biliär, zu etwa einem Drittel renal.',
  },
  {
    id: 'nmb-anschlag-regel',
    front: 'Warum schlägt Rocuronium schneller an als das stärkere Vecuronium?',
    back: 'Je schwächer die Substanz, desto mehr Moleküle werden gegeben.\nDer größere Konzentrationsgradient beschleunigt den Ausgleich zur Endplatte.\nPotenz und Anschlagzeit verhalten sich also gegenläufig.',
  },
  {
    id: 'nmb-messort',
    front: 'Wo wird gemessen, und warum nicht am Auge?',
    back: 'N. ulnaris mit Antwort des M. adductor pollicis.\nDer Daumen erholt sich später als Zwerchfell und Larynx: Ist er erholt, ist der Rest es auch.\nDer M. orbicularis oculi erholt sich früher und täuscht Erholung vor.',
  },
  {
    id: 'nmb-reihenfolge',
    front: 'In welcher Reihenfolge erholt sich die Blockade im Monitoring?',
    back: 'Post-Tetanic Count steigt, solange der TOF schweigt.\nDann T1, T2, T3, T4.\nErst danach steigt die TOF-Ratio. Vier Antworten bedeuten noch keine Erholung.',
  },
  {
    id: 'nmb-leitlinie',
    front: 'Was fordern die Leitlinien von ASA und ESAIC 2023?',
    back: 'Quantitatives Monitoring statt klinischer Beurteilung oder Tasten.\nMessung am M. adductor pollicis.\nVor der Extubation eine gemessene TOF-Ratio von mindestens 0,9.\nSugammadex vor Neostigmin bei tiefer, mäßiger und flacher Blockade mit Aminosteroiden.',
  },
  {
    id: 'nmb-tasten',
    front: 'Ab welcher TOF-Ratio ist ein Fade von Hand tastbar?',
    back: 'Erst unter etwa 0,4.\nDer klinisch bedeutsame Bereich zwischen 0,4 und 0,9 bleibt der Hand verborgen.\nDeshalb ist eine qualitative Beurteilung zum Ausschluss der Restblockade ungeeignet.',
  },
  {
    id: 'nmb-neostigmin',
    front: 'Wie wirkt Neostigmin, und wo liegen seine Grenzen?',
    back: 'Hemmt die Acetylcholinesterase, erhöht das Angebot an Acetylcholin, verschiebt das Gleichgewicht am Rezeptor.\nObergrenze bei etwa 50 bis 70 µg/kg, da die Esterase dann vollständig gehemmt ist.\nErst ab zwei TOF-Antworten wirksam; immer mit Atropin oder Glycopyrronium.',
  },
  {
    id: 'nmb-sugammadex-prinzip',
    front: 'Wie wirkt Sugammadex?',
    back: 'Modifiziertes γ-Cyclodextrin, umhüllt Rocuronium und Vecuronium im Plasma zu einem stummen Komplex.\nDas Relaxans strömt aus dem Gewebe nach und wird ebenfalls gebunden.\nRenale Ausscheidung des Komplexes; wirkungslos bei Benzylisochinolinen.',
  },
  {
    id: 'nmb-sugammadex-dosis',
    front: 'Die drei Dosierungen von Sugammadex?',
    back: '2 mg/kg ab TOF-Count 2 bis zu einer Ratio unter 0,9.\n4 mg/kg ab einer Post-Tetanic Count von 1 bis 2.\n16 mg/kg zur sofortigen Aufhebung nach 1,2 mg/kg Rocuronium.\nDosierung nach tatsächlichem Körpergewicht.',
  },
  {
    id: 'nmb-sugammadex-nebenwirkung',
    front: 'Unerwünschte Wirkungen und Grenzen von Sugammadex?',
    back: 'Anaphylaxie, selten und dosisabhängig; Bradykardie bis zur Asystolie.\nBindung hormoneller Kontrazeptiva: eine Dosis entspricht einer vergessenen Pille.\nUnwirksam bei Atracurium, Cisatracurium, Mivacurium.\nVorsicht bei schwerer Niereninsuffizienz.',
  },
  {
    id: 'nmb-rekurarisierung',
    front: 'Was ist eine Rekurarisierung, und wie entsteht sie?',
    back: 'Wiederauftreten der Blockade nach scheinbarer Erholung.\nUrsachen: zu niedrige Dosis Sugammadex, Antagonisierung im zu tiefen Block, Nachströmen aus dem Gewebe.\nSchutz: Messung auch nach der Antagonisierung, nicht nur davor.',
  },
  {
    id: 'nmb-gewicht',
    front: 'Nach welchem Gewicht wird beim Adipösen dosiert?',
    back: 'Nichtdepolarisierende Relaxanzien nach Idealgewicht, da hydrophil und nicht im Fett verteilt.\nSuccinylcholin nach tatsächlichem Gewicht.\nSugammadex nach tatsächlichem Gewicht, da die ganze Menge gebunden werden muss.',
  },
  {
    id: 'nmb-myasthenie',
    front: 'Wie verhalten sich Relaxanzien bei Myasthenia gravis?',
    back: 'Nichtdepolarisierende Substanzen: stark verstärkt und verlängert wirksam, Dosis auf einen Bruchteil reduzieren.\nSuccinylcholin: abgeschwächt, da weniger Rezeptoren vorhanden sind.\nSugammadex erlaubt eine vollständige Aufhebung statt unberechenbarer spontaner Erholung.',
  },
  {
    id: 'nmb-verlaengerung',
    front: 'Was verlängert eine nichtdepolarisierende Blockade?',
    back: 'Magnesium und Aminoglykoside über präsynaptische Hemmung.\nHypothermie und respiratorische Azidose.\nNieren- oder Leberversagen je nach Substanz; Cisatracurium bleibt davon unberührt.',
  },
  {
    id: 'nmb-restblock-zahlen',
    front: 'Wie häufig ist eine Restblockade im Aufwachraum?',
    back: 'In einer prospektiven Kohorte von 216 Patienten gesamt 21,8 %.\nOhne quantitatives Monitoring 27,5 %, mit 11,5 %.\nNach Neostigmin 25,9 %, nach Sugammadex 4,8 %.',
  },
  {
    id: 'nmb-restblock-folgen',
    front: 'Welche Folgen hat eine TOF-Ratio unter 0,9?',
    back: 'Abgeschwächte Schluck- und Schutzreflexe mit Aspirationsgefahr.\nGedämpfte hypoxische Atemantwort über die Glomera carotica.\nObstruktion der oberen Atemwege, Atelektasen, Pneumonie.\nSubjektive Schwäche und Doppelbilder beim wachen Patienten.',
  },
  {
    id: 'nmb-anschlag-potenz',
    front: 'Warum schlagen schwächere Relaxanzien schneller an?',
    back: 'Der Anschlag ist pharmakokinetisch begrenzt: Diffusion in den synaptischen Spalt.\nNiedrige Wirkstärke bedeutet mehr Moleküle je Dosis und einen steileren Gradienten.\nRocuronium ist rund sechsmal schwächer als Vecuronium und deshalb schneller, Cisatracurium als starke Substanz besonders langsam.\nDieselbe Logik gilt für die Dosis: 0,6 mg/kg Rocuronium 90 bis 120 s, 1,2 mg/kg rund 60 s, dafür gut eine Stunde Wirkdauer.',
  },
  {
    id: 'nmb-priming',
    front: 'Priming und Präkurarisierung: was bringen sie, was kosten sie?',
    back: 'Priming: ein Zehntel der Dosis drei Minuten vorweg, Gewinn 30 bis 60 Sekunden.\nPräkurarisierung: kleine nichtdepolarisierende Dosis gegen Faszikulationen, wirkt unvollständig und erhöht den Succinylcholinbedarf um etwa 50 Prozent.\nBeide belasten den wachen Patienten: Doppelbilder, Schluckstörung, Luftnot.\nBei Myasthenie oder Muskelschwäche gefährdet schon die Vordosis den Atemweg.',
  },
  {
    id: 'nmb-zentrale-muskeln',
    front: 'Wie verhalten sich Zwerchfell und Larynx gegenüber dem Daumen?',
    back: 'Etwa anderthalbfach resistenter, also höherer Dosisbedarf.\nBesser durchblutet: ein bis zwei Minuten früher blockiert.\nAuch früher wieder erholt.\nEine tiefe Blockade am Daumen bedeutet nicht dasselbe am Zwerchfell.',
  },
  {
    id: 'nmb-rsi-heute',
    front: 'Wie wird heute ohne Succinylcholin blitzeingeleitet?',
    back: 'Rocuronium 1,2 mg/kg, also das Vierfache der ED95.\nIntubationsbedingungen nach rund 60 Sekunden, Succinylcholin nicht unterlegen.\nPreis: Wirkdauer gut eine Stunde.\nAusweg: Sugammadex 16 mg/kg hebt auch die frische Dosis in Minuten auf.',
  },
  {
    id: 'nmb-plazenta',
    front: 'Warum erreichen Relaxanzien das Kind nicht?',
    back: 'Alle sind quartäre Ammoniumverbindungen, bei jedem pH geladen.\nGeringe Lipidlöslichkeit, kaum Plazentapassage; Nabelschnur-Mutter-Quotient etwa 0,1 bis 0,2.\nEin schlaffes Neugeborenes hat andere Ursachen: Hypnotika, Opioide, Asphyxie.\nAus demselben Grund keine Stillpause: kaum Übertritt in die Milch, oral nicht resorbiert.',
  },
  {
    id: 'nmb-cholinesterase-schwangerschaft',
    front: 'Was macht die Plasmacholinesterase in der Schwangerschaft?',
    back: 'Aktivität fällt ab dem ersten Trimenon um etwa 25 Prozent.\nBleibt bis in die erste Woche nach der Geburt vermindert.\nWegen großer Enzymreserve verlängert sich Succinylcholin nur um 1 bis 2 Minuten.\nRelevant wird es erst zusammen mit einem genetischen Mangel.',
  },
  {
    id: 'nmb-magnesium',
    front: 'Was bewirkt Magnesium bei der Relaxierung?',
    back: 'Hemmt den präsynaptischen Kalziumeinstrom und senkt die Endplattenempfindlichkeit.\nNichtdepolarisierende Blockade erheblich verstärkt, Erholung verzögert.\nDosis um ein Viertel bis die Hälfte reduzieren, Nachdosierung nur nach Relaxometrie.\nSuccinylcholindosis bleibt unverändert.',
  },
  {
    id: 'nmb-geburtshilfe-antagonist',
    front: 'Womit wird in der Geburtshilfe antagonisiert?',
    back: 'Neostigmin mit Glykopyrronium bleibt Standard: beide kaum plazentagängig.\nAtropin passiert die Plazenta und macht fetale Tachykardie.\nSugammadex wenig untersucht, bindet Progesteron; im Notfall dennoch vertretbar.\nStets über die eingeschränkte Wirkung hormoneller Kontrazeptiva aufklären.',
  },
]

export default cards

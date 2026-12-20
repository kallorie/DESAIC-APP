import type { Flashcard } from '../../../src/content/types'

const cards: Flashcard[] = [
  {
    id: 'rezeptoruebersicht',
    front: 'Adrenozeptoren: G-Protein, Second Messenger, Wirkung?',
    back: 'α₁ – Gq – IP₃/DAG, Kalzium ↑ – Vasokonstriktion.\nα₂ – Gi – cAMP ↓ – präsynaptische Hemmung, Sedierung.\nβ₁ – Gs – cAMP ↑ – Inotropie, Chronotropie, Dromotropie, Renin.\nβ₂ – Gs – cAMP ↑ – Bronchodilatation, Vasodilatation, Kaliumaufnahme.\nM₂ – Gi – HF ↓, AV-Überleitung ↓.',
  },
  {
    id: 'camp-gegensatz',
    front: 'Warum wirkt cAMP am Herzen und am Gefäß gegensätzlich?',
    back: 'In der Herzmuskelzelle steigert cAMP über die Proteinkinase A den Kalziumeinstrom: mehr Kraft.\nIn der glatten Muskelzelle hemmt es die Myosin-Leichtketten-Kinase: Erschlaffung.',
  },
  {
    id: 'alpha2-auto',
    front: 'Welche Rolle hat der präsynaptische α₂-Rezeptor?',
    back: 'Autorezeptor: Seine Aktivierung hemmt die weitere Noradrenalinfreisetzung.\nDarauf beruht die sympathikolytische Wirkung von Clonidin und Dexmedetomidin.',
  },
  {
    id: 'noradrenalin',
    front: 'Noradrenalin: Profil, Dosis, Hämodynamik?',
    back: 'α₁ ≫ β₁, 0,01–1 µg/kg/min.\nSVR ↑↑, MAP ↑↑, HZV gleich oder leicht ↑, HF gleich oder baroreflektorisch ↓.\nMittel der Wahl zum Halten des Perfusionsdrucks im septischen Schock.',
  },
  {
    id: 'adrenalin-dosis',
    front: 'Wie ändert sich die Adrenalinwirkung mit der Dosis?',
    back: 'Niedrig: β-Wirkung überwiegt, HZV ↑, SVR ↓.\nHoch: α-Wirkung überwiegt, SVR ↑↑ bei weiter erhöhtem HZV.\nGrund: β-Rezeptoren sprechen bei niedrigerer Konzentration an.',
  },
  {
    id: 'dobutamin',
    front: 'Dobutamin: Profil und typische Wirkung?',
    back: 'β₁ ≫ β₂ > α₁, 2–20 µg/kg/min.\nHZV ↑↑, SVR ↓, HF ↑.\nDosislimitierend sind Tachykardie und Arrhythmien.',
  },
  {
    id: 'dopamin',
    front: 'Dopamin: Dosisabhängigkeit und Bewertung der Nierendosis?',
    back: 'Niedrig dopaminerg (DA₁), mittel β₁, hoch α₁.\nDie „Nierendosis“ steigert Diurese und Nierendurchblutung, verhindert aber keine Nierenschädigung und gilt als verlassen.',
  },
  {
    id: 'phenylephrin',
    front: 'Phenylephrin: Wirkung und typische Begleiterscheinung?',
    back: 'Reiner α₁-Agonist: SVR ↑↑, MAP ↑, HZV gleich oder ↓.\nBaroreflektorische Bradykardie, durch Atropin aufhebbar.\nMittel der Wahl beim Blutdruckabfall nach Spinalanästhesie zur Sectio.',
  },
  {
    id: 'katecholamin-abbau',
    front: 'Warum müssen Katecholamine kontinuierlich infundiert werden?',
    back: 'Abbau über Monoaminoxidase und Catechol-O-Methyltransferase, Halbwertszeit wenige Minuten.\nDeshalb auch oral unwirksam.',
  },
  {
    id: 'direkt-indirekt',
    front: 'Direkte oder indirekte Sympathomimetika: Unterschied und Folge?',
    back: 'Direkt (Phenylephrin, Noradrenalin): wirken am Rezeptor, unabhängig von den Speichern.\nIndirekt (Ephedrin, gemischt): setzen Noradrenalin frei; bei leeren Speichern Tachyphylaxie oder Wirkungslosigkeit.',
  },
  {
    id: 'vasopressin',
    front: 'Warum wirkt Vasopressin bei katecholaminrefraktärer Vasoplegie?',
    back: 'Es wirkt über den V₁-Rezeptor (Gq) unabhängig vom Adrenozeptor.\nAzidose und Rezeptordesensibilisierung mindern die Wirkung nicht; es erlaubt, die Noradrenalindosis zu begrenzen.',
  },
  {
    id: 'methylenblau',
    front: 'Wann und wie wirkt Methylenblau?',
    back: 'Hemmt die lösliche Guanylatzyklase und damit den NO-cGMP-Weg.\nEingesetzt bei Vasoplegie nach kardiopulmonalem Bypass.',
  },
  {
    id: 'extravasat',
    front: 'Was tun beim Noradrenalin-Extravasat?',
    back: 'Lokale α₁-vermittelte Ischämie mit Nekrosegefahr.\nInfiltration mit Phentolamin, alternativ Nitroglycerinsalbe; Infusion über einen anderen Zugang fortsetzen.',
  },
  {
    id: 'inodilatator',
    front: 'Was kennzeichnet einen Inodilatator?',
    back: 'Er steigert die Kontraktilität und senkt zugleich den Gefäßwiderstand.\nDas Herzzeitvolumen steigt, der Mitteldruck oft nicht; meist ist ein Vasopressor zu kombinieren.',
  },
  {
    id: 'milrinon',
    front: 'Milrinon: Mechanismus und Vorteil?',
    back: 'Hemmt die Phosphodiesterase 3, cAMP steigt distal des Rezeptors.\nWirkt deshalb unter Betablockade und bei Rezeptordesensibilisierung; Halbwertszeit Stunden, Dosisanpassung bei Niereninsuffizienz.',
  },
  {
    id: 'levosimendan',
    front: 'Levosimendan: Mechanismus und Besonderheit?',
    back: 'Sensibilisiert Troponin C für vorhandenes Kalzium und öffnet ATP-sensitive Kaliumkanäle.\nKein Anstieg des Sauerstoffverbrauchs, Relaxation bleibt erhalten; aktiver Metabolit wirkt über Tage, ausgeprägte Vasodilatation.',
  },
  {
    id: 'digitalis',
    front: 'Digoxin: Mechanismus, Wirkung, Intoxikationszeichen?',
    back: 'Hemmung der Na⁺/K⁺-ATPase, intrazelluläres Natrium ↑, über den Na⁺/Ca²⁺-Austauscher Kalzium ↑.\nPositiv inotrop, negativ dromotrop.\nIntoxikation: Übelkeit, Farbsehstörungen, jede Arrhythmie, typisch atriale Tachykardie mit Block; Hypokaliämie verstärkt.',
  },
  {
    id: 'substanzwahl',
    front: 'Welche Substanz bei welcher hämodynamischen Störung?',
    back: 'Vasodilatation bei gutem Herzen: Phenylephrin oder Noradrenalin.\nHypotonie mit Bradykardie: Ephedrin.\nSeptischer Schock: Noradrenalin, bei Bedarf plus Vasopressin.\nKardiogener Schock: Dobutamin, Adrenalin, ggf. Milrinon.\nAnaphylaxie: Adrenalin.',
  },
  {
    id: 'anaphylaxie',
    front: 'Warum ist Adrenalin bei Anaphylaxie unersetzlich?',
    back: 'Es wirkt gleichzeitig vasokonstriktiv (α₁), bronchodilatatorisch (β₂), positiv inotrop (β₁) und hemmt die Mediatorfreisetzung aus Mastzellen.\nUnter Betablockade kann Glukagon nötig werden.',
  },
  {
    id: 'betablocker-nutzen',
    front: 'Wodurch nützt ein Betablocker bei koronarer Herzkrankheit?',
    back: 'Weniger Frequenz, Kontraktilität und Wandspannung senken den Sauerstoffverbrauch.\nEntscheidend ist zusätzlich die verlängerte Diastole, in der die linksventrikuläre Koronarperfusion stattfindet.',
  },
  {
    id: 'esmolol',
    front: 'Esmolol und Landiolol: warum perioperativ bevorzugt?',
    back: 'Esterspaltung durch Erythrozytenesterasen, Halbwertszeit 9 bzw. 4 Minuten.\nDadurch gut titrierbar; Landiolol ist hochselektiv und wirkt kaum negativ inotrop.',
  },
  {
    id: 'kardioselektivitaet',
    front: 'Was bedeutet Kardioselektivität bei Betablockern?',
    back: 'Bevorzugte Blockade von β₁ gegenüber β₂.\nSie ist relativ und nimmt mit steigender Dosis ab: Beim Asthmatiker ist auch ein β₁-selektiver Blocker in hoher Dosis nicht sicher.',
  },
  {
    id: 'poise',
    front: 'Was folgt aus der POISE-Studie für die perioperative Betablockade?',
    back: 'Neu und hoch dosiert am Operationstag begonnen: weniger Infarkte, aber mehr Schlaganfälle, mehr Hypotension, höhere Sterblichkeit.\nDaraus folgt: bestehende Therapie fortführen, nicht kurzfristig neu beginnen.',
  },
  {
    id: 'betablocker-intox',
    front: 'Therapie der Betablockerintoxikation?',
    back: 'Glukagon aktiviert die Adenylatzyklase über einen eigenen Rezeptor und umgeht die Blockade.\nWeiter: hoch dosiertes Insulin mit Glukose, Kalzium, Katecholamine in hoher Dosis, Schrittmacher.',
  },
  {
    id: 'vaughan-williams',
    front: 'Vaughan-Williams-Klassen und EKG-Folgen?',
    back: 'I Natriumkanal: Ia QRS ↑ und QT ↑, Ib QT ↓, Ic QRS ↑↑.\nII Betablocker: PQ ↑, HF ↓.\nIII Kaliumkanal: QT ↑↑.\nIV Kalziumkanal: PQ ↑, HF ↓.',
  },
  {
    id: 'amiodaron',
    front: 'Amiodaron: Wirkprofil und Nebenwirkungen?',
    back: 'Wirkt auf alle vier Klassenmechanismen, bei struktureller Herzerkrankung sicher.\nAkut Hypotension bei schneller Injektion.\nLangfristig Schilddrüsenstörungen, Lungenfibrose, Hornhauteinlagerungen, Lebertoxizität, Photosensibilisierung; Halbwertszeit Wochen.',
  },
  {
    id: 'adenosin',
    front: 'Adenosin: Mechanismus und Anwendung?',
    back: 'A₁-Rezeptoren hyperpolarisieren die Zellen des AV-Knotens und unterbrechen kreisende Erregungen.\nWirkdauer Sekunden, deshalb schnelle Injektion mit Nachspülung; beendet AV-Knoten-Reentrytachykardien.',
  },
  {
    id: 'torsade',
    front: 'Torsade de pointes: Auslöser und Therapie?',
    back: 'Verlängerte QT-Zeit, verstärkt durch Hypokaliämie, Hypomagnesiämie, Bradykardie und QT-verlängernde Substanzen.\nTherapie: Magnesium, Elektrolyte ausgleichen, auslösende Substanz absetzen, ggf. Frequenz anheben.',
  },
  {
    id: 'cast',
    front: 'Warum sind Klasse-Ic-Antiarrhythmika bei struktureller Herzerkrankung kontraindiziert?',
    back: 'Die starke Natriumkanalblockade verlangsamt die Leitung in geschädigtem Gewebe und begünstigt Reentry.\nDie CAST-Studie zeigte eine erhöhte Sterblichkeit nach Myokardinfarkt.',
  },
  {
    id: 'no-cgmp',
    front: 'Wie wirkt der NO-cGMP-Weg?',
    back: 'NO aktiviert die lösliche Guanylatzyklase, cGMP steigt, das zytosolische Kalzium fällt und die Myosin-Leichtketten-Phosphatase wird aktiviert: Vasodilatation.\nAngriffspunkte: NO-Donatoren, Guanylatzyklase, PDE-5.',
  },
  {
    id: 'ntg-snp',
    front: 'Glyceroltrinitrat oder Nitroprussid: Unterschied?',
    back: 'Nitroglycerin: überwiegend venös, Vorlastsenkung, Toleranz innerhalb von Stunden, Kopfschmerz.\nNitroprussid: arteriell und venös, Wirkung in Sekunden, invasive Druckmessung nötig, Zyanidfreisetzung.',
  },
  {
    id: 'zyanid',
    front: 'Zyanidtoxizität unter Nitroprussid: Hinweise und Therapie?',
    back: 'Metabolische Azidose, hohe gemischtvenöse Sättigung, Tachyphylaxie der Blutdruckwirkung, Verwirrtheit.\nTherapie: Nitroprussid stoppen, Hydroxocobalamin oder Natriumthiosulfat; Dauerdosis auf etwa 2 µg/kg/min begrenzen.',
  },
  {
    id: 'nitrat-pde5',
    front: 'Warum dürfen Nitrate und PDE-5-Hemmer nicht kombiniert werden?',
    back: 'Beide verstärken den cGMP-Weg; die Kombination führt zu schwerer, therapierefraktärer Hypotension.\nAbstand 24 h für Sildenafil, 48 h für Tadalafil.',
  },
  {
    id: 'vorlast-nachlast',
    front: 'Was unterscheidet Vorlast- und Nachlastsenkung klinisch?',
    back: 'Vorlastsenkung: Füllungsdruck und Ventrikelradius fallen, Wandspannung und Sauerstoffverbrauch sinken; das Schlagvolumen kann fallen.\nNachlastsenkung: Widerstand fällt, Schlagvolumen steigt, Mitteldruck und ggf. Koronarperfusion fallen.',
  },
  {
    id: 'wandspannung',
    front: 'Wovon hängt der myokardiale Sauerstoffverbrauch ab?',
    back: 'Von Wandspannung, Kontraktilität und Herzfrequenz.\nWandspannung nach Laplace = Druck · Radius / (2 · Wanddicke).\nDie Reflextachykardie hebt den Spareffekt einer Vasodilatation wieder auf.',
  },
  {
    id: 'aortenstenose',
    front: 'Hämodynamische Ziele bei hochgradiger Aortenstenose?',
    back: 'Perfusionsdruck halten (reiner Vasopressor), ausreichende Vorlast, Sinusrhythmus erhalten wegen des Vorhofbeitrags, Tachykardie vermeiden.\nNachlastsenkung ist gefährlich, da der Auswurf durch die Klappe begrenzt ist.',
  },
  {
    id: 'hocm',
    front: 'Was verschlechtert die Obstruktion bei hypertropher obstruktiver Kardiomyopathie?',
    back: 'Nachlastsenkung, Hypovolämie, Tachykardie und Inotropika.\nTherapie: Volumen, Phenylephrin, Betablocker; keine Katecholamine.',
  },
  {
    id: 'hk-ino',
    front: 'Inhalatives Stickstoffmonoxid?',
    back: '5–40 ppm, wirkt nur in belüfteten Abschnitten, wird vom Hämoglobin sofort gebunden: senkt den pulmonalen Widerstand, nicht den systemischen, und verkleinert den Shunt.\nÜberwachen: Methämoglobin und NO₂. Nie abrupt absetzen (Rebound).',
  },
  {
    id: 'hk-inhalativ-systemisch',
    front: 'Inhalativ oder systemisch bei pulmonaler Hypertonie?',
    back: 'Inhalativ (NO, Iloprost): selektiv auf belüftete Abschnitte, Shunt kleiner, Blutdruck bleibt.\nSystemisch (Epoprostenol, Sildenafil, Milrinon): wirkt überall, Shunt größer, Blutdruck fällt – für die Dauertherapie, selten in der akuten Krise.',
  },
  {
    id: 'hk-rechtsherz',
    front: 'Akutes Rechtsherzversagen: Reihenfolge?',
    back: '1. Auslöser beheben: Hypoxie, Hyperkapnie, Azidose, Schmerz, hoher PEEP.\n2. Systemischen Druck anheben (Noradrenalin, Vasopressin) für die rechte Koronarperfusion.\n3. Pulmonalen Widerstand senken, bevorzugt inhalativ.\n4. Kontraktilität stützen, Volumen zurückhaltend, Sinusrhythmus erhalten.',
  },
  {
    id: 'hk-rate-formel',
    front: 'Von der Dosis zur Laufrate?',
    back: 'Rate (ml/h) = Dosis × Gewicht × 60 / Konzentration (µg/ml).\nBeispiel: 0,1 µg/kg/min bei 80 kg aus 5 mg/50 ml (100 µg/ml) = 4,8 ml/h.',
  },
  {
    id: 'hk-verduennungen',
    front: 'Übliche Verdünnungen?',
    back: 'Noradrenalin und Adrenalin 5 mg/50 ml = 100 µg/ml.\nDobutamin und Dopamin 250 mg/50 ml = 5000 µg/ml.\nNitroglycerin 50 mg/50 ml = 1000 µg/ml, gewichtsunabhängig in µg/min.',
  },
  {
    id: 'hk-totraum',
    front: 'Totraum der Katecholaminleitung?',
    back: 'Bei 2 ml/h braucht 1 ml Totraum 30 min. Folgen: eigener kurzer Schenkel nah am Patienten, keine Mitinfusion mit wechselnder Rate, nie spülen (Bolus), Spritzenwechsel überlappend unter arterieller Druckmessung.',
  },
]

export default cards

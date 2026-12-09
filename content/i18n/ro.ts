import type { LocaleContent } from "./types";

const ro: LocaleContent = {
  lang: "ro",
  nativeName: "Română",
  dir: "ltr",
  ogLocale: "ro_RO",
  ui: {
    skipToContent: "Salt la conținut",
    navGuide: "Ghid DPSI",
    navGlossary: "Glosar juridic",
    languageLabel: "Limbă",
    otherPageLabel: "Ghiduri în limba ta",
    footerDisclaimer:
      "Material de studiu independent. Nu este afiliat și nu este susținut de Chartered Institute of Linguists (CIOL).",
    englishSite: "Site în engleză",
    glossaryTableNote:
      "La examen și în instanță se folosește termenul englezesc, așa că învață-l exact cum se scrie.",
    colEnglish: "Engleză",
    colTerm: "În română",
    colNote: "Notă de utilizare",
    ctaButton: "Descarcă din App Store",
    updated: "Actualizat",
  },
  guide: {
    title: "Examenul DPSI Law pentru români: ghid de pregătire în UK",
    description:
      "Cum arată examenul DPSI Law (CIOL, nivel 6): cele cinci unități, instanțele din UK, secția de poliție, greșelile frecvente și un program zilnic de studiu.",
    h1: "DPSI Law: ghid de pregătire pentru interpreții de limba română",
    standfirst:
      "Cum este construit examenul, ce diferențe există între instanțele din Anglia și Țara Galilor și ce poți face în fiecare zi înainte de sesiune.",
    sections: [
      {
        id: "scene",
        heading: "Ce găsești aici: examenul, instanțele, poliția și un program zilnic",
        paragraphs: [
          "Joc de rol pe apel video. Interlocutorul, care face pe polițistul sau pe solicitor, spune o frază în care apare „remand” sau „bail”. Nu ai timp de pregătire, iar microfonul înregistrează.",
          "În secunda aceea te blochezi. Cuvântul românesc cel mai apropiat există, dar nu acoperă exact conceptul britanic. „Cauțiune” sugerează bani, deși bail nu înseamnă neapărat bani. „Arest” sună ca o hotărâre a instanței, deși în UK poliția poate aresta singură. Ezitarea vine de aici, nu din engleza ta.",
          "Ghidul acesta explică examenul în termeni simpli, apoi cele două niveluri de instanță, secția de poliție și greșelile care costă puncte. La final găsești un program zilnic de 30-40 de minute. Termenii concreți îi găsești în [[glosarul juridic]], cu englezescul lângă explicația în română.",
        ],
      },
      {
        id: "what-it-is",
        heading: "Ce este DPSI și cum se susține",
        paragraphs: [
          "DPSI este Diploma în Interpretare pentru Servicii Publice, nivel 6 (Level 6 Diploma in Public Service Interpreting). O acordă CIOL Qualifications, organismul de certificare al Chartered Institute of Linguists (CIOL). Există două trasee, Law (drept) sau Health (sănătate), pe care le alegi la înscriere. Ghidul acesta vorbește despre Law.",
          "Examenul se dă online, de acasă, prin Virtual Centre al CIOL. Ai camera web pornită, ți se verifică actul de identitate, iar sesiunea este înregistrată video.",
          "Sunt cinci unități și trebuie să le treci pe toate, în orice ordine, în maximum trei ani. Anul primei unități trecute se numără ca anul unu. Fiecare unitate trecută primește calificativul Pass, Merit sau Distinction.",
          "În sesiunea din noiembrie 2026, limba română a fost pe lista pentru Law. CIOL își rezervă însă dreptul să nu organizeze examen într-o anumită limbă, deci verifică în fiecare an. Nu există rate de promovare publicate și nici un punctaj minim comunicat, așa că orice cifră întâlnită pe forumuri este neconfirmată.",
        ],
      },
      {
        id: "five-units",
        heading: "Cele cinci unități, pe scurt",
        paragraphs: [
          "Unitățile 01, 02 și 03 sunt orale, 04 și 05 sunt scrise.",
        ],
        list: [
          "Unitatea 01, interpretare consecutivă și simultană. Oral, pe Microsoft Teams, cu un interlocutor real. Partea A: joc de rol consecutiv, cam 20 de minute, între un vorbitor de engleză și un vorbitor de română (interlocutorul joacă ambele roluri). Partea B: simultană, cam 10 minute, două înregistrări, una spre engleză și una dinspre engleză. Nu poți cere încetinire sau repetare, iar șușotitul (whispering) nu este necesar. Temele jocului de rol le afli de obicei cu doar două-trei săptămâni înainte, iar în ziua examenului nu ai timp de pregătire.",
          "Unitatea 02, traducere la vedere în engleză (sight translation). Oral, cu înregistrare.",
          "Unitatea 03, traducere la vedere din engleză în română. În modelul publicat de CIOL: 5 minute să citești textul, fără notițe, apoi cel mult 5 minute să-l spui cu voce tare, înregistrat. Textul din model a fost o declarație de martor. Spun „în modelul publicat” pentru că formatul real poate diferi, deci verifică la CIOL.",
          "Unitatea 04, traducere scrisă în engleză. Nivel 5, text semiformal.",
          "Unitatea 05, traducere scrisă din engleză în română. Nivel 5. Modelul de lucrare permite 1 oră și 10 minute și folosește ca text observațiile de condamnare ale unui judecător (sentencing remarks).",
        ],
        after:
          "La unitățile scrise poți folosi dicționare pe hârtie, glosare și propriul tău caiet de termeni, tipărit. Nu sunt permise dicționarele electronice, aparatele care stochează informații sau se conectează la internet și nici notițele de la un curs. Corectorul ortografic și instrumentele de traducere trebuie oprite. Fiecare unitate se notează după trei criterii: acuratețe și completitudine, execuție (la Unitatea 01: trecerea dintr-o limbă în alta, tonul, imparțialitatea, intervenția doar când e nevoie) și vocabular, gramatică, pronunție.",
      },
      {
        id: "courts",
        heading: "Magistrates' Court și Crown Court: ce se judecă unde",
        paragraphs: [
          "Orice cauză penală începe la Magistrates' Court, iar cele mai multe se încheie acolo. Completul are de obicei trei magistrați voluntari (lay magistrates), oameni fără pregătire juridică, sfătuiți de un legal adviser, sau un judecător de district (district judge) care judecă singur. Nu există juriu. Aici se judecă infracțiunile minore (summary offences) și infracțiunile mixte (either-way offences) rămase la această instanță. Cazurile grave pot fi trimise mai departe la Crown Court.",
          "Crown Court are un judecător și un juriu de doisprezece persoane. Aici ajung infracțiunile grave (indictable offences) și infracțiunile mixte trimise de Magistrates' Court sau pentru care inculpatul a ales judecata cu juriu. Tot aici se pronunță pedepsele în cazurile grave și se judecă apelurile împotriva hotărârilor de la Magistrates' Court.",
          "Pe scurt: summary înseamnă minor, doar la Magistrates' Court. Either-way poate merge la oricare dintre cele două. Indictable înseamnă grav, la Crown Court. Nu căuta echivalent românesc pentru numele instanțelor și nu face calc după structura noastră judiciară. Explică conceptul și păstrează termenul englezesc.",
          "Capcana cea mai des întâlnită: „remand”, „bail” și „adjournment” nu se traduc cu cel mai apropiat cuvânt de zi cu zi. Iar bail nu este parole. Bail este eliberarea în așteptarea procesului, parole este eliberarea înainte de sfârșitul pedepsei. Raportul examinatorilor numește chiar bail contra parole ca încurcătură tipică.",
          "Dacă dai peste un termen pe care nu-l poți reda la examen, ai două variante bune: parafrazezi corect sau păstrezi termenul englezesc recunoscut, cu o explicație scurtă. Nu inventa un cuvânt românesc.",
        ],
      },
      {
        id: "police-station",
        heading: "La secția de poliție: arestarea, avocatul și avertismentul PACE",
        paragraphs: [
          "După arestare, persoana este dusă în fața custody sergeant, polițistul care răspunde de persoanele reținute. Ea are dreptul la un solicitor. Dacă nu are unul, poate cere un duty solicitor, adică avocatul de serviciu, gratuit. Interogatoriul se face „under caution”, adică după avertismentul legal.",
          "Avertismentul vine din legea Police and Criminal Evidence Act 1984 (PACE). Formularea din Anglia și Țara Galilor este: „You do not have to say anything. But it may harm your defence if you do not mention when questioned something which you later rely on in court. Anything you do say may be given in evidence.” Prima frază spune că persoana nu este obligată să vorbească. A doua avertizează că, dacă tace acum și invocă ulterior în instanță un fapt pe care nu l-a spus, instanța poate trage concluzii nefavorabile. A treia spune că tot ce declară poate fi folosit ca probă. Interpretul le redă pe toate trei integral, fără simplificări.",
          "Minorii sub 18 ani și adulții vulnerabili sunt asistați de un appropriate adult, care nu este nici avocat, nici polițist. „No comment” este un răspuns legal și se interpretează ca atare.",
          "Rolul interpretului este același peste tot: redai tot ce se spune, la persoana întâi, nu dai sfaturi, spui când nu auzi sau ai nevoie de o clarificare și, când intervii, explici motivul în ambele limbi. Jocurile de rol de la examen pot fi situate la poliție sau într-o întâlnire cu un solicitor. În noiembrie 2026 exemplele au fost un interogatoriu de poliție într-un caz de incendiere și un duty solicitor care se întâlnește cu o femeie arestată. Asta nu înseamnă că vei primi aceleași teme.",
        ],
      },
      {
        id: "where-marks-go",
        heading: "Unde se pierd punctele, după raportul examinatorilor",
        paragraphs: [
          "Raportul publicat de CIOL în iunie 2026 se referă la unitățile scrise, în mai multe limbi. Nu există raport public pentru probele orale. Raportul pentru româna notează multe greșeli care se puteau evita și registru neconsecvent. Rapoartele pentru unitățile scrise, în ansamblu, amintesc aceleași lucruri.",
          "Cunoștințe juridice slabe: în raportul pentru farsi, ele sunt numite „principal weakness”. Termeni juridici traduși literal, în loc de echivalentul acceptat. Termeni apropiați încurcați, de pildă bail cu parole sau terminologia Crown Court. Calcuri. Calificative, date și nume lăsate pe dinafară. Registru neunitar, când treci de la „dumneavoastră” la „tu” într-un singur text. Parafrazare excesivă. Lipsa unei recitiri la sfârșit.",
          "Un exemplu din română: „a fost eliberat”. Aceeași formă ascunde trei lucruri diferite. Released on bail înseamnă liberat provizoriu, cu obligația de a se prezenta la proces. Released under investigation înseamnă lăsat liber fără condiții formale, în timp ce ancheta continuă. Released after serving a sentence înseamnă liberat după executarea pedepsei. La examen trebuie să alegi varianta pe care o cere contextul, nu pe prima care îți vine.",
          "Sfatul din rapoarte este același: dicționare juridice, glosare bilingve, texte juridice paralele și lucrări din anii trecuți.",
        ],
      },
      {
        id: "daily-routine",
        heading: "Un program zilnic de 30-40 de minute",
        paragraphs: [
          "Mulți își planifică pregătirea cu cam trei luni înainte de sesiune. Programul de mai jos se repetă zilnic.",
        ],
        list: [
          "10 minute: învață 8-10 termeni juridici cu flashcard-uri și reia-i după o zi, după 3 zile și după 7 zile (repetare spațiată).",
          "10 minute: citește cu voce tare un text real, scurt, din UK (o listă de cauze, observațiile unui judecător de pe judiciary.uk, o declarație de martor dintr-un model) și fă traducere la vedere în română, cu cronometru.",
          "10 minute: ia un dialog înregistrat sau scrie unul tu și interpretează consecutiv, în fragmente scurte. Înregistrează-te și ascultă-te, atent la cifre, date, nume și calificative omise.",
          "5 minute: notează 3 termeni noi, cu conceptul britanic exact, în propriul caiet de termeni, pe hârtie. Îl poți lua la unitățile scrise.",
          "De două ori pe săptămână: o rundă completă, cronometrată.",
        ],
        after:
          "Ia o singură decizie pentru săptămâna aceasta: ori pui primul set de 10 termeni în flashcard-uri, ori te înregistrezi interpretând un dialog și îl asculți a doua zi.",
      },
      {
        id: "dates-and-fees",
        heading: "Înainte să te înscrii: sesiuni, taxe, ce urmează după examen",
        paragraphs: [
          "Law se oferă de două ori pe an, în iunie și în noiembrie. Înscrierea pentru iunie 2027 se deschide în ianuarie 2027, iar CIOL publică atunci și lista limbilor. Se aplică un număr minim de candidați, așa că înscrie-te din timp.",
          "Taxele afișate de CIOL în decembrie 2026: Unitatea 01, 300 GBP; Unitățile 02-05, câte 250 GBP; 995 GBP pentru toate cinci sau pentru orice combinație de patru unități. Pentru 2027 verifică din nou la CIOL.",
          "După ce treci diploma, poți aplica pentru înregistrare în NRPSI și pentru lucrul în instanțe prin cadrul Ministry of Justice. Pe lângă diplomă se cer și ore de experiență, detaliile sunt la organismele respective.",
          "Informațiile oficiale sunt pe pagina CIOL Qualifications DPSI de pe ciol.org.uk.",
        ],
      },
    ],
    ctaTitle: "Exersează termenii și dialogurile din ghid",
    ctaBody:
      "DPSI Law este o aplicație gratuită pentru iPhone, în engleză. Are flashcard-uri juridice cu repetare spațiată, pachete și scenarii generate cu AI, peste 40 de dialoguri din instanță și de la poliție cu redare în stil karaoke, pe care le poți opri și în care te poți înregistra interpretând, plus serii zilnice și numărătoare inversă până la examen.",
    glossaryLink: "Glosar juridic englez-român",
  },
  glossary: {
    title: "Glosar juridic englez-român pentru DPSI Law și instanțe UK",
    description:
      "57 de termeni din instanțele și secțiile de poliție din Anglia și Țara Galilor, cu explicație în română, termenul englezesc și o notă de folosire.",
    h1: "Glosar juridic englez-român: instanță și poliție în UK",
    standfirst:
      "57 de termeni pe care îi auzi la Magistrates' Court, la Crown Court și la secția de poliție, cu explicația în română și englezescul alături.",
    howToUse: [
      "Citește mai întâi coloana în engleză, apoi încearcă să spui singur conceptul în română, fără să te uiți. Compară cu explicația din tabel.",
      "Unde nu există un singur cuvânt românesc, tabelul dă o explicație scurtă. Nu inventa un echivalent: la examen parafrazează exact sau păstrează termenul englezesc, cu o explicație.",
    ],
    entries: [
      {
        id: "bail",
        term: "liberare provizorie până la proces (bail)",
        note: "Nu înseamnă neapărat cauțiune în bani și nu e același lucru cu parole.",
      },
      {
        id: "unconditional-bail",
        term: "liberare provizorie fără condiții (unconditional bail)",
        note: "Persoana trebuie doar să se prezinte la data stabilită, fără alte restricții.",
      },
      {
        id: "conditional-bail",
        term: "liberare provizorie cu condiții (conditional bail)",
        note: "Condițiile sunt de obicei domiciliu fix, prezentare la poliție sau interdicția de a contacta anumite persoane.",
      },
      {
        id: "remand-in-custody",
        term: "menținere în detenție până la proces (remand in custody)",
        note: "Auzi „remanded in custody” la ședință: persoana nu este condamnată, doar nu primește bail.",
      },
      {
        id: "adjournment",
        term: "amânarea ședinței (adjournment)",
        note: "Instanța amână cauza pentru o altă dată, deseori cu un alt bail sau remand decis pe loc.",
      },
      {
        id: "indictment",
        term: "act de acuzare pentru Crown Court (indictment)",
        note: "Documentul formal cu acuzațiile pentru o cauză judecată cu juriu la Crown Court.",
      },
      {
        id: "summons",
        term: "citație în fața instanței (summons)",
        note: "Se trimite de regulă pentru fapte mai puțin grave, în locul arestării.",
      },
      {
        id: "charge-sheet",
        term: "fișa cu acuzația formulată de poliție (charge sheet)",
        note: "O primește persoana acuzată la secție, cu infracțiunea și data primei înfățișări.",
      },
      {
        id: "magistrates-court",
        term: "instanța de prim nivel pentru cauze penale, cu magistrați voluntari sau judecător de district (Magistrates' Court)",
        note: "Aici începe orice cauză penală, iar cele mai multe se termină tot aici. Păstrează numele englezesc.",
      },
      {
        id: "crown-court",
        term: "instanța penală superioară, cu judecător și juriu (Crown Court)",
        note: "Judecă cazurile grave. Nu o confunda cu Magistrates' Court și nu inventa o traducere literală.",
      },
      {
        id: "cps",
        term: "autoritatea care exercită acuzarea în Anglia și Țara Galilor (Crown Prosecution Service, CPS)",
        note: "Se spune „the CPS” sau „the Crown”; nu este poliția, ea decide dacă se formulează acuzația.",
      },
      {
        id: "duty-solicitor",
        term: "avocat de serviciu, gratuit, disponibil la poliție și la instanță (duty solicitor)",
        note: "Persoana reținută îl poate cere oricând, fără să plătească.",
      },
      {
        id: "mitigation",
        term: "circumstanțe atenuante prezentate de apărare (mitigation)",
        note: "Apărarea le spune înainte de pronunțarea pedepsei, ca să ceară o pedeapsă mai blândă.",
      },
      {
        id: "aggravating-factors",
        term: "circumstanțe agravante (aggravating factors)",
        note: "Elemente care fac fapta mai gravă și duc la o pedeapsă mai mare.",
      },
      {
        id: "guilty-plea",
        term: "recunoașterea vinovăției (guilty plea)",
        note: "Se întreabă „How do you plead?” și răspunsul se redă exact: „guilty”.",
      },
      {
        id: "not-guilty-plea",
        term: "declarația de nevinovăție (not guilty plea)",
        note: "Duce la proces, unde acuzarea trebuie să dovedească fapta.",
      },
      {
        id: "caution-pace",
        term: "avertismentul legal dinaintea interogatoriului (caution, PACE)",
        note: "Se interpretează integral, în cele trei fraze, fără simplificare.",
      },
      {
        id: "breach-of-bail",
        term: "încălcarea condițiilor liberării provizorii (breach of bail)",
        note: "Poate duce la o nouă arestare și la pierderea bail-ului.",
      },
      {
        id: "suspended-sentence",
        term: "pedeapsă cu închisoarea cu suspendare (suspended sentence)",
        note: "Se execută doar dacă persoana comite o nouă faptă sau încalcă cerințele din perioada de supraveghere.",
      },
      {
        id: "community-order",
        term: "pedeapsă executată în comunitate, de pildă muncă neremunerată sau supraveghere (community order)",
        note: "Nu este închisoare. Cerințele sunt enumerate de judecător și trebuie redate toate.",
      },
      {
        id: "custodial-sentence",
        term: "pedeapsă cu închisoarea cu executare (custodial sentence)",
        note: "Persoana merge direct la închisoare sau la un centru pentru tineri.",
      },
      {
        id: "hearsay",
        term: "probă din auzite, informații de mâna a doua (hearsay)",
        note: "Apare la discuțiile despre ce probe sunt admise; nu se traduce cu „zvon”.",
      },
      {
        id: "cross-examination",
        term: "audierea martorului de către partea adversă (cross-examination)",
        note: "Întrebările sunt adesea scurte și pieziș; păstrează tonul și nu le îndulci.",
      },
      {
        id: "witness-statement",
        term: "declarația scrisă a unui martor (witness statement)",
        note: "Apare des ca text pentru traducere la vedere, cu data, numele și locul exact.",
      },
      {
        id: "victim-personal-statement",
        term: "declarația victimei despre efectul faptei asupra ei (victim personal statement)",
        note: "Se citește uneori în instanță înainte de pedeapsă.",
      },
      {
        id: "restraint-order",
        term: "ordin de blocare a bunurilor în cazuri de venituri din infracțiuni (restraint order)",
        note: "Nu se confundă cu un ordin de protecție care interzice contactul cu cineva.",
      },
      {
        id: "binding-over",
        term: "angajament de a păstra liniștea publică, sub amenințarea unei sume de bani (binding over)",
        note: "Nu este condamnare. Persoana promite să respecte legea pentru o perioadă dată.",
      },
      {
        id: "probation",
        term: "probațiune, supraveghere de către serviciul de probațiune (probation)",
        note: "Se spune „the Probation Service”; întocmește rapoarte și supraveghează condamnații.",
      },
      {
        id: "disclosure",
        term: "comunicarea probelor către apărare (disclosure)",
        note: "Acuzarea trebuie să dea apărării materialele relevante; nu înseamnă „divulgare” în sens obișnuit.",
      },
      {
        id: "legal-aid",
        term: "asistență juridică finanțată de stat (legal aid)",
        note: "Se acordă după un test al veniturilor, dar la poliție avocatul de serviciu este gratuit pentru oricine.",
      },
      {
        id: "either-way-offence",
        term: "infracțiune care poate fi judecată la Magistrates' Court sau la Crown Court (either-way offence)",
        note: "Inculpatul și instanța decid unde se judecă; termenul nu are un echivalent românesc.",
      },
      {
        id: "summary-offence",
        term: "infracțiune minoră, judecată doar la Magistrates' Court (summary offence)",
        note: "Nu există juriu și pedepsele sunt mai mici.",
      },
      {
        id: "indictable-offence",
        term: "infracțiune gravă, judecată la Crown Court (indictable offence)",
        note: "Prima înfățișare are loc totuși la Magistrates' Court, apoi cauza este trimisă mai departe.",
      },
      {
        id: "acquittal",
        term: "achitare (acquittal)",
        note: "Hotărârea prin care inculpatul este găsit nevinovat; se spune „acquitted”.",
      },
      {
        id: "conviction",
        term: "declararea vinovăției, condamnare (conviction)",
        note: "Este constatarea vinovăției, distinctă de pedeapsă (sentence), care vine după.",
      },
      {
        id: "appeal",
        term: "apel, cale de atac (appeal)",
        note: "Împotriva unei hotărâri de la Magistrates' Court se face apel la Crown Court.",
      },
      {
        id: "warrant",
        term: "mandat emis de instanță (warrant)",
        note: "Poate fi mandat de arestare sau de percheziție; verifică în context care dintre ele.",
      },
      {
        id: "arrest",
        term: "reținere de către poliție, arestare (arrest)",
        note: "În UK poliția poate aresta fără hotărâre a instanței, deci nu e „arest preventiv”.",
      },
      {
        id: "custody-sergeant",
        term: "sergentul care răspunde de persoanele reținute la secție (custody sergeant)",
        note: "El decide dacă persoana este reținută și îi comunică drepturile; păstrează termenul englezesc.",
      },
      {
        id: "appropriate-adult",
        term: "adult însoțitor pentru minori și persoane vulnerabile la interogatoriu (appropriate adult)",
        note: "Nu este avocat și nici interpret; este prezent ca să protejeze persoana.",
      },
      {
        id: "interpreters-oath",
        term: "jurământul interpretului (interpreter's oath)",
        note: "Se depune la începutul ședinței: interpretezi fidel și complet, fără să adaugi sau să omiți.",
      },
      {
        id: "defendant",
        term: "inculpat, persoana acuzată (defendant)",
        note: "Termenul uzual în instanță, nu „acuzatul” din vorbirea de zi cu zi.",
      },
      {
        id: "prosecution",
        term: "acuzarea (prosecution)",
        note: "De obicei un reprezentant al CPS; se adresează instanței în numele Coroanei.",
      },
      {
        id: "defence",
        term: "apărarea (defence)",
        note: "Include inculpatul și avocatul lui; „the defence” poate însemna ambele.",
      },
      {
        id: "solicitor",
        term: "avocat care consiliază clientul și pregătește cazul (solicitor)",
        note: "Lucrează direct cu clientul; la Crown Court pledează de obicei un barrister.",
      },
      {
        id: "barrister",
        term: "avocat care pledează în instanțele superioare (barrister)",
        note: "Este angajat de un solicitor; în română nu există o distincție la fel de clară.",
      },
      {
        id: "judge",
        term: "judecător (judge)",
        note: "Formula de adresare diferă după instanță, iar interpretul o redă așa cum o aude.",
      },
      {
        id: "jury",
        term: "juriu, doisprezece cetățeni care hotărăsc vinovăția (jury)",
        note: "Există doar la Crown Court. Judecătorul îi explică legea, iar ei hotărăsc faptele.",
      },
      {
        id: "verdict",
        term: "verdictul juriului (verdict)",
        note: "Este „guilty” sau „not guilty”; se redă exact, fără comentarii.",
      },
      {
        id: "sentence",
        term: "pedeapsa pronunțată după condamnare (sentence)",
        note: "Se spune „sentenced to…”; în română „sentință” poate însemna hotărâre întreagă, deci ai grijă.",
      },
      {
        id: "fine",
        term: "amendă (fine)",
        note: "Suma se redă exact, cu moneda și termenul de plată.",
      },
      {
        id: "examination-in-chief",
        term: "audierea martorului de către partea care l-a propus (examination-in-chief)",
        note: "Vine prima, înaintea cross-examination; întrebările nu sunt de obicei sugestive.",
      },
      {
        id: "right-to-silence",
        term: "dreptul de a păstra tăcerea (right to silence)",
        note: "La poliție, „no comment” este un răspuns legal, dar instanța poate trage concluzii din ce nu s-a spus.",
      },
      {
        id: "charge",
        term: "acuzație formală, inculpare (charge)",
        note: "Verbul „to charge” înseamnă a formula acuzația; nu este același lucru cu arestarea.",
      },
      {
        id: "parole",
        term: "liberare condiționată, înainte de executarea întregii pedepse (parole)",
        note: "Se acordă condamnaților din închisoare; nu e același lucru cu bail, care este înainte de proces.",
      },
      {
        id: "pre-sentence-report",
        term: "raport întocmit înainte de pedeapsă de serviciul de probațiune (pre-sentence report)",
        note: "Judecătorul îl cere ca să stabilească pedeapsa potrivită; poate fi citit în ședință.",
      },
      {
        id: "legal-adviser",
        term: "consilier juridic al magistraților (legal adviser)",
        note: "Îi sfătuiește pe magistrații voluntari în probleme de drept; nu hotărăște cauza.",
      },
    ],
    ctaTitle:
      "Exersează acești termeni cu flashcard-uri cu repetare spațiată și exerciții din instanță. Gratuit pe iPhone.",
    ctaBody:
      "Aplicația DPSI Law este în engleză și nu garantează promovarea, dar îți dă materialul pentru exersat zilnic.",
    guideLink: "Ghidul DPSI Law",
  },
};

export default ro;

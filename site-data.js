/**
 * Konfigurationsdata för VVS Bolaget i Karlstad AB (vvsbolaget.com).
 */
window.SITE_DATA = {
  company: {
    name: "VVS Bolaget i Karlstad AB",
    orgNr: "556798-0239",
    founded: "2010",
    email: "lars@vvsbolaget.com",
    phoneDisplay: "073-806 55 66",
    phoneHref: "tel:+46738065566",
    address: "Kätterud 331, 655 91 Karlstad",
    contacts: [
      { name: "Lars Åhlin", role: "VD", phone: "073-806 55 66", href: "tel:+46738065566", email: "lars@vvsbolaget.com" },
      { name: "Patrik Andersson", role: "Montör", phone: "070-320 73 94", href: "tel:+46703207394", email: "patrik@vvsbolaget.com" }
    ]
  },
  formConfig: {
    web3formsAccessKey: ""
  },
  calculator: {
    active: true,
    type: "ROT",
    rate: 0.30,
    maxPerPerson: 50000,
    defaultLaborCost: 35000
  },
  serviceTabs: {
    bergvarme: {
      label: "Bergvärme & Värmepumpar",
      title: "Energieffektiv bergvärme, pannor & värmesystem",
      badge: "CTC · Värmebaronen",
      desc: "Vi hjälper dig hela vägen vid byte eller nyinstallation av bergvärme, värmepumpar och pannrum – från dimensionering och rörkoppling till injustering och löpande uppföljning.",
      bullets: [
        "Installation och byte av bergvärmepumpar från bl.a. CTC och Värmebaronen",
        "Komplett rördragning i pannrum med cirkulationspumpar och expansionskärl",
        "Felsökning och reparation av befintliga värmeanläggningar",
        "30 % ROT-avdrag dras direkt på fakturan för privatpersoner"
      ],
      quoteOption: "Bergvärme & Värmesystem"
    },
    golvvarme: {
      label: "Golvvärme",
      title: "Vattenburen golvvärme för nybygge & renovering",
      badge: "LK Systems · Skön värme",
      desc: "Jämn värme i hall, kök, badrum och hela bostaden. Vi planerar slingor, monterar golvvärmefördelare och ser till att systemet levererar rätt flöde i varje rum.",
      bullets: [
        "Kompletta system och fördelarskåp med kvalitet från LK Systems",
        "Anpassade lösningar för både betongplatta, träbjälklag och renovering",
        "Injustering av flöden och rumsreglering",
        "Trygg uppföljning och råd även efter avslutat arbete"
      ],
      quoteOption: "Golvvärme"
    },
    badrum: {
      label: "Badrum & Armaturer",
      title: "VVS för badrum, tvättstuga & kvalitetsarmaturer",
      badge: "FM Mattsson · Mora · Laufen · Badplatsen",
      desc: "Oavsett om det gäller en komplett badrumsrenovering eller byte av blandare, dusch och porslin installerar vi hållbara produkter från marknadens ledande tillverkare.",
      bullets: [
        "All rördragning, golvbrunnar och anslutning vid badrumsrenovering",
        "Blandare, duschar och tvättställ från FM Mattsson, Mora Armatur, Laufen & Badplatsen",
        "Nyinstallation i samband med ombyggnad eller nybygge",
        "Arbeten åt både privatpersoner och lokala byggföretag"
      ],
      quoteOption: "Badrum & Armaturer"
    },
    service: {
      label: "Avlopp, Nybygge & Service",
      title: "Avloppsarbeten, nyinstallationer & snabb service/reparation",
      badge: "Sedan 2010 i Karlstad",
      desc: "Vi antar oss alla VVS-utmaningar i Karlstad med omnejd – från snabba reparationer vid läckage eller stopp till nybyggnation och byte av avloppsledningar. Efter avslutat jobb finns vi alltid kvar för nya frågor.",
      bullets: [
        "Nyinstallation och dragning av vatten- och avloppsledningar",
        "Service och reparation vid läckage, trasiga ventiler eller droppande rör",
        "Personlig kontakt direkt med Lars Åhlin eller montör Patrik Andersson",
        "Boka möte direkt så går vi igenom ditt projekt från start till mål"
      ],
      quoteOption: "Avlopp, Nyinstallation & Service"
    }
  }
};

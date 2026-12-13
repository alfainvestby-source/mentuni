import { COMPANY, CONTACT_EMAIL } from "../lib/config";
import type { Lang } from "../lib/i18n";

export type PrivacyDoc = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  updated: string;
  back: string;
  sections: { h: string; p?: string[]; ul?: string[]; after?: string[] }[];
};

const co = COMPANY.regCode ? `${COMPANY.name} (EE reg. ${COMPANY.regCode})` : COMPANY.name;
const coFi = co;
const mail = CONTACT_EMAIL;
const addr = COMPANY.address;

const en: PrivacyDoc = {
  metaTitle: "Privacy policy | Mentuni",
  metaDescription: `How ${COMPANY.name} uses your data on mentuni.com and in the AI workshops for CEOs.`,
  h1: "How we use your data",
  updated: "Last updated: 13 December 2026",
  back: "Back to the workshop",
  sections: [
    { h: "In short", p: ["We use your data to answer your enquiry, arrange workshop seats, run the workshop and invoice it. We do not sell data, we do not use cookies or advertising trackers, and we do not carry out automated decision-making or profiling. This site has no visit analytics."] },
    { h: "Who is responsible", p: [`${co}, ${addr}. Questions and requests: ${mail}.`] },
    {
      h: "What data we receive",
      ul: [
        "When you send a booking request: your name, work email, company, role, preferred format and language, preferred AI assistant, the document or decision you want to work on, and whether you want a private group.",
        "When you request the checklist: your email address.",
        "When you write to us: your contact details and our correspondence.",
        "If you book: invoicing and contract details (company name, registry code, VAT number, billing email) and your attendance.",
        "When you visit the site: technical server logs (for example your IP address, the page requested and your browser type), produced by the web server.",
      ],
      after: ["If the form opens your email app instead of sending directly, the message passes through your own email provider before it reaches us. Contact and invoicing details are needed to answer, book and invoice. Without them we cannot arrange a seat or provide the workshop."],
    },
    {
      h: "Purposes and legal bases",
      ul: [
        "Answering enquiries, booking, delivering the workshop, quotes and contracts: entering into and performing a contract (GDPR Art. 6(1)(b)); for general business correspondence, legitimate interest (Art. 6(1)(f)).",
        "Accounting: legal obligation (Art. 6(1)(c), Estonian Accounting Act).",
        "Website reliability and security (server logs): legitimate interest (Art. 6(1)(f)).",
        "Marketing emails: only if you have agreed to them (Art. 6(1)(a)). If you request the checklist we use your email to send it. You can withdraw consent at any time.",
      ],
    },
    {
      h: "Who else sees it",
      p: ["We use service providers who process data on our behalf:"],
      ul: [
        "Web hosting provider (Hostinger): hosts this website and its server logs.",
        "Email service provider: carries our messages and booking requests.",
        "Accounting software provider: invoicing and contract details end up there.",
        "AI assistants (for example Claude and ChatGPT): we use them in our work, for example to draft emails, quotes and materials, so information you share may be processed through them. We use business accounts whose terms do not allow data to be used for training models.",
      ],
    },
    { h: "Transfers outside Europe", p: ["Some providers, such as Anthropic (Claude) and OpenAI (ChatGPT), are US companies, so data may be transferred outside the EU/EEA. Such transfers rely on the EU-US Data Privacy Framework (where the company is certified) or the European Commission's Standard Contractual Clauses. You can ask us for details at " + mail + "."] },
    { h: "Cookies", p: ["This site sets no cookies, uses no advertising or tracking cookies and runs no visit analytics. It does not store anything on your device."] },
    {
      h: "How long",
      ul: [
        "Correspondence, booking requests and contracts: during our work together and up to 3 years after the last contact or the end of the contract (to cover limitation periods for claims), unless you ask for earlier deletion and no law requires longer retention.",
        "Accounting records: 7 years (Estonian Accounting Act).",
        "Technical server logs: short-term, up to 30 days.",
      ],
    },
    {
      h: "Your rights",
      p: [
        "You can ask what data we hold about you and ask us to correct it, delete it or restrict its processing. Data you provided under a contract can also be given to you in a machine-readable form (data portability).",
        "Right to object. You can object at any time to processing based on legitimate interest, including server logs, and withdraw consent you have given.",
        `To exercise your rights, email ${mail}. If you believe your rights have been infringed, you can complain to the Estonian Data Protection Inspectorate (https://www.aki.ee/en) or the data protection authority in the EU/EEA country where you live or work.`,
      ],
    },
  ],
};

const et: PrivacyDoc = {
  metaTitle: "Privaatsuspoliitika | Mentuni",
  metaDescription: `Kuidas ${COMPANY.name} kasutab sinu andmeid veebilehel mentuni.com ja tegevjuhtidele mõeldud AI-töötubades.`,
  h1: "Kuidas me sinu andmeid kasutame",
  updated: "Viimati uuendatud: 13. detsember 2026",
  back: "Tagasi töötoa lehele",
  sections: [
    { h: "Lühidalt", p: ["Kasutame sinu andmeid, et vastata päringule, broneerida töötoa koht, töötuba läbi viia ja selle eest arve esitada. Me ei müü andmeid, ei kasuta küpsiseid ega reklaamijälgureid ning ei tee automatiseeritud otsuseid ega profileerimist. Sellel veebilehel puudub külastusstatistika."] },
    { h: "Vastutav töötleja", p: [`${co}, ${addr}. Küsimused ja taotlused: ${mail}.`] },
    {
      h: "Milliseid andmeid me saame",
      ul: [
        "Broneerimispäringu saatmisel: sinu nimi, töö e-post, ettevõte, roll, eelistatud formaat ja keel, eelistatud AI-assistent, dokument või otsus, millega tahad töötada, ning soov privaatse grupi kohta.",
        "Kontroll-lehe tellimisel: sinu e-posti aadress.",
        "Kui kirjutad meile: sinu kontaktandmed ja meie kirjavahetus.",
        "Broneerimisel: arveldus- ja lepinguandmed (ettevõtte nimi, registrikood, käibemaksukohustuslase number, arve e-post) ning osalemine.",
        "Veebilehe külastamisel: tehnilised serverilogid (näiteks sinu IP-aadress, küsitud leht ja brauseri tüüp), mida tekitab veebiserver.",
      ],
      after: ["Kui vorm avab sinu e-posti rakenduse, mitte ei saada kirja otse, läbib sõnum enne meieni jõudmist sinu enda e-posti teenusepakkuja. Kontakt- ja arveldusandmeid on vaja vastamiseks, broneerimiseks ja arve esitamiseks. Ilma nendeta ei saa me kohta broneerida ega töötuba pakkuda."],
    },
    {
      h: "Eesmärgid ja õiguslikud alused",
      ul: [
        "Päringutele vastamine, broneerimine, töötoa läbiviimine, pakkumised ja lepingud: lepingu sõlmimine ja täitmine (GDPR art 6 lg 1 p b); üldise ärikirjavahetuse puhul õigustatud huvi (art 6 lg 1 p f).",
        "Raamatupidamine: õiguslik kohustus (art 6 lg 1 p c, raamatupidamise seadus).",
        "Veebilehe töökindlus ja turvalisus (serverilogid): õigustatud huvi (art 6 lg 1 p f).",
        "Turundusmeilid: ainult siis, kui oled nõustunud (art 6 lg 1 p a). Kontroll-lehe tellimisel kasutame sinu e-posti selle saatmiseks. Nõusoleku saad igal ajal tagasi võtta.",
      ],
    },
    {
      h: "Kes veel andmeid näeb",
      p: ["Kasutame teenusepakkujaid, kes töötlevad andmeid meie nimel:"],
      ul: [
        "Veebimajutuse pakkuja (Hostinger): majutab seda veebilehte ja selle serverilogisid.",
        "E-posti teenusepakkuja: edastab meie kirju ja broneerimispäringuid.",
        "Raamatupidamistarkvara pakkuja: arveldus- ja lepinguandmed jõuavad sinna.",
        "AI-assistendid (näiteks Claude ja ChatGPT): kasutame neid oma töös, näiteks e-kirjade, pakkumiste ja materjalide koostamiseks, mistõttu võidakse sinu jagatud teavet nende kaudu töödelda. Kasutame ärikontosid, mille tingimused ei luba andmeid mudelite treenimiseks kasutada.",
      ],
    },
    { h: "Andmete edastamine väljapoole Euroopat", p: ["Mõned teenusepakkujad, näiteks Anthropic (Claude) ja OpenAI (ChatGPT), on USA ettevõtted, seega võidakse andmeid edastada väljapoole ELi/EMPd. Selline edastamine tugineb ELi ja USA andmekaitseraamistikule (kui ettevõte on sertifitseeritud) või Euroopa Komisjoni standardlepingutingimustele. Üksikasju saad küsida aadressilt " + mail + "."] },
    { h: "Küpsised", p: ["See veebileht ei sea küpsiseid, ei kasuta reklaami- ega jälgimisküpsiseid ning ei tee külastusstatistikat. Ta ei salvesta sinu seadmesse midagi."] },
    {
      h: "Kui kaua",
      ul: [
        "Kirjavahetus, broneerimispäringud ja lepingud: meie koostöö ajal ja kuni 3 aastat pärast viimast kontakti või lepingu lõppu (nõuete aegumistähtaegade katmiseks), välja arvatud juhul, kui soovid varasemat kustutamist ja seadus ei nõua pikemat säilitamist.",
        "Raamatupidamisdokumendid: 7 aastat (raamatupidamise seadus).",
        "Tehnilised serverilogid: lühiajaliselt, kuni 30 päeva.",
      ],
    },
    {
      h: "Sinu õigused",
      p: [
        "Sa võid küsida, milliseid andmeid me sinu kohta hoiame, ning paluda neid parandada, kustutada või nende töötlemist piirata. Lepingu alusel esitatud andmeid saad kätte ka masinloetavas vormis (andmete ülekantavus).",
        "Vastulause õigus. Sa võid igal ajal esitada vastuväite õigustatud huvil põhinevale töötlemisele, sealhulgas serverilogidele, ning anda antud nõusoleku tagasi.",
        `Õiguste kasutamiseks kirjuta aadressil ${mail}. Kui arvad, et sinu õigusi on rikutud, võid esitada kaebuse Andmekaitse Inspektsioonile (https://www.aki.ee) või oma elu- või töökohajärgse ELi/EMP riigi andmekaitseasutusele.`,
      ],
    },
  ],
};

const fi: PrivacyDoc = {
  metaTitle: "Tietosuojaseloste | Mentuni",
  metaDescription: `Miten ${COMPANY.name} käyttää tietojasi sivustolla mentuni.com ja toimitusjohtajien tekoälytyöpajoissa.`,
  h1: "Näin käytämme tietojasi",
  updated: "Päivitetty viimeksi: 13. joulukuuta 2026",
  back: "Takaisin työpajan sivulle",
  sections: [
    { h: "Lyhyesti", p: ["Käytämme tietojasi vastataksemme yhteydenottoosi, varataksemme työpajapaikan, pitääksemme työpajan ja laskuttaaksemme siitä. Emme myy tietoja, emme käytä evästeitä tai mainosseurantaa emmekä tee automaattista päätöksentekoa tai profilointia. Sivustolla ei ole kävijäanalytiikkaa."] },
    { h: "Rekisterinpitäjä", p: [`${coFi}, ${addr}. Kysymykset ja pyynnöt: ${mail}.`] },
    {
      h: "Mitä tietoja saamme",
      ul: [
        "Kun lähetät varauspyynnön: nimesi, työsähköpostisi, yrityksesi, roolisi, toivottu toteutustapa ja kieli, toivottu tekoälyavustaja, dokumentti tai päätös, jonka parissa haluat työskennellä, sekä toive yksityisestä ryhmästä.",
        "Kun tilaat tarkistuslistan: sähköpostiosoitteesi.",
        "Kun kirjoitat meille: yhteystietosi ja kirjeenvaihtomme.",
        "Jos varaat paikan: laskutus- ja sopimustiedot (yrityksen nimi, rekisterikoodi, ALV-tunnus, laskutussähköposti) ja osallistumisesi.",
        "Kun vierailet sivustolla: tekniset palvelinlokit (esimerkiksi IP-osoitteesi, pyydetty sivu ja selaimen tyyppi), jotka syntyvät verkkopalvelimella.",
      ],
      after: ["Jos lomake avaa sähköpostisovelluksesi sen sijaan, että lähettäisi viestin suoraan, viesti kulkee oman sähköpostipalveluntarjoajasi kautta ennen kuin se saapuu meille. Yhteys- ja laskutustietoja tarvitaan vastaamiseen, varaamiseen ja laskuttamiseen. Ilman niitä emme voi varata paikkaa emmekä toteuttaa työpajaa."],
    },
    {
      h: "Käsittelyn tarkoitukset ja oikeusperusteet",
      ul: [
        "Yhteydenottoihin vastaaminen, varaus, työpajan toteutus, tarjoukset ja sopimukset: sopimuksen tekeminen ja täyttäminen (GDPR 6 artiklan 1 kohdan b alakohta); yleisessä liikekirjeenvaihdossa oikeutettu etu (6 artiklan 1 kohdan f alakohta).",
        "Kirjanpito: lakisääteinen velvoite (6 artiklan 1 kohdan c alakohta, Viron kirjanpitolaki).",
        "Sivuston luotettavuus ja tietoturva (palvelinlokit): oikeutettu etu (6 artiklan 1 kohdan f alakohta).",
        "Markkinointisähköpostit: vain jos olet antanut siihen suostumuksen (6 artiklan 1 kohdan a alakohta). Kun tilaat tarkistuslistan, käytämme sähköpostiosoitettasi sen lähettämiseen. Voit peruuttaa suostumuksen milloin tahansa.",
      ],
    },
    {
      h: "Ketkä muut näkevät tiedot",
      p: ["Käytämme palveluntarjoajia, jotka käsittelevät tietoja puolestamme:"],
      ul: [
        "Verkkopalvelun tarjoaja (Hostinger): ylläpitää tätä sivustoa ja sen palvelinlokeja.",
        "Sähköpostipalvelun tarjoaja: välittää viestimme ja varauspyynnöt.",
        "Kirjanpito-ohjelmiston tarjoaja: laskutus- ja sopimustiedot päätyvät sinne.",
        "Tekoälyavustajat (esimerkiksi Claude ja ChatGPT): käytämme niitä työssämme, esimerkiksi sähköpostien, tarjousten ja materiaalien luonnosteluun, joten jakamiasi tietoja voidaan käsitellä niiden kautta. Käytämme yritystilejä, joiden ehdot eivät salli tietojen käyttöä mallien kouluttamiseen.",
      ],
    },
    { h: "Siirrot Euroopan ulkopuolelle", p: ["Jotkin palveluntarjoajat, kuten Anthropic (Claude) ja OpenAI (ChatGPT), ovat yhdysvaltalaisia yrityksiä, joten tietoja voidaan siirtää EU:n/ETA:n ulkopuolelle. Tällaiset siirrot perustuvat EU:n ja Yhdysvaltojen tietosuojakehykseen (jos yritys on sertifioitu) tai Euroopan komission vakiosopimuslausekkeisiin. Lisätietoja saat osoitteesta " + mail + "."] },
    { h: "Evästeet", p: ["Tämä sivusto ei aseta evästeitä, ei käytä mainos- tai seurantaevästeitä eikä kerää kävijäanalytiikkaa. Se ei tallenna laitteellesi mitään."] },
    {
      h: "Kuinka kauan",
      ul: [
        "Kirjeenvaihto, varauspyynnöt ja sopimukset: yhteistyömme ajan ja enintään 3 vuotta viimeisen yhteydenoton tai sopimuksen päättymisen jälkeen (vaatimusten vanhentumisaikojen kattamiseksi), ellet pyydä aiempaa poistamista eikä laki edellytä pidempää säilytystä.",
        "Kirjanpitoaineisto: 7 vuotta (Viron kirjanpitolaki).",
        "Tekniset palvelinlokit: lyhytaikaisesti, enintään 30 päivää.",
      ],
    },
    {
      h: "Oikeutesi",
      p: [
        "Voit pyytää tietoja siitä, mitä tietoja sinusta säilytämme, ja pyytää niiden oikaisemista, poistamista tai käsittelyn rajoittamista. Sopimuksen perusteella antamasi tiedot voi saada myös koneluettavassa muodossa (siirrettävyys).",
        "Vastustamisoikeus. Voit milloin tahansa vastustaa oikeutettuun etuun perustuvaa käsittelyä, palvelinlokit mukaan lukien, ja peruuttaa antamasi suostumuksen.",
        `Käyttääksesi oikeuksiasi lähetä sähköpostia osoitteeseen ${mail}. Jos katsot, että oikeuksiasi on loukattu, voit tehdä valituksen Viron tietosuojaviranomaiselle (https://www.aki.ee/en) tai asuin- tai työskentelymaasi EU:n/ETA:n tietosuojaviranomaiselle.`,
      ],
    },
  ],
};

export const PRIVACY: Record<Lang, PrivacyDoc> = { en, et, fi };

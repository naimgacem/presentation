/* Sabtou defense: the speech, one entry per slide, one line per step.
 * lines[0] is said while the slide enters; lines[k] after click k.
 * The story (Saber and Yacine) is an illustrative example, not a real case.
 * Every figure comes from the submitted thesis and the defense deck.
 */
window.SPEECH = {
  cover: { speaker: "Abdelmounaim", lines: [
    "Good morning, Mister President, and honourable members of the jury. I am Abdelmounaim Gacem; with Hocine Aitrahmane, we present our master's thesis, supervised by Mister Djouabri Abderazzak: Sabtou, an AI-powered lost-and-found platform for Algeria.",
  ] },
  outline: { speaker: "Abdelmounaim", lines: [
    "Six parts. I present the problem, the system and the prototype; Hocine, the market, the business model and the roadmap. Let's start with the problem.",
  ] },
  problem: { speaker: "Abdelmounaim", lines: [
    "So, the problem: people lose things, and others find them. One day in Bouira.",
    "Nine o'clock: Saber loses his wallet in the city centre, with his ID and bank cards.",
    "Nine forty: Yacine finds it and posts a photo in a Facebook group.",
    "Six in the evening: the post has scrolled away. Saber is still asking at the lost-property desk.",
    "Nobody compares the two reports. That is the gap we set out to close.",
  ] },
  solution: { speaker: "Abdelmounaim", lines: [
    "This is where Sabtou comes in. You report in two minutes, from a phone; the AI reads the words and the photos, in three languages, and compares them with the other side.",
    "Saber's wallet and Yacine's: a likely match, same object, same city, same day. Both are alerted, with the reasons.",
    "Let me show you how it works.",
  ] },
  how: { speaker: "Abdelmounaim", lines: [
    "From a report to a returned object, in four steps.",
    "One: report the object, the place, the date, and photos.",
    "Two: the AI suggests the best matches, with a confidence and the reasons.",
    "Three: the owner claims it by answering the finder's question.",
    "Four: the finder approves; only then are contacts shared. Now, behind the screens.",
  ] },
  architecture: { speaker: "Abdelmounaim", lines: [
    "A web platform, with the AI working in the background.",
    "A new report is saved and queued, and the AI worker processes it in the background.",
    "The matching engine reads, finds candidates, and scores each pair from zero to a hundred percent: shown from fifty-five, both alerted from seventy. Two free models: no fee per request.",
  ] },
  innovation: { speaker: "Abdelmounaim", lines: [
    "The innovation: the system searches, not the citizen. Today, people search desk by desk, post by post. With Sabtou, the system searches all the reports, all the time.",
    "One meaning, one place: Arabic, French and English reports land together, so they can be matched.",
    "Meaning, not keywords; photos as evidence; every suggestion explained.",
  ] },
  reward: { speaker: "Abdelmounaim", lines: [
    "Why would Yacine report? For a reward. But if owners chose the amount, claims would become an auction: a thousand dinars against a thousand and twenty.",
    "So, no auction: one fixed amount per category.",
    "Hidden until the finder approves, and paid in hand after the handover, with no commission. That covers the public platform; now, our first business product.",
  ] },
  hotels: { speaker: "Abdelmounaim", lines: [
    "Sabtou Hotels: a private register for each hotel.",
    "First, the guest scans the QR poster and fills one form, with no account.",
    "Then the AI searches that hotel only, using the stay dates and the room.",
    "Next, staff check the booking and the ID.",
    "Finally, the item comes back at reception, or by courier.",
  ] },
  "pv-home": { speaker: "Abdelmounaim", lines: [
    "And all of this is built. The home page: search, or report in two minutes.",
  ] },
  "pv-user": { speaker: "Abdelmounaim", lines: [
    "One report, in Arabic: its details, the reward, the claims, and the confirmed match, with its reasons.",
  ] },
  "pv-hotel": { speaker: "Abdelmounaim", lines: [
    "A hotel's register: every item, with its photo, its status and its deadline.",
  ] },
  "pv-admin": { speaker: "Abdelmounaim", lines: [
    "And the administration console: accounts, reports, recoveries, payments and the AI queue, on one screen.",
  ] },
  results: { speaker: "Abdelmounaim", lines: [
    "Built, and measured.",
    "Twelve objects, each in three languages: our model found the right one first in all seventy-two searches; an English-only model, in twenty-three.",
    "Twenty-two of twenty-four hotel requests: the right item first, with no false alert, in under a second. So the technology works. Can it become a business? Hocine will take it from here.",
  ] },
  market: { speaker: "Hocine", lines: [
    "Thank you, Abdelmounaim. Let's start with the market. Algeria has thirty-six point two million internet users.",
    "Almost all subscriptions are mobile, so a website with nothing to install is the right choice. And about three in four Algerians live in cities, where people are close together, which means more matches.",
    "People also mix Arabic, French and English, often in one sentence. Our single multilingual pool fits that exactly.",
    "The platform is open everywhere. We concentrate our promotion in three areas: Bouira, Algiers, and Adrar, with hotels as our first business customers.",
  ] },
  competition: { speaker: "Hocine", lines: [
    "Next, the competition. What do people use today? Facebook groups and classified ads, where people still search by hand. Lost-property desks, one by one. Trackers, which must be bought before the loss. And most often, nothing.",
    "One place on this map is empty: a system that searches for you, for any object, with no preparation. That place is Sabtou. So how do we reach people?",
  ] },
  strategy: { speaker: "Hocine", lines: [
    "Our strategy starts from one fact: nobody looks for a lost-and-found service until they lose something, so we must be there at that moment. First, we approach hotels directly, one by one. Then we grow public reports, starting in our three areas. We are visible when people search after a loss. And every returned object becomes our best advertisement.",
    "So we launch with two channels: the public platform, open everywhere, and Sabtou Hotels. Universities and transport operators come later, after the pilot.",
  ] },
  swot: { speaker: "Hocine", lines: [
    "To sum up, our SWOT.",
    "Strengths: matching in three languages and by photo, measured results, privacy, and two paid lines.",
    "Weaknesses: a new service whose reports must grow, a team of two, and contracts still to sign.",
    "Opportunities: a large mobile audience, hotel guests far from home, and other businesses after hotels.",
    "Threats: copycats, fraud, or a delayed parcel. Our response: hotels first, promotion in three areas, free reporting, and we measure every result.",
  ] },
  organization: { speaker: "Hocine", lines: [
    "Now, how do we run it? The software produces the service: it does the repetitive work in under a second, and people only take the decisions. No stock, no premises.",
    "We are two founders. Abdelmounaim leads technology; I lead product and partners. Our partners are hotels, a courier, Chargily for payments, and Algerian hosting.",
    "We stay unpaid during the pilot. The company phase adds two developers, hotel support staff, and an accountant.",
  ] },
  revenue: { speaker: "Hocine", lines: [
    "Next, revenue. Our rule: reporting, searching and claiming are always free. Finders never pay, and hotels never pay.",
    "Our main revenue is the hotel courier return. From Oran to Algiers, the courier is passed on at cost; our fee is five hundred dinars, a hundred and fifty go to the hotel, and about three hundred and thirty-three stay with us.",
    "Our second line is the public platform: owners pay to unlock a suggested match. Two hundred dinars for one, five hundred for three, or twelve hundred for ten, paid by EDAHABIA or CIB card.",
  ] },
  costs: { speaker: "Hocine", lines: [
    "On the other side, our costs. The pilot costs about eighteen thousand three hundred dinars a month: servers in Algeria, legal fees and basic marketing. The company phase costs about two hundred and fifty-nine thousand a month, mostly salaries.",
    "Over five years, the optimistic case builds almost fourteen million dinars. Even the pessimistic case turns positive in year five.",
    "To form the company, we need about two point two four million dinars, mostly six months of running costs. That is within the range of ANADE and the Startup Label.",
  ] },
  breakeven: { speaker: "Hocine", lines: [
    "Which leads to the key question: when do we break even?",
    "Hotels carry the model. Each courier return leaves about three hundred and thirty-three dinars, so thirty-six partner hotels at two returns a month, or only six hotels at ten, cover the whole pilot.",
    "Unlocks add a second line: in the optimistic case, they cover the pilot from about seven hundred reports a month. The real lever is the number of returns per hotel, and the pilot measures it from the first hotels.",
  ] },
  canvas: { speaker: "Hocine", lines: [
    "To put it all together, here is the whole model on one page.",
    "Partners: hotels, a courier, Chargily, and Algerian hosts. Activities: running the platform and signing hotels. Resources: the engine and the pool of reports.",
    "Our value: the platform does the comparing for its users. Relationships: self-service and alerts. Channels: the web and hotel QR codes. Our customers: hotel guests and owners pay; finders and hotels use it for free.",
    "Costs: about eighteen thousand three hundred dinars a month for the pilot. And revenue: hotel deliveries first, then unlocks.",
  ] },
  roadmap: { speaker: "Hocine", lines: [
    "Finally, our roadmap. Today, the prototype is built and measured.",
    "In year one, we sign our first hotels in Bouira, Algiers and Adrar, open the platform across Algeria, and start courier returns.",
    "Then we form the company, add cities and hotels, and offer the service to airports, stations and shopping centres.",
    "And in two to five years: a trusted national service, measured by the objects returned to their owners.",
    "To get there, we need three things: first hotels and users, a registered activity with live payments, and about two point two four million dinars. Abdelmounaim will now conclude.",
  ] },
  conclusion: { speaker: "Abdelmounaim", lines: [
    "Thank you, Hocine. To conclude: a clear idea, one shared pool where reports are compared automatically, by meaning and by photo; built and measured; and a clear business model. We are ready for the pilot.",
    "Thank you for your attention. We welcome your questions.",
  ] },

  // Appendix: shown only if a question calls for it.
  appendix: { speaker: "", lines: ["Appendix: open the slide that answers the question, then come back here."] },
  scoring: { speaker: "", lines: ["If asked how a percentage is produced: details can only strengthen a pair that already looks alike; they never create one. Shown from 55 %, alert from 70 %."] },
  calibration: { speaker: "", lines: ["If asked about photos: the image model rates almost any two photos as similar, so below 0.65 now counts as no evidence. The confirmed pairs keep 60 to 85 %."] },
  hoteltest: { speaker: "", lines: ["Thesis Table 5.6. The test set was written before the first run, with look-alike items on purpose."] },
  performance: { speaker: "", lines: ["Thesis Table 5.7. Three-quarters of the memory is the two AI models; this sizes the servers."] },
  security: { speaker: "", lines: ["If asked about privacy: contact is shared only after approval; locked suggestions are stripped on the server."] },
  infrastructure: { speaker: "", lines: ["Thesis Chapter 4: one server for the pilot, seven for a regional company, eleven nationally."] },
  costdetail: { speaker: "", lines: ["Thesis Tables 6.3 and 6.4: 18,271 DZD a month for the pilot, 259,074 for the company."] },
  forecast: { speaker: "", lines: ["Thesis Tables 6.5 and 6.6: optimistic +13.96 M DZD cumulative; pessimistic positive in year five."] },
  risks: { speaker: "", lines: ["Each risk has a response already designed in the platform or in the plan."] },
  phases: { speaker: "", lines: ["The six phases of the project, from the architecture to the thesis."] },
  flow: { speaker: "", lines: ["The platform does the repetitive work; people take every decision."] },
  hotelscreens: { speaker: "", lines: ["The real screens of Sabtou Hotels: register, request form, poster, and parcel tracking in Arabic."] },
};

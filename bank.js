/* Phrase bank — kept in its own file so adding lines never means touching app logic.
 *
 * Every line here is used AT MOST ONCE, ever. The app records which lines have been
 * spent and removes them from the pool, so no two clients can ever be handed the same
 * sentence. That is the whole anti-fake design: reviews get filtered by Google (and
 * spotted by readers) when they share phrasing, so the size of this file is the real
 * limit on how many reviews the tool can produce before you must write new lines.
 *
 * TONE RULES for anything you add here. Real Google reviews are not well-written, and
 * polish is what makes a review look planted:
 *   - short sentences, often two of them, sometimes a fragment
 *   - no semicolons, no dashes, no "moreover", no balanced two-part clauses
 *   - plain words: good, proper, sahi, thanks, no issue, helped a lot
 *   - the odd concrete detail (a month, a number, a name) beats any adjective
 *   - never more than one compliment per line
 *
 * Slots: openers carry "{type} in {loc}", benefit lines carry the thing we actually did,
 * closers carry the recommendation. Placeholders: {brand} {type} {loc} {agent}.
 */
window.BANK = {
  en: {
    openers: [
      'Bought a {type} in {loc} through {brand} last month. Much easier than we expected.',
      'We got our {type} in {loc} with help from {brand}.',
      'Purchased a {type} in {loc} through {brand}.',
      'Was searching for a {type} in {loc} for almost a year. Then a friend sent me to {brand}.',
      'Finalised a {type} in {loc} through {brand}. Happy with how it went.',
      'Saw around eight or nine properties with {brand} before taking a {type} in {loc}.',
      'Took a {type} in {loc} through {brand} this year.',
      'Our search for a {type} in {loc} ended here.',
      'We are new to Bhiwadi. {brand} helped us buy a {type} in {loc} without much trouble.',
      'Bought a {type} in {loc} from {brand}. Good experience.',
      'Met three or four dealers before this. Ended up buying our {type} in {loc} through {brand}.',
      '{brand} showed us several {type} options in {loc} before we picked one.',
      'Shifted into our new {type} in {loc} last week. Deal was done by {brand}.',
      'My father bought a {type} in {loc} and {brand} handled the whole thing.',
      'Wanted a {type} in {loc} for investment. A colleague told me about {brand}.',
      'Closed a {type} in {loc} with {brand}. Everything was properly organised.',
      'Went to {brand} for a {type} in {loc} and bought within three weeks.',
      'Booked a {type} in {loc} through {brand}. It went exactly the way they told us it would.',
      'First property for us. A {type} in {loc}, bought through {brand}.',
      'Bought a {type} in {loc} through {brand} after my brother had a good experience with them.'
    ],
    closers: [
      'Would recommend them to anyone buying in {loc}.',
      'If you are looking in {loc}, talk to them first.',
      'Good experience overall. Thank you {agent}.',
      'Helpful people. Worth contacting if you are buying in Bhiwadi.',
      'Will go to them again for our next property.',
      'Recommended for anyone searching around {loc}.',
      'Thanks {agent} for making it easy.',
      'Already given their number to two friends looking in {loc}.',
      'Good team to deal with in Bhiwadi.',
      'No complaints. Would deal with them again.',
      'Fully satisfied with how the purchase was handled.',
      'Worth one visit if {loc} is on your list.',
      'Thank you {agent} and the team.',
      'A dealer you can actually trust here.',
      'Will contact them again when we buy next.',
      'Glad we did not go with the first dealer we met.',
      'Smooth and honest work.',
      'Anyone buying in {loc} should meet them once.',
      'Really appreciate the effort {agent} put in.',
      'Happy to recommend them.'
    ],
    openersOld: [
      'We bought our {type} in {loc} through {brand} in {when}. Writing this late but it deserves a review.',
      'It has been a while since we took our {type} in {loc} through {brand}. Still happy with the decision.',
      'Bought a {type} in {loc} from {brand} back in {when}. Should have written this earlier.',
      'We have been living in our {type} in {loc} since {when}. Bought it through {brand}.',
      'Took a {type} in {loc} through {brand} in {when}. Coming back now to say it worked out well.',
      'Long overdue review. {brand} sold us our {type} in {loc} and everything they said turned out to be true.',
      'Our {type} in {loc} was bought through {brand} a while back. No problem till date.',
      'Bought a {type} in {loc} with {brand} in {when}. Now that we have settled in I can say it was a good decision.',
      'It is more than a year since {brand} helped us buy our {type} in {loc}.',
      'We purchased a {type} in {loc} through {brand} in {when}. Writing this after living here for a while.',
      'Bought our {type} in {loc} from {brand} and we have been here since {when}.',
      'Our {type} in {loc} was registered in {when} by {brand}. Sharing the experience now.'
    ],
    closersOld: [
      'Still recommend them to anyone buying in {loc}.',
      'All this time later I have no complaints.',
      'Would go to them again, and I say that after actually living here.',
      'Theirs is still the first name I give when someone asks about {loc}.',
      'Late review, but a genuine one.',
      'Time has proved they were straight with us.',
      'Even now they pick up the phone if I call.',
      'Two of my neighbours bought through them after seeing our experience.',
      'Recommending them after living here, not just after the deal.',
      'Thanks {agent}. It has been a good time in this house.',
      'Happy with the decision even today.',
      'If you are buying in {loc}, they can be trusted.'
    ],
    openersSell: [
      'Sold my {type} in {loc} through {brand}.',
      'My {type} in {loc} was on sale for months. {brand} closed it in a few weeks.',
      'We sold our {type} in {loc} with the help of {brand}.',
      '{brand} handled the sale of our {type} in {loc}.',
      'Wanted to sell my {type} in {loc} quickly and they managed it.',
      'Gave my {type} in {loc} to {brand} after trying on my own for a long time.',
      'We were shifting out of Bhiwadi and {brand} sold our {type} in {loc} for us.',
      'My {type} in {loc} was lying vacant. {brand} found a buyer for it.',
      'Sold our {type} in {loc} through {brand} and bought again in the same city.',
      'Listed my {type} in {loc} with them and the response started within days.'
    ],
    openersSellOld: [
      'Sold my {type} in {loc} through {brand} back in {when}. Writing this late.',
      'We sold our {type} in {loc} in {when} through {brand} and the whole thing was clean.',
      'It has been a while since {brand} sold our {type} in {loc} for us.',
      '{brand} sold our {type} in {loc} in {when}. Payment and papers were all settled properly.',
      'A while back {brand} handled the sale of my {type} in {loc}. Sharing it now.',
      'Our {type} in {loc} was sold through {brand} in {when}. Nothing came up afterwards.'
    ],
    closersSell: [
      'Recommend them if you are trying to sell in {loc}.',
      'Good option if your property in {loc} is not moving.',
      'Thanks {agent} for closing it.',
      'Would list with them again.',
      'Honest people to sell through.',
      'If you are selling in Bhiwadi, worth talking to them.',
      'Happy with how the sale was handled.',
      'Have told two people in my society about them.',
      'No complaints from my side as a seller.',
      'Fair dealing on the seller side too, which is rare.'
    ],
    closersSellOld: [
      'Still recommend them to anyone selling in {loc}.',
      'Nothing came up even after all this time.',
      'Late review, but they deserve it.',
      'Would deal with them again if I sell anything else.',
      'Thanks {agent}. It was a clean deal.',
      'Even now I give their number to people selling in {loc}.'
    ],
    benefits: {
      sellprice: [
        'They got me a better price than the two offers I already had.',
        'They did not under quote my property just to close it fast.',
        'The rate they suggested was realistic, not an inflated figure to grab the listing.',
        'I got the full amount I had in mind after their negotiation.',
        'Best price I could have got in that project at that time.'
      ],
      sellspeed: [
        'It was sold within three weeks of giving it to them.',
        'I had tried on my own for months with no result. They closed it quickly.',
        'The buyer was arranged faster than I expected.',
        'From listing to token it took less than a month.',
        'They did not let it sit idle. Site visits started immediately.'
      ],
      sellbuyer: [
        'They brought only serious buyers, not people who wanted to look around.',
        'The buyer they found paid on time without any drama.',
        'Every visit was scheduled properly and someone from their side was present.',
        'They screened the buyers first, so my time was not wasted.',
        'No time pass visitors were sent to my flat.'
      ],
      sellpaper: [
        'Society dues, NOC and the registry paperwork were all coordinated by them.',
        'They explained the tax side before I agreed on the price.',
        'Payment came through the bank properly and they tracked every instalment.',
        'All the seller side documents were arranged by their team.',
        'Registry day was handled by them from both sides.'
      ],
      industrial: [
        'We took an industrial plot in the RIICO area and the allotment process was explained properly.',
        'They knew which RIICO industrial area suited our unit size and budget.',
        'RIICO land papers are a different game and they knew exactly what to check.',
        'They arranged a factory shed on rent first, and we bought the following year.',
        'Transfer and lease formalities for the industrial plot were handled by them.',
        'For industrial property in this belt they are the people to talk to.'
      ],
      possession: [
        'Possession was handed over on the date they had committed.',
        'We got the keys without any of the delays we had heard about from others.',
        'They followed up with the builder till the possession letter came through.',
        'The flat was handed over in the same condition we were shown. Nothing changed at the last minute.',
        'They came along at handover and checked the unit with us.',
        'Possession papers and the society formalities were completed with their help.',
        'Possession was fast, quicker than the project next door.',
        'The rooms are spacious, bigger than anything else we saw in this budget.'
      ],
      investment: [
        'We bought this purely as an investment and the rent has been steady since.',
        'They were clear about which projects rent out easily and which do not.',
        'They told us the realistic return instead of promising double money in three years.',
        'This is our second property through them. First one to live in, this one for investment.',
        'They told us to wait for the right unit rather than put money in the first thing available.',
        'Resale demand in this pocket is exactly what they said it would be.',
        'The ROI has been good and the rental income covers most of the EMI.',
        'We wanted something affordable, under 30 lakhs, and they found it without pushing us higher.',
        'They got us the best price in that project and the bank loan was easy.',
        'I am an NRI and invested from abroad. Everything here was handled by them.',
        'The property has appreciated well since, and resale value in this project is high.'
      ],
      locality: [
        'Market and school are both within walking distance, which is what we wanted.',
        'Roads and water supply in this pocket are much better than where we stayed before.',
        'The society is quiet and the security at the gate is proper.',
        'The highway is close, so going to Gurgaon is not a problem.',
        'There is a park inside the society and the kids use it every evening.',
        'Daily needs, chemist and a decent hospital are all nearby.',
        'Prime location, close to the highway, so the commute towards NCR is easy.',
        'It is a gated society, which was our main condition.',
        'Peaceful environment, not noisy like the main road side.',
        'We got a park facing unit, which they specially looked out for.',
        'The society is well maintained and the amenities actually work, not just in the brochure.'
      ],
      family: [
        'We wanted a family type society and this is exactly that.',
        'My parents stay with us, and the ground floor unit they suggested has worked out well.',
        'They understood we needed something near a school and showed us accordingly.',
        'Neighbours are decent families, which matters more than anything when you have children.',
        'My wife had a long list of requirements and they did not stop till all of it was covered.',
        'It is our first home as a family and they treated it that way.',
        'Safe society and the security is proper at all hours.',
        'There is a kids play area inside, my children are there every evening.',
        'Schools are close by, which was our first condition.'
      ],
      outstation: [
        'We are in Gurgaon and could not visit often, so they sent videos of every property.',
        'Most of it was done over WhatsApp because we do not stay in Bhiwadi.',
        'I am posted in another city and they managed everything with just two visits from me.',
        'They did a video walkthrough before we came down for the final visit.',
        'Coming from outside, we had no idea of the rates here. They were straight with us about it.',
        'They put everything on one day so we did not have to make trip after trip.'
      ],
      hindsight: [
        'Rent came exactly in the range they had told us.',
        'The area has developed the way they said it would.',
        'Papers have held up fine. No issue in mutation or anything after that.',
        'Possession came on time and nothing went wrong afterwards.',
        'The rate has gone up since we bought, so their advice on timing was right.',
        'All this time later there has been no dispute or hidden problem with the property.',
        'Water and power are exactly as they described, not better and not worse.',
        'We got a tenant within a month of putting it out, just as they had said.'
      ],
      paperwork: [
        'Registry and paperwork was handled by them from start to end. We hardly had to run around.',
        'They did the whole registry process. We visited the office only once.',
        'All documentation was managed by their team.',
        'Paperwork was the part I was worried about. They handled every bit of it.',
        'From agreement to registry, every paper was prepared by them.',
        'Registry day was fully arranged by them and finished in one visit.',
        'Documents were easy and the registry was hassle free.',
        'Registration was a smooth process from booking to handover of papers.'
      ],
      price: [
        'They got the price down more than I thought was possible.',
        'The final rate was better than anything else we were quoted.',
        'They kept pushing on the price instead of rushing us to close.',
        'We paid noticeably less than the first asking price.',
        'They knew the actual rate in that area so we did not overpay.',
        'The bargaining was done by them and it saved us a good amount.'
      ],
      legal: [
        'All papers were checked before we paid anything. That gave us peace of mind.',
        'Title and approvals were verified first. They also explained what each paper meant.',
        'Legal checking was done properly before we put in any money.',
        'One property had unclear papers and they told us straight away to leave it.',
        'Title and mutation were both confirmed before the token amount.',
        'They showed us the full chain of documents and explained it in simple language.',
        'They are RERA registered and showed us the certificate without us even asking.',
        'Clear paperwork throughout. Nothing was left vague or verbal.'
      ],
      fast: [
        'From the first site visit to registry it took about three weeks.',
        'Everything moved fast but it never felt rushed.',
        'Closed much quicker than we had planned for.',
        'The whole purchase was done within a month of my first call.',
        'No unnecessary delays at any stage.',
        'Possession came on the date they had told us.'
      ],
      transparent: [
        'No hidden charges anywhere. Whatever was told at the start is what we paid.',
        'Pricing was clear from day one. No surprise costs at the end.',
        'They were upfront about every cost including registry and brokerage.',
        'Brokerage was told at the beginning and it did not change later.',
        'Every rupee was explained before we paid it.',
        'Nothing extra came up at the end, which is rare here.',
        'Transparent pricing from the first meeting. No hidden charges later.',
        'Value for money in this budget is hard to find here, but they managed it.'
      ],
      loan: [
        'They also helped with the home loan file and coordinated with the bank.',
        'Loan work was handled by their team. That took a big load off us.',
        'They arranged the bank side along with the property.',
        'Our loan file was followed up till it got sanctioned.',
        'They told us which bank would approve faster for this property, and they were right.',
        'Loan documents were collected and submitted by them.'
      ],
      options: [
        'They only showed properties in our budget. No time wasted.',
        'No pressure at any point. The decision was left to us.',
        'They told us which properties were not worth seeing. That saved us weeks.',
        'We were never pushed towards a property just because it suited them.',
        'Everything they showed was within what we said we could spend.',
        'They told us to wait rather than settle for something wrong.',
        'An honest dealer, which is not easy to find in this market.',
        'We had shortlisted both ready to move and under construction options. They explained the risk in each.',
        'We were looking at a luxury villa and they showed only the ones actually worth the money.'
      ],
      support: [
        'Even after registry they helped with possession and mutation.',
        'They stayed available after the deal for the remaining formalities.',
        'Follow up after the sale was as good as before it.',
        'Electricity and water connection work was also sorted with their help.',
        'They still pick up the phone months after the purchase.',
        'Possession and handover were arranged without us chasing anyone.'
      ],
      area: [
        'They know the area well and told us honestly which pockets to avoid.',
        'They explained the good and bad of each society in {loc}.',
        'We got a realistic picture of what living in {loc} is actually like.',
        'They told us the truth about water, power and connectivity in {loc} before we decided.',
        'Their reading of which parts of {loc} will hold value was practical.',
        'They explained how {loc} compares with the nearby areas without overselling.',
        'We looked around Chopanki and Khushkhera as well. They gave the honest picture of each.'
      ],
      responsive: [
        'Whenever we called or messaged, reply came the same day.',
        'They stayed available on WhatsApp and answered every small doubt.',
        'Every question was answered patiently, however basic it was.',
        'Even on a Sunday they responded when we needed something urgently.',
        'Never had to follow up twice for anything.',
        'Calls were always picked up, which is not common with dealers here.',
        'A reliable broker who does what he says he will do.'
      ]
    }
  },

  hinglish: {
    openers: [
      '{brand} se humne {loc} mein {type} liya. Pura process kaafi smooth raha.',
      '{loc} mein {type} dhundhne mein {brand} ne bahut help ki.',
      '{loc} mein {type} ke liye kaafi jagah dekhi, phir {brand} se baat hui.',
      'Abhi {brand} ke through {loc} mein ek {type} finalise kiya hai.',
      'Humne {loc} mein {type} {brand} se liya hai. Experience acha raha.',
      '{brand} ki wajah se {loc} mein apna {type} mil gaya.',
      'Pehli baar property li hai. {loc} mein {type}, aur {brand} ne puri guidance di.',
      'Do mahine dhundhne ke baad {brand} ke through {loc} mein {type} liya.',
      'Dost ne inka naam bataya tha. {loc} mein {type} humne inhi se liya.',
      '{loc} mein {type} ke liye teen-chaar dealer dekhe. Deal sabse achi inhone karayi.',
      'Naye {type} mein shift ho gaye hain {loc} mein. Deal {brand} ne karayi thi.',
      'Investment ke liye {loc} mein {type} dekh raha tha. {brand} ne sahi option dikhaya.',
      '{brand} ne {loc} mein kaafi {type} dikhaye, phir humne ek finalise kiya.',
      'Ghar ke liye {loc} mein {type} liya. Pura kaam {brand} ne sambhala.'
    ],
    closers: [
      '{loc} mein property dekh rahe ho to inse zaroor milna.',
      'Recommend karunga, khaaskar agar {loc} area dekh rahe ho.',
      'Overall acha raha. Thank you {agent}.',
      'Bhiwadi mein property ke liye achi team hai.',
      'Aage bhi zarurat padi to inhi se lenge.',
      'Thanks {agent}, sab aasan kar diya.',
      'Do dost ko inka number de chuka hoon.',
      'Bharosemand log hain. Bina tension ke kaam ho jata hai.',
      'Koi shikayat nahi. Dobara bhi inhi se karenge.',
      '{loc} mein lena hai to ek baar mil lena chahiye.',
      'Puri deal saaf rahi. Acha laga.',
      'Thanks {agent}, humare liye puri mehnat ki aapne.',
      'Bhiwadi mein naye ho to inse baat kar lo.',
      'Ache dealer hain. Recommend karta hoon.'
    ],
    openersOld: [
      'Humne {loc} mein apna {type} {brand} se {when} mein liya tha. Review likhne mein der ho gayi.',
      'Kaafi time ho gaya humein {loc} wala {type} liye hue. Aaj bhi decision sahi lagta hai.',
      '{when} mein {brand} se {loc} mein {type} liya tha. Ab tak koi dikkat nahi.',
      'Hum {loc} wale {type} mein {when} se reh rahe hain. Deal {brand} ne karayi thi.',
      'Der se likh raha hoon. {brand} ne humein {loc} mein {type} dilaya tha aur jo bola tha wahi nikla.',
      '{when} mein {brand} ke through {loc} mein {type} liya. Aaj kehna chahunga ki sahi kiya.',
      'Ek saal se zyada ho gaya {brand} se {loc} mein {type} lete hue.',
      'Humara {loc} wala {type} {when} mein register hua tha, {brand} ne karaya tha.'
    ],
    closersOld: [
      'Aaj bhi {loc} mein lene walon ko inhi ka naam deta hoon.',
      'Itne time baad bhi koi shikayat nahi.',
      'Rehne ke baad likh raha hoon, sirf deal ke baad nahi.',
      'Der se sahi, par sacchi baat likh raha hoon.',
      'Time ne sabit kar diya ki inhone sach bola tha.',
      'Aaj bhi phone karo to uthate hain.',
      'Do padosiyon ne humara experience dekh kar inse hi liya.',
      'Thanks {agent}. Ghar mein time acha guzra hai.'
    ],
    openersSell: [
      'Maine apna {type} {loc} mein {brand} ke through becha.',
      '{loc} wala {type} kai mahine se bik nahi raha tha. {brand} ne kuch hafton mein karwa diya.',
      '{brand} ne humara {loc} wala {type} bikwaya.',
      'Khud kaafi koshish ki, phir {loc} wala {type} {brand} ko de diya.',
      'Bhiwadi se shift ho rahe the, {loc} wala {type} {brand} ne bech diya.',
      '{loc} wala {type} khaali pada tha. {brand} ne buyer dhundh diya.'
    ],
    openersSellOld: [
      '{when} mein {brand} ke through {loc} wala {type} becha tha. Review likhne mein der ho gayi.',
      'Humne {loc} wala {type} {when} mein {brand} se bikwaya tha, sab kuch saaf raha.',
      'Kaafi time ho gaya, {brand} ne humara {loc} wala {type} bikwaya tha.',
      '{loc} wala {type} {when} mein bika tha inke through. Baad mein koi dikkat nahi aayi.'
    ],
    closersSell: [
      'Bechna hai {loc} mein to inse baat karo.',
      'Agar aapki property nahi bik rahi to ye sahi option hain.',
      'Thanks {agent}, deal karwa di.',
      'Dobara bhi inhi ko dunga.',
      'Bechne ke liye imaandar log hain.',
      'Seller side par bhi sahi vyavhar, ye baat kam milti hai.'
    ],
    closersSellOld: [
      'Aaj bhi {loc} mein bechne walon ko inka naam deta hoon.',
      'Itne time baad bhi koi dikkat nahi aayi.',
      'Der se likh raha hoon, par ye deserve karte hain.',
      'Thanks {agent}. Deal saaf thi.'
    ],
    benefits: {
      sellprice: [
        'Jo do offer mere paas the, unse behtar rate inhone dilwaya.',
        'Jaldi bechne ke chakkar mein rate kam nahi karaya.',
        'Listing lene ke liye jhootha uncha rate nahi bataya, sach bataya.'
      ],
      sellspeed: [
        'Inhe dene ke teen hafte mein bik gaya.',
        'Khud mahino koshish ki thi, inhone jaldi karwa diya.',
        'Dene ke turant baad visit shuru ho gaye the.'
      ],
      sellbuyer: [
        'Sirf serious buyer laye, time pass wale nahi.',
        'Jo buyer laye usne paisa time par diya, koi drama nahi.',
        'Har visit fix time par karwayi aur khud saath rahe.'
      ],
      sellpaper: [
        'Society dues, NOC aur registry ka kaam inhone hi karwaya.',
        'Rate final karne se pehle tax wali baat samjha di.',
        'Payment bank se sahi tarike se aayi, har instalment ka hisaab rakha.'
      ],
      industrial: [
        'RIICO area mein industrial plot liya, allotment ka process theek se samjhaya.',
        'Factory shed pehle rent par dilwaya, baad mein humne khareed liya.',
        'RIICO land ke kagaz alag hote hain, inhe puri jaankari hai.'
      ],
      possession: [
        'Possession usi date par mila jo inhone boli thi.',
        'Chaabi milne mein wo delay nahi hua jo doosron ke saath hota hai.',
        'Builder se follow up karke possession letter inhone hi nikalwaya.',
        'Handover ke time ye khud saath the aur flat check karaya.',
        'Possession jaldi mila, saath wale project se bhi pehle.'
      ],
      investment: [
        'Humne ye sirf investment ke liye liya tha aur kiraya tab se regular aa raha hai.',
        'Kaunse project mein kiraya jaldi lagta hai, ye saaf bataya.',
        'Teen saal mein paisa double jaisa jhootha vaada nahi kiya, sahi return bataya.',
        'Ye humari doosri property hai inse. Pehli rehne ke liye, ye investment ke liye.',
        'ROI acha raha hai, rental income se EMI nikal jati hai.',
        'Budget 30 lakh ke andar chahiye tha, bina upar dhakele wahi dilwaya.',
        'Bank loan bhi aasani se ho gaya aur rate bhi best mila.'
      ],
      locality: [
        'Market aur school dono paidal doori par hain, yahi chahiye tha.',
        'Is pocket mein sadak aur paani pehle wali jagah se kaafi behtar hai.',
        'Society shaant hai aur gate par security theek hai.',
        'Highway paas hai to Gurgaon aana jaana easy rehta hai.',
        'Prime location hai, highway paas hai to NCR aana jaana aasan.',
        'Gated society chahiye thi, wahi mili.',
        'Society well maintained hai aur amenities sach mein chalti hain.'
      ],
      family: [
        'Humein family type society chahiye thi aur ye bilkul waisi hai.',
        'Mummy papa saath rehte hain, inhone ground floor wala unit suggest kiya jo sahi raha.',
        'School ke paas chahiye tha, us hisaab se hi property dikhayi.',
        'Aas paas sharif family hain, bachchon ke liye yahi sabse zaruri hai.',
        'Society safe hai aur security 24 ghante rehti hai.',
        'Andar kids play area hai, bachche roz shaam ko wahin rehte hain.'
      ],
      outstation: [
        'Hum Gurgaon mein hain, zyada aa nahi paate the, isliye har property ki video bheji.',
        'Bhiwadi ke bahar rehte hain to zyadatar kaam WhatsApp par hi ho gaya.',
        'Doosre sheher mein posting hai, sirf do baar aana pada, baaki inhone sambhal liya.',
        'Bahar se hone ki wajah se rate ka andaza nahi tha. Inhone sach bataya.'
      ],
      hindsight: [
        'Kiraya bilkul utna hi aaya jitna inhone bataya tha.',
        'Area waise hi develop hua jaise inhone kaha tha.',
        'Kagaz aaj tak sahi hain. Mutation mein bhi koi dikkat nahi aayi.',
        'Rate tab se badh gaya hai, timing ki salah inki sahi thi.'
      ],
      paperwork: [
        'Registry aur paperwork ka pura kaam inhone sambhala. Humein bhaag-daud nahi karni padi.',
        'Saare document aur registry ka kaam inki team ne kiya.',
        'Agreement se registry tak har kagaz inhone taiyar karaya.',
        'Registry wale din ka pura intezam inhone kiya. Ek hi visit mein kaam ho gaya.',
        'Document ka kaam aasan tha aur registry bilkul hassle free rahi.'
      ],
      price: [
        'Rate bhi budget mein negotiate karwa diya.',
        'Final price baaki jagah se kaafi behtar tha.',
        'Us area ka sahi rate inhe pata tha, isliye zyada paisa nahi laga.',
        'Bargaining inhone khud ki. Kaafi paisa bach gaya.'
      ],
      legal: [
        'Paise dene se pehle saare paper check karaye. Bharosa ban gaya.',
        'Title aur approval pehle verify kiye. Har paper samjhaya bhi.',
        'Ek property ke paper clear nahi the. Inhone seedha mana kar diya.',
        'Token dene se pehle title aur mutation dono confirm karaye.',
        'RERA registered hain, certificate bina maange hi dikha diya.'
      ],
      fast: [
        'Site visit se registry tak sab teen hafte mein ho gaya.',
        'Kaam jaldi hua par jaldbaazi feel nahi hui.',
        'Pehli call ke ek mahine ke andar deal complete ho gayi.',
        'Kisi bhi stage par bekaar ki deri nahi hui.'
      ],
      transparent: [
        'Koi hidden charge nahi. Jo shuru mein bataya wahi laga.',
        'Har cost pehle se clear thi. End mein koi surprise nahi.',
        'Brokerage shuru mein hi bata diya tha. Baad mein badla nahi.',
        'Har kharcha samjha kar liya. Kuch chupaya nahi.',
        'Shuru se transparent pricing thi. Baad mein koi hidden charge nahi.'
      ],
      loan: [
        'Home loan ki file aur bank ka kaam bhi inhone karwaya.',
        'Loan mein bhi puri help ki. Bank se khud baat ki.',
        'Kis bank se jaldi sanction hoga, ye sahi bataya.',
        'Loan ke saare document inki team ne jama karaye.'
      ],
      options: [
        'Sirf budget wali property dikhayi. Time waste nahi kiya.',
        'Koi pressure nahi dala. Decision humara hi tha.',
        'Kaunsi property dekhne layak nahi, ye bhi saaf bataya.',
        'Apne fayde ke liye kisi property ki taraf nahi dhakela.',
        'Imaandar dealer hain, is market mein ye baat badi hai.',
        'Ready to move aur under construction dono dikhaye, dono ka risk saaf bataya.'
      ],
      support: [
        'Registry ke baad possession aur mutation mein bhi help ki.',
        'Deal ke baad bhi baaki kaam ke liye available rahe.',
        'Bijli-paani ke connection ka kaam bhi inhi ki madad se hua.',
        'Aaj bhi phone uthate hain. Deal ko mahine ho gaye.'
      ],
      area: [
        '{loc} ka area inhe ache se pata hai. Kahan lena sahi hai, saaf bataya.',
        'Har society ke fayde aur kami dono bataye.',
        '{loc} mein paani, bijli aur connectivity ki sahi baat pehle hi bata di.',
        '{loc} aur aas-paas ke area ka farak bina badhaye samjhaya.'
      ],
      responsive: [
        'Jab bhi call ya message kiya, usi din reply mila.',
        'WhatsApp par hamesha available rahe. Har chhoti baat samjhai.',
        'Sunday ko bhi zarurat padi to jawab mila.',
        'Kisi cheez ke liye do baar follow up nahi karna pada.'
      ]
    }
  },

  hi: {
    openers: [
      'हमने {brand} से {loc} में {type} लिया। पूरी प्रक्रिया आसान रही।',
      '{loc} में {type} खोजने में {brand} ने काफी मदद की।',
      'काफी समय से {loc} में {type} देख रहे थे। फिर {brand} से बात हुई।',
      'अभी {brand} के ज़रिए {loc} में एक {type} लिया है।',
      '{brand} की वजह से {loc} में अपना {type} मिल गया।',
      'पहली बार प्रॉपर्टी ली है। {loc} में {type}, और {brand} ने पूरी जानकारी दी।',
      'दोस्त ने इनका नाम बताया था। {loc} में {type} हमने इन्हीं से लिया।',
      '{loc} में {type} के लिए तीन-चार डीलर देखे। सबसे अच्छा सौदा इन्होंने कराया।',
      'नए {type} में शिफ्ट हो गए हैं {loc} में। सौदा {brand} ने कराया था।',
      'निवेश के लिए {loc} में {type} देख रहा था। {brand} ने सही विकल्प दिखाया।',
      '{brand} ने {loc} में कई {type} दिखाए, फिर हमने एक तय किया।',
      'घर के लिए {loc} में {type} लिया। पूरा काम {brand} ने संभाला।'
    ],
    closers: [
      '{loc} में प्रॉपर्टी देख रहे हैं तो इनसे ज़रूर मिलें।',
      'भिवाड़ी में प्रॉपर्टी के लिए अच्छी टीम है।',
      'कुल मिलाकर अच्छा रहा। धन्यवाद {agent}।',
      'आगे भी ज़रूरत पड़ी तो इन्हीं से लेंगे।',
      '{loc} के आसपास खोज रहे लोगों को सुझाव दूंगा।',
      'दो दोस्तों को इनका नंबर दे चुका हूं।',
      'कोई शिकायत नहीं। दोबारा भी इन्हीं से करेंगे।',
      '{loc} में लेना है तो एक बार मिल लेना चाहिए।',
      'पूरा सौदा साफ रहा। अच्छा लगा।',
      'धन्यवाद {agent}, हमारे लिए पूरी मेहनत की।',
      'भिवाड़ी में नए हैं तो इनसे बात कर लें।',
      'अच्छे डीलर हैं। सुझाव दूंगा।'
    ],
    openersOld: [
      'हमने {loc} में अपना {type} {brand} से {when} में लिया था। समीक्षा लिखने में देर हो गई।',
      'काफी समय हो गया {loc} वाला {type} लिए हुए। आज भी फैसला सही लगता है।',
      '{when} में {brand} से {loc} में {type} लिया था। अब तक कोई दिक्कत नहीं।',
      'हम {loc} वाले {type} में {when} से रह रहे हैं। सौदा {brand} ने कराया था।',
      'देर से लिख रहा हूं। {brand} ने {loc} में {type} दिलाया था और जो कहा वही निकला।',
      '{when} में {brand} के ज़रिए {loc} में {type} लिया। आज कहूंगा कि सही किया।',
      'एक साल से ज़्यादा हो गया {brand} से {loc} में {type} लेते हुए।',
      'हमारा {loc} वाला {type} {when} में रजिस्टर हुआ था, {brand} ने कराया था।'
    ],
    closersOld: [
      'आज भी {loc} में लेने वालों को इन्हीं का नाम देता हूं।',
      'इतने समय बाद भी कोई शिकायत नहीं।',
      'रहने के बाद लिख रहा हूं, सिर्फ सौदे के बाद नहीं।',
      'देर से सही, पर सच्ची बात लिख रहा हूं।',
      'समय ने साबित कर दिया कि इन्होंने सच कहा था।',
      'आज भी फोन करो तो उठाते हैं।',
      'दो पड़ोसियों ने हमारा अनुभव देखकर इन्हीं से लिया।',
      'धन्यवाद {agent}। घर में समय अच्छा बीता है।'
    ],
    openersSell: [
      'मैंने अपना {type} {loc} में {brand} के ज़रिए बेचा।',
      '{loc} वाला {type} कई महीने से नहीं बिक रहा था। {brand} ने कुछ हफ्तों में करा दिया।',
      '{brand} ने हमारा {loc} वाला {type} बिकवाया।',
      'खुद काफी कोशिश की, फिर {loc} वाला {type} {brand} को दे दिया।',
      'भिवाड़ी से शिफ्ट हो रहे थे, {loc} वाला {type} {brand} ने बेच दिया।',
      '{loc} वाला {type} खाली पड़ा था। {brand} ने खरीदार ढूंढ दिया।'
    ],
    openersSellOld: [
      '{when} में {brand} के ज़रिए {loc} वाला {type} बेचा था। लिखने में देर हो गई।',
      'हमने {loc} वाला {type} {when} में इनसे बिकवाया था, सब साफ रहा।',
      'काफी समय हो गया, {brand} ने हमारा {loc} वाला {type} बिकवाया था।',
      '{loc} वाला {type} {when} में बिका था। बाद में कोई दिक्कत नहीं आई।'
    ],
    closersSell: [
      '{loc} में बेचना है तो इनसे बात करें।',
      'अगर आपकी प्रॉपर्टी नहीं बिक रही तो ये सही विकल्प हैं।',
      'धन्यवाद {agent}, सौदा करा दिया।',
      'दोबारा भी इन्हीं को दूंगा।',
      'बेचने के लिए ईमानदार लोग हैं।',
      'विक्रेता की तरफ से भी सही व्यवहार, यह कम मिलता है।'
    ],
    closersSellOld: [
      'आज भी {loc} में बेचने वालों को इनका नाम देता हूं।',
      'इतने समय बाद भी कोई दिक्कत नहीं आई।',
      'देर से लिख रहा हूं, पर ये इसके हकदार हैं।',
      'धन्यवाद {agent}। सौदा साफ था।'
    ],
    benefits: {
      sellprice: [
        'जो दो प्रस्ताव मेरे पास थे, उनसे बेहतर रेट इन्होंने दिलवाया।',
        'जल्दी बेचने के चक्कर में रेट कम नहीं कराया।',
        'लिस्टिंग लेने के लिए झूठा ऊंचा रेट नहीं बताया।'
      ],
      sellspeed: [
        'इन्हें देने के तीन हफ्ते में बिक गया।',
        'खुद महीनों कोशिश की थी, इन्होंने जल्दी करा दिया।',
        'प्रॉपर्टी खाली नहीं पड़ी रही, विज़िट तुरंत शुरू हो गए।'
      ],
      sellbuyer: [
        'सिर्फ गंभीर खरीदार लाए, समय बर्बाद करने वाले नहीं।',
        'जो खरीदार लाए उसने पैसा समय पर दिया।',
        'हर विज़िट तय समय पर कराई और खुद साथ रहे।'
      ],
      sellpaper: [
        'सोसाइटी ड्यूज़, एनओसी और रजिस्ट्री का काम इन्होंने ही कराया।',
        'रेट तय करने से पहले टैक्स वाली बात समझा दी।',
        'भुगतान बैंक से सही तरीके से आया, हर किस्त का हिसाब रखा।'
      ],
      industrial: [
        'रीको एरिया में औद्योगिक प्लॉट लिया, आवंटन की प्रक्रिया ठीक से समझाई।',
        'फैक्ट्री शेड पहले किराए पर दिलवाया, बाद में हमने खरीद लिया।',
        'रीको ज़मीन के कागज़ अलग होते हैं, इन्हें पूरी जानकारी है।'
      ],
      possession: [
        'पज़ेशन उसी तारीख को मिला जो इन्होंने बताई थी।',
        'चाबी मिलने में वह देरी नहीं हुई जो दूसरों के साथ होती है।',
        'बिल्डर से फॉलो अप करके पज़ेशन लेटर इन्होंने ही निकलवाया।',
        'हैंडओवर के समय ये खुद साथ थे और फ्लैट जांच कराया।',
        'पज़ेशन जल्दी मिला, साथ वाले प्रोजेक्ट से भी पहले।'
      ],
      investment: [
        'हमने यह सिर्फ निवेश के लिए लिया था और किराया तब से नियमित आ रहा है।',
        'किस प्रोजेक्ट में किराया जल्दी लगता है, यह साफ बताया।',
        'तीन साल में पैसा दोगुना जैसा झूठा वादा नहीं किया, सही रिटर्न बताया।',
        'यह इनसे हमारी दूसरी प्रॉपर्टी है। पहली रहने के लिए, यह निवेश के लिए।',
        'रिटर्न अच्छा रहा है, किराए से ईएमआई निकल जाती है।',
        'बजट तीस लाख के अंदर चाहिए था, बिना ऊपर धकेले वही दिलवाया।',
        'बैंक लोन भी आसानी से हो गया और रेट भी सबसे अच्छा मिला।'
      ],
      locality: [
        'बाज़ार और स्कूल दोनों पैदल दूरी पर हैं, यही चाहिए था।',
        'इस इलाके में सड़क और पानी पहले वाली जगह से काफी बेहतर है।',
        'सोसाइटी शांत है और गेट पर सुरक्षा ठीक है।',
        'हाईवे पास है तो गुड़गांव आना जाना आसान रहता है।',
        'प्राइम लोकेशन है, हाईवे पास है तो एनसीआर आना जाना आसान।',
        'गेटेड सोसाइटी चाहिए थी, वही मिली।',
        'सोसाइटी अच्छी तरह मेंटेन है और सुविधाएं सच में काम करती हैं।'
      ],
      family: [
        'हमें फैमिली टाइप सोसाइटी चाहिए थी और यह बिल्कुल वैसी ही है।',
        'माता पिता साथ रहते हैं, इन्होंने ग्राउंड फ्लोर वाला घर सुझाया जो सही रहा।',
        'स्कूल के पास चाहिए था, उसी हिसाब से प्रॉपर्टी दिखाई।',
        'आस पास शरीफ परिवार हैं, बच्चों के लिए यही सबसे ज़रूरी है।',
        'सोसाइटी सुरक्षित है और सुरक्षा चौबीस घंटे रहती है।',
        'अंदर बच्चों के खेलने की जगह है, बच्चे रोज़ शाम वहीं रहते हैं।'
      ],
      outstation: [
        'हम गुड़गांव में हैं, ज़्यादा आ नहीं पाते थे, इसलिए हर प्रॉपर्टी की वीडियो भेजी।',
        'भिवाड़ी के बाहर रहते हैं तो ज़्यादातर काम व्हाट्सएप पर ही हो गया।',
        'दूसरे शहर में नौकरी है, सिर्फ दो बार आना पड़ा, बाकी इन्होंने संभाल लिया।',
        'बाहर से होने की वजह से रेट का अंदाज़ा नहीं था। इन्होंने सच बताया।'
      ],
      hindsight: [
        'किराया बिल्कुल उतना ही आया जितना इन्होंने बताया था।',
        'इलाका वैसे ही विकसित हुआ जैसा इन्होंने कहा था।',
        'कागज़ आज तक सही हैं। म्यूटेशन में भी कोई दिक्कत नहीं आई।',
        'रेट तब से बढ़ गया है, समय को लेकर इनकी सलाह सही थी।'
      ],
      paperwork: [
        'रजिस्ट्री और कागज़ी काम इन्होंने संभाला। हमें दौड़-भाग नहीं करनी पड़ी।',
        'सारे दस्तावेज़ और रजिस्ट्री का काम इनकी टीम ने किया।',
        'एग्रीमेंट से रजिस्ट्री तक हर कागज़ इन्होंने तैयार कराया।',
        'रजिस्ट्री वाले दिन का पूरा इंतज़ाम इन्होंने किया। एक ही बार में काम हो गया।',
        'दस्तावेज़ का काम आसान था और रजिस्ट्री बिल्कुल परेशानी रहित रही।'
      ],
      price: [
        'रेट भी बजट में करा दिया।',
        'अंतिम कीमत बाकी जगहों से बेहतर रही।',
        'उस इलाके का सही रेट इन्हें पता था, इसलिए ज़्यादा पैसा नहीं लगा।',
        'मोल-भाव इन्होंने खुद किया। अच्छी बचत हुई।'
      ],
      legal: [
        'पैसे देने से पहले सारे कागज़ जांचे। भरोसा बन गया।',
        'टाइटल और अप्रूवल पहले जांचे। हर कागज़ समझाया भी।',
        'एक प्रॉपर्टी के कागज़ साफ नहीं थे। इन्होंने सीधा मना कर दिया।',
        'टोकन देने से पहले टाइटल और म्यूटेशन दोनों जांचे।',
        'ये रेरा रजिस्टर्ड हैं, प्रमाणपत्र बिना मांगे ही दिखा दिया।'
      ],
      fast: [
        'साइट विज़िट से रजिस्ट्री तक सब तीन हफ्ते में हो गया।',
        'काम जल्दी हुआ पर जल्दबाज़ी नहीं लगी।',
        'पहली कॉल के एक महीने में सौदा पूरा हो गया।',
        'किसी भी चरण पर बेवजह देरी नहीं हुई।'
      ],
      transparent: [
        'कोई छिपा चार्ज नहीं। जो शुरू में बताया वही लगा।',
        'हर खर्च पहले से साफ था। अंत में कोई सरप्राइज़ नहीं।',
        'ब्रोकरेज शुरू में ही बता दिया था। बाद में बदला नहीं।',
        'हर रुपया समझाकर लिया। कुछ छिपाया नहीं।',
        'शुरू से पारदर्शी कीमत थी। बाद में कोई छिपा चार्ज नहीं।'
      ],
      loan: [
        'होम लोन की फाइल और बैंक का काम भी इन्होंने कराया।',
        'लोन में भी पूरी मदद की। बैंक से खुद बात की।',
        'किस बैंक से जल्दी मंजूरी मिलेगी, यह सही बताया।',
        'लोन के सारे कागज़ इनकी टीम ने जमा कराए।'
      ],
      options: [
        'सिर्फ बजट वाली प्रॉपर्टी दिखाई। समय बर्बाद नहीं किया।',
        'कोई दबाव नहीं डाला। निर्णय हमारा ही रहा।',
        'कौन सी प्रॉपर्टी देखने लायक नहीं, यह भी साफ बताया।',
        'अपने फायदे के लिए किसी प्रॉपर्टी की तरफ नहीं धकेला।',
        'ईमानदार डीलर हैं, इस बाज़ार में यह बड़ी बात है।',
        'रेडी टू मूव और निर्माणाधीन दोनों दिखाए, दोनों का जोखिम साफ बताया।'
      ],
      support: [
        'रजिस्ट्री के बाद पज़ेशन और म्यूटेशन में भी मदद की।',
        'सौदे के बाद भी बाकी काम के लिए उपलब्ध रहे।',
        'बिजली-पानी के कनेक्शन का काम भी इन्हीं की मदद से हुआ।',
        'आज भी फोन उठाते हैं। सौदे को महीनों हो गए।'
      ],
      area: [
        '{loc} का इलाका इन्हें अच्छे से पता है। कहां लेना सही है, साफ बताया।',
        'हर सोसाइटी के फायदे और कमी दोनों बताए।',
        '{loc} में पानी, बिजली और कनेक्टिविटी की सही बात पहले ही बता दी।',
        '{loc} और आसपास के इलाकों का फर्क बिना बढ़ाए समझाया।'
      ],
      responsive: [
        'जब भी कॉल या मैसेज किया, उसी दिन जवाब मिला।',
        'व्हाट्सएप पर हमेशा उपलब्ध रहे। हर छोटी बात समझाई।',
        'रविवार को भी ज़रूरत पड़ी तो जवाब मिला।',
        'किसी चीज़ के लिए दो बार फॉलो अप नहीं करना पड़ा।'
      ]
    }
  }
};

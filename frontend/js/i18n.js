// English / Kinyarwanda switch.
//
// The pages are written in English. When Kinyarwanda is chosen, every piece of text
// whose English wording is in the dictionary below is swapped, including text the
// scripts add later (a MutationObserver watches for it). Scripts can also call t()
// for sentences with numbers in them, e.g. t('{amount} still needed', { amount }).
//
// The translations were drafted for the pilot and should be reviewed by a native
// speaker before a wider launch. Missing entries simply stay in English.

const RW = {
  // Header, menus and page titles
  'Empower Nyamagabe | School fees and health cover for families in Nyamagabe': 'Empower Nyamagabe | Amafaranga y\'ishuri na mituweli ku miryango yo mu Nyamagabe',
  'Log in | Empower Nyamagabe': 'Injira | Empower Nyamagabe',
  'Create an account | Empower Nyamagabe': 'Fungura konti | Empower Nyamagabe',
  'Impact | Empower Nyamagabe': 'Ibyagezweho | Empower Nyamagabe',
  'Receipt | Empower Nyamagabe': 'Inyemezabwishyu | Empower Nyamagabe',
  'Reset password | Empower Nyamagabe': 'Hindura ijambo ry\'ibanga | Empower Nyamagabe',
  About: 'Abo turi bo',
  'How it works': 'Uko bikora',
  Families: 'Imiryango',
  'Why it matters': 'Impamvu ari ingenzi',
  Impact: 'Ibyagezweho',
  'Log in': 'Injira',
  'Sign up': 'Iyandikishe',
  Dashboard: 'Konti yanjye',
  'Log out': 'Sohoka',
  'Open menu': 'Fungura menu',
  'Pilot version: payments run in Flutterwave test mode. No real money is collected or paid out.':
    'Iki ni igerageza: kwishyura bikorerwa mu buryo bw\'igerageza bwa Flutterwave. Nta mafaranga nyayo yakirwa cyangwa yishyurwa.',

  // Home page
  'Nyamagabe District, Southern Province': 'Akarere ka Nyamagabe, Intara y\'Amajyepfo',
  'Help a child stay in school and a family stay insured.': 'Fasha umwana kuguma mu ishuri n\'umuryango kugira mituweli.',
  "Some families here can't pay for both school fees and Mutuelle de Santé, so one goes unpaid. Choose a family checked by two local leaders, give from 100 RWF with Mobile Money or card, and follow your gift until the school or health office receipt has been checked.":
    'Imiryango imwe hano ntishobora kwishyura amafaranga y\'ishuri na mituweli icyarimwe, bityo kimwe kigasigara kitishyuwe. Hitamo umuryango wagenzuwe n\'abayobozi b\'ibanze babiri, utange guhera ku 100 RWF ukoresheje Mobile Money cyangwa ikarita, kandi ukurikirane impano yawe kugeza inyemezabwishyu y\'ishuri cyangwa y\'ivuriro igenzuwe.',
  'Choose a family': 'Hitamo umuryango',
  'Giving you can follow from start to finish': 'Inkunga ushobora gukurikirana kuva itangiye kugeza irangiye',
  "Empower Nyamagabe helps families in Nyamagabe District with two costs that decide a lot: school fees, and Mutuelle de Santé, the community health insurance that covers a household when someone falls ill. When a family can't afford both, children are often the ones who leave school.":
    'Empower Nyamagabe ifasha imiryango yo mu Karere ka Nyamagabe kubona ibintu bibiri by\'ingenzi: amafaranga y\'ishuri na mituweli, ubwisungane mu kwivuza burinda urugo iyo umuntu arwaye. Iyo umuryango udashobora kwishyura byombi, akenshi abana ni bo bava mu ishuri.',
  "Families are put forward by Umudugudu and Ubudehe leaders who know them, and a second person checks each one. Every donation is recorded against one family and one need. Once a family's need is covered, Empower Nyamagabe pays the school or the Mutuelle de Santé office directly, never the family in cash, and records the institution's receipt.":
    'Imiryango itangwa n\'abayobozi b\'Umudugudu n\'ab\'Ubudehe bayizi, kandi undi muntu wa kabiri akagenzura buri umwe. Buri nkunga yandikwa ku muryango umwe n\'icyo ukeneye kimwe. Iyo ibyo umuryango ukeneye byuzuye, Empower Nyamagabe yishyura ishuri cyangwa ibiro bya mituweli ubwayo, ntiha umuryango amafaranga mu ntoki, kandi ikabika inyemezabwishyu y\'icyo kigo.',
  'Every family is approved by a second person before you can see it.': 'Buri muryango wemezwa n\'undi muntu wa kabiri mbere y\'uko uwubona.',
  'Names, phone numbers and villages are never shown to donors.': 'Amazina, nimero za telefoni n\'imidugudu ntibigaragarizwa abaterankunga.',
  'No bank account needed. Mobile Money works.': 'Ntukeneye konti ya banki. Mobile Money irakora.',
  'What your donation pays for': 'Icyo inkunga yawe yishyura',
  'School fees': 'Amafaranga y\'ishuri',
  'Term fees for children in primary and secondary school.': 'Amafaranga y\'igihembwe ku bana biga amashuri abanza n\'ayisumbuye.',
  'Mutuelle de Santé': 'Mituweli',
  'The yearly health insurance contribution for a household.': 'Umusanzu wa mituweli w\'umwaka ku rugo.',
  'Nothing else': 'Nta kindi',
  'Your money goes to the need you chose. Your history shows the family, and later the school or health office that was paid and its receipt number.':
    'Amafaranga yawe ajya ku cyo wahisemo. Amateka yawe yerekana umuryango, hanyuma ishuri cyangwa ibiro by\'ubuzima byishyuwe na nimero y\'inyemezabwishyu.',
  'How a family gets support': 'Uko umuryango ubona inkunga',
  'A leader puts a family forward': 'Umuyobozi atanga umuryango',
  "An Umudugudu or Ubudehe committee member records the household's Ubudehe category, what it needs and why.":
    'Umwe mu bagize komite y\'Umudugudu cyangwa y\'Ubudehe yandika icyiciro cy\'Ubudehe cy\'urugo, icyo rukeneye n\'impamvu.',
  'A second person checks it': 'Undi muntu wa kabiri arabigenzura',
  'Another leader or the administrator approves or rejects it. Only approved families are shown.':
    'Undi muyobozi cyangwa umuyobozi w\'urubuga arawemeza cyangwa akawanga. Imiryango yemejwe yonyine ni yo igaragara.',
  'You donate': 'Uratanga',
  "Pay with Mobile Money or card on Flutterwave's checkout page. We never see your payment details.":
    'Ishyura ukoresheje Mobile Money cyangwa ikarita ku rupapuro rwa Flutterwave. Ntitubona amakuru yawe yo kwishyura.',
  'We pay the school or health office': 'Twishyura ishuri cyangwa ibiro by\'ubuzima',
  'When the need is covered, the administrator pays the institution and uploads its receipt. A second person checks it before it shows as paid.':
    'Iyo ibikenewe byuzuye, umuyobozi w\'urubuga yishyura ikigo akashyiraho inyemezabwishyu yacyo. Undi muntu wa kabiri arayigenzura mbere y\'uko bigaragara ko byishyuwe.',
  'You see where it went': 'Ubona aho yagiye',
  'Your history shows the family, the need, your payment reference and whether the money has reached the school or health office.':
    'Amateka yawe yerekana umuryango, icyo ukeneye, nimero y\'ubwishyu bwawe, n\'uko amafaranga yageze ku ishuri cyangwa ku biro by\'ubuzima.',
  'What this pilot does not do yet': 'Ibyo iri gerageza ritarakora',
  'Payments run in Flutterwave test mode, so no real money moves. Payments to schools and health offices are made by the administrator outside the platform (bank, SACCO or Mobile Money merchant) and then recorded here with the receipt; they are not sent automatically. We check each receipt by phone with the institution, but the institution does not log in to confirm it itself.':
    'Kwishyura bikorerwa mu buryo bw\'igerageza bwa Flutterwave, bityo nta mafaranga nyayo agenda. Kwishyura amashuri n\'ibiro by\'ubuzima bikorwa n\'umuyobozi w\'urubuga hanze y\'urubuga (banki, SACCO cyangwa Mobile Money y\'ikigo), hanyuma bikandikwa hano hamwe n\'inyemezabwishyu; ntibyoherezwa mu buryo bwikora. Tugenzura buri nyemezabwishyu duhamagara ikigo kuri telefoni, ariko ikigo ubwacyo ntikinjira ngo kibyemeze.',
  'Families you can help today': 'Imiryango ushobora gufasha uyu munsi',
  'Every family here has been checked by two local leaders. Choose one, and your gift is kept for their school fees or health cover and paid to the school or health office once the need is covered. Names stay private, so each family is shown by a code.':
    'Buri muryango uri hano wagenzuwe n\'abayobozi b\'ibanze babiri. Hitamo umwe: impano yawe izabikirwa amafaranga y\'ishuri cyangwa mituweli yawo, yishyurwe ishuri cyangwa ibiro by\'ubuzima iyo ibikenewe byuzuye. Amazina agirwa ibanga, bityo buri muryango ugaragazwa na kode.',
  'Filter by need': 'Toranya ukurikije icyo bakeneye',
  All: 'Byose',
  'Why Nyamagabe': 'Kubera iki Nyamagabe',
  "Just over half of Nyamagabe's people (51.4%) live below the poverty line, almost twice the national rate of 27.4%. For many households that means children leaving school and families falling behind on health insurance.":
    'Abarenga kimwe cya kabiri cy\'abatuye Nyamagabe (51.4%) babaho munsi y\'umurongo w\'ubukene, hafi inshuro ebyiri z\'ikigereranyo cy\'igihugu cya 27.4%. Ku ngo nyinshi, ibi bivuze abana bava mu ishuri n\'imiryango itinda kwishyura mituweli.',
  "When a family can't pay for both, one of them goes unpaid. Studies in Rwanda link health insurance with lower school dropout.":
    'Iyo umuryango udashobora kwishyura byombi, kimwe gisigara kitishyuwe. Ubushakashatsi bwakorewe mu Rwanda bugaragaza ko mituweli ijyana no kugabanuka kw\'abata ishuri.',
  'Children leave school': 'Abana bava mu ishuri',
  'Dropout is 7% in primary, 11% in lower secondary and 6% in upper secondary. Primary repetition is 32%, against 21% nationally.':
    'Abata ishuri ni 7% mu mashuri abanza, 11% mu cyiciro rusange na 6% mu mashuri yisumbuye. Abasibira mu mashuri abanza ni 32%, mu gihe mu gihugu ari 21%.',
  'Some families are still uninsured': 'Imiryango imwe iracyari nta mituweli',
  'Coverage rose from 75.2% in 2017 to 96.1% in 2024. The remaining 3.9% is about 14,500 people.':
    'Abafite mituweli bavuye kuri 75.2% muri 2017 bagera kuri 96.1% muri 2024. Abasigaye, 3.9%, ni abantu bagera ku 14,500.',
  'Cash gifts leave no trace': 'Amafaranga atangwa mu ntoki nta kimenyetso asiga',
  'International platforms usually need a bank card, and cash leaves no record of where the money went.':
    'Imbuga mpuzamahanga akenshi zisaba ikarita ya banki, kandi amafaranga atangwa mu ntoki ntasiga inyandiko y\'aho yagiye.',
  'Sources: NISR EICV7 Poverty Profile (2024); Nyamagabe District Development Strategy 2024–2029.':
    'Inkomoko: NISR EICV7 Poverty Profile (2024); Igenamigambi ry\'Akarere ka Nyamagabe 2024–2029.',
  'of people live below the poverty line': 'by\'abaturage babaho munsi y\'umurongo w\'ubukene',
  'dropout in lower secondary school': 'abata ishuri mu cyiciro rusange',
  'people without health insurance': 'abantu badafite mituweli',
  'of primary pupils repeat a year': 'by\'abanyeshuri b\'amashuri abanza basibira',
  'How we keep it honest': 'Uko turinda ubunyangamugayo',
  'Checked by the community': 'Bigenzurwa n\'abaturage',
  "Families are assessed with Rwanda's Ubudehe categories. A rejection needs a written reason, and every decision is logged.":
    'Imiryango isuzumwa hakurikijwe ibyiciro by\'Ubudehe. Kwanga bisaba impamvu yanditse, kandi buri cyemezo kirabikwa.',
  'Every donation recorded': 'Buri nkunga irandikwa',
  'Each donation is tied to one family and one need, with its Flutterwave reference and a receipt you can download.':
    'Buri nkunga ihuzwa n\'umuryango umwe n\'icyo ukeneye kimwe, hamwe na nimero ya Flutterwave n\'inyemezabwishyu ushobora gukuramo.',
  'Every payout checked': 'Buri kwishyura kugenzurwa',
  "Payments to schools and health offices are recorded with the institution's receipt number and checked by a second person before donors see them.":
    'Kwishyura amashuri n\'ibiro by\'ubuzima byandikwa hamwe na nimero y\'inyemezabwishyu y\'ikigo kandi bikagenzurwa n\'undi muntu wa kabiri mbere y\'uko abaterankunga babibona.',
  'Payment details stay with Flutterwave': 'Amakuru yo kwishyura aguma kuri Flutterwave',
  "Mobile Money numbers, PINs and card numbers are entered only on Flutterwave's page, never on ours.":
    'Nimero za Mobile Money, imibare y\'ibanga n\'iz\'amakarita byandikwa gusa ku rupapuro rwa Flutterwave, ntibyandikwa ku rwacu.',
  'Families keep their privacy': 'Imiryango irindirwa ibanga',
  "Donors never see a family's name, phone number or village. Only the need and the sector.":
    'Abaterankunga ntibabona izina ry\'umuryango, telefoni cyangwa umudugudu. Babona icyo ukeneye n\'umurenge gusa.',
  'Pick a family and cover one need.': 'Hitamo umuryango maze wishyure ikintu kimwe ukeneye.',
  'Even 100 RWF moves a family closer. Small gifts add up to a full term of school fees or a year of health cover.':
    'Na 100 RWF yegereza umuryango intego. Impano nto ziteranyijwe zivamo amafaranga y\'igihembwe cyose cyangwa mituweli y\'umwaka.',
  'Make a donation': 'Tanga inkunga',
  'See our impact': 'Reba ibyagezweho',
  'School fees and Mutuelle de Santé for families in Nyamagabe District, checked by their local leaders.':
    'Amafaranga y\'ishuri na mituweli ku miryango yo mu Karere ka Nyamagabe, igenzurwa n\'abayobozi bayo b\'ibanze.',
  'Nyamagabe District, Southern Province, Rwanda': 'Akarere ka Nyamagabe, Intara y\'Amajyepfo, u Rwanda',
  Platform: 'Urubuga',
  'Get involved': 'Ifatanye natwe',
  'Create an account': 'Fungura konti',
  'Work with us as a local leader': 'Korana natwe nk\'umuyobozi w\'ibanze',
  Contact: 'Twandikire',
  'Privacy policy': 'Politiki y\'ibanga',
  'Terms of service': 'Amabwiriza',

  // Donor dashboard
  Donor: 'Umuterankunga',
  'Donor account': 'Konti y\'umuterankunga',
  Overview: 'Incamake',
  Donate: 'Tanga',
  'My donations': 'Inkunga natanze',
  "Choose a family under Families. Your donation is kept for that family's need and paid to the school or health office once the need is covered.":
    'Hitamo umuryango muri Imiryango. Inkunga yawe ibikirwa icyo uwo muryango ukeneye, ikishyurwa ishuri cyangwa ibiro by\'ubuzima iyo ibikenewe byuzuye.',
  'Back to website': 'Subira ku rubuga',
  'Back to the website': 'Subira ku rubuga',
  'Hello,': 'Muraho,',
  'Choose a family, donate, and follow where your money went.': 'Hitamo umuryango, tanga, kandi ukurikirane aho amafaranga yawe yagiye.',
  'Total donated': 'Ayo watanze yose',
  Donations: 'Inkunga',
  'Families supported': 'Imiryango wafashije',
  'Families who still need help': 'Imiryango igikeneye ubufasha',
  'Loading…': 'Biragezwaho…',
  'Recent donations': 'Inkunga ziheruka',
  'Your donation goes to one family and one need.': 'Inkunga yawe ijya ku muryango umwe n\'icyo ukeneye kimwe.',
  'No family chosen yet': 'Nta muryango urahitamo',
  'Go to': 'Jya kuri',
  'and pick who to support.': 'maze uhitemo uwo ufasha.',
  'Amount (RWF)': 'Amafaranga (RWF)',
  'Or type an amount': 'Cyangwa wandike umubare',
  'Minimum 100 RWF.': 'Nibura 100 RWF.',
  'Pay with': 'Ishyura ukoresheje',
  'Choose…': 'Hitamo…',
  'Mobile Money (MTN or Airtel)': 'Mobile Money (MTN cyangwa Airtel)',
  'Debit or credit card': 'Ikarita ya banki',
  Note: 'Icyitonderwa',
  '(optional)': '(si ngombwa)',
  'Only you will see this': 'Ni wowe wenyine uzabibona',
  'Mobile Money number': 'Nimero ya Mobile Money',
  "You'll confirm the payment on your phone.": 'Uzemeza ubwishyu kuri telefoni yawe.',
  "You'll enter your card on Flutterwave's page. We never see it.": 'Uzandika ikarita yawe ku rupapuro rwa Flutterwave. Ntituyibona.',
  'Keep my name off the public records': 'Ntugaragaze izina ryanjye mu nyandiko rusange',
  'Every donation with its family, need, payment reference, and whether the money has reached the school or health office.':
    'Buri nkunga n\'umuryango wayo, icyo ukeneye, nimero y\'ubwishyu, n\'uko amafaranga yageze ku ishuri cyangwa ku biro by\'ubuzima.',
  'Where your money is': 'Aho amafaranga yawe ageze',
  'You paid': 'Wishyuye',
  'Need covered': 'Ibikenewe byuzuye',
  '{raised} of {need} raised': '{raised} kuri {need} byakusanyijwe',
  'School paid': 'Ishuri ryishyuwe',
  'Health office paid': 'Ibiro by\'ubuzima byishyuwe',
  'Institution not paid yet': 'Ikigo ntikirishyurwa',
  '{amount} paid to the institution so far': '{amount} yamaze kwishyurwa ikigo',
  Receipt: 'Inyemezabwishyu',
  "You haven't made a donation yet.": 'Ntabwo uratanga inkunga.',
  'Your donations will show up here.': 'Inkunga zawe zizagaragara hano.',
  'Choose a family first.': 'Banza uhitemo umuryango.',
  'The minimum donation is 100 RWF.': 'Inkunga ntoya ni 100 RWF.',
  'Choose how you want to pay.': 'Hitamo uko ushaka kwishyura.',
  'Opening checkout…': 'Turafungura aho kwishyurira…',
  'Finish paying in the Flutterwave tab.': 'Soza kwishyura muri paji ya Flutterwave.',
  'This page updates once the payment is confirmed.': 'Iyi paji irahinduka ubwishyu nibumara kwemezwa.',
  'Open checkout again': 'Ongera ufungure aho kwishyurira',
  'Check payment': 'Reba ubwishyu',
  'Payment confirmed. Thank you!': 'Ubwishyu bwemejwe. Murakoze!',
  'The payment failed or was cancelled.': 'Ubwishyu ntibwakunze cyangwa bwahagaritswe.',
  'Between 100 and {max} RWF.': 'Hagati ya 100 na {max} RWF.',

  // Family cards
  '{sector} sector': 'Umurenge wa {sector}',
  'Checked by two people': 'Byagenzuwe n\'abantu babiri',
  '{raised} raised of {need}': '{raised} byakusanyijwe kuri {need}',
  'Fully funded': 'Byuzuye',
  'Donate to this family': 'Fasha uyu muryango',
  'Paid to the institution, receipt checked': 'Ikigo cyishyuwe, inyemezabwishyu yagenzuwe',
  'Fully funded, payment to the institution in progress': 'Byuzuye, ikigo kiri kwishyurwa',
  '{amount} still needed in {sector}': 'Hasigaye {amount} mu murenge wa {sector}',
  'The server is waking up after a quiet period. This can take up to a minute on the free hosting plan…':
    'Seriveri iri gukanguka nyuma yo kumara igihe idakoreshwa. Bishobora gufata umunota umwe…',
  'We could not load the families.': 'Ntitwashoboye kubona imiryango.',
  'Try again': 'Ongera ugerageze',
  'No families to show here yet. They appear once a second person has verified them.':
    'Nta muryango wo kwerekana uhari. Imiryango igaragara iyo undi muntu wa kabiri amaze kuyemeza.',
  'Every listed family is fully funded right now.': 'Imiryango yose iri ku rutonde ubu yabonye ibyo ikeneye byose.',

  // Leader dashboard
  Leader: 'Umuyobozi',
  'Local leader': 'Umuyobozi w\'ibanze',
  'Local leaders': 'Abayobozi b\'ibanze',
  'Payments to schools': 'Kwishyura amashuri',
  Guidelines: 'Amabwiriza',
  "You can't approve a family you submitted. Another leader or the administrator reviews it.":
    'Ntushobora kwemeza umuryango watanze. Undi muyobozi cyangwa umuyobozi w\'urubuga ni we uwusuzuma.',
  'Families in your sector': 'Imiryango yo mu murenge wawe',
  'Submit households and review families put forward by other leaders.': 'Tanga ingo kandi usuzume imiryango yatanzwe n\'abandi bayobozi.',
  'Submit a family': 'Tanga umuryango',
  'Waiting for review': 'Bitegereje isuzuma',
  Approved: 'Byemejwe',
  Rejected: 'Byanzwe',
  'All submissions': 'Ibyatanzwe byose',
  'Pending families come first. Open one to see its private details.': 'Imiryango itegereje ni yo ibanza. Fungura umwe urebe amakuru yawo y\'ibanga.',
  Code: 'Kode',
  Need: 'Icyo ukeneye',
  'Submitted by': 'Byatanzwe na',
  Status: 'Uko bihagaze',
  'Families with donated money to pay out': 'Imiryango ifite inkunga igomba kwishyurirwa',
  'Donated money not yet paid to the school or health office. Schools accept part-payments, so a family does not have to be fully funded.':
    'Amafaranga yatanzwe ataragezwa ku ishuri cyangwa ku biro by\'ubuzima. Amashuri yemera kwishyurwa mu byiciro, bityo umuryango ntugomba kuba wabonye ibyo ukeneye byose.',
  'Record a payment': 'Andika ubwishyu',
  'Record payment': 'Andika ubwishyu',
  Raised: 'Byakusanyijwe',
  'Left to pay out': 'Bisigaye kwishyurwa',
  'Payment records': 'Inyandiko z\'ubwishyu',
  'Someone other than the person who recorded a payment must check its receipt.': 'Undi muntu utari uwanditse ubwishyu ni we ugomba kugenzura inyemezabwishyu yabwo.',
  'Paid to': 'Byishyuwe',
  'Receipt no.': 'Nimero y\'inyemezabwishyu',
  Amount: 'Amafaranga',
  'Recorded by': 'Byanditswe na',
  'Reviewing a family': 'Gusuzuma umuryango',
  'Decisions are based on the Ubudehe classification and what you know about households in your village. The platform records who submitted each family and who decided, so decisions can be checked later.':
    'Ibyemezo bishingira ku byiciro by\'Ubudehe n\'ibyo uzi ku ngo zo mu mudugudu wawe. Urubuga rwandika uwatanze buri muryango n\'uwafashe icyemezo, kugira ngo ibyemezo bizagenzurwe nyuma.',
  'Check the household': 'Genzura urugo',
  'is in a lower Ubudehe category and has a real school fee or Mutuelle de Santé need.': 'ruri mu cyiciro cyo hasi cy\'Ubudehe kandi rukeneye koko amafaranga y\'ishuri cyangwa mituweli.',
  'Keep the public description anonymous.': 'Ibisobanuro rusange bigire ibanga.',
  'Donors read it, so leave out names, phone numbers and the village.': 'Abaterankunga barabisoma, ntushyiremo amazina, telefoni n\'umudugudu.',
  'Give a reason when you reject.': 'Tanga impamvu iyo wanze.',
  'It is saved in the audit log.': 'Ibikwa mu bubiko bw\'ibikorwa.',
  'Taking part is voluntary.': 'Kwitabira ni ku bushake.',
  "A family's choice never affects whether it gets other help.": 'Icyemezo cy\'umuryango ntikigira ingaruka ku bundi bufasha uhabwa.',
  'Checking a payment.': 'Kugenzura ubwishyu.',
  'Open the receipt, make sure the institution, amount and receipt number match, and call the school bursar or the Mutuelle office if anything looks wrong.':
    'Fungura inyemezabwishyu, urebe ko ikigo, amafaranga na nimero bihura, kandi uhamagare umucungamari w\'ishuri cyangwa ibiro bya mituweli niba hari ikitameze neza.',
  'Cover names on receipts': 'Hisha amazina ku nyemezabwishyu',
  'before ticking "names covered". Only then can donors who gave to that family see the file.':
    'mbere yo kwemeza ko "amazina yahishwe". Ni bwo abaterankunga bafashije uwo muryango bashobora kubona iyo nyandiko.',

  // Family form and review
  'Name, phone, cell and village stay private. Donors only see the family code, sector, Ubudehe category and the public description.':
    'Izina, telefoni, akagari n\'umudugudu bigirwa ibanga. Abaterankunga babona kode y\'umuryango, umurenge, icyiciro cy\'Ubudehe n\'ibisobanuro rusange gusa.',
  'Head of household': 'Umukuru w\'urugo',
  Phone: 'Telefoni',
  Sector: 'Umurenge',
  Cell: 'Akagari',
  Village: 'Umudugudu',
  'Village (Umudugudu)': 'Umudugudu',
  'Ubudehe category': 'Icyiciro cy\'Ubudehe',
  'Category 1': 'Icyiciro cya 1',
  'Category 2': 'Icyiciro cya 2',
  'Category 3': 'Icyiciro cya 3',
  'Category 4': 'Icyiciro cya 4',
  'Amount needed (RWF)': 'Amafaranga akenewe (RWF)',
  'Amount needed': 'Amafaranga akenewe',
  'Household size': 'Umubare w\'abagize urugo',
  'Public description': 'Ibisobanuro rusange',
  'e.g. Term 2 school fees for two children in lower secondary': 'urugero: amafaranga y\'igihembwe cya 2 ku bana babiri biga mu cyiciro rusange',
  'Donors see this. Leave out names, phone numbers and the village.': 'Abaterankunga barabibona. Ntushyiremo amazina, telefoni n\'umudugudu.',
  'Notes for the reviewer': 'Ibisobanuro ku musuzumyi',
  'Notes for reviewer': 'Ibisobanuro ku musuzumyi',
  'How you know the household and why the need is real': 'Uko uzi urwo rugo n\'impamvu ibyo rukeneye ari ukuri',
  'Send for review': 'Ohereza ngo bisuzumwe',
  'Review family': 'Suzuma umuryango',
  Notes: 'Ibisobanuro',
  '(required when rejecting)': '(ni ngombwa iyo wanze)',
  Approve: 'Emeza',
  Reject: 'Anga',
  Close: 'Funga',
  'Reviewed by': 'Byasuzumwe na',
  'Review notes': 'Ibisobanuro by\'isuzuma',
  'You submitted this family, so someone else has to review it.': 'Ni wowe watanze uyu muryango, bityo undi muntu ni we ugomba kuwusuzuma.',

  // Payout forms
  'Record a payment to an institution': 'Andika ubwishyu bwahawe ikigo',
  "Record a payment only after the money has reached the school or Mutuelle de Santé office. Attach the institution's receipt. Another leader or the administrator will check it.":
    'Andika ubwishyu ari uko amafaranga yamaze kugera ku ishuri cyangwa ku biro bya mituweli. Shyiraho inyemezabwishyu y\'ikigo. Undi muyobozi cyangwa umuyobozi w\'urubuga azayigenzura.',
  Family: 'Umuryango',
  'Amount paid (RWF)': 'Amafaranga yishyuwe (RWF)',
  'Date paid': 'Itariki yishyuriweho',
  'School or health office': 'Ishuri cyangwa ibiro by\'ubuzima',
  'e.g. GS Kigeme': 'urugero: GS Kigeme',
  'Institution receipt number': 'Nimero y\'inyemezabwishyu y\'ikigo',
  'How it was paid': 'Uko byishyuwe',
  "Bank transfer to the institution's account": 'Kohereza kuri konti ya banki y\'ikigo',
  "Mobile Money to the institution's merchant code": 'Mobile Money kuri kode y\'ubucuruzi y\'ikigo',
  'Deposit at the SACCO': 'Kubitsa muri SACCO',
  'Cash at the institution, with a stamped receipt': 'Amafaranga mu ntoki ku kigo, hamwe n\'inyemezabwishyu iriho kashe',
  'Bank transfer': 'Kohereza kuri banki',
  'Mobile Money merchant code': 'Kode y\'ubucuruzi ya Mobile Money',
  'SACCO deposit': 'Kubitsa muri SACCO',
  'Cash with stamped receipt': 'Amafaranga mu ntoki n\'inyemezabwishyu iriho kashe',
  'Receipt (PDF, JPG or PNG, up to 2 MB)': 'Inyemezabwishyu (PDF, JPG cyangwa PNG, kugeza kuri 2 MB)',
  'Names and other personal details are covered on this file, so donors to this family may see it':
    'Amazina n\'andi makuru bwite byahishwe kuri iyi nyandiko, bityo abaterankunga b\'uyu muryango bashobora kuyibona',
  'Save for checking': 'Bika kugira ngo bigenzurwe',
  'Open the receipt': 'Fungura inyemezabwishyu',
  'e.g. Called the bursar, receipt number matches': 'urugero: Nahamagaye umucungamari, nimero irahura',
  'Confirm payment': 'Emeza ubwishyu',
  'Waiting for check': 'Bitegereje igenzura',
  Confirmed: 'Byemejwe',
  'No donated money is waiting to be paid out.': 'Nta mafaranga yatanzwe ategereje kwishyurwa.',
  Check: 'Genzura',
  Review: 'Suzuma',
  View: 'Reba',
  'No payments recorded yet.': 'Nta bwishyu buranditswe.',
  '{amount} of donations left to pay out': '{amount} y\'inkunga isigaye kwishyurwa',
  'The receipt file could not be read': 'Inyandiko y\'inyemezabwishyu ntiyasomwe',
  "Attach the institution's receipt.": 'Shyiraho inyemezabwishyu y\'ikigo.',
  'The receipt file must be 2 MB or smaller': 'Inyemezabwishyu ntigomba kurenza 2 MB',
  'Payment for': 'Ubwishyu bwa',
  'Receipt file': 'Inyandiko y\'inyemezabwishyu',
  'File fingerprint (SHA-256)': 'Ikimenyetso cy\'inyandiko (SHA-256)',
  'Names covered on file': 'Amazina yahishwe ku nyandiko',
  'Checked by': 'Byagenzuwe na',
  Yes: 'Yego',
  No: 'Oya',
  'You recorded this payment, so someone else has to check it.': 'Ni wowe wanditse ubu bwishyu, bityo undi muntu ni we ugomba kubugenzura.',
  'Could not open the receipt': 'Inyemezabwishyu ntiyafunguwe',
  'Write a short reason for rejecting.': 'Andika impamvu ngufi yo kwanga.',
  School: 'Ishuri',
  'Mutuelle de Santé office': 'Ibiro bya mituweli',
  'Health insurance (Mutuelle de Santé)': 'Ubwisungane mu kwivuza (mituweli)',

  // Statuses
  completed: 'byarangiye',
  pending: 'bitegereje',
  failed: 'ntibyakunze',
  approved: 'byemejwe',
  rejected: 'byanzwe',
  confirmed: 'byemejwe',
  recorded: 'byanditswe',
  cancelled: 'byahagaritswe',

  // Receipt and impact pages
  'Back to home': 'Subira ahabanza',
  'Back to my dashboard': 'Subira kuri konti yanjye',
  'Donation receipt': 'Inyemezabwishyu y\'inkunga',
  'Keep this for your records.': 'Bika iyi nyandiko.',
  Print: 'Capa',
  'Download PDF': 'Kuramo PDF',
  "Payments are handled by Flutterwave. We don't store Mobile Money PINs or card numbers. Only the family code is shown to protect the family's privacy.":
    'Kwishyura bicungwa na Flutterwave. Ntitubika imibare y\'ibanga ya Mobile Money cyangwa nimero z\'amakarita. Kode y\'umuryango yonyine ni yo igaragara kugira ngo turinde ibanga ryawo.',
  Date: 'Itariki',
  'Paid for': 'Byishyuriwe',
  Email: 'Imeri',
  Reference: 'Nimero',
  'Payment to the school or health office': 'Kwishyura ishuri cyangwa ibiro by\'ubuzima',
  "The family's need is covered. The payment to the institution is being made; its receipt will appear here once a second person has checked it.":
    'Ibyo umuryango ukeneye byuzuye. Ikigo kiri kwishyurwa; inyemezabwishyu yacyo izagaragara hano undi muntu wa kabiri amaze kuyigenzura.',
  'Not paid yet. The family still needs {amount} before the institution is paid.': 'Ntibirishyurwa. Umuryango uracyakeneye {amount} mbere y\'uko ikigo cyishyurwa.',
  'Checked by a second person on': 'Byagenzuwe n\'undi muntu wa kabiri ku itariki',
  'The receipt shows personal details, so it is kept by the leaders. You can quote the receipt number to the institution.':
    'Inyemezabwishyu igaragaraho amakuru bwite, bityo ibikwa n\'abayobozi. Ushobora kubaza ikigo ukoresheje nimero y\'inyemezabwishyu.',
  'Our impact so far': 'Ibyagezweho kugeza ubu',
  'Totals for donations to verified families in Nyamagabe District. Figures are combined, so no family or donor can be identified.':
    'Igiteranyo cy\'inkunga zahawe imiryango yemejwe mu Karere ka Nyamagabe. Imibare irateranyijwe, ku buryo nta muryango cyangwa umuterankunga umenyekana.',
  'Paid to schools and health offices': 'Byishyuwe amashuri n\'ibiro by\'ubuzima',
  'Verified families': 'Imiryango yemejwe',
  'Still needed': 'Bisigaye',
  'Donations by need': 'Inkunga hakurikijwe icyo zagenewe',
  'Want to help?': 'Urashaka gufasha?',
  "Every family listed has been checked by two local leaders. You can give from 100 RWF. Money is paid to the school or health office once a family's need is covered.":
    'Buri muryango uri ku rutonde wagenzuwe n\'abayobozi b\'ibanze babiri. Ushobora gutanga guhera ku 100 RWF. Amafaranga yishyurwa ishuri cyangwa ibiro by\'ubuzima iyo ibyo umuryango ukeneye byuzuye.',
  'See the families': 'Reba imiryango',
  'from {donations} donations by {donors} donors': 'bivuye ku nkunga {donations} z\'abaterankunga {donors}',
  '{helped} received support, {full} fully funded': '{helped} yabonye inkunga, {full} yabonye ibyo ikeneye byose',
  '{count} payments with a receipt checked by a second person; {waiting} raised but not yet paid out':
    'Ubwishyu {count} bufite inyemezabwishyu yagenzuwe n\'undi muntu; {waiting} byakusanyijwe ariko bitarishyurwa',
  'out of {amount} in total': 'kuri {amount} byose hamwe',
  'Figures as of {date}': 'Imibare yo ku wa {date}',

  // Log in, sign up, password reset
  'Welcome back': 'Murakaza neza',
  'Donors can follow their donations here. Local leaders can submit and review families in their sector.':
    'Abaterankunga bakurikiranira hano inkunga zabo. Abayobozi b\'ibanze batanga kandi bagasuzuma imiryango yo mu murenge wabo.',
  'Use the phone number or email you signed up with.': 'Koresha telefoni cyangwa imeri wiyandikishije.',
  'Log in as': 'Injira nka',
  'Account type': 'Ubwoko bwa konti',
  Admin: 'Umuyobozi w\'urubuga',
  Administrator: 'Umuyobozi w\'urubuga',
  'Phone or email': 'Telefoni cyangwa imeri',
  Password: 'Ijambo ry\'ibanga',
  'Show password': 'Erekana ijambo ry\'ibanga',
  'Hide password': 'Hisha ijambo ry\'ibanga',
  'Forgot your password?': 'Wibagiwe ijambo ry\'ibanga?',
  'Email address': 'Aderesi ya imeri',
  "We'll send you a reset link. If you signed up with a phone number only, contact the administrator.":
    'Turakoherereza umurongo wo guhindura. Niba wariyandikishije ukoresheje telefoni gusa, vugana n\'umuyobozi w\'urubuga.',
  'Send reset link': 'Ohereza umurongo',
  'New here?': 'Uri mushya?',
  'Create a donor account': 'Fungura konti y\'umuterankunga',
  'Support a family in Nyamagabe': 'Fasha umuryango wo mu Nyamagabe',
  'Choose a verified family, pay with Mobile Money or card, and keep a record of every donation you make.':
    'Hitamo umuryango wemejwe, wishyure ukoresheje Mobile Money cyangwa ikarita, kandi ubike inyandiko ya buri nkunga utanze.',
  'Give a phone number, an email address, or both.': 'Tanga telefoni, imeri, cyangwa byombi.',
  'Full name': 'Amazina yombi',
  'At least 6 characters.': 'Nibura inyuguti 6.',
  'Confirm password': 'Emeza ijambo ry\'ibanga',
  'I agree to the': 'Nemeye',
  terms: 'amabwiriza',
  and: 'na',
  'privacy policy': 'politiki y\'ibanga',
  'Create account': 'Fungura konti',
  'Already have an account?': 'Usanzwe ufite konti?',
  'Reset your password': 'Hindura ijambo ry\'ibanga',
  'Set a new password': 'Shyiraho ijambo ry\'ibanga rishya',
  'Choose a new password for your account.': 'Hitamo ijambo ry\'ibanga rishya rya konti yawe.',
  'New password': 'Ijambo ry\'ibanga rishya',
  'Confirm new password': 'Emeza ijambo ry\'ibanga rishya',
  'Save password': 'Bika ijambo ry\'ibanga',
  'Remembered it?': 'Waryibutse?',
  'Logging in…': 'Turinjira…',
  'Sending…': 'Turohereza…',
  'Creating account…': 'Turafungura konti…',
  'Saving…': 'Turabika…',
  'Enter your email address.': 'Andika aderesi ya imeri yawe.',
  'Enter a phone number or an email address.': 'Andika telefoni cyangwa imeri.',
  'Your password needs at least 6 characters.': 'Ijambo ry\'ibanga rikeneye nibura inyuguti 6.',
  "The passwords don't match.": 'Amagambo y\'ibanga ntahura.',
  'You have logged out.': 'Wasohotse.',
  'No sector yet': 'Nta murenge urashyirwaho',
  'Could not reach the server. Check your connection and try again.': 'Ntitwashoboye kugera kuri seriveri. Reba interineti yawe wongere ugerageze.',
  'The server took too long to answer. Please try again.': 'Seriveri yatinze gusubiza. Ongera ugerageze.',
};

let LANG = (() => {
  try { return localStorage.getItem('en_lang') === 'rw' ? 'rw' : 'en'; } catch (err) { return 'en'; }
})();

// t('Hello {name}', { name }) -> translated text with the values filled in
function t(key, vars) {
  let text = (LANG === 'rw' && RW[key]) || key;
  if (vars) Object.entries(vars).forEach(([k, v]) => { text = text.split(`{${k}}`).join(String(v)); });
  return text;
}

const originalText = new WeakMap();
const ATTRS = ['placeholder', 'aria-label', 'title'];

function translateTextNode(node) {
  const english = originalText.has(node) ? originalText.get(node) : node.nodeValue;
  const key = english.trim().replace(/\s+/g, ' ');
  if (LANG === 'rw' && RW[key]) {
    originalText.set(node, english);
    const lead = english.match(/^\s*/)[0];
    const trail = english.match(/\s*$/)[0];
    const next = lead + RW[key] + trail;
    if (node.nodeValue !== next) node.nodeValue = next;
  } else if (LANG === 'en' && originalText.has(node)) {
    node.nodeValue = english;
    originalText.delete(node);
  }
}

function translateAttributes(el) {
  ATTRS.forEach((attr) => {
    if (!el.hasAttribute(attr)) return;
    const store = `i18n${attr.replace(/-./g, (m) => m[1].toUpperCase())}`;
    const english = el.dataset[store] || el.getAttribute(attr);
    if (LANG === 'rw' && RW[english]) {
      el.dataset[store] = english;
      el.setAttribute(attr, RW[english]);
    } else if (LANG === 'en' && el.dataset[store]) {
      el.setAttribute(attr, el.dataset[store]);
      delete el.dataset[store];
    }
  });
}

function translateTree(root) {
  if (!root) return;
  if (root.nodeType === Node.TEXT_NODE) return translateTextNode(root);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  if (/^(SCRIPT|STYLE)$/.test(root.tagName)) return;
  translateAttributes(root);
  root.querySelectorAll('[placeholder], [aria-label], [title]').forEach(translateAttributes);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement && /^(SCRIPT|STYLE)$/.test(n.parentElement.tagName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(translateTextNode);
}

function renderLangSwitches() {
  document.querySelectorAll('[data-lang-switch]').forEach((box) => {
    box.innerHTML = ['en', 'rw'].map((code) => `
      <button type="button" data-lang="${code}" class="${code === LANG ? 'active' : ''}" aria-pressed="${code === LANG}"
        lang="${code}" title="${code === 'en' ? 'English' : 'Ikinyarwanda'}">${code === 'en' ? 'EN' : 'RW'}</button>`).join('');
  });
}

function setLanguage(lang) {
  LANG = lang === 'rw' ? 'rw' : 'en';
  try { localStorage.setItem('en_lang', LANG); } catch (err) { /* private mode: keep for this page only */ }
  document.documentElement.lang = LANG;
  const titleKey = document.documentElement.dataset.titleEn || document.title;
  document.documentElement.dataset.titleEn = titleKey;
  document.title = t(titleKey);
  translateTree(document.body);
  renderLangSwitches();
  document.dispatchEvent(new CustomEvent('langchange', { detail: LANG }));
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-lang]');
  if (btn && btn.dataset.lang !== LANG) setLanguage(btn.dataset.lang);
});

// Text added later by the scripts is translated as it appears
new MutationObserver((changes) => {
  if (LANG !== 'rw') return;
  changes.forEach((c) => c.addedNodes.forEach(translateTree));
}).observe(document.documentElement, { childList: true, subtree: true });

document.addEventListener('DOMContentLoaded', () => {
  renderLangSwitches();
  if (LANG === 'rw') setLanguage('rw');
});

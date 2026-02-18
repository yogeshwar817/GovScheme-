// Scheme Data
const schemes = [
    {
        id: 1,
        name: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
        name_hi: "प्रधानमंत्री जन धन योजना (PMJDY)",
        name_ta: "பிரதமர் ஜன் தன் திட்டம் (PMJDY)",
        category: "business",
        origin: "central",
        description: "National Mission for Financial Inclusion to ensure access to financial services, namely, basic savings & deposit accounts, remittance, credit, insurance, pension in an affordable manner.",
        desc_hi: "किफायती तरीके से वित्तीय सेवाओं, जैसे बुनियादी बचत और जमा खातों, प्रेषण, क्रेडिट, बीमा, पेंशन तक पहुंच सुनिश्चित करने के लिए वित्तीय समावेशन के लिए राष्ट्रीय मिशन।",
        desc_ta: "அனைவருக்கும் வங்கிச் சேவைகள், சேமிப்புக் கணக்குகள், காப்பீடு மற்றும் ஓய்வூதியம் ஆகியவற்றை மலிவு விலையில் வழங்குவதற்கான தேசிய நிதிச் சேர்க்கை திட்டம்.",
        eligibility: "Any Indian citizen aged 10+ years",
        elig_hi: "10 वर्ष से अधिक आयु का कोई भी भारतीय नागरिक",
        elig_ta: "10 வயதுக்கு மேற்பட்ட எந்தவொரு இந்தியக் குடிமகனும்",
        benefits: "Basic savings bank account, RuPay Debit Card, 2 Lakh accident insurance.",
        bene_hi: "बुनियादी बचत बैंक खाता, रुपे डेबिट कार्ड, 2 लाख का दुर्घटना बीमा।",
        bene_ta: "அடிப்படை சேமிப்பு வங்கி கணக்கு, ரூபே டெபிட் கார்டு, ₹2 லட்சம் விபத்து காப்பீடு.",
        link: "https://pmjdy.gov.in"
    },
    {
        id: 2,
        name: "Pradhan Mantri Awas Yojana (PMAY)",
        name_hi: "प्रधानमंत्री आवास योजना (PMAY)",
        name_ta: "பிரதமர் ஆவாஸ் யோஜனா (PMAY)",
        category: "housing",
        origin: "central",
        description: "An initiative by the Government of India in which affordable housing will be provided to the urban poor with a target of building 2 crore affordable houses.",
        desc_hi: "भारत सरकार की एक पहल जिसमें 2 करोड़ किफायती घर बनाने के लक्ष्य के साथ शहरी गरीबों को किफायती आवास प्रदान किया जाएगा।",
        desc_ta: "2 கோடி மலிவு விலை வீடுகளைக் கட்டும் இலக்குடன் நகர்ப்புற ஏழைகளுக்கு மலிவு விலை வீடுகளை வழங்கும் இந்திய அரசின் முயற்சி.",
        eligibility: "Economically Weaker Section (EWS), Lower Income Group (LIG)",
        elig_hi: "आर्थिक रूप से कमजोर वर्ग (EWS), निम्न आय वर्ग (LIG)",
        elig_ta: "பொருளாதார ரீதியாக நலிவடைந்த பிரிவினர் (EWS), குறைந்த வருமானக் பிரிவினர் (LIG)",
        benefits: "Interest subsidy on home loans, direct financial assistance.",
        bene_hi: "होम लोन पर ब्याज सब्सिडी, सीधी वित्तीय सहायता।",
        bene_ta: "வீட்டுக் கடன்களுக்கான வட்டி மானியம், நேரடி நிதி உதவி.",
        link: "https://pmay-urban.gov.in"
    },
    {
        id: 3,
        name: "Ayushman Bharat (PM-JAY)",
        name_hi: "आयुष्मान भारत (PM-JAY)",
        name_ta: "ஆயுஷ்மான் பாரத் (PM-JAY)",
        category: "health",
        origin: "central",
        description: "World's largest health insurance/assurance scheme fully financed by the government. It provides a cover of Rs. 5 lakhs per family per year for secondary and tertiary care hospitalization.",
        desc_hi: "सरकार द्वारा पूरी तरह से वित्तपोषित दुनिया की सबसे बड़ी स्वास्थ्य बीमा योजना। यह माध्यमिक और तृतीयक देखभाल अस्पताल में भर्ती होने के लिए प्रति परिवार प्रति वर्ष 5 लाख रुपये का कवर प्रदान करता है।",
        desc_ta: "அரசாங்கத்தால் முழுமையாக நிதியளிக்கப்படும் உலகின் மிகப்பெரிய மருத்துவ காப்பீட்டுத் திட்டம். இது ஒரு குடும்பத்திற்கு ஆண்டுக்கு ₹5 லட்சம் மருத்துவ காப்பீடு வழங்குகிறது.",
        eligibility: "Poor and vulnerable families (based on SECC 2011 data)",
        elig_hi: "गरीब और कमजोर परिवार (SECC 2011 आंकड़ों के आधार पर)",
        elig_ta: "ஏழை மற்றும் எளிய குடும்பங்கள் (SECC 2011 தரவுகளின் அடிப்படையில்)",
        benefits: "5 Lakh health cover, cashless access to healthcare services.",
        bene_hi: "5 लाख का स्वास्थ्य कवर, स्वास्थ्य सेवाओं तक कैशलेस पहुंच।",
        bene_ta: "₹5 லட்சம் மருத்துவ காப்பீடு, பணமில்லா சிகிச்சை வசதி.",
        link: "https://nha.gov.in"
    },
    {
        id: 4,
        name: "PM Kisan Samman Nidhi",
        name_hi: "प्रधानमंत्री किसान सम्मान निधि (PM-Kisan)",
        name_ta: "பிரதமர் கிசான் சம்மான் நிதி (PM-Kisan)",
        category: "farmer",
        origin: "central",
        description: "Central Sector scheme with 100% funding from Government of India. It provides income support to all landholding farmers' families in the country.",
        desc_hi: "भारत सरकार से 100% वित्त पोषण के साथ केंद्रीय क्षेत्र की योजना। यह देश के सभी भूमिधारक किसान परिवारों को आय सहायता प्रदान करता है।",
        desc_ta: "இந்திய அரசாங்கத்திடமிருந்து 100% நிதியுதவியுடன் கூடிய மத்தியத் துறை திட்டம். இது நாட்டில் உள்ள அனைத்து நில உரிமையாள விவசாய குடும்பங்களுக்கும் வருமான ஆதரவை வழங்குகிறது.",
        eligibility: "Small and marginal farmer families",
        elig_hi: "छोटे और सीमांत किसान परिवार",
        elig_ta: "சிறு மற்றும் குறு விவசாய குடும்பங்கள்",
        benefits: "Rs. 6,000 per year in three equal installments.",
        bene_hi: "तीन समान किश्तों में प्रति वर्ष 6,000 रुपये।",
        bene_ta: "மூன்று தவணைகளில் ஆண்டுக்கு ₹6,000 நிதி உதவி.",
        link: "https://pmkisan.gov.in"
    },
    {
        id: 5,
        name: "Sukanya Samriddhi Yojana (SSY)",
        name_hi: "सुकन्या समृद्धि योजना (SSY)",
        name_ta: "சுகன்யா சம்ரிதி யோஜனா (SSY)",
        category: "women",
        origin: "central",
        description: "A small deposit scheme for the girl child, launched as a part of the 'Beti Bachao Beti Padhao' campaign.",
        desc_hi: "बालिकाओं के लिए एक लघु जमा योजना, जिसे 'बेटी बचाओ बेटी पढ़ाओ' अभियान के हिस्से के रूप में शुरू किया गया था।",
        desc_ta: "'பெண் குழந்தையைப் பாதுகாப்போம், பெண் குழந்தைக்குக் கற்பிப்போம்' பிரச்சாரத்தின் ஒரு பகுதியாக தொடங்கப்பட்ட பெண் குழந்தைகளுக்கான சிறு சேமிப்புத் திட்டம்.",
        eligibility: "Parent/Guardian of girl child below 10 years",
        elig_hi: "10 वर्ष से कम आयु की बालिका के माता-पिता/अभिभावक",
        elig_ta: "10 வயதுக்குட்பட்ட பெண் குழந்தையின் பெற்றோர்/பாதுகாவலர்",
        benefits: "High interest rate, tax benefits under 80C.",
        bene_hi: "उच्च ब्याज दर, धारा 80C के तहत कर लाभ।",
        bene_ta: "அதிக வட்டி விகிதம், 80C பிரிவின் கீழ் வரிச் சலுகைகள்.",
        link: "https://www.indiapost.gov.in"
    },
    {
        id: 6,
        name: "Skill India Mission",
        name_hi: "स्किल इंडिया मिशन",
        name_ta: "ஸ்கில் இந்தியா திட்டம்",
        category: "education",
        origin: "central",
        description: "A government initiative launched in 2015 to train over 40 crore people in India in different skills by 2022.",
        desc_hi: "2015 में शुरू की गई एक सरकारी पहल जिसका लक्ष्य 2022 तक भारत में 40 करोड़ से अधिक लोगों को विभिन्न कौशलों में प्रशिक्षित करना है।",
        desc_ta: "2022-க்குள் இந்தியாவில் 40 கோடிக்கும் அதிகமான மக்களுக்கு பல்வேறு திறன்களில் பயிற்சி அளிப்பதற்காக 2015 இல் தொடங்கப்பட்ட அரசாங்க முயற்சி.",
        eligibility: "Youth and job seekers",
        elig_hi: "युवा और नौकरी चाहने वाले",
        elig_ta: "இளைஞர்கள் மற்றும் வேலை தேடுபவர்கள்",
        benefits: "Certification, placement assistance, industry-relevant training.",
        bene_hi: "प्रमाणन, प्लेसमेंट सहायता, उद्योग-प्रासंगिक प्रशिक्षण।",
        bene_ta: "சான்றிதழ், வேலை வாய்ப்பு உதவி, தொழில்துறை சார்ந்த பயிற்சி.",
        link: "https://www.skillindia.gov.in"
    },
    {
        id: 7,
        name: "Pradhan Mantri Mudra Yojana (PMMY)",
        name_hi: "प्रधानमंत्री मुद्रा योजना (PMMY)",
        name_ta: "பிரதமர் முத்ரா யோஜனா (PMMY)",
        category: "business",
        origin: "central",
        description: "Provides loans up to 10 lakh to the non-corporate, non-farm small/micro enterprises.",
        desc_hi: "गैर-कॉर्पोरेट, गैर-कृषि लघु/सूक्ष्म उद्यमों को 10 लाख तक का ऋण प्रदान करता है।",
        desc_ta: "கார்ப்பரேட் அல்லாத, விவசாயம் அல்லாத சிறு/குறு நிறுவனங்களுக்கு ₹10 லட்சம் வரை கடன் வழங்குகிறது.",
        eligibility: "Micro-enterprises and small business owners",
        elig_hi: "सूक्ष्म उद्यम और लघु व्यवसाय मालिक",
        elig_ta: "குறு நிறுவனங்கள் மற்றும் சிறு வணிக உரிமையாளர்கள்",
        benefits: "Collateral-free loans under Shishu, Kishore, and Tarun categories.",
        bene_hi: "शिशु, किशोर और तरुण श्रेणियों के तहत संपार्श्विक-मुक्त ऋण।",
        bene_ta: "சிசு, கிஷோர் மற்றும் தருண் பிரிவுகளின் கீழ் பிணையில்லா கடன்கள்.",
        link: "https://www.mudra.org.in"
    },
    {
        id: 8,
        name: "PM Garib Kalyan Anna Yojana",
        name_hi: "पीएम गरीब कल्याण अन्न योजना (PMGKAY)",
        name_ta: "பிரதமர் கரிப் கல்யாண் அன்ன யோஜனா (PMGKAY)",
        category: "health",
        origin: "central",
        description: "Food security welfare scheme to provide free food grains to the poorest citizens.",
        desc_hi: "सबसे गरीब नागरिकों को मुफ्त खाद्यान्न प्रदान करने के लिए खाद्य सुरक्षा कल्याण योजना।",
        desc_ta: "மிகவும் ஏழ்மையான குடிமக்களுக்கு இலவச உணவு தானியங்களை வழங்குவதற்கான உணவு பாதுகாப்பு நலத்திட்டம்.",
        eligibility: "Antyodaya Anna Yojana (AAY) and Priority Households (PHH)",
        elig_hi: "अंत्योदय अन्न योजना (AAY) और प्राथमिकता वाले परिवार (PHH)",
        elig_ta: "அந்தியோதயா அன்ன யோஜனா (AAY) மற்றும் முன்னுரிமை குடும்பங்கள் (PHH)",
        benefits: "5 kg free food grain per person per month.",
        bene_hi: "प्रति व्यक्ति प्रति माह 5 किलो मुफ्त खाद्यान्न।",
        bene_ta: "ஒரு நபருக்கு மாதம் 5 கிலோ இலவச உணவு தானியம்.",
        link: "https://dfpd.gov.in"
    },
    {
        id: 9,
        name: "PM Vishwakarma Yojana",
        category: "business",
        origin: "central",
        description: "A scheme to provide end-to-end support to artisans and craftspeople who work with their hands and tools.",
        eligibility: "Artisans and craftspeople in 18 trades",
        benefits: "Skill training, toolkit incentive, and collateral-free credit support.",
        link: "https://pmvishwakarma.gov.in"
    },
    {
        id: 10,
        name: "Stand Up India Scheme",
        category: "business",
        origin: "central",
        description: "Facilitates bank loans between 10 lakh and 1 crore to at least one SC/ST borrower and one woman borrower per bank branch.",
        eligibility: "SC/ST and Woman entrepreneurs (18+ years)",
        benefits: "Composite loan for setting up greenfield enterprises.",
        link: "https://www.standupmitra.in"
    },
    {
        id: 11,
        name: "Atal Pension Yojana (APY)",
        name_hi: "अटल पेंशन योजना (APY)",
        name_ta: "அடல் பென்ஷன் யோஜனா (APY)",
        category: "business",
        origin: "central",
        description: "A social security scheme to provide a defined pension to workers in the unorganized sector.",
        desc_hi: "असंगठित क्षेत्र के श्रमिकों को एक निश्चित पेंशन प्रदान करने के लिए एक सामाजिक सुरक्षा योजना।",
        desc_ta: "முறைசாரா துறையில் உள்ள தொழிலாளர்களுக்கு வரையறுக்கப்பட்ட ஓய்வூதியத்தை வழங்குவதற்கான சமூக பாதுகாப்பு திட்டம்.",
        eligibility: "Citizens aged 18-40 years with a bank account",
        elig_hi: "बैंक खाते के साथ 18-40 वर्ष की आयु के नागरिक",
        elig_ta: "வங்கி கணக்கு வைத்திருக்கும் 18-40 வயதுடைய குடிமக்கள்",
        benefits: "Minimum guaranteed pension of Rs. 1000 to Rs. 5000 per month.",
        bene_hi: "प्रति माह 1000 रुपये से 5000 रुपये की न्यूनतम राशि।",
        bene_ta: "மாதம் ₹1000 முதல் ₹5000 வரை குறைந்தபட்ச உத்தரவாத ஓய்வூதியம்.",
        link: "https://www.npscra.nsdl.co.in"
    },
    {
        id: 12,
        name: "Pradhan Mantri Ujjwala Yojana (PMUY)",
        name_hi: "प्रधानमंत्री उज्ज्वला योजना (PMUY)",
        name_ta: "பிரதமர் உஜ்வாலா யோஜனா (PMUY)",
        category: "women",
        origin: "central",
        description: "Aimed at providing clean cooking fuel to poor households by distributing LPG connections.",
        desc_hi: "गरीब परिवारों को एलपीजी कनेक्शन वितरित करके स्वच्छ खाना पकाने का ईंधन प्रदान करना।",
        desc_ta: "ஏழை குடும்பங்களுக்கு எல்பிஜி இணைப்புகளை வழங்குவதன் மூலம் சுத்தமான சமையல் எரிபொருளை வழங்குவதை நோக்கமாகக் கொண்டது.",
        eligibility: "Adult woman belonging to a poor household",
        elig_hi: "गरीब परिवार की वयस्क महिला",
        elig_ta: "ஏழ்மையான குடும்பத்தைச் சேர்ந்த வயது வந்த பெண்",
        benefits: "Financial assistance for LPG connection and first refill.",
        bene_hi: "एलपीजी कनेक्शन और पहली रिफिल के लिए वित्तीय सहायता।",
        bene_ta: "எல்பிஜி இணைப்பு மற்றும் முதல் சிலிண்டருக்கான நிதி உதவி.",
        link: "https://www.pmuy.gov.in"
    },
    {
        id: 13,
        name: "Startup India Initiative",
        category: "business",
        origin: "central",
        description: "A flagship initiative to build a strong ecosystem for nurturing innovation and Startups in the country.",
        eligibility: "Recognized Startups (DPIIT registered)",
        benefits: "Tax exemptions, simplified compliance, and funding support.",
        link: "https://www.startupindia.gov.in"
    },
    {
        id: 14,
        name: "PM SVANidhi",
        category: "business",
        origin: "central",
        description: "A special micro-credit facility for street vendors to help them resume their livelihoods post-pandemic.",
        eligibility: "Street vendors in urban areas",
        benefits: "Working capital loan up to Rs. 50,000 with interest subsidy.",
        link: "https://pmsvanidhi.mohua.gov.in"
    },
    {
        id: 15,
        name: "PM-KUSUM Scheme",
        category: "farmer",
        origin: "central",
        description: "Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan for solarization of water pumps and grid-connected solar power plants.",
        eligibility: "Farmers, Panchayats, Cooperatives",
        benefits: "Subsidies for solar pumps and yearly income from selling surplus power.",
        link: "https://mnre.gov.in"
    },
    {
        id: 16,
        name: "Lakhpati Didi Yojana",
        category: "women",
        origin: "central",
        description: "A scheme to empower women in Self Help Groups (SHGs) to earn a sustainable income of at least Rs. 1 Lakh per year.",
        eligibility: "Women members of Self Help Groups",
        benefits: "Skill training, financial literacy, and marketing support.",
        link: "https://nrlm.gov.in"
    },
    {
        id: 17,
        name: "MGNREGA",
        category: "business",
        origin: "central",
        description: "Mahatma Gandhi National Rural Employment Guarantee Act ensures 'Right to Work' by providing at least 100 days of guaranteed wage employment.",
        eligibility: "Adult members of rural households",
        benefits: "Guaranteed wage employment and unemployment allowance if work is not provided.",
        link: "https://nrega.nic.in"
    },
    {
        id: 18,
        name: "PM Matru Vandana Yojana",
        category: "women",
        origin: "central",
        description: "A maternity benefit program provided by the Government of India for pregnant and lactating mothers.",
        eligibility: "Pregnant Women and Lactating Mothers (PW&LM)",
        benefits: "Cash incentive of Rs. 5,000 in three installments.",
        link: "https://wcd.nic.in"
    },
    {
        id: 19,
        name: "PM Fasal Bima Yojana (PMFBY)",
        category: "farmer",
        origin: "central",
        description: "Government-sponsored crop insurance scheme that integrates multiple stakeholders on a single platform.",
        eligibility: "All farmers including sharecroppers and tenant farmers",
        benefits: "Insurance coverage and financial support in the event of failure of any of the notified crop.",
        link: "https://pmfby.gov.in"
    },
    {
        id: 20,
        name: "Jal Jeevan Mission",
        category: "health",
        origin: "central",
        description: "Aimed to provide safe and adequate drinking water through individual household tap connections by 2024 to all households in rural India.",
        eligibility: "All rural households",
        benefits: "Functional Household Tap Connection (FHTC) providing 55 liters of water per capita per day.",
        link: "https://jaljeevanmission.gov.in"
    },
    {
        id: 21,
        name: "PM SHRI Schools",
        category: "education",
        origin: "central",
        description: "Centrally sponsored scheme for upgrade and development of more than 14,500 schools across the country.",
        eligibility: "Students in government schools",
        benefits: "High-quality education in equitable, inclusive, and joyful school environment.",
        link: "https://pmshrischools.education.gov.in"
    },
    {
        id: 22,
        name: "Standup India for Women",
        category: "women",
        origin: "central",
        description: "Specialized focus on entrepreneurship for women to promote bank finances for greenfield enterprises.",
        eligibility: "Women entrepreneurs (18+ years)",
        benefits: "Facilitate bank loans between 10 lakh and 1 crore.",
        link: "https://www.standupmitra.in"
    },
    {
        id: 23,
        name: "National Social Assistance Programme",
        category: "health",
        origin: "central",
        description: "A centrally sponsored scheme that provides financial assistance to the elderly, widows, and persons with disabilities.",
        eligibility: "BPL (Below Poverty Line) households",
        benefits: "Monthly pension and one-time assistance for bereaved families.",
        link: "https://nsap.nic.in"
    },
    {
        id: 24,
        name: "Mission Indradhanush",
        category: "health",
        origin: "central",
        description: "Immunization program to ensure full immunization coverage for all children and pregnant women.",
        eligibility: "Children up to 2 years and pregnant women",
        benefits: "Free vaccines against life-threatening diseases.",
        link: "https://main.mohfw.gov.in"
    },
    {
        id: 25,
        name: "Kalaignar Magalir Urimai Thogai",
        name_hi: "कलैग्नार महिला अधिकार निधि",
        name_ta: "கலைஞர் மகளிர் உரிமைத் தொகை திட்டம்",
        category: "women",
        origin: "tamilnadu",
        description: "A flagship scheme of Tamil Nadu providing monthly financial assistance to women heads of households.",
        desc_hi: "तमिलनाडु की एक प्रमुख योजना जो परिवार की महिला मुखियाओं को मासिक वित्तीय सहायता प्रदान करती है।",
        desc_ta: "தமிழக அரசின் ஒரு முக்கிய திட்டம், இது குடும்பத் தலைவிகளுக்கு மாதந்தோறும் நிதியுதவி வழங்குகிறது.",
        eligibility: "Women family heads in Tamil Nadu with age 21+",
        elig_hi: "तमिलनाडु में 21 वर्ष से अधिक आयु की महिला परिवार की मुखिया",
        elig_ta: "தமிழகத்தில் 21 வயதுக்கு மேற்பட்ட குடும்பத் தலைவிகள்",
        benefits: "Rs. 1,000 monthly directly to the bank account.",
        bene_hi: "सीधे बैंक खाते में 1,000 रुपये मासिक।",
        bene_ta: "மாதந்தோறும் ₹1,000 நேரடியாக வங்கிக் கணக்கில் செலுத்தப்படும்.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 26,
        name: "Pudhumai Penn Scheme",
        category: "education",
        origin: "tamilnadu",
        description: "Moovalur Ramamirtham Ammaiyar Higher Education Assurance Scheme for girl students.",
        eligibility: "Girl students who studied in govt schools from Class 6 to 12",
        benefits: "Rs. 1,000 monthly for higher education until completion.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 27,
        name: "Naan Mudhalvan",
        category: "education",
        origin: "tamilnadu",
        description: "A skill development initiative to equip the youth of Tamil Nadu with industry-relevant skills.",
        eligibility: "Students and unemployed youth in Tamil Nadu",
        benefits: "Access to online courses, internships, and skill assessments.",
        link: "https://www.naanmudhalvan.tn.gov.in"
    },
    {
        id: 28,
        name: "TNMNC - Maternity Benefit",
        category: "women",
        origin: "tamilnadu",
        description: "Dr. Muthulakshmi Reddy Maternity Benefit Scheme to provide financial assistance to poor pregnant women.",
        eligibility: "Pregnant women from poor families in Tamil Nadu",
        benefits: "Financial assistance of Rs. 18,000 (including nutrition kit).",
        link: "https://www.tn.gov.in"
    },
    {
        id: 29,
        name: "Makkalai Thedi Maruthuvam",
        category: "health",
        origin: "tamilnadu",
        description: "Doorstep healthcare scheme providing essentials and treatment for non-communicable diseases.",
        eligibility: "All citizens of Tamil Nadu (focus on elderly/non-ambulatory)",
        benefits: "Home-based screening and medicine delivery for BP, Diabetes, etc.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 30,
        name: "Chief Minister's Breakfast Scheme",
        category: "education",
        origin: "tamilnadu",
        description: "Providing nutritious breakfast to students studying in government primary schools.",
        eligibility: "Students of Class 1 to 5 in government schools in TN",
        benefits: "Nutritious breakfast on all school working days.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 31,
        name: "PM E-Bus Sewa",
        category: "business",
        origin: "central",
        description: "National mission to deploy 10,000 electric buses in 169 cities to promote green mobility.",
        eligibility: "Municipalities and Transport Corporations",
        benefits: "Improved public transport and reduced carbon footprint.",
        link: "https://mohua.gov.in"
    },
    {
        id: 32,
        name: "PM Vishwakarma",
        category: "business",
        origin: "central",
        description: "Support for traditional artisans and craftspeople through training and credit.",
        eligibility: "Artisans in 18 identified trades",
        benefits: "Stipend, toolkit incentive, and collateral-free loans.",
        link: "https://pmvishwakarma.gov.in"
    },
    {
        id: 33,
        name: "Tamil Nadu CM's Fellowship",
        category: "education",
        origin: "tamilnadu",
        description: "Opportunity for young professionals to work with the TN government on priority projects.",
        eligibility: "Post-graduates with consistent academic record",
        benefits: "Monthly stipend of ₹65,000 and hands-on governance experience.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 34,
        name: "Mahila Samman Savings Certificate",
        category: "women",
        origin: "central",
        description: "A small savings scheme for women and girls with attractive interest rates.",
        eligibility: "Women and girl children (through guardian)",
        benefits: "7.5% fixed interest per annum for a 2-year tenure.",
        link: "https://www.indiapost.gov.in"
    },
    {
        id: 35,
        name: "PM-PRANAM",
        category: "farmer",
        origin: "central",
        description: "Program for Restoration, Awareness, Nourishment and Amelioration of Mother Earth to promote balanced use of fertilizers.",
        eligibility: "State Governments and Farmers",
        benefits: "Subsidy for alternative fertilizers and organic farming.",
        link: "https://pib.gov.in"
    },
    {
        id: 36,
        name: "Thiral Scheme TN",
        category: "business",
        origin: "tamilnadu",
        description: "Support for innovation and technology-based startups in Tamil Nadu.",
        eligibility: "Registered startups in TN",
        benefits: "Grants, incubation support, and market access.",
        link: "https://www.startup-tn.com"
    },
    {
        id: 37,
        name: "PM SVANidhi (Street Vendors)",
        category: "business",
        origin: "central",
        description: "Micro-credit facility for street vendors to restart their businesses.",
        eligibility: "Street vendors operating on or before March 24, 2020",
        benefits: "Working capital loan of ₹10,000, ₹20,000 and ₹50,000.",
        link: "https://pmsvanidhi.mohua.gov.in"
    },
    {
        id: 38,
        name: "Amrit Bharat Station Scheme",
        category: "business",
        origin: "central",
        description: "Development of 1275 railway stations across the country with modern amenities.",
        eligibility: "Public/Travelers",
        benefits: "World-class facilities at railway stations.",
        link: "https://indianrailways.gov.in"
    },
    {
        id: 39,
        name: "Illam Thedi Kalvi",
        category: "education",
        origin: "tamilnadu",
        description: "Education at doorstep to bridge the learning gap caused by school closures.",
        eligibility: "Students from Class 1 to 8 in TN",
        benefits: "Activity-based learning after school hours in local neighborhoods.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 40,
        name: "PM-DevINE",
        category: "business",
        origin: "central",
        description: "Prime Minister’s Development Initiative for North Eastern Region.",
        eligibility: "NE states and infrastructure projects",
        benefits: "Funding for infrastructure and social development projects.",
        link: "https://mdoner.gov.in"
    },
    {
        id: 41,
        name: "CM's Solar Powered Pump Scheme",
        category: "farmer",
        origin: "tamilnadu",
        description: "Providing solar-powered motor pumpsets to farmers with subsidy.",
        eligibility: "Farmers with land and water resources",
        benefits: "Up to 70% subsidy on solar pump installation.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 42,
        name: "National Career Service",
        category: "business",
        origin: "central",
        description: "A digital portal that provides career-related services to job seekers and employers.",
        eligibility: "All job seekers and students",
        benefits: "Job matches, vocational guidance, and skill training info.",
        link: "https://www.ncs.gov.in"
    },
    {
        id: 43,
        name: "Kalaignar's All Village Integrated Agriculture Development",
        category: "farmer",
        origin: "tamilnadu",
        description: "Improving agriculture income and bringing fallow lands into cultivation in all village panchayats.",
        eligibility: "Rural farming families in TN",
        benefits: "Free saplings, water resource development, and input support.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 44,
        name: "One District One Product (ODOP)",
        category: "business",
        origin: "central",
        description: "Identifying and promoting unique products from each district of India.",
        eligibility: "Local artisans and SME units",
        benefits: "Export training, branding support, and financial aid.",
        link: "https://odop.businessindia.gov.in"
    },
    {
        id: 45,
        name: "Mission Shakti",
        category: "women",
        origin: "central",
        description: "Integrated women empowerment program covering safety, security, and empowerment.",
        eligibility: "All women in India",
        benefits: "One-stop centers, helpline, and shelter support.",
        link: "https://wcd.nic.in"
    },
    {
        id: 46,
        name: "TN Green Climate Company",
        category: "business",
        origin: "tamilnadu",
        description: "Mission to increase forest cover and manage climate change initiatives.",
        eligibility: "Citizens, Industry, Local bodies",
        benefits: "Environmental protection and green job creation.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 47,
        name: "Udyam Registration",
        category: "business",
        origin: "central",
        description: "Online registration for MSMEs to avail various government benefits.",
        eligibility: "All Micro, Small and Medium Enterprises",
        benefits: "Collateral-free loans, priority sector lending, and tax benefits.",
        link: "https://udyamregistration.gov.in"
    },
    {
        id: 48,
        name: "Chief Minister’s Public Relief Fund",
        category: "health",
        origin: "tamilnadu",
        description: "Financial assistance for medical treatment and disaster relief.",
        eligibility: "Poor citizens needing critical medical care",
        benefits: "Funding for expensive surgeries and treatments.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 49,
        name: "BHARAT Net",
        category: "business",
        origin: "central",
        description: "Connecting all Gram Panchayats with high-speed broadband.",
        eligibility: "Village Panchayats and Rural Students",
        benefits: "Digital empowerment and access to e-services in villages.",
        link: "https://bbnl.nic.in"
    },
    {
        id: 50,
        name: "TN SC/ST Startup Fund",
        category: "business",
        origin: "tamilnadu",
        description: "Special fund to encourage entrepreneurs from SC/ST communities.",
        eligibility: "Startups with majority SC/ST ownership in TN",
        benefits: "Equity investment and mentorship support.",
        link: "https://www.startup-tn.com"
    },
    {
        id: 51,
        name: "National Apprenticeship Promotion Scheme",
        category: "education",
        origin: "central",
        description: "Promoting apprenticeship training and increasing engagement of apprentices.",
        eligibility: "Students and youth (14+ years)",
        benefits: "Stipend reimbursement and certification.",
        link: "https://www.apprenticeshipindia.gov.in"
    },
    {
        id: 52,
        name: "PM-WANI",
        category: "business",
        origin: "central",
        description: "Prime Minister’s Wi-Fi Access Network Interface to provide affordable public Wi-Fi.",
        eligibility: "Public/Small Shopkeepers (PDOs)",
        benefits: "Cheap high-speed internet and income for small vendors.",
        link: "https://dot.gov.in"
    },
    {
        id: 53,
        name: "TN Transgender Welfare Scheme",
        category: "women",
        origin: "tamilnadu",
        description: "Various welfare measures including identity cards and financial aid for transgender individuals.",
        eligibility: "Transgender persons in TN",
        benefits: "Pension, entrepreneurship loans, and housing support.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 54,
        name: "PM Janman",
        category: "business",
        origin: "central",
        description: "Mission for Particularly Vulnerable Tribal Groups (PVTGs) to provide basic facilities.",
        eligibility: "Members of 75 PVTG communities",
        benefits: "Housing, water, roads and electricity in tribal areas.",
        link: "https://tribal.nic.in"
    },
    {
        id: 55,
        name: "Agrisnet",
        category: "farmer",
        origin: "central",
        description: "A network to provide information on seeds, fertilizers, and technology to farmers.",
        eligibility: "All farmers",
        benefits: "Timely information on farm inputs and weather.",
        link: "https://agricoop.nic.in"
    },
    {
        id: 56,
        name: "Free Dhoti and Saree Scheme",
        category: "women",
        origin: "tamilnadu",
        description: "Distribution of free clothes to the needy during Pongal festival.",
        eligibility: "BPL families and weavers",
        benefits: "Free traditional clothing and support for weaver livelihoods.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 57,
        name: "Atal Bhujal Yojana",
        category: "farmer",
        origin: "central",
        description: "Sustainable groundwater management through community participation.",
        eligibility: "Farmers in water-stressed regions",
        benefits: "Improved water availability for irrigation.",
        link: "https://ataljal.mowr.gov.in"
    },
    {
        id: 58,
        name: "Integrated Power Development Scheme",
        category: "business",
        origin: "central",
        description: "Modernizing urban power systems and strengthening distribution.",
        eligibility: "Urban consumers and DISCOMs",
        benefits: "Reduced power outages and better billing systems.",
        link: "https://ipds.gov.in"
    },
    {
        id: 59,
        name: "Uzhavar Sandhai (Farmers Market)",
        category: "farmer",
        origin: "tamilnadu",
        description: "Direct marketing of vegetables and fruits by farmers to consumers without middlemen.",
        eligibility: "Vegetable and fruit farmers in TN",
        benefits: "Fair prices for farmers and fresh produce for consumers.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 60,
        name: "Pradhan Mantri Kaushal Vikas Yojana 4.0",
        category: "education",
        origin: "central",
        description: "Skill training in coding, AI, robotics and other future-ready skills.",
        eligibility: "Unemployed youth (15-45 years)",
        benefits: "Free skill training and industry certification.",
        link: "https://pmkvyofficial.org"
    },
    {
        id: 61,
        name: "Chief Minister’s Comprehensive School Infrastructure Development",
        category: "education",
        origin: "tamilnadu",
        description: "Modernizing classrooms and facilities in government schools.",
        eligibility: "Government school students in TN",
        benefits: "Better classroom infrastructure and digital labs.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 62,
        name: "E-Shram Portal",
        category: "business",
        origin: "central",
        description: "Database for unorganized workers to get social security benefits.",
        eligibility: "Workers in construction, gig economy, agriculture etc.",
        benefits: "Accidental insurance of ₹2 Lakh and ease of benefit transfer.",
        link: "https://eshram.gov.in"
    },
    {
        id: 63,
        name: "Green Tamil Nadu Mission",
        category: "farmer",
        origin: "tamilnadu",
        description: "Planting trees across the state to increase forest cover to 33%.",
        eligibility: "Public, Farmers, Schools",
        benefits: "Free saplings and environmental improvement.",
        link: "https://www.greentnmission.com"
    },
    {
        id: 64,
        name: "PM Matsya Sampada Yojana",
        category: "business",
        origin: "central",
        description: "Sustainable development of the fisheries sector.",
        eligibility: "Fishermen, Fish farmers, SHGs",
        benefits: "Subsidy for boats, hatcheries, and processing units.",
        link: "https://dof.gov.in"
    },
    {
        id: 65,
        name: "PM-AJAY",
        category: "business",
        origin: "central",
        description: "Pradhan Mantri Anusuchit Jaati Abhyuday Yojana for development of villages with high SC population.",
        eligibility: "SC communities and rural households",
        benefits: "Grants for livelihood projects and infrastructure.",
        link: "https://socialjustice.gov.in"
    },
    {
        id: 66,
        name: "TN Fishers Welfare Board Scheme",
        category: "business",
        origin: "tamilnadu",
        description: "Providing relief and insurance for fishermen during lean seasons.",
        eligibility: "Registered fishermen in TN",
        benefits: "Monthly relief during ban period and accidental cover.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 67,
        name: "Deep Ocean Mission",
        category: "business",
        origin: "central",
        description: "Exploration of deep ocean for resources and developing marine technology.",
        eligibility: "Research institutions and industry",
        benefits: "Technological advancement and mineral security.",
        link: "https://moes.gov.in"
    },
    {
        id: 68,
        name: "Stand Up India (SC/ST/Women)",
        category: "business",
        origin: "central",
        description: "Loans to start greenfield enterprises.",
        eligibility: "SC/ST and Women above 18 years",
        benefits: "Bank loans of ₹10 Lakh to ₹1 Crore.",
        link: "https://www.standupmitra.in"
    },
    {
        id: 69,
        name: "TN Unemployed Youth Employment Generation Programme",
        category: "business",
        origin: "tamilnadu",
        description: "Providing loans to first-generation entrepreneurs to start micro-enterprises.",
        eligibility: "Unemployed youth in TN (18-45 years)",
        benefits: "Projects up to ₹15 Lakh with 25% subsidy.",
        link: "https://www.msmeonline.tn.gov.in"
    },
    {
        id: 70,
        name: "National Hydrogen Mission",
        category: "business",
        origin: "central",
        description: "Targeting 5 million tonnes of green hydrogen production by 2030.",
        eligibility: "Industrial units and energy companies",
        benefits: "Incentives for green hydrogen production units.",
        link: "https://mnre.gov.in"
    },
    {
        id: 71,
        name: "Integrated Child Development Services (ICDS)",
        category: "health",
        origin: "central",
        description: "Providing foods, preschool education, and primary healthcare to children and mothers.",
        eligibility: "Children below 6 years and pregnant women",
        benefits: "Nutritional supplements and health checkups.",
        link: "https://icds-wcd.nic.in"
    },
    {
        id: 72,
        name: "Free Bicycle Scheme for Students",
        category: "education",
        origin: "tamilnadu",
        description: "Providing free cycles to students studying in government schools to reduce dropout rates.",
        eligibility: "Standard 11 students in govt/govt-aided schools",
        benefits: "Improved access to schools and reduced travel cost.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 73,
        name: "Digital India Internship Scheme",
        category: "education",
        origin: "central",
        description: "Internship opportunity for students to work with Ministry of IT.",
        eligibility: "B.E/B.Tech/M.Sc students",
        benefits: "₹10,000 monthly stipend and exposure to digital governance.",
        link: "https://meity.gov.in"
    },
    {
        id: 74,
        name: "SWAYAM Portal",
        category: "education",
        origin: "central",
        description: "Online platform offering free courses from top professors in India.",
        eligibility: "Anyone wanting to learn",
        benefits: "Free high-quality online courses with certification options.",
        link: "https://swayam.gov.in"
    },
    {
        id: 75,
        name: "TN Welfare of Differently Abled Persons",
        category: "health",
        origin: "tamilnadu",
        description: "Various aids and appliances for physically challenged individuals.",
        eligibility: "Differently-abled persons in TN",
        benefits: "Free motorized tricycles, hearing aids and monthly allowance.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 76,
        name: "PM-Aasha",
        category: "farmer",
        origin: "central",
        description: "Pradhan Mantri Annadata Aay Sanraks han Abhiyan to ensure fair price for farmers.",
        eligibility: "Oilseed and pulses farmers",
        benefits: "Compensation for price differences in the market.",
        link: "https://pib.gov.in"
    },
    {
        id: 77,
        name: "Kisan Credit Card (KCC)",
        category: "farmer",
        origin: "central",
        description: "Timely access to credit for farmers at a lower interest rate.",
        eligibility: "All farmers and SHGs",
        benefits: "Short-term loans for crops and post-harvest expenses.",
        link: "https://www.rbi.org.in"
    },
    {
        id: 78,
        name: "TN Solar Rooftop Subsidy",
        category: "business",
        origin: "tamilnadu",
        description: "Encouraging residential and industrial units to install rooftop solar panels.",
        eligibility: "Residential consumers in TN",
        benefits: "Subsidy on solar panel installation costs.",
        link: "https://www.teda.in"
    },
    {
        id: 79,
        name: "National Social Assistance (Widow Pension)",
        category: "women",
        origin: "central",
        description: "Financial assistance to widows belonging to BPL households.",
        eligibility: "Widows aged 40-79 years (BPL)",
        benefits: "Monthly pension for financial support.",
        link: "https://nsap.nic.in"
    },
    {
        id: 80,
        name: "Amrit Sarovar Mission",
        category: "business",
        origin: "central",
        description: "Developing and rejuvenating 75 water bodies in each district.",
        eligibility: "Rural communities",
        benefits: "Augmentation of water storage and groundwater recharge.",
        link: "https://amritsarovar.gov.in"
    },
    {
        id: 81,
        name: "TN Industrial Innovation Fund",
        category: "business",
        origin: "tamilnadu",
        description: "Grants for industries to adopt Industry 4.0 technologies and innovative processes.",
        eligibility: "Medium and Big industries in TN",
        benefits: "Grant support for R&D and pilot projects.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 82,
        name: "PM National Apprenticeship Mela",
        category: "education",
        origin: "central",
        description: "Hiring platform for apprentices across various industrial sectors.",
        eligibility: "10th/ITI/Diploma passed candidates",
        benefits: "On-the-spot apprenticeship contract and stipend.",
        link: "https://www.apprenticeshipindia.gov.in"
    },
    {
        id: 83,
        name: "National Livestock Mission",
        category: "farmer",
        origin: "central",
        description: "Support for poultry, piggery, and goat farming.",
        eligibility: "Individual farmers and Cooperatives",
        benefits: "Grants up to 50% on project cost.",
        link: "https://nlm.dac.gov.in"
    },
    {
        id: 84,
        name: "Manthan Platform",
        category: "business",
        origin: "central",
        description: "Collaborative platform for R&D between industry and research institutions.",
        eligibility: "Startups and academic researchers",
        benefits: "Access to funding and research infrastructure.",
        link: "https://manthan.gov.in"
    },
    {
        id: 85,
        name: "National Beekeeping Honey Mission",
        category: "farmer",
        origin: "central",
        description: "Development of scientific beekeeping to increase farmer income.",
        eligibility: "Beekeepers and farming clusters",
        benefits: "Funding for hive kits and honey processing units.",
        link: "https://nbhm.gov.in"
    },
    {
        id: 86,
        name: "Sagar Mala Project",
        category: "business",
        origin: "central",
        description: "Port-led development to reduce logistics cost and boost exports.",
        eligibility: "Maritime states and industry",
        benefits: "Coastal community development and port modernization.",
        link: "https://sagarmala.gov.in"
    },
    {
        id: 87,
        name: "Bharatmala Pariyojana",
        category: "business",
        origin: "central",
        description: "Development of highway corridors and international connectivity roads.",
        eligibility: "Public/Transport sector",
        benefits: "Faster road connectivity across the country.",
        link: "https://nhai.gov.in"
    },
    {
        id: 88,
        name: "TN Startup Seed Grant (TANSEED)",
        category: "business",
        origin: "tamilnadu",
        description: "Early-stage funding for innovative startups in Tamil Nadu.",
        eligibility: "Startups registered in TN for less than 10 years",
        benefits: "₹10 Lakh grant for product development and market entry.",
        link: "https://www.startup-tn.com"
    },
    {
        id: 89,
        name: "SWAMITVA Scheme",
        category: "farmer",
        origin: "central",
        description: "Providing property cards to rural household owners through drone mapping.",
        eligibility: "Rural property owners",
        benefits: "Property ownership proof for loans and dispute resolution.",
        link: "https://swamitva.nic.in"
    },
    {
        id: 90,
        name: "National Action for Mechanized Sanitation",
        category: "business",
        origin: "central",
        description: "Skilling and funding for sanitation workers to adopt mechanized cleaning.",
        eligibility: "Sanitation workers and municipalities",
        benefits: "Loans for cleaning machinery and insurance cover.",
        link: "https://namaste.gov.in"
    },
    {
        id: 91,
        name: "Self-Employment Scheme for Handloom Weavers",
        category: "business",
        origin: "tamilnadu",
        description: "Loans and subsidies for modern looms and accessory upgrades.",
        eligibility: "Handloom weavers in TN clusters",
        benefits: "Margin money support and low-interest bank loans.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 92,
        name: "PM Bhartiya Janaushadhi Pariyojana",
        category: "health",
        origin: "central",
        description: "Making quality generic medicines available at affordable prices through specialized outlets.",
        eligibility: "All citizens",
        benefits: "80-90% discount on medicines compared to branded ones.",
        link: "http://janaushadhi.gov.in"
    },
    {
        id: 93,
        name: "SAUBHAGYA Scheme",
        category: "business",
        origin: "central",
        description: "Providing last-mile electricity connectivity to all households.",
        eligibility: "Unelectrified rural and urban poor households",
        benefits: "Free electricity connection and LED bulbs.",
        link: "https://saubhagya.gov.in"
    },
    {
        id: 94,
        name: "National Bamboo Mission",
        category: "farmer",
        origin: "central",
        description: "Focus on development of the bamboo sector from plantation to marketing.",
        eligibility: "Farmers and bamboo processing units",
        benefits: "Subsidy for planting and setting up bamboo charcoal units.",
        link: "https://nbm.nic.in"
    },
    {
        id: 95,
        name: "Paramparagat Krishi Vikas Yojana",
        category: "farmer",
        origin: "central",
        description: "Supporting and promoting organic farming through cluster approach.",
        eligibility: "Groups of 20+ farmers (BPL)",
        benefits: "₹50,000 per hectare support for organic conversion.",
        link: "https://pgsindia-ncof.gov.in"
    },
    {
        id: 96,
        name: "TN Co-operative Bank Gold Loan Subsidy",
        category: "farmer",
        origin: "tamilnadu",
        description: "Interest-free or subsidized gold loans for farmers through cooperative banks.",
        eligibility: "Small and marginal farmers holding crop loan account",
        benefits: "Low-interest gold loans for agricultural needs.",
        link: "https://www.tn.gov.in"
    },
    {
        id: 97,
        name: "National Clean Air Programme (NCAP)",
        category: "business",
        origin: "central",
        description: "Long-term strategy to reduce particulate matter concentration by 20-30%.",
        eligibility: "Urban local bodies in 122 cities",
        benefits: "Funding for dust suppressors and air quality monitors.",
        link: "https://cpcb.nic.in"
    },
    {
        id: 98,
        name: "National Digital Health Mission",
        category: "health",
        origin: "central",
        description: "Creating a national digital health ecosystem with Health IDs for all citizens.",
        eligibility: "Every Indian citizen",
        benefits: "Digital health records and easier access to doctors.",
        link: "https://healthid.ndhm.gov.in"
    },
    {
        id: 99,
        name: "One Nation One Ration Card",
        category: "health",
        origin: "central",
        description: "Portability of food security benefits across the country.",
        eligibility: "Ration card holders and migrant workers",
        benefits: "Buy ration from any fair price shop in India.",
        link: "https://nfsa.gov.in"
    },
    {
        id: 100,
        name: "PM Daksh Yojana",
        category: "education",
        origin: "central",
        description: "Skilling of youth from marginalized groups for better employability.",
        eligibility: "SC/OBC/Safai Karamcharis (18-45 years)",
        benefits: "Up-skilling, residential training and placement support.",
        link: "https://pmdaksh.dosje.gov.in"
    },
    {
        id: 101,
        name: "Magel Tyala Shettale",
        name_hi: "मागेल त्याला शेततळे (खेत तालाब योजना)",
        name_ta: "மகேல் தியாலா ஷடாளி (பண்ணைக் குட்டை திட்டம்)",
        category: "farmer",
        origin: "maharashtra",
        description: "A scheme by Maharashtra Government to provide permanent irrigation facilities to farmers by constructing farm ponds.",
        desc_hi: "महाराष्ट्र सरकार की एक योजना जिसके तहत किसानों को खेत में तालाब बनाकर स्थायी सिंचाई सुविधा प्रदान की जाती है।",
        desc_ta: "விவசாயிகளுக்கு பண்ணைக் குட்டைகளை அமைப்பதன் மூலம் நிரந்தர நீர்ப்பாசன வசதிகளை வழங்குவதற்கான மகாராஷ்டிரா அரசின் திட்டம்.",
        eligibility: "Farmers in Maharashtra with at least 0.60 hectares of land",
        elig_hi: "महाराष्ट्र के किसान जिनके पास कम से कम 0.60 हेक्टेयर भूमि है",
        elig_ta: "குறைந்தது 0.60 ஹெக்டேர் நிலம் வைத்திருக்கும் மகாராஷ்டிரா விவசாயிகள்",
        benefits: "Subsidy of up to Rs. 50,000 for constructing a farm pond.",
        bene_hi: "खेत में तालाब बनाने के लिए 50,000 रुपये तक की सब्सिडी।",
        bene_ta: "பண்ணைக் குட்டை அமைக்க ₹50,000 வரை மானியம்.",
        link: "https://krishi.maharashtra.gov.in"
    },
    {
        id: 102,
        name: "Mazi Kanya Bhagyashree",
        name_hi: "माझी कन्या भाग्यश्री",
        name_ta: "மாஜி கன்யா பாக்யஸ்ரீ",
        category: "women",
        origin: "maharashtra",
        description: "To improve the sex ratio and prevent female infanticide by providing financial incentives to parents of girl children.",
        desc_hi: "बालिकाओं के माता-पिताओं को वित्तीय प्रोत्साहन प्रदान करके लिंगानुपात में सुधार और कन्या भ्रूण हत्या को रोकने के लिए।",
        desc_ta: "பெண் குழந்தைகளின் பெற்றோருக்கு நிதி ஊக்கத்தொகை வழங்குவதன் மூலம் பாலின விகிதத்தை மேம்படுத்துதல் மற்றும் பெண் சிசுக்கொலையைத் தடுத்தல்.",
        eligibility: "Parents with annual income up to Rs. 7.5 lakh in Maharashtra",
        elig_hi: "महाराष्ट्र में 7.5 लाख रुपये तक की वार्षिक आय वाले माता-पिता",
        elig_ta: "மகாராஷ்டிராவில் ₹7.5 லட்சம் வரை ஆண்டு வருமானம் கொண்ட பெற்றோர்கள்",
        benefits: "Rs. 50,000 deposited in the name of the girl child.",
        bene_hi: "बालिका के नाम पर 50,000 रुपये जमा किए जाते हैं।",
        bene_ta: "பெண் குழந்தையின் பெயரில் ₹50,000 டெபாசிட் செய்யப்படும்.",
        link: "https://maharashtra.gov.in"
    },
    {
        id: 103,
        name: "Sanjay Gandhi Niradhar Anudan Yojana",
        name_hi: "संजय गांधी निराधार अनुदान योजना",
        name_ta: "சஞ்சய் காந்தி நிராதார் அனுபன் யோஜனா",
        category: "business",
        origin: "maharashtra",
        description: "Financial assistance to destitute persons, blind, disabled, orphans, and persons suffering from major illnesses.",
        desc_hi: "निराश्रित व्यक्तियों, अंधे, विकलांगों, अनाथों और गंभीर बीमारियों से पीड़ित व्यक्तियों को वित्तीय सहायता।",
        desc_ta: "ஆதரவற்றோர், பார்வையற்றோர், ஊனமுற்றோர், அனாதைகள் மற்றும் பெரும் நோயால் பாதிக்கப்பட்டவர்களுக்கு நிதி உதவி.",
        eligibility: "Residents of Maharashtra with annual income less than Rs. 21,000",
        elig_hi: "महाराष्ट्र के निवासी जिनकी वार्षिक आय 21,000 रुपये से कम है",
        elig_ta: "மகாராஷ்டிராவில் வசிப்பவர்கள், ஆண்டு வருமானம் ₹21,000-க்கும் குறைவாக இருக்க வேண்டும்",
        benefits: "Monthly pension of Rs. 1,000 to Rs. 1,500.",
        bene_hi: "1,000 रुपये से 1,500 रुपये की मासिक पेंशन।",
        bene_ta: "மாதாந்திர ஓய்வூதியம் ₹1,000 முதல் ₹1,500 வரை.",
        link: "https://maas.maharashtra.gov.in"
    },
    {
        id: 104,
        name: "Mahatma Jyotirao Phule Jan Arogya Yojana",
        name_hi: "महात्मा ज्योतिराव फुले जन आरोग्य योजना",
        name_ta: "மகாத்மா ஜோதிராவ் புலே ஜன ஆரோக்கிய யோஜனா",
        category: "health",
        origin: "maharashtra",
        description: "A flagship health insurance scheme of Maharashtra providing end-to-end cashless medical facilities.",
        desc_hi: "महाराष्ट्र की एक प्रमुख स्वास्थ्य बीमा योजना जो शुरू से अंत तक कैशलेस चिकित्सा सुविधाएं प्रदान करती है।",
        desc_ta: "மகாராஷ்டிராவின் ஒரு முக்கியமான மருத்துவ காப்பீட்டுத் திட்டம், இது முழுமையான பணமில்லா சிகிச்சை வசதிகளை வழங்குகிறது.",
        eligibility: "Families holding valid ration cards (Yellow, Orange, Antyodaya)",
        elig_hi: "वैध राशन कार्ड (पीला, नारंगी, अंत्योदय) रखने वाले परिवार",
        elig_ta: "செல்லுபடியாகும் ரேஷன் கார்டுகளை (மஞ்சள், ஆரஞ்சு, அந்த்யோதயா) வைத்திருக்கும் குடும்பங்கள்",
        benefits: "Free medical treatment up to Rs. 1.5 lakh to 5 lakh per family per year.",
        bene_hi: "प्रति परिवार प्रति वर्ष 1.5 लाख से 5 लाख रुपये तक का मुफ्त इलाज।",
        bene_ta: "ஒரு குடும்பத்திற்கு ஆண்டுக்கு ₹1.5 லட்சம் முதல் ₹5 லட்சம் வரை இலவச சிகிச்சை.",
        link: "https://www.jeevandayee.gov.in"
    },
    {
        id: 105,
        name: "Lek Ladki Yojana",
        name_hi: "लेक लाडकी योजना",
        name_ta: "லெக் லாட்கி யோஜனா",
        category: "women",
        origin: "maharashtra",
        description: "Financial assistance to the girl child from birth till she attains 18 years of age.",
        desc_hi: "बालिका के जन्म से लेकर 18 वर्ष की आयु प्राप्त करने तक वित्तीय सहायता।",
        desc_ta: "பெண் குழந்தை பிறந்தது முதல் 18 வயது அடையும் வரை நிதி உதவி.",
        eligibility: "Yellow/Orange ration card holders in Maharashtra",
        elig_hi: "महाराष्ट्र में पीला/नारंगी राशन कार्ड धारक",
        elig_ta: "மகாராஷ்டிராவில் மஞ்சள்/ஆரஞ்சு ரேஷன் கார்டு வைத்திருப்பவர்கள்",
        benefits: "Total benefit of Rs. 1,01,000 given in phases till age 18.",
        bene_hi: "18 वर्ष की आयु तक चरणों में कुल 1,01,000 रुपये का लाभ।",
        bene_ta: "18 வயது வரை நிலம்வாரியாக மொத்தம் ₹1,01,000 பயன் அளிக்கப்படும்.",
        link: "https://maharashtra.gov.in"
    }
];

// Multi-language State
let currentLang = 'en';

const translations = {
    en: {
        langBtn: "हिन्दी / தமிழ்",
        navHome: "Home",
        navCat: "Categories",
        navSchemes: "All Schemes",
        navAbout: "About",
        navElig: "Check Eligibility",
        heroBadge: "Government Scheme Awareness Portal",
        heroHeadline: "Discover the <span class=\"golden-text\">Benefits</span> You Deserve",
        heroPara: "Empowering citizens through information. Find, compare, and apply for major active government schemes across India.",
        statSchemes: "Active Schemes",
        statCategories: "Categories",
        statAccess: "Accessibility",
        searchPlaceholder: "Search by name, category, or benefits...",
        findScheme: "Find My Scheme",
        howWorks: "How it Works",
        browseCat: "Browse by <span class=\"golden-text\">Category</span>",
        majorSchemes: "Major Active <span class=\"golden-text\">Schemes</span>",
        majorPara: "Curated list of critical active government programs",
        quizRecommended: "Recommended for You",
        quizRestart: "Restart Quiz",
        resetFilters: "Reset Filters",
        applyNow: "Apply Now",
        officialPortal: "Official Portal",
        eligibilityTitle: "Eligibility <span class=\"golden-text\">Checker</span>",
        checkerPara: "Enter your details to find schemes you qualify for",
        findEligible: "Find Eligible Schemes",
        resultsFound: "We found {count} schemes you might be eligible for:",
        noResults: "No specific matches found for your criteria. Try loosening your filters.",
        quizTitle: "Find the Right <span class=\"golden-text\">Scheme</span> for You",
        quizPara: "Answer 3 simple questions and we'll recommend the best government benefits matching your profile.",
        startQuiz: "Start Discovery Quiz",
        startQuiz: "Start Discovery Quiz",
        quizQ1: "What is your primary occupation?",
        quizQ2: "Are you inquiring for a woman or a child?",
        quizQ3: "What is your main priority right now?",
        quizOptYes: "Yes",
        quizOptNo: "No",
        quizOptSeeking: "Seeking Work",
        quizOptPriorityHealth: "Health & Welfare",
        quizOptPriorityHome: "Housing / Home",
        quizOptPriorityFinancial: "Financial Stability",
        quizOptPriorityEducation: "Higher Education",
        resultsFoundShort: "{count} Schemes found",
        formAge: "Age",
        formGender: "Gender",
        formOccupation: "Occupation",
        formIncome: "Yearly Income (₹)",
        formCategory: "Category",
        formGovt: "Government",
        formPhone: "Mobile Number",
        alertPhone: "Please enter a valid 10-digit mobile number for notifications.",
        loadingResults: "Checking eligibility...",
        labelEligibility: "Eligibility",
        labelBenefits: "Benefits",
        labelDesc: "Description",
        labelApply: "Application Process",
        step1: "Visit the official portal below.",
        step2: "Check the list of required documents (Aadhar, Income cert, etc).",
        step3: "Register online or visit your nearest Jan Seva Kendra.",
        goOfficial: "Go to Official Website",
        cat_farmer: "Farmers",
        cat_education: "Education",
        cat_health: "Health",
        cat_women: "Women & Child",
        cat_business: "Business",
        cat_housing: "Housing",
        desc_women: "Welfare and empowerment schemes for women and children.",
        desc_farmer: "Financial support and insurance for the agricultural sector.",
        desc_education: "Scholarships and skill development for students.",
        desc_health: "Affordable healthcare and medical insurance cover.",
        desc_business: "Support for entrepreneurs, startups, and small businesses.",
        desc_housing: "Affordable housing and urban development initiatives.",
        categoryAll: "All Categories",
        originAll: "All Governments",
        originCentral: "Central Govt",
        originTN: "Tamil Nadu Govt",
        originMH: "Maharashtra Govt",
        schemeOfTheDay: "Scheme of the Day",
        downloadPDF: "Download Details (PDF)",
        optAny: "Any",
        optFemale: "Female",
        optMale: "Male",
        optOther: "Other",
        optUnemployed: "Unemployed",
        optGeneral: "General",
        optOBC: "OBC",
        optSCST: "SC / ST",
        contactTitle: "Contact Support",
        contactName: "Full Name",
        contactEmail: "Email / Phone",
        contactQuery: "Query Description",
        contactSubmit: "Submit Ticket",
        helpTitle: "Help <span class=\"golden-text\">Centre</span>",
        helpPara: "Support, FAQs, and Contact Information",
        faqTitle: "Frequently Asked Questions",
        q1: "How do I apply for a scheme?",
        a1: "Each scheme has an 'Apply Now' button which provides step-by-step instructions. Usually, you can apply through the official portal link provided.",
        q2: "What documents are generally required?",
        a2: "Standard documents include Aadhar Card, Income Certificate, Domicile Proof, and Bank Passbook.",
        q3: "Is this an official government website?",
        a3: "No, this is an independent awareness initiative. We aggregate information from official sources to make it easier for you.",
        aboutTitle: "Bridging the <span class=\"golden-text\">Awareness Gap</span>",
        aboutPara: "Millions of citizens are eligible for government benefits but remain unaware of them. Our mission is to simplify government scheme discovery for every Indian, from rural farmers to urban entrepreneurs.",
        aboutList1: "Verified Information",
        aboutList2: "Simple Descriptions",
        aboutList3: "Easy Application Guides",
        shareTitle: "Awareness starts with <span class=\"golden-text\">Sharing</span>",
        sharePara: "Help your friends and family discover the benefits they deserve.",
        footerInfo: "An independent awareness initiative to help citizens discover and access government benefits.",
        footerQuick: "Quick Links",
        footerOfficial: "Official Portals",
        footerRights: "All rights reserved.",
        footerDisclaimer: "Disclaimer: This is not an official government website. Information is sourced from official portals for awareness purposes."
    },
    hi: {
        langBtn: "தமிழ் / English",
        navHome: "होम",
        navCat: "श्रेणियाँ",
        navSchemes: "सभी योजनाएं",
        navAbout: "हमारे बारे में",
        navElig: "पात्रता जांचें",
        heroBadge: "सरकारी योजना जागरूकता पोर्टल",
        heroHeadline: "उन <span class=\"golden-text\">लाभों</span> को खोजें जिनके आप हकदार हैं",
        heroPara: "सूचना के माध्यम से नागरिकों को सशक्त बनाना। पूरे भारत में प्रमुख सक्रिय सरकारी योजनाओं को खोजें, तुलना करें और आवेदन करें।",
        statSchemes: "सक्रिय योजनाएं",
        statCategories: "श्रेणियाँ",
        statAccess: "पहुंच",
        searchPlaceholder: "नाम, श्रेणी या लाभों द्वारा खोजें...",
        findScheme: "मेरी योजना खोजें",
        howWorks: "यह कैसे काम करता है",
        browseCat: "<span class=\"golden-text\">श्रेणी</span> के अनुसार ब्राउज़ करें",
        majorSchemes: "प्रमुख सक्रिय <span class=\"golden-text\">योजनाएं</span>",
        majorPara: "महत्वपूर्ण सक्रिय सरकारी कार्यक्रमों की क्यूरेटेड सूची",
        quizRecommended: "आपके लिए अनुशंसित",
        quizRestart: "प्रश्नोत्तरी पुनरारंभ करें",
        resetFilters: "फ़िल्टर रीसेट करें",
        applyNow: "अभी आवेदन करें",
        officialPortal: "आधिकारिक पोर्टल",
        eligibilityTitle: "पात्रता <span class=\"golden-text\">जांचकर्ता</span>",
        checkerPara: "उन योजनाओं को खोजने के लिए अपना विवरण दर्ज करें जिनके लिए आप पात्र हैं",
        findEligible: "पात्र योजनाएं खोजें",
        resultsFound: "हमें {count} ऐसी योजनाएं मिलीं जिनके लिए आप पात्र हो सकते हैं:",
        noResults: "आपके मानदंडों से मेल खाने वाला कोई परिणाम नहीं मिला।",
        quizTitle: "अपने लिए सही <span class=\"golden-text\">योजना</span> खोजें",
        quizPara: "3 सरल प्रश्नों के उत्तर दें और हम आपकी प्रोफ़ाइल से मेल खाने वाले सर्वोत्तम सरकारी लाभों की सिफारिश करेंगे।",
        startQuiz: "खोज प्रश्नोत्तरी शुरू करें",
        startQuiz: "खोज प्रश्नोत्तरी शुरू करें",
        quizQ1: "आपका मुख्य व्यवसाय क्या है?",
        quizQ2: "क्या आप किसी महिला या बच्चे के लिए पूछताछ कर रहे हैं?",
        quizQ3: "अभी आपकी मुख्य प्राथमिकता क्या है?",
        quizOptYes: "हाँ",
        quizOptNo: "नहीं",
        quizOptSeeking: "काम की तलाश",
        quizOptPriorityHealth: "स्वास्थ्य एवं कल्याण",
        quizOptPriorityHome: "आवास / घर",
        quizOptPriorityFinancial: "वित्तीय स्थिरता",
        quizOptPriorityEducation: "उच्च शिक्षा",
        resultsFoundShort: "{count} योजनाएं मिलीं",
        formAge: "आयु",
        formGender: "लिंग",
        formOccupation: "व्यवसाय",
        formIncome: "वार्षिक आय (₹)",
        formCategory: "श्रेणी",
        formGovt: "सरकार",
        formPhone: "मोबाइल नंबर",
        alertPhone: "कृपया अधिसूचनाओं के लिए 10 अंकों का मान्य मोबाइल नंबर दर्ज करें।",
        loadingResults: "पात्रता की जाँच की जा रही है...",
        labelEligibility: "पात्रता",
        labelBenefits: "लाभ",
        labelDesc: "विवरण",
        labelApply: "आवेदन प्रक्रिया",
        step1: "नीचे दिए गए आधिकारिक पोर्टल पर जाएं।",
        step2: "आवश्यक दस्तावेजों (आधार, आय प्रमाण पत्र, आदि) की सूची जांचें।",
        step3: "ऑनलाइन पंजीकरण करें या अपने निकटतम जन सेवा केंद्र पर जाएं।",
        goOfficial: "आधिकारिक वेबसाइट पर जाएं",
        cat_farmer: "किसान",
        cat_education: "शिक्षा",
        cat_health: "स्वास्थ्य",
        cat_women: "महिला एवं बाल",
        cat_business: "व्यापार",
        cat_housing: "आवास",
        desc_women: "महिलाओं और बच्चों के लिए कल्याण और सशक्तिकरण योजनाएं।",
        desc_farmer: "कृषि क्षेत्र के लिए वित्तीय सहायता और बीमा।",
        desc_education: "छात्रों के लिए छात्रवृत्ति और कौशल विकास।",
        desc_health: "किफायती स्वास्थ्य देखभाल और चिकित्सा बीमा कवर।",
        desc_business: "उद्यमियों, स्टार्टअप और छोटे व्यवसायों के लिए समर्थन।",
        desc_housing: "किफायती आवास और शहरी विकास पहल।",
        categoryAll: "सभी श्रेणियां",
        originAll: "सभी सरकारें",
        originCentral: "केंद्र सरकार",
        originTN: "तमिलनाडु सरकार",
        originMH: "महाराष्ट्र सरकार",
        schemeOfTheDay: "आज की विशेष योजना",
        downloadPDF: "विवरण डाउनलोड करें (PDF)",
        optAny: "कोई भी",
        optFemale: "महिला",
        optMale: "पुरुष",
        optOther: "अन्य",
        optUnemployed: "बेरोजगार",
        optGeneral: "सामान्य",
        optOBC: "ओबीसी (OBC)",
        optSCST: "एससी / एसटी (SC/ST)",
        contactTitle: "सहायता केंद्र",
        contactName: "पूरा नाम",
        contactEmail: "ईमेल / फोन",
        contactQuery: "प्रश्न का विवरण",
        contactSubmit: "टिकट जमा करें",
        helpTitle: "सहायता <span class=\"golden-text\">केंद्र</span>",
        helpPara: "सहायता, अक्सर पूछे जाने वाले प्रश्न और संपर्क जानकारी",
        faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
        q1: "मैं किसी योजना के लिए आवेदन कैसे करूं?",
        a1: "प्रत्येक योजना में एक 'अभी आवेदन करें' बटन है जो चरण-दर-चरण निर्देश प्रदान करता है। आमतौर पर, आप दिए गए आधिकारिक पोर्टल लिंक के माध्यम से आवेदन कर सकते हैं।",
        q2: "आमतौर पर किन दस्तावेजों की आवश्यकता होती है?",
        a2: "मानक दस्तावेजों में आधार कार्ड, आय प्रमाण पत्र, निवास प्रमाण और बैंक पासबुक शामिल हैं।",
        q3: "क्या यह आधिकारिक सरकारी वेबसाइट है?",
        a3: "नहीं, यह एक स्वतंत्र जागरूकता पहल है। हम आपके लिए इसे आसान बनाने के लिए आधिकारिक स्रोतों से जानकारी एकत्र करते हैं।",
        aboutTitle: "जागरूकता के <span class=\"golden-text\">अंतर को मिटाना</span>",
        aboutPara: "लाखों नागरिक सरकारी लाभों के पात्र हैं लेकिन उनसे अनजान रहते हैं। हमारा मिशन ग्रामीण किसानों से लेकर शहरी उद्यमियों तक हर भारतीय के लिए सरकारी योजना की खोज को सरल बनाना है।",
        aboutList1: "सत्यापित जानकारी",
        aboutList2: "सरल विवरण",
        aboutList3: "आसान आवेदन मार्गदर्शिका",
        shareTitle: "जागरूकता <span class=\"golden-text\">साझा</span> करने से शुरू होती है",
        sharePara: "अपने मित्रों और परिवार को उनके हकदार लाभों को खोजने में मदद करें।",
        footerInfo: "नागरिकों को सरकारी लाभ खोजने और उन तक पहुंचने में मदद करने के लिए एक स्वतंत्र जागरूकता पहल।",
        footerQuick: "त्वरित लिंक",
        footerOfficial: "आधिकारिक पोर्टल",
        footerRights: "सर्वाधिकार सुरक्षित।",
        footerDisclaimer: "अस्वीकरण: यह आधिकारिक सरकारी वेबसाइट नहीं है। सूचना जागरूकता उद्देश्यों के लिए आधिकारिक पोर्टलों से प्राप्त की गई है।"
    },
    ta: {
        langBtn: "English / हिन्दी",
        navHome: "முகப்பு",
        navCat: "வகைகள்",
        navSchemes: "அனைத்து திட்டங்கள்",
        navAbout: "பற்றி",
        navElig: "தகுதி சரிபார்ப்பு",
        heroBadge: "அரசு திட்ட விழிப்புணர்வு தளம்",
        heroHeadline: "உங்களுக்குத் தகுதியான <span class=\"golden-text\">நன்மைகளைக்</span> கண்டறியவும்",
        heroPara: "தகவல் மூலம் குடிமக்களுக்கு அதிகாரம் அளித்தல். இந்தியா முழுவதும் உள்ள முக்கிய அரசு திட்டங்களைக் கண்டறியவும், ஒப்பிடவும் மற்றும் விண்ணப்பிக்கவும்.",
        statSchemes: "செயலில் உள்ள திட்டங்கள்",
        statCategories: "வகைகள்",
        statAccess: "அணுகல்தன்மை",
        searchPlaceholder: "பெயர், வகை அல்லது நன்மைகள் மூலம் தேடவும்...",
        findScheme: "எனது திட்டத்தைக் கண்டறியவும்",
        howWorks: "எப்படி செயல்படுகிறது",
        browseCat: "<span class=\"golden-text\">வகை</span> வாரியாக தேடவும்",
        majorSchemes: "முக்கியமான <span class=\"golden-text\">திட்டங்கள்</span>",
        majorPara: "முக்கியமான செயலில் உள்ள அரசு திட்டங்களின் தொகுக்கப்பட்ட பட்டியல்",
        quizRecommended: "உங்களுக்காக பரிந்துரைக்கப்படுபவை",
        quizRestart: "வினாடி வினாவை மீண்டும் தொடங்கவும்",
        resetFilters: "வடிகட்டிகளை மீட்டமைக்கவும்",
        applyNow: "இப்பொழுதே விண்ணப்பிக்கவும்",
        officialPortal: "அதிகாரப்பூர்வ தளம்",
        eligibilityTitle: "தகுதி <span class=\"golden-text\">சரிபார்ப்பு</span>",
        checkerPara: "நீங்கள் தகுதியுள்ள திட்டங்களைக் கண்டறிய உங்கள் விவரங்களை உள்ளிடவும்",
        findEligible: "தகுதியுள்ள திட்டங்களைக் காண்க",
        resultsFound: "உங்களுக்குத் தகுதியான {count} திட்டங்களைக் கண்டறிந்துள்ளோம்:",
        noResults: "உங்கள் விவரங்களுக்குப் பொருத்தமான திட்டங்கள் எதுவும் இல்லை.",
        quizTitle: "உங்களுக்குச் சரியான <span class=\"golden-text\">திட்டத்தைக்</span> கண்டறியவும்",
        quizPara: "3 எளிய கேள்விகளுக்குப் பதிலளிக்கவும், உங்கள் விவரங்களுக்குப் பொருத்தமான சிறந்த அரசு நன்மைகளை நாங்கள் பரிந்துரைப்போம்.",
        startQuiz: "தேடல் வினாடி வினாவைத் தொடங்கவும்",
        startQuiz: "தேடல் வினாடி வினாவைத் தொடங்கவும்",
        quizQ1: "உங்கள் முதன்மைத் தொழில் என்ன?",
        quizQ2: "நீங்கள் ஒரு பெண் அல்லது குழந்தைக்கு விண்ணப்பிக்கிறீர்களா?",
        quizQ3: "இப்போது உங்கள் முக்கிய முன்னுரிமை என்ன?",
        quizOptYes: "ஆம்",
        quizOptNo: "இல்லை",
        quizOptSeeking: "வேலை தேடுகிறேன்",
        quizOptPriorityHealth: "சுகாதாரம் மற்றும் நலம்",
        quizOptPriorityHome: "வீடு / குடியிருப்பு",
        quizOptPriorityFinancial: "நிதி நிலைத்தன்மை",
        quizOptPriorityEducation: "உயர்கல்வி",
        resultsFoundShort: "{count} திட்டங்கள் கண்டறியப்பட்டன",
        formAge: "வயது",
        formGender: "பாலினம்",
        formOccupation: "தொழில்",
        formIncome: "ஆண்டு வருமானம் (₹)",
        formCategory: "புிரிவு",
        formGovt: "அரசாங்கம்",
        formPhone: "கைபேசி எண்",
        alertPhone: "அறிவிப்புகளுக்கு 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.",
        loadingResults: "தகுதி சரிபார்க்கப்படுகிறது...",
        labelEligibility: "தகுதி",
        labelBenefits: "நன்மைகள்",
        labelDesc: "விளக்கம்",
        labelApply: "விண்ணப்பிக்கும் முறை",
        step1: "கீழே உள்ள அதிகாரப்பூர்வ தளத்தைப் பார்வையிடவும்.",
        step2: "தேவையான ஆவணங்களின் பட்டியலைச் சரிபார்க்கவும் (ஆதார், வருமானச் சான்றிதழ் போன்றவை).",
        step3: "ஆன்லைனில் பதிவு செய்யவும் அல்லது உங்கள் அருகில் உள்ள பொது சேவை மையத்திற்குச் செல்லவும்.",
        goOfficial: "அதிகாரப்பூர்வ வலைத்தளத்திற்குச் செல்லவும்",
        cat_farmer: "விவசாயிகள்",
        cat_education: "கல்வி",
        cat_health: "சுகாதாரம்",
        cat_women: "பெண்கள் மற்றும் குழந்தைகள்",
        cat_business: "வணிகம்",
        cat_housing: "வீடு",
        desc_women: "பெண்கள் மற்றும் குழந்தைகளுக்கான நலத்திட்டங்கள் மற்றும் அதிகாரமளித்தல் திட்டங்கள்.",
        desc_farmer: "விவசாயத் துறைக்கான நிதி உதவி மற்றும் காப்பீடு.",
        desc_education: "மாணவர்களுக்கான கல்வி உதவித்தொகை மற்றும் திறன் மேம்பாடு.",
        desc_health: "மலிவு விலை ஆரோக்கியப் பாதுகாப்பு மற்றும் மருத்துவ காப்பீடு.",
        desc_business: "தொழில்முனைவோர், ஸ்டார்ட்அப்கள் மற்றும் சிறு தொழில்களுக்கான ஆதரவு.",
        desc_housing: "மலிவு விலை வீட்டு வசதி மற்றும் நகர்ப்புற மேம்பாட்டு முயற்சிகள்.",
        categoryAll: "அனைத்து வகைகள்",
        originAll: "அனைத்து அரசாங்கங்கள்",
        originCentral: "மத்திய அரசு",
        originTN: "தமிழக அரசு",
        originMH: "மகாராஷ்டிரா அரசு",
        schemeOfTheDay: "இன்றைய சிறப்புத் திட்டம்",
        downloadPDF: "விவரங்களைப் பதிவிறக்கவும் (PDF)",
        optAny: "அனைத்தும்",
        optFemale: "பெண்",
        optMale: "ஆண்",
        optOther: "மற்றவை",
        optUnemployed: "வேலையில்லாதவர்",
        optGeneral: "பொது",
        optOBC: "ஓபிசி (OBC)",
        optSCST: "எஸ்சி / எஸ்டி (SC/ST)",
        contactTitle: "தொடர்பு ஆதரவு",
        contactName: "முழு பெயர்",
        contactEmail: "மின்னஞ்சல் / தொலைபேசி",
        contactQuery: "கேள்வி விளக்கம்",
        contactSubmit: "சமர்ப்பிக்கவும்",
        helpTitle: "உதவி <span class=\"golden-text\">மையம்</span>",
        helpPara: "ஆதரவு, அடிக்கடி கேட்கப்படும் கேள்விகள் மற்றும் தொடர்பு தகவல்",
        faqTitle: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
        q1: "ஒரு திட்டத்திற்கு நான் எப்படி விண்ணப்பிப்பது?",
        a1: "ஒவ்வொரு திட்டத்திலும் 'இப்பொழுதே விண்ணப்பிக்கவும்' பொத்தான் உள்ளது, இது படிப்படியான வழிமுறைகளை வழங்குகிறது. வழக்கமாக, அதிகாரப்பூர்வ தளம் மூலம் விண்ணப்பிக்கலாம்.",
        q2: "பொதுவாக என்ன ஆவணங்கள் தேவைப்படுகின்றன?",
        a2: "ஆதார் அட்டை, வருமானச் சான்றிதழ், இருப்பிடச் சான்று மற்றும் வங்கி பாஸ்புக் போன்றவை பொதுவான ஆவணங்கள்.",
        q3: "இது அதிகாரப்பூர்வ அரசு இணையதளமா?",
        a3: "இல்லை, இது ஒரு சுயாதீன விழிப்புணர்வு முயற்சி. அதிகாரப்பூர்வ ஆதாரங்களிலிருந்து தகவல்களை நாங்கள் சேகரிக்கிறோம்.",
        aboutTitle: "விழிப்புணர்வு <span class=\"golden-text\">இடைவெளியைக் குறைத்தல்</span>",
        aboutPara: "மில்லியன் கணக்கான குடிமக்கள் அரசு சலுகைகளைப் பெறத் தகுதியுடையவர்கள், ஆனால் அவை பற்றி அறியாமல் இருக்கிறார்கள். கிராமப்புற விவசாயிகள் முதல் நகர்ப்புற தொழில்முனைவோர் வரை ஒவ்வொரு இந்தியருக்கும் அரசு திட்டங்களைக் கண்டறிவதை எளிதாக்குவதே எங்கள் நோக்கம்.",
        aboutList1: "சரிபார்க்கப்பட்ட தகவல்",
        aboutList2: "எளிமையான விளக்கங்கள்",
        aboutList3: "எளிதான விண்ணப்ப வழிகாட்டிகள்",
        shareTitle: "விழிப்புணர்வு <span class=\"golden-text\">பகிர்வில்</span> தொடங்குகிறது",
        sharePara: "உங்கள் நண்பர்கள் மற்றும் குடும்பத்தினருக்கு அவர்கள் தகுதியான நன்மைகளைக் கண்டறிய உதவுங்கள்.",
        footerInfo: "குடிமக்கள் அரசாங்க நன்மைகளைக் கண்டறியவும் அணுகவும் உதவும் ஒரு சுயாதீன விழிப்புணர்வு முயற்சி.",
        footerQuick: "விரைவு இணைப்புகள்",
        footerOfficial: "அதிகாரப்பூர்வ தளங்கள்",
        footerRights: "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",
        footerDisclaimer: "பொறுப்புத் துறப்பு: இது அதிகாரப்பூர்வ அரசு இணையதளம் அல்ல. விழிப்புணர்வு நோக்கங்களுக்காக அதிகாரப்பூர்வ தளங்களிலிருந்து தகவல் பெறப்படுகிறது."
    }
};

// DOM Elements
const schemesGrid = document.getElementById('schemesGrid');
let openedSchemeId = null; // Track currently open modal scheme
const searchInput = document.getElementById('schemeSearch');
const categoryFilter = document.getElementById('categoryFilter');
const originFilter = document.getElementById('originFilter');
const catCards = document.querySelectorAll('.cat-card');
const modal = document.getElementById('schemeModal');
const modalBody = document.getElementById('modalBody');
const closeModal = document.querySelector('.close-modal');
const modalOverlay = document.querySelector('.modal-overlay');
const suggestionsBox = document.getElementById('searchSuggestions');

// Language Toggle Function
function toggleLanguage() {
    if (currentLang === 'en') currentLang = 'hi';
    else if (currentLang === 'hi') currentLang = 'ta';
    else currentLang = 'en';

    updateLanguage();
    filterSchemes();
}

function updateLanguage() {
    const t = translations[currentLang];
    document.getElementById('langBtn').innerText = t.langBtn;

    // Nav Links
    const navLinks = document.querySelectorAll('.nav-links a');
    if (navLinks.length >= 5) {
        navLinks[0].innerText = t.navHome;
        navLinks[1].innerText = t.navCat;
        navLinks[2].innerText = t.navSchemes;
        navLinks[3].innerText = t.navElig;
        navLinks[4].innerText = t.navAbout;
    }

    document.querySelector('.badge').innerText = t.heroBadge;
    document.querySelector('#home h1').innerHTML = t.heroHeadline;
    document.querySelector('#home p').innerText = t.heroPara;
    document.querySelector('.hero-btns .btn-primary').innerText = t.findScheme;
    document.querySelector('.hero-btns .btn-outline').innerText = t.howWorks;

    const stats = document.querySelectorAll('.stat-label');
    if (stats.length >= 3) {
        stats[0].innerText = t.statSchemes;
        stats[1].innerText = t.statCategories;
        stats[2].innerText = t.statAccess;
    }

    searchInput.placeholder = t.searchPlaceholder;

    document.querySelector('.categories-section h2').innerHTML = t.browseCat;
    document.querySelector('.schemes-section h2').innerHTML = t.majorSchemes;
    document.querySelector('.schemes-section p').innerText = t.majorPara;
    document.querySelector('.eligibility-section h2').innerHTML = t.eligibilityTitle;
    document.querySelector('.eligibility-section p').innerText = t.checkerPara;
    document.querySelector('.eligibility-section button').innerText = t.findEligible;

    // Contact form translation
    const contactSect = document.querySelector('.contact-container');
    if (contactSect) {
        contactSect.querySelector('h3').innerText = t.contactTitle;
        const cLabels = contactSect.querySelectorAll('label');
        const cInputs = contactSect.querySelectorAll('input, textarea');
        if (cLabels.length >= 3) {
            cLabels[0].innerText = t.contactName;
            cLabels[1].innerText = t.contactEmail;
            cLabels[2].innerText = t.contactQuery;
        }
        if (cInputs.length >= 3) {
            cInputs[0].placeholder = t.contactName;
            cInputs[1].placeholder = t.contactEmail;
            cInputs[2].placeholder = t.contactQuery;
        }
        contactSect.querySelector('button').innerText = t.contactSubmit;
    }

    // Help Centre translation
    const helpSect = document.querySelector('.help-section');
    if (helpSect) {
        helpSect.querySelector('h2').innerHTML = t.helpTitle;
        helpSect.querySelector('p').innerText = t.helpPara;
        helpSect.querySelector('.faq-container h3').innerText = t.faqTitle;

        const qSpans = helpSect.querySelectorAll('.accordion-header span');
        const aParas = helpSect.querySelectorAll('.accordion-panel p');
        if (qSpans.length >= 3) {
            qSpans[0].innerText = t.q1;
            qSpans[1].innerText = t.q2;
            qSpans[2].innerText = t.q3;
        }
        if (aParas.length >= 3) {
            aParas[0].innerText = t.a1;
            aParas[1].innerText = t.a2;
            aParas[2].innerText = t.a3;
        }
    }

    // About section translation
    const aboutSect = document.querySelector('.about-section');
    if (aboutSect) {
        aboutSect.querySelector('h2').innerHTML = t.aboutTitle;
        aboutSect.querySelector('p').innerText = t.aboutPara;
        const aboutSpans = aboutSect.querySelectorAll('.about-list li span');
        if (aboutSpans.length >= 3) {
            aboutSpans[0].innerText = t.aboutList1;
            aboutSpans[1].innerText = t.aboutList2;
            aboutSpans[2].innerText = t.aboutList3;
        }
    }

    // Share section
    const shareSect = document.querySelector('.share-content');
    if (shareSect) {
        shareSect.querySelector('h3').innerHTML = t.shareTitle;
        shareSect.querySelector('p').innerText = t.sharePara;
    }

    // Footer translation
    document.querySelector('.footer-info p').innerText = t.footerInfo;
    const fHeaders = document.querySelectorAll('.footer-links h4');
    if (fHeaders.length >= 2) {
        fHeaders[0].innerText = t.footerQuick;
        fHeaders[1].innerText = t.footerOfficial;
    }
    const fLinks = document.querySelectorAll('.footer-links ul li a');
    if (fLinks.length >= 3) {
        fLinks[0].innerText = t.navHome;
        fLinks[1].innerText = t.navCat;
        fLinks[2].innerText = t.navSchemes;
    }
    document.querySelector('.footer-bottom p').innerHTML = `&copy; 2026 GovScheme Awareness Portal. ${t.footerRights}`;
    document.querySelector('.disclaimer').innerText = t.footerDisclaimer;

    // Translate Eligibility Form Labels
    const labels = document.querySelectorAll('.checker-form label');
    if (labels.length >= 7) {
        labels[0].innerText = t.formAge;
        labels[1].innerText = t.formGender;
        labels[2].innerText = t.formOccupation;
        labels[3].innerText = t.formIncome;
        labels[4].innerText = t.formCategory;
        labels[5].innerText = t.formGovt;
        labels[6].innerText = t.formPhone;
    }

    // Translate Filter Options
    // Translate Category Cards
    const catCardsInner = document.querySelectorAll('.cat-card');
    catCardsInner.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (t['cat_' + cat]) {
            card.querySelector('h3').innerText = t['cat_' + cat];
            card.querySelector('p').innerText = t['desc_' + cat];
        }
    });

    const categoryOptions = categoryFilter.options;
    categoryOptions[0].text = t.categoryAll;
    categoryOptions[1].text = t.cat_farmer;
    categoryOptions[2].text = t.cat_education;
    categoryOptions[3].text = t.cat_health;
    categoryOptions[4].text = t.cat_women;
    categoryOptions[5].text = t.cat_business;
    categoryOptions[6].text = t.cat_housing;

    const originOptions = originFilter.options;
    originOptions[0].text = t.originAll;
    originOptions[1].text = t.originCentral;
    originOptions[2].text = t.originTN;
    originOptions[3].text = t.originMH;

    // Translate Eligibility Form Selects
    const genderSelect = document.getElementById('userGender');
    if (genderSelect) {
        genderSelect.options[0].text = t.optAny;
        genderSelect.options[1].text = t.optFemale;
        genderSelect.options[2].text = t.optMale;
        genderSelect.options[3].text = t.optOther;
    }

    const occupSelect = document.getElementById('userOccupation');
    if (occupSelect) {
        occupSelect.options[0].text = t.optAny;
        occupSelect.options[1].text = t.cat_farmer;
        occupSelect.options[2].text = t.cat_education;
        occupSelect.options[3].text = t.cat_business;
        occupSelect.options[4].text = t.optUnemployed;
    }

    const casteSelect = document.getElementById('userCaste');
    if (casteSelect) {
        casteSelect.options[0].text = t.optAny;
        casteSelect.options[1].text = t.optGeneral;
        casteSelect.options[2].text = t.optOBC;
        casteSelect.options[3].text = t.optSCST;
    }

    const userOriginSelect = document.getElementById('userOrigin');
    if (userOriginSelect) {
        userOriginSelect.options[0].text = t.originAll;
        userOriginSelect.options[1].text = t.originCentral;
        userOriginSelect.options[2].text = t.originTN;
        userOriginSelect.options[3].text = t.originMH;
    }

    // Update Scheme of the Day
    initSchemeOfTheDay();

    // Quiz updates
    const quizStartSect = document.getElementById('quiz-start');
    if (quizStartSect) {
        quizStartSect.querySelector('h2').innerHTML = t.quizTitle;
        quizStartSect.querySelector('p').innerText = t.quizPara;
        quizStartSect.querySelector('button').innerText = t.startQuiz;
    }

    const quizResultsSect = document.getElementById('quiz-results');
    if (quizResultsSect) {
        quizResultsSect.querySelector('h3').innerText = t.quizRecommended;
        quizResultsSect.querySelector('button').innerText = t.quizRestart;
        if (quizResultsSect.style.display === 'block') {
            showQuizResults(); // Refresh results with new language
        }
    }

    if (document.getElementById('quiz-question-container').style.display === 'block') {
        renderQuestion();
    }

    // Re-check eligibility if results are shown
    if (document.getElementById('eligibilityResults').innerHTML.trim() !== "") {
        checkEligibility();
    }

    // Refresh open modal if exists
    if (openedSchemeId !== null) {
        openSchemeModal(openedSchemeId);
    }
}

// Scheme of the Day Logic
function initSchemeOfTheDay() {
    const otdContainer = document.getElementById('schemeOfTheDay');
    if (!otdContainer) return;

    // Use date as seed to pick same scheme for everyone today
    const today = new Date();
    const dateSeed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const schemeIndex = dateSeed % schemes.length;
    const scheme = schemes[schemeIndex];
    if (!scheme) return;

    const t = translations[currentLang];

    const name = scheme[`name_${currentLang}`] || scheme.name;
    const desc = scheme[`desc_${currentLang}`] || scheme.description;

    otdContainer.innerHTML = `
        <div class="otd-header">
            <span class="otd-badge">${t.schemeOfTheDay}</span>
            <h2>${name}</h2>
            <p>${desc.substring(0, 150)}...</p>
        </div>
        <div class="otd-cta" style="display: flex; gap: 10px; flex-wrap: wrap;">
            <button class="btn-primary" onclick="openSchemeModal(${scheme.id})">${t.applyNow}</button>
            <button class="btn-outline" onclick="downloadSchemePDF(${scheme.id})" style="padding: 10px 20px;">
                <i class="fas fa-file-pdf"></i>
            </button>
        </div>
    `;
}

// Filter Functionality
function filterSchemes() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedOrigin = originFilter.value;

    // Show suggestions
    if (searchTerm.length > 1) {
        const matches = schemes.filter(s => {
            const name = s[`name_${currentLang}`] || s.name;
            return name.toLowerCase().includes(searchTerm) || s.name.toLowerCase().includes(searchTerm);
        }).slice(0, 5);

        if (matches.length > 0) {
            suggestionsBox.innerHTML = matches.map(s => {
                const name = s[`name_${currentLang}`] || s.name;
                const catLang = translations[currentLang]['cat_' + s.category] || s.category;
                return `
                <div class="suggestion-item" onclick="openSchemeDirectly(${s.id})">
                    <span class="item-name">${name}</span>
                    <span class="item-tag">${catLang}</span>
                </div>
            `}).join('');
            suggestionsBox.style.display = 'block';
        } else {
            suggestionsBox.style.display = 'none';
        }
    } else {
        suggestionsBox.style.display = 'none';
    }

    const filtered = schemes.filter(scheme => {
        const name = scheme[`name_${currentLang}`] || scheme.name;
        const desc = scheme[`desc_${currentLang}`] || scheme.description;
        const matchesSearch = name.toLowerCase().includes(searchTerm) ||
            desc.toLowerCase().includes(searchTerm) ||
            scheme.name.toLowerCase().includes(searchTerm) ||
            scheme.description.toLowerCase().includes(searchTerm);
        const matchesCategory = selectedCategory === 'all' || scheme.category === selectedCategory;
        const matchesOrigin = selectedOrigin === 'all' || scheme.origin === selectedOrigin;

        return matchesSearch && matchesCategory && matchesOrigin;
    });

    renderSchemes(filtered);
}

function openSchemeDirectly(id) {
    suggestionsBox.style.display = 'none';
    searchInput.value = '';
    openSchemeModal(id);
}

// Close suggestions on outside click
document.addEventListener('click', (e) => {
    if (!searchInput.contains(e.target) && !suggestionsBox.contains(e.target)) {
        suggestionsBox.style.display = 'none';
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        renderSchemes(schemes);
    }, 800); // Simulate loading delay for premium feel
});

// Render Schemes to UI
function renderSchemes(data) {
    const t = translations[currentLang];
    if (data.length === 0) {
        schemesGrid.innerHTML = `
            <div class="loading-state">
                <i class="fas fa-search fa-3x golden-text" style="margin-bottom: 20px; display: block;"></i>
                <p>${t.noResults}</p>
                <button onclick="resetFilters()" class="btn-primary" style="margin-top:20px">${t.navSchemes}</button>
            </div>
        `;
        return;
    }

    schemesGrid.innerHTML = data.map(scheme => {
        const name = scheme[`name_${currentLang}`] || scheme.name;
        const desc = scheme[`desc_${currentLang}`] || scheme.description;
        const elig = scheme[`elig_${currentLang}`] || scheme.eligibility;
        const bene = scheme[`bene_${currentLang}`] || scheme.benefits;

        return `
            <div class="scheme-card" data-category="${scheme.category}">
                <div class="scheme-header">
                    <span class="scheme-tag">${t['cat_' + scheme.category] || scheme.category}</span>
                    <i class="fas fa-info-circle golden-text"></i>
                </div>
                <h3>${name}</h3>
                <p>${desc}</p>
                <div class="scheme-details">
                    <div class="detail-row">
                        <span class="detail-label">${t.labelEligibility}:</span>
                        <span class="detail-value">${elig}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">${t.labelBenefits}:</span>
                        <span class="detail-value">${bene}</span>
                    </div>
                </div>
                <div class="scheme-footer">
                    <a href="${scheme.link}" target="_blank" class="btn-primary">${t.officialPortal}</a>
                    <button class="btn-outline" onclick="openSchemeModal(${scheme.id})">${t.applyNow}</button>
                </div>
            </div>
        `;
    }).join('');
}

// Modal Functions
function openSchemeModal(id) {
    openedSchemeId = id; // Store for language switching
    const scheme = schemes.find(s => s.id === id);
    if (!scheme) return;
    const t = translations[currentLang];

    const name = scheme[`name_${currentLang}`] || scheme.name;
    const desc = scheme[`desc_${currentLang}`] || scheme.description;
    const elig = scheme[`elig_${currentLang}`] || scheme.eligibility;
    const bene = scheme[`bene_${currentLang}`] || scheme.benefits;

    modalBody.innerHTML = `
        <div class="modal-body">
            <h2>${name}</h2>
            
            <div class="modal-info-block">
                <h4>${t.labelDesc}</h4>
                <p>${desc}</p>
            </div>
            
            <div class="modal-info-block">
                <h4>${t.labelEligibility}</h4>
                <p>${elig}</p>
            </div>
            
            <div class="modal-info-block">
                <h4>${t.labelBenefits}</h4>
                <p>${bene}</p>
            </div>
            
            <div class="modal-info-block">
                <h4>${t.labelApply}</h4>
                <ul class="apply-steps">
                    <li><span class="step-num">1</span> <p>${t.step1}</p></li>
                    <li><span class="step-num">2</span> <p>${t.step2}</p></li>
                    <li><span class="step-num">3</span> <p>${t.step3}</p></li>
                </ul>
            </div>

            <div class="modal-footer">
                <button class="btn-outline" onclick="downloadSchemePDF(${scheme.id})">
                    <i class="fas fa-file-pdf"></i> ${t.downloadPDF}
                </button>
                <a href="${scheme.link}" target="_blank" class="btn-primary">${t.goOfficial}</a>
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function downloadSchemePDF(id) {
    const scheme = schemes.find(s => s.id === id);
    if (!scheme) return;
    const t = translations[currentLang];

    const name = scheme[`name_${currentLang}`] || scheme.name;
    const desc = scheme[`desc_${currentLang}`] || scheme.description;
    const elig = scheme[`elig_${currentLang}`] || scheme.eligibility;
    const bene = scheme[`bene_${currentLang}`] || scheme.benefits;

    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>${name} - GovScheme</title>
                <style>
                    body { font-family: 'Segoe UI', serif; padding: 40px; color: #333; line-height: 1.6; }
                    .header { border-bottom: 2px solid #D4AF37; padding-bottom: 20px; margin-bottom: 30px; }
                    .logo { font-size: 24px; font-weight: bold; color: #0A192F; }
                    .gold { color: #D4AF37; }
                    h1 { margin-top: 0; color: #0A192F; }
                    h3 { color: #D4AF37; border-left: 4px solid #D4AF37; padding-left: 15px; margin-top: 30px; }
                    .footer { margin-top: 50px; font-size: 12px; color: #666; border-top: 1px solid #eee; padding-top: 20px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="logo">Gov<span class="gold">Scheme</span> Awareness Portal</div>
                </div>
                <h1>${name}</h1>
                
                <h3>${t.labelDesc}</h3>
                <p>${desc}</p>
                
                <h3>${t.labelEligibility}</h3>
                <p>${elig}</p>
                
                <h3>${t.labelBenefits}</h3>
                <p>${bene}</p>
                
                <h3>${t.labelApply}</h3>
                <ol>
                    <li>${t.step1}</li>
                    <li>${t.step2}</li>
                    <li>${t.step3}</li>
                </ol>
                
                <div class="footer">
                    <p>Generated on ${new Date().toLocaleDateString()} via GovScheme Awareness Portal.</p>
                    <p>Official Portal: ${scheme.link}</p>
                    <p>Disclaimer: This is for informational purposes only. Information is sourced from official government portals.</p>
                </div>
                <script>
                    window.onload = function() { window.print(); window.close(); }
                </script>
            </body>
        </html>
    `);
    printWindow.document.close();
}

function printModal() {
    window.print();
}

function closeSchemeModal() {
    openedSchemeId = null; // Reset
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event Listeners
closeModal.addEventListener('click', closeSchemeModal);
modalOverlay.addEventListener('click', closeSchemeModal);

// Quiz Data
const quizQuestions = [
    {
        qKey: "quizQ1",
        options: [
            { tKey: "cat_farmer", category: "farmer" },
            { tKey: "cat_education", category: "education" },
            { tKey: "cat_business", category: "business" },
            { tKey: "quizOptSeeking", category: "business" }
        ]
    },
    {
        qKey: "quizQ2",
        options: [
            { tKey: "quizOptYes", category: "women" },
            { tKey: "quizOptNo", category: null }
        ]
    },
    {
        qKey: "quizQ3",
        options: [
            { tKey: "quizOptPriorityHealth", category: "health" },
            { tKey: "quizOptPriorityHome", category: "housing" },
            { tKey: "quizOptPriorityFinancial", category: "business" },
            { tKey: "quizOptPriorityEducation", category: "education" }
        ]
    }
];

let currentQuestionIndex = 0;
let userPreferences = [];

// Quiz Functions
function startQuiz() {
    document.getElementById('quiz-start').style.display = 'none';
    document.getElementById('quiz-question-container').style.display = 'block';
    renderQuestion();
}

function renderQuestion() {
    const t = translations[currentLang];
    const question = quizQuestions[currentQuestionIndex];
    if (!question) return;

    const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;

    document.getElementById('quiz-progress').style.width = `${progress}%`;
    document.getElementById('quiz-content').innerHTML = `
        <div class="quiz-question">
            <h3>${t[question.qKey]}</h3>
            <div class="quiz-options">
                ${question.options.map((opt, i) => `
                    <button class="option-btn" onclick="handleOptionClick('${opt.category}')">${t[opt.tKey] || opt.tKey}</button>
                `).join('')}
            </div>
        </div>
    `;
}

function handleOptionClick(category) {
    if (category) userPreferences.push(category);

    currentQuestionIndex++;

    if (currentQuestionIndex < quizQuestions.length) {
        renderQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    document.getElementById('quiz-progress').style.width = `100%`;
    document.getElementById('quiz-question-container').style.display = 'none';
    document.getElementById('quiz-results').style.display = 'block';

    // Filter schemes based on preferences
    const uniquePreferences = [...new Set(userPreferences)];
    const recommended = schemes.filter(s => uniquePreferences.includes(s.category)).slice(0, 3);

    const resultsGrid = document.getElementById('recommended-schemes-grid');

    if (recommended.length > 0) {
        resultsGrid.innerHTML = recommended.map(scheme => {
            const name = scheme[`name_${currentLang}`] || scheme.name;
            const desc = scheme[`desc_${currentLang}`] || scheme.description;
            return `
                <div class="scheme-card">
                    <span class="scheme-tag">${translations[currentLang]['cat_' + scheme.category] || scheme.category}</span>
                    <h3>${name}</h3>
                    <p>${desc.substring(0, 100)}...</p>
                    <button class="btn-primary" onclick="openSchemeModal(${scheme.id})">${translations[currentLang].applyNow}</button>
                </div>
            `;
        }).join('');
    } else {
        resultsGrid.innerHTML = `<p>${translations[currentLang].noResults}</p>`;
        // Fallback to first 3
        resultsGrid.innerHTML += schemes.slice(0, 3).map(scheme => {
            const name = scheme[`name_${currentLang}`] || scheme.name;
            return `
                <div class="scheme-card">
                    <h3>${name}</h3>
                    <button class="btn-primary" onclick="openSchemeModal(${scheme.id})">${translations[currentLang].applyNow}</button>
                </div>
            `;
        }).join('');
    }
}

function resetQuiz() {
    currentQuestionIndex = 0;
    userPreferences = [];
    document.getElementById('quiz-results').style.display = 'none';
    document.getElementById('quiz-start').style.display = 'block';
}

// Eligibility Checker Logic
function checkEligibility() {
    const age = parseInt(document.getElementById('userAge').value);
    const gender = document.getElementById('userGender').value;
    const occupation = document.getElementById('userOccupation').value;
    const caste = document.getElementById('userCaste').value;
    const income = parseInt(document.getElementById('userIncome').value) || 0;
    const origin = document.getElementById('userOrigin').value;
    const phone = document.getElementById('userPhone').value;

    // Basic validation for Mobile Number
    if (phone && phone.length < 10) {
        alert(translations[currentLang].alertPhone);
        return;
    }

    const resultsContainer = document.getElementById('eligibilityResults');
    resultsContainer.innerHTML = `<div class="loading-state"><div class="spinner"></div><p>${translations[currentLang].loadingResults}</p></div>`;

    setTimeout(() => {
        const eligibleSchemes = schemes.filter(scheme => {
            // Income Based Filtering Logic
            let matchesIncome = true;
            if (scheme.id === 2 || scheme.id === 3) matchesIncome = income < 800000;
            if (scheme.id === 8) matchesIncome = income < 100000;

            // Origin check
            let matchesOrigin = origin === 'all' || scheme.origin === origin;

            // Gender logic
            let matchesGender = gender === 'all' || scheme.category === 'women' ? gender === 'female' : true;
            if (scheme.category === 'women' && gender !== 'female') matchesGender = false;

            // Occupation logic
            let matchesOccupation = occupation === 'all' || scheme.category === occupation;

            // Age logic
            let matchesAge = true;
            if (scheme.id === 5) matchesAge = age <= 10;
            if (scheme.id === 11) matchesAge = age >= 18 && age <= 40;

            return matchesGender && matchesOccupation && matchesAge && matchesIncome && matchesOrigin;
        });

        if (eligibleSchemes.length > 0) {
            resultsContainer.innerHTML = `
                <div style="grid-column: 1/-1; margin-bottom: 20px;">
                    <h3>${translations[currentLang].resultsFound.replace('{count}', eligibleSchemes.length)}</h3>
                </div>
            ` + eligibleSchemes.map(scheme => {
                const name = scheme[`name_${currentLang}`] || scheme.name;
                const desc = scheme[`desc_${currentLang}`] || scheme.description;
                return `
                    <div class="scheme-card">
                        <span class="scheme-tag">${translations[currentLang]['cat_' + scheme.category] || scheme.category}</span>
                        <h3>${name}</h3>
                        <p>${desc.substring(0, 100)}...</p>
                        <button class="btn-primary" onclick="openSchemeModal(${scheme.id})">${translations[currentLang].applyNow}</button>
                    </div>
                `;
            }).join('');

            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            resultsContainer.innerHTML = `
                <div class="loading-state" style="grid-column: 1/-1;">
                    <i class="fas fa-exclamation-circle fa-3x golden-text" style="margin-bottom:20px; display:block;"></i>
                    <p>${translations[currentLang].noResults}</p>
                </div>
            `;
        }
    }, 1000);
}

searchInput.addEventListener('input', filterSchemes);
categoryFilter.addEventListener('change', filterSchemes);
originFilter.addEventListener('change', filterSchemes);

// Category Selection from Cards
catCards.forEach(card => {
    card.addEventListener('click', () => {
        const category = card.getAttribute('data-category');
        categoryFilter.value = category;
        originFilter.value = 'all'; // Reset origin when selecting category card
        filterSchemes();
        document.getElementById('schemes').scrollIntoView({ behavior: 'smooth' });
    });
});

// Reset Function
function resetFilters() {
    searchInput.value = '';
    categoryFilter.value = 'all';
    originFilter.value = 'all';
    renderSchemes(schemes);
}

// Mobile Menu Toggle
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navbar = document.querySelector('.navbar');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navbar.classList.toggle('mobile-active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navbar.classList.contains('mobile-active')) {
            icon.classList.replace('fa-bars', 'fa-times');
        } else {
            icon.classList.replace('fa-times', 'fa-bars');
        }
    });
}

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('mobile-active');
        const icon = mobileMenuBtn.querySelector('i');
        if (icon) icon.classList.replace('fa-times', 'fa-bars');
    });
});

// Back to Top Logic
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    // Navbar effect (existing logic but consolidated)
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(10, 25, 47, 0.95)';
        navbar.style.height = '70px';
    } else {
        navbar.style.background = 'rgba(10, 25, 47, 0.85)';
        navbar.style.height = '80px';
    }

    // Back to top visibility
    if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
    } else {
        backToTopBtn.classList.remove('visible');
    }
});

if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Accordion Functionality
const accordionHeaders = document.querySelectorAll('.accordion-header');

accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const accordionItem = header.parentElement;
        const panel = header.nextElementSibling;

        // Toggle Active Class
        accordionItem.classList.toggle('active');

        if (accordionItem.classList.contains('active')) {
            panel.style.maxHeight = panel.scrollHeight + "px";
        } else {
            panel.style.maxHeight = null;
        }

        // Close other items
        accordionHeaders.forEach(otherHeader => {
            if (otherHeader !== header) {
                otherHeader.parentElement.classList.remove('active');
                otherHeader.nextElementSibling.style.maxHeight = null;
            }
        });
    });
});

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('button');
        const originalText = submitBtn.innerText;

        submitBtn.innerText = "Processing...";
        submitBtn.disabled = true;

        setTimeout(() => {
            alert("Support ticket submitted successfully! Reference: HELP-" + Math.floor(Math.random() * 10000));
            contactForm.reset();
            submitBtn.innerText = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

// Social Share Logic
const shareBtns = document.querySelectorAll('.share-btn');
shareBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const platform = btn.innerText.trim().toLowerCase();
        const url = window.location.href;
        const text = "Discover government schemes and benefits on GovScheme portal: ";

        let shareUrl = "";
        if (platform.includes('whatsapp')) {
            shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text + url)}`;
        } else if (platform.includes('facebook')) {
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
        } else if (platform.includes('twitter')) {
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`;
        }

        if (shareUrl) {
            window.open(shareUrl, '_blank');
        }
    });
});

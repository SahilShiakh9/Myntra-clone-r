const categoryLinks = [
  "men-casual",
  "women-western",
  "ethnic-wear",
  "activewear",
  "footwear",
  "beauty",
  "bags",
  "kids",
  "women-western",
  "home",
  "watches",
  "accessories",
  "men-casual",
  "ethnic-wear",
  "footwear",
  "beauty",
  "bags",
  "kids",
  "home",
  "watches",
  "accessories",
  "activewear",
  "men-casual",
  "women-western",
  "ethnic-wear",
  "footwear",
  "beauty",
  "bags",
  "kids",
  "home",
  "watches",
  "offers",
  "offers"
];

const menuProductRoutes = {
  men: "men-casual",
  women: "women-western",
  kids: "kids",
  home: "home",
  beauty: "beauty",
  genz: "offers",
  studio: "offers",
  "t-shirts": "men-casual",
  tshirts: "men-casual",
  "casual shirts": "men-casual",
  "formal shirts": "men-casual",
  sweatshirts: "men-casual",
  sweaters: "men-casual",
  jackets: "men-casual",
  "kurtas & kurta sets": "ethnic-wear",
  "kurta sets": "ethnic-wear",
  sherwanis: "ethnic-wear",
  jeans: "men-casual",
  "casual trousers": "men-casual",
  "formal trousers": "men-casual",
  shorts: "men-casual",
  "casual shoes": "footwear",
  "sports shoes": "footwear",
  "formal shoes": "footwear",
  sneakers: "footwear",
  "sports sandals": "footwear",
  "active t-shirts": "activewear",
  wallets: "accessories",
  belts: "accessories",
  perfumes: "beauty"
};

const productsByCategory = {
  offers: {
    title: "Nu Best Seller Styles",
    count: 75207,
    filters: ["Tshirts", "Shirts", "Jeans", "Kurta Sets", "Dresses", "Casual Shoes", "Sports Shoes"],
    products: [
      product("H&M", "Printed Cotton T-shirt", "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/2026/MAY/24/vvblBkGT_8a1f806c01b3494e94b555eb812c2709.jpg", 399, 799, 50, 4.3, "12.8k"),
      product("Roadster", "Men Slim Fit Jeans", "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/31319070/2025/2/24/19312550-71ec-4f91-95ef-0df215858e451740380897752-Roadster-Men-Trousers-451740380897038-1.jpg", 899, 1999, 55, 4.2, "23.1k"),
      product("Lakme", "9 to 5 Primer Matte Lipstick", "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/11131116/2024/3/11/f09fbb28-23c0-4e82-b091-bc90172803521710155799995-Lakme-Forever-Matte-Liquid-Lip-Colour-56-ml---Nude-Dream-892-2.jpg", 356, 500, 29, 4.4, "45.7k"),
      product("Puma", "Unisex Running Shoes", "https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2025/OCTOBER/8/NNUOJkf4_eae0604368584f5d990e63895588c47b.jpg", 1799, 4499, 60, 4.1, "18.2k"),
      product("Anouk", "Women Printed Kurta Set", "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/23119268/2023/5/19/402af633-1ed8-43a1-b9fd-60adb3488bf21684474558714-Men-Indigo-Printed-short-Kurta-6511684474558337-1.jpg", 1299, 3999, 68, 4.5, "9.6k")
    ]
  },
  "men-casual": {
    title: "Men Casual Wear",
    count: 18432,
    filters: ["Tshirts", "Casual Shirts", "Jeans", "Trousers", "Jackets", "Sneakers"],
    products: [
      product("Roadster", "Men Checked Casual Shirt", "https://assets.myntassets.com/dpr_2,q_60,w_210,c_limit,fl_progressive/assets/images/31319070/2025/2/24/19312550-71ec-4f91-95ef-0df215858e451740380897752-Roadster-Men-Trousers-451740380897038-1.jpg", 719, 1599, 55, 4.2, "8.9k"),
      product("HERE&NOW", "Men Solid Bomber Jacket", "https://assets.myntassets.com/w_200,q_50,dpr_3,fl_progressive,f_webp/assets/images/16412118/2021/12/7/7068b713-a1b1-4ca3-b1bf-fdd6a7090a1b1638877519417BasicsMenBlackBomberJacket1.jpg", 1499, 3499, 57, 4.0, "3.1k"),
      product("Highlander", "Men Slim Fit Jeans", "https://assets.myntassets.com/w_200,q_50,dpr_3,fl_progressive,f_webp/assets/images/2025/OCTOBER/24/0cqfxAxF_564f5861192f4e1faa806fc9c7fb913e.jpg", 849, 1849, 54, 4.1, "11.4k"),
      product("HRX", "Training Track Pants", "https://assets.myntassets.com/w_200,q_50,dpr_3,fl_progressive,f_webp/assets/images/17291836/2022/3/10/c4496f52-a292-4c87-ba8c-e6393f16359f1646902491287LoungePantsMarksSpencerMenLoungePantsMarksSpencerMenLoungePa1.jpg", 999, 1999, 50, 4.3, "7.7k"),
      product("U.S. Polo Assn.", "Logo Polo Collar T-shirt", "https://assets.myntassets.com/w_200,q_50,dpr_3,fl_progressive,f_webp/assets/images/2025/DECEMBER/16/XNPWR1qL_61c759a8601747eda6f77d4c210603dc.jpg", 1099, 2199, 50, 4.4, "5.2k")
    ]
  },
  "women-western": {
    title: "Women Western Wear",
    count: 26390,
    filters: ["Dresses", "Tops", "Jeans", "Co-ords", "Jumpsuits", "Heels"],
    products: [
      product("Tokyo Talkies", "Floral Fit & Flare Dress", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/22469262/2023/3/24/2538fb34-db24-45ed-a60e-932117b37a2e1679655535492TokyoTalkiesWomenBlueFloralPrintFitFlareDress1.jpg", 799, 1999, 60, 4.3, "13.5k"),
      product("SASSAFRAS", "Women Wide Leg Trousers", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16407430/2022/3/3/2e81a45b-4fda-49f2-bd7d-831174fd23991646294424171-SASSAFRAS-Women-Trousers-6731646294423568-1.jpg", 949, 1999, 53, 4.1, "6.1k"),
      product("MANGO", "Solid Casual Shirt", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/23041172/2023/5/9/8fbce00b-fc38-4af1-84a1-233f174919411683632324522MANGOBlackShirt1.jpg", 1790, 3590, 50, 4.2, "2.7k"),
      product("DressBerry", "Women Flared Midi Skirt", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/20274994/2022/10/13/048a254e-d20f-4e84-8454-70ad319470761665648405130DressBerryWomenBlackFlaredMidiSkirt1.jpg", 649, 1499, 57, 4.0, "4.8k"),
      product("Berrylush", "Printed Wrap Jumpsuit", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/18727526/2022/6/15/f7140788-8622-4e6e-a3d4-4e7704492f491655281374923BerrylushWomenGreenFloralPrintedBasicJumpsuit1.jpg", 999, 2499, 60, 4.5, "9.1k")
    ]
  },
  "ethnic-wear": {
    title: "Ethnic Wear",
    count: 22108,
    filters: ["Kurta Sets", "Sarees", "Kurtis", "Sherwanis", "Dupattas", "Ethnic Dresses"],
    products: [
      product("Anouk", "Printed Kurta With Palazzos", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/22909710/2023/4/26/c3c8ba4b-fb42-4085-8dbb-679729f120cf1682498447059AnoukWomenPinkEthnicMotifsPrintedKurtawithTrousersWithDupatta1.jpg", 1299, 3999, 68, 4.5, "9.6k"),
      product("Libas", "Women Floral Kurta Set", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/22249196/2023/3/7/67ed1748-7327-4e20-8b79-a2c9836f98ad1678193555190LibasWomenGreenPrintedKurtawithTrousersWithDupatta1.jpg", 1399, 3499, 60, 4.4, "16.8k"),
      product("Sangria", "Embroidered Straight Kurta", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/19987150/2022/9/15/b0f72955-83e7-43b5-aa12-47261f6042701663237368592SangriaWomenPinkEmbroideredStraightKurta1.jpg", 699, 1999, 65, 4.2, "5.7k"),
      product("Manyavar", "Men Solid Kurta", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/19195022/2022/7/21/1369d293-dfce-497e-af16-e434b4684a661658398149922ManyavarMenWhiteThreadWorkKurta1.jpg", 1599, 2999, 47, 4.3, "1.9k"),
      product("Kalini", "Ethnic Printed Saree", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/18833064/2022/6/22/8cda67d2-b274-412a-97a5-27d820a0d4771655890669987KALINIWomenNavyBlueEthnicMotifsPrintedSaree1.jpg", 799, 2499, 68, 4.1, "7.8k")
    ]
  },
  activewear: {
    title: "Sports & Active Wear",
    count: 16420,
    filters: ["Track Pants", "Tights", "Sports Shoes", "Jackets", "Sports Bra", "Shorts"],
    products: [
      product("HRX", "Women Colourblocked Tracksuit", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15613482/2021/10/6/353d98f9-fe51-4ba9-8f07-37f94e32b01f1633518068660-HRX-by-Hrithik-Roshan-Women-Black--White-Colourblocked-Tracks-1.jpg", 1449, 3899, 63, 3.6, "413"),
      product("Puma", "Running Shoes", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15386988/2023/3/14/31984456-39c2-4928-8155-3a583dc6ff911678775561212-Puma-Unisex-Black-Running-Shoes-4811678775560810-1.jpg", 1799, 4499, 60, 4.1, "18.2k"),
      product("Nike", "Dri-FIT Training Tee", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16891946/2022/3/7/2090d555-545c-4878-a3ee-8e10500312431646646278223-Nike-Men-Tshirts-2411646646277801-1.jpg", 1495, 2495, 40, 4.4, "4.1k"),
      product("Adidas", "Women Training Tights", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/17090750/2022/3/17/b6e406de-5e8a-42fa-a749-3179321436a31647507660962-ADIDAS-Women-Tights-6191647507660489-1.jpg", 1599, 2999, 47, 4.2, "3.4k"),
      product("HRX", "Men Track Pants", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15385414/2021/9/8/34f066f9-664f-4a80-a8f8-e36f955f533e1631099429596-HRX-by-Hrithik-Roshan-Men-Track-Pants-3941631099429022-1.jpg", 999, 1999, 50, 4.3, "7.7k")
    ]
  },
  footwear: {
    title: "Footwear",
    count: 19874,
    filters: ["Casual Shoes", "Sports Shoes", "Heels", "Flats", "Sneakers", "Sandals"],
    products: [
      product("Puma", "Unisex Running Shoes", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15386988/2023/3/14/31984456-39c2-4928-8155-3a583dc6ff911678775561212-Puma-Unisex-Black-Running-Shoes-4811678775560810-1.jpg", 1799, 4499, 60, 4.1, "18.2k"),
      product("Nike", "Court Vision Sneakers", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11386914/2023/3/22/88db716e-21be-4d0e-b8f4-93426a43ae5d1679486803969-Nike-Men-White-Court-Vision-Low-Next-Nature-Sneakers-9481679486803622-1.jpg", 3995, 4995, 20, 4.3, "6.8k"),
      product("Mast & Harbour", "Women Block Heels", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/13719046/2021/3/17/cdf179a3-6a6f-4d3a-87b8-ffb59274c9f51615986297212-Mast--Harbour-Women-Heels-1941615986296179-1.jpg", 899, 1999, 55, 4.2, "3.2k"),
      product("Roadster", "Men Casual Sneakers", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11895958/2020/8/25/24c8b25d-e608-424a-aac7-233a7652bf7f1598357343919-Roadster-Men-Shirts-2701598357342203-1.jpg", 1199, 2999, 60, 4.0, "9.3k"),
      product("DressBerry", "Women Embellished Flats", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/13797474/2021/8/10/9ac8c9e3-4cd4-4b8a-9738-9f978d2246821628582463909-DressBerry-Women-Flats-2961628582463559-1.jpg", 599, 1499, 60, 4.1, "2.5k")
    ]
  },
  beauty: {
    title: "Beauty Picks",
    count: 14590,
    filters: ["Makeup", "Skincare", "Fragrance", "Haircare", "Lipstick", "Moisturiser"],
    products: [
      product("Simple", "Refreshing Facial Wash 150 ml", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11501942/2023/5/16/ffef7331-4e92-4d97-943b-73f6942717cc1684214982131-Simple-Kind-To-Skin-Refreshing-Facial-Wash-150-ml-851684214981820-1.jpg", 270, 450, 40, 4.6, "158.4k"),
      product("The Face Shop", "Ceramide Moisturizing Emulsion", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/10481662/2023/8/8/488e88d6-b1a5-46f1-a7c6-ec394a8c4e7f1691497219156THEFACESHOPRiceCeramideMoisturizingEmulsion150ml1.jpg", 419, 599, 30, 4.6, "25.9k"),
      product("Lakme", "Xtraordin-airy Foundation", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/23893160/2023/7/11/29141379-c8fb-4ed1-98d6-ffda727489bf1689066383604Lakme9to5WeightlessMousseFoundation1.jpg", 571, 1099, 48, 4.6, "47.4k"),
      product("Plum", "Clear Moisture Gel Cream", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/18377178/2022/5/24/771e4f2d-0b80-4e8e-aa6a-66b83e3bd98f1653378882921PlumOil-FreeMoisturizer1.jpg", 473, 525, 10, 4.6, "38.8k"),
      product("Maybelline", "Fit Me Matte Foundation", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/7508327/2023/9/19/168b9af5-c406-4985-869f-119f6d8572aa1695116511362-Maybelline-New-York-Fit-Me-Matte--Poreless-Liquid-Foundation--1.jpg", 449, 649, 31, 4.5, "76.9k")
    ]
  },
  bags: {
    title: "Bags & Backpacks",
    count: 9750,
    filters: ["Handbags", "Backpacks", "Wallets", "Totes", "Sling Bags", "Laptop Bags"],
    products: [
      product("Lavie", "Textured Handheld Bag", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/14702012/2021/9/16/91a9e422-784a-4f42-b7d4-b0b3024154611631790254472-Lavie-Women-Handbags-9651631790253934-1.jpg", 1499, 3999, 63, 4.3, "8.2k"),
      product("Caprese", "Structured Satchel", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/13721554/2021/7/13/f0dd8036-2894-489f-9e3c-bd2e01edc49c1626172175554-Caprese-Women-Handbags-5021626172174990-1.jpg", 1799, 4499, 60, 4.4, "5.5k"),
      product("Wildcraft", "Laptop Backpack", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11842930/2022/4/29/bf8de4ae-d1cf-4aa8-a796-570ad05df8ed1651218461994-Wildcraft-Unisex-Black-Solid-Laptop-Backpack-8811651218461321-1.jpg", 1199, 2999, 60, 4.2, "13.8k"),
      product("Mast & Harbour", "Women Sling Bag", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16947706/2022/5/10/e77d2449-974e-4d26-98d1-64072a2a2dad1652178151124-Mast--Harbour-Women-Sling-Bag-1211652178150697-1.jpg", 799, 1999, 60, 4.0, "2.9k"),
      product("Puma", "Training Duffel Bag", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/14161008/2021/7/30/2f9962a8-3794-40f0-b0b6-db8607454f151627643851314-Puma-Unisex-Black-Solid-Duffel-Bag-9071627643850707-1.jpg", 1099, 2499, 56, 4.1, "3.7k")
    ]
  },
  kids: {
    title: "Kids Fashion",
    count: 12842,
    filters: ["Tshirts", "Dresses", "Sets", "Shoes", "Shorts", "Ethnic Wear"],
    products: [
      product("H&M", "Boys Printed T-shirt", "https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/APRIL/30/JeXxz9WC_0dec50cc2ab647fa826435f381ed2b1a.jpg", 399, 799, 50, 4.4, "4.4k"),
      product("YK Disney", "Girls Printed Dress", "https://assets.myntassets.com/w_200,q_50,,dpr_3,fl_progressive,f_webp/assets/images/2026/MARCH/7/ZNdYzBHP_0da3015b131b43cc9a87bcd4aa90db0b.jpg", 749, 1499, 50, 4.3, "3.8k"),
      product("Pantaloons Junior", "Boys Casual Shirt", "https://assets.myntassets.com/w_200,q_50,dpr_3,fl_progressive,f_webp/assets/images/2026/APRIL/2/pIk9DbRW_b1d7e31733894b5fbd2df78bed9ef5df.jpg", 599, 1199, 50, 4.1, "1.2k"),
      product("Nike", "Kids Running Shoes", "https://assets.myntassets.com/w_200,q_50,dpr_3,fl_progressive,f_webp/assets/images/25916856/2023/11/17/71c423fe-2120-44c7-b9c3-c18c5550cb651700212741492NikeClubKidsUnstructuredFuturaWashCap1.jpg", 2095, 2995, 30, 4.5, "2.1k"),
      product("pspeaches", "Girls Lehenga Choli", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/18108812/2022/5/3/7089418a-e4f9-41e1-bd49-e4a3332a12781651565456173pspeachesGirlsPinkEmbroideredReadytoWearLehengaBlouseWithDupatta1.jpg", 1399, 3499, 60, 4.2, "920")
    ]
  },
  home: {
    title: "Home Furnishing",
    count: 11308,
    filters: ["Bedsheets", "Curtains", "Cushions", "Towels", "Decor", "Lamps"],
    products: [
      product("Spaces", "Cotton Double Bedsheet", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/20236646/2022/10/7/34114d84-fb26-4c52-8e2e-d15ddbd40e701665121499266SPACESBlueFloral300TCCotton1DoubleBedsheetwith2PillowCovers1.jpg", 1199, 2499, 52, 4.4, "6.2k"),
      product("Home Centre", "Printed Cushion Covers", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16343970/2021/12/6/b0d23651-c471-4fde-b6e5-aea33495e74c1638785962064HomeCentreSetof2PrintedCushionCovers1.jpg", 499, 999, 50, 4.2, "1.8k"),
      product("Story@Home", "Room Darkening Curtains", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15416934/2021/9/10/457ff6f7-cf56-4f2e-9c54-28f55488ca911631267575259StoryHomeSetof2DoorCurtains1.jpg", 899, 1999, 55, 4.0, "3.3k"),
      product("Raymond Home", "Bath Towel Set", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16637650/2022/1/12/75b5f62c-a7e1-40e9-a034-78ce9566a53d1641982041268RaymondHomeSetof2BathTowels1.jpg", 699, 1299, 46, 4.3, "2.4k"),
      product("The Decor Mart", "Table Lamp", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/19608324/2022/8/23/fcf86a4d-4e1c-405c-9d6e-0428f1959d1a1661241169223TheDecorMartGold-TonedMetalTableLamp1.jpg", 1299, 2999, 57, 4.1, "860")
    ]
  },
  watches: {
    title: "Watches",
    count: 6420,
    filters: ["Analog", "Smart Watches", "Chronograph", "Metal Strap", "Leather Strap", "Fitness Bands"],
    products: [
      product("Fastrack", "Men Analogue Watch", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2396293/2018/4/9/11523273900795-Fastrack-Men-Black-Analogue-Watch-3801523273900633-1.jpg", 1895, 2895, 35, 4.4, "8.2k"),
      product("Titan", "Women Rose Gold Watch", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/1530728/2022/5/12/4dc82fa9-0745-45cc-a7ab-9e0f878c32481652346942176TitanWomenRoseGold-TonedAnalogueWatch1.jpg", 3495, 4995, 30, 4.6, "2.1k"),
      product("boAt", "Wave Smart Watch", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/20118968/2022/9/26/50eb2da2-ec49-4ad5-8ab9-2e3ed3f40cb61664188741165boAtWaveLiteSmartwatch1.jpg", 1499, 6990, 79, 4.1, "24.3k"),
      product("Timex", "Leather Strap Watch", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/1605600/2022/4/20/d59d9634-87e0-4e12-8306-e6b7a21c75231650453478843TimexMenBrownAnalogueWatch1.jpg", 2299, 4595, 50, 4.3, "1.6k"),
      product("Casio", "Vintage Digital Watch", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/2402111/2022/11/17/f792a86a-0c34-4370-9eee-f07187da88881668702782778-CASIO-Vintage-Unisex-Gold-Toned-Digital-Watch-D011-A158WETG-9-1.jpg", 2195, 2995, 27, 4.7, "7.9k")
    ]
  },
  accessories: {
    title: "Fashion Accessories",
    count: 10310,
    filters: ["Sunglasses", "Wallets", "Belts", "Jewellery", "Caps", "Perfumes"],
    products: [
      product("Voyage", "UV Protected Sunglasses", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/18797958/2022/6/17/e04276c9-4c8f-41ef-a49d-d1e80d3d7ebd1655456160555VoyageUnisexBlackUVProtectedLensWayfarerSunglasses1.jpg", 799, 1999, 60, 4.2, "5.4k"),
      product("Tommy Hilfiger", "Men Leather Wallet", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/11477218/2020/3/5/21a2ccfc-1453-41f8-87c6-97d0cb0906c21583408762927-Tommy-Hilfiger-Men-Wallets-5711583408761832-1.jpg", 1499, 2999, 50, 4.5, "2.8k"),
      product("DressBerry", "Gold-Plated Earrings", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15752244/2021/10/8/4397b3b1-767c-4d39-b065-dcf81705935b1633690830146DressBerryGold-PlatedDropEarrings1.jpg", 399, 999, 60, 4.1, "4.6k"),
      product("Roadster", "Men Solid Belt", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/16303726/2022/1/10/77ccfce1-b2ca-4e83-a082-7b74851aeaf91641790199261-Roadster-Men-Belts-6811641790198821-1.jpg", 449, 899, 50, 4.0, "3.1k"),
      product("Carlton London", "Women Eau De Parfum", "https://assets.myntassets.com/h_720,q_90,w_540/v1/assets/images/15058750/2023/3/9/5704a066-7451-47d0-95d9-b5b257f376321678358797563CarltonLondonWomenBlushEauDeParfum100ml1.jpg", 699, 1699, 59, 4.2, "2.7k")
    ]
  }
};

function product(brand, name, image, price, mrp, discount, rating, reviews) {
  return { brand, name, image, price, mrp, discount, rating, reviews };
}

function formatMoney(value) {
  return `Rs. ${value}`;
}

function toTitleCase(value) {
  return value
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildProductUrl(category, label) {
  const params = new URLSearchParams({ category });

  if (label) {
    params.set("label", label);
  }

  return `products.html?${params.toString()}`;
}

function enhanceHomeCategoryLinks() {
  const tiles = document.querySelectorAll(".shop-category img");

  tiles.forEach((image, index) => {
    if (image.closest("a")) {
      return;
    }

    const category = categoryLinks[index % categoryLinks.length];
    const link = document.createElement("a");
    link.href = `products.html?category=${category}`;
    link.className = "category-link";
    link.setAttribute("aria-label", `Open ${productsByCategory[category]?.title || "category"} products`);
    image.parentNode.insertBefore(link, image);
    link.appendChild(image);
  });
}

function enhanceMegaMenuLinks() {
  document.querySelectorAll(".mega-dropdown-panel .column-links a").forEach((link) => {
    const label = link.textContent.trim();
    const key = label.toLowerCase();
    const category = menuProductRoutes[key] || "offers";

    link.href = buildProductUrl(category, label);
  });

  document.querySelectorAll(".navbar-nav > .nav-item > .nav-link").forEach((link) => {
    const label = link.childNodes[0]?.textContent.trim() || link.textContent.trim();
    const category = menuProductRoutes[label.toLowerCase()] || "offers";

    link.href = buildProductUrl(category, label);
  });
}

function renderProductsPage() {
  const grid = document.getElementById("productsGrid");
  if (!grid) {
    return;
  }

  const params = new URLSearchParams(window.location.search);
  const categoryKey = params.get("category") || "offers";
  const category = productsByCategory[categoryKey] || productsByCategory.offers;
  const label = params.get("label");
  const pageTitle = label ? toTitleCase(label) : category.title;
  const totalItems = document.getElementById("totalItems");
  const productTitle = document.getElementById("productTitle");
  const breadcrumbTitle = document.getElementById("breadcrumbTitle");
  const filterList = document.getElementById("filterList");

  document.title = `${pageTitle} - Myntra Clone`;
  breadcrumbTitle.textContent = pageTitle;
  productTitle.textContent = pageTitle;
  totalItems.textContent = `${category.count.toLocaleString("en-IN")} items`;

  filterList.innerHTML = category.filters
    .map((item, index) => `
      <label class="product-filter-option">
        <input type="checkbox">
        <span>${item}</span>
        <small>(${Math.max(800, category.count - index * 913).toLocaleString("en-IN")})</small>
      </label>
    `)
    .join("");

  grid.innerHTML = category.products
    .map((item) => `
      <article class="product-card">
        <div class="product-image-wrap">
          <img src="${item.image}" alt="${item.brand} ${item.name}">
          <span class="product-rating">${item.rating} <i class="bi bi-star-fill"></i> | ${item.reviews}</span>
        </div>
        <div class="product-info">
          <h3>${item.brand}</h3>
          <p>${item.name}</p>
          <div class="product-price">
            <strong>${formatMoney(item.price)}</strong>
            <span>${formatMoney(item.mrp)}</span>
            <em>(${item.discount}% OFF)</em>
          </div>
        </div>
      </article>
    `)
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  enhanceMegaMenuLinks();
  enhanceHomeCategoryLinks();
  renderProductsPage();
});

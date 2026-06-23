// content.js - Single Source of Truth for aaaeximglobal.com replica

// Helper to resolve paths based on page nesting level
function getAssetPath(path) {
  const prefix = window.assetPath || '';
  return prefix + path;
}

window.siteContent = {
  // Global site metadata and settings
  meta: {
    title: "AAA EXIM is an Engineering Company",
    description: "The company is mainly engaged in setting up of Pharmaceuticals Industries starting from conceptualization , planning , coordination , project management , basic design , detailing , follow up , execution and commissioning",
    favicon: "images/hero/favicon.png",
    phone: "+91 9010815438",
    email: "santoshkumar@aaaaeximglobal.com",
    logo: "images/hero/logo.png",
    tagline: "The company is mainly engaged in setting up of Pharmaceuticals Industries starting from conceptualization ,",
    copyright: "© 2018 AAA EXIM . All Rights Reserved",
    designedBy: {
      text: "Designed by Hi-Ideals Technologies Pvt. Ltd.",
      url: "http://www.hiideals.com/"
    },
    socialLinks: {
      
    }
  },

  // Main Navigation Menu
  navigation: [
    { label: "Home", url: "" }, // empty url maps to home page root
    { label: "Who We Are", url: "who-we-are/" },
    {
      label: "Products",
      url: "#",
      children: [
        { label: "Wall Panels", url: "geze/" },
        { label: "Ceiling Panels", url: "ceiling-panels/" },
        { label: "Windows", url: "windows/" },
        { label: "Doors", url: "doors/" },
        { label: "Flooring", url: "flooring/" },
        { label: "Air Handlers", url: "air-handlers/" },
        { label: "Clean Air Equipment", url: "air-equipment/" },
        { label: "Softwall Clean Rooms", url: "clean-rooms/" }
      ]
    },
    { label: "Consulting Services", url: "services/" },
    { label: "Gallery", url: "recent-launch/" },
    { label: "Get In Touch", url: "get-in-touch/" }
  ],

  // Page-specific content
  pages: {
    // ------------------------------------------------------------------------
    // Home Page Content
    // ------------------------------------------------------------------------
    home: {
      slider: [
        {
          image: "images/hero/slider1.png",
          heading: "AAA EXIM is an Engineering Company",
          subheading: "Clean rooms and HVAC Projects",
          description: "",
          buttonText: "View Products",
          buttonUrl: "geze/"
        },
        {
          image: "images/hero/slider2.png",
          heading: "AAA EXIM is an Engineering Company",
          subheading: "Clean rooms and HVAC Projects",
          description: "",
          buttonText: "View Products",
          buttonUrl: "geze/"
        },
        {
          image: "images/hero/slider3.png",
          heading: "Office Area",
          subheading: "",
          description: "",
          buttonText: "View Products",
          buttonUrl: "geze/"
        },
        {
          image: "images/hero/slider5.png",
          heading: "Granulation Area",
          subheading: "",
          description: "Project management and general construction companies –both nationally and internationally",
          buttonText: "View Products",
          buttonUrl: "geze/"
        },
        {
          image: "images/hero/slider5.png",
          heading: "Granulation Area",
          subheading: "",
          description: "",
          buttonText: "View Products",
          buttonUrl: "geze/"
        },
        {
          image: "images/hero/slider6.png",
          heading: "",
          subheading: "",
          description: "",
          buttonText: "View Products",
          buttonUrl: "geze/"
        }
      ],
      whoWeAreSnippet: {
        smalltitle: "AAA Exim's the name synonymous with Pharmaceuticals Industries",
        title: "Who We Are",
        text: "AAA EXIM is an Engineering Company for Clean rooms and HVAC Projects, which is present in the market since 2018 . The company is mainly engaged in setting up of Pharmaceuticals Industries starting from conceptualization , planning  , coordination , project management ,  basic design , detailing , follow up , execution and commissioning of new plants or extensions and remodeling of existing plants . AAA EXIM , is a conglomeration of Engineers and Pharmaceutical Formulation Experts with long track records of handling such projects. Company’s  office is located in Hyderabad  with necessary infrastructure for carrying out the necessary...",
        buttonText: "View More",
        buttonUrl: "who-we-are/"
      },
      productsGridTitle: "Our Products",
      productsGrid: [
        { title: "Wall Panels", image: "images/Our products/wall-penel.jpg", url: "geze/" },
        { title: "Ceiling Panels", image: "images/Our products/ceilling-panel.jpg", url: "ceiling-panels/" },
        { title: "Windows", image: "images/Our products/window.jpg", url: "windows/" },
        { title: "Doors", image: "images/Our products/door.jpg", url: "doors/" },
        { title: "Flooring", image: "images/Our products/flooring.jpg", url: "flooring/" },
        { title: "Air Handlers", image: "images/Our products/Air-Handlers.jpg", url: "air-handlers/" },
        { title: "Clean Air Equipment", image: "images/Gallery/air-800x480.png", url: "air-equipment/" },
        { title: "Softwall Clean Rooms", image: "images/Gallery/room-800x480.png", url: "clean-rooms/" }
      ],
      categoriesTitle: "AAA EXIM GLOBAL PHARMA EQUIPMENTS",
      categories: {
        pharmaProducts: {
          title: "Pharmaceutical Products BP/USP",
          list: [
            "Omeprazole DC Pellets",
            "Pantoprazole Sodium Pellets",
            "Paracetamol + Orphenadrine Granules",
            "Lansoprazole Pallets",
            "Esmoprazole Magnesium E/C Pellets",
            "Raberazole",
            "Gabapentin granulated powder for capsules",
            "Mefenamic Acid Granules powder for Tablets"
          ]
        },
        packagingMaterials: {
          title: "Pharmaceutical Packaging Materials",
          list: [
            "Printed Aluminium foils for Tablets and Capsules",
            "PVC foils for Tab/Capsules",
            "Empty Cartons for Tab/Capsules",
            "Empty Capsules"
          ],
          image: "images/Our products/pharma-tablet-capsule-packaging-foil.jpg"
        },
        middleColumn: {
          image: "images/hero/vertical.png"
        },
        machines: {
          title: "Pharmaceutical Machines",
          list: [
            { id: "t1", num: "01", name: "Automatic Ointments MFG Plant", image: "images/Our products/Automatic__Ointments_MFG_Plant.png" },
            { id: "t2", num: "02", name: "Automatic Tube Filling", image: "images/Our products/Automatic__Tube_Filling.png" },
            { id: "t3", num: "03", name: "Liquid Syrup MFG. Plant", image: "images/Our products/Liquid_Syrup_MFG._Plant.png" },
            { id: "t4", num: "04", name: "Tablet Granulation Secation", image: "images/Our products/Tablet_Granulation_Secation.png" },
            { id: "t5", num: "05", name: "V Con Blender", image: "images/Our products/V_Con_Blender.png" },
            { id: "t6", num: "06", name: "Ribbon Blender", image: "images/Our products/Ribbon_Blender.png" },
            { id: "t7", num: "07", name: "Coating Pan", image: "images/Our products/Coating_Pan.png" },
            { id: "t8", num: "08", name: "HVAC System for Clean Rooms", image: "images/Our products/Lab-Model-Processor-Wruster-Coater.png" },
            { id: "t9", num: "09", name: "FBC", image: "images/Our products/FBC.png" },
            { id: "t10", num: "10", name: "Liquid Manufacturing Plant", image: "images/Our products/Liquid-Manufaturing-Plant.png" }
          ]
        }
      },
      clienteleTitle: "ESTEEMED CLIENTELE",
      clientele: [
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133434.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133440.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133446.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133453.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133501.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133508.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133512.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133521.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133525.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133535.png",
        "images/ESTEEMED CLIENTELE/Screenshot 2026-06-19 133539.png"
      ]
    },

    // ------------------------------------------------------------------------
    // Who We Are Page Content
    // ------------------------------------------------------------------------
    "who-we-are": {
      title: "Who We Are",
      bannerImage: "images/hero/top-3.png",
      mainText: "AAA EXIM is an Engineering Company for Clean rooms and HVAC Projects, which is present in the market since 2018 . The company is mainly engaged in setting up of Pharmaceuticals Industries starting from conceptualization , planning , coordination , project management , basic design , detailing , follow up , execution and commissioning of new plants or extensions and remodeling of existing plants . AAA EXIM , is a conglomeration of Engineers and Pharmaceutical Formulation Experts with long track records of handling such projects. Company’s office is located in Hyderabad with necessary infrastructure for carrying out the necessary planning and engineering work. The founder of the company ( Santosh Kumar ) is a Mechanical Engineer by qualification and has vast experience of handling various aspects of projects for 20 years, have worked for German MNC like Fitchener India Pvt Ltd and Group D G of Portugal along with Mr. N Chandra shekhar M.Pharma , MBA ( 25 Years of Pharma products Formulation Expert)",
      sideImage: "images/Who We Are/slider2-1536x857.png",
      listItems: [
        "AAA EXIM offers Turnkey Services for setting up of Pharmaceutical and Process Industry projects as per WHO, GMP, USFDA, PICS, MHRA, TGA and EU GMP guidelines.",
        "AAA EXIM provides turnkey design engineering service to make a GMP compliant functional manufacturing plant from concept to commissioning. All the necessary services like Concept designing, Structural Designing, Mechanical, HVAC, BMS, Electrical and Piping Designing, Erection, Commissioning, Validation, Testing, Operation and Training are provided by the Firm.",
        "AAA EXIM also provides services for procurement of electrical, HVAC, Piping, and Process equipments with active on site project management (PMC) and validation documentation. AAA EXIM carries out all services with close coordination within its core team, for integration of project, resulting in cost-effective and timely project completion."
      ],
      qualityTitle: "QUALITY",
      qualityText: "AAA EXIM have firm commitment to Quality Project Management and Engineering solutions for Pharmaceuticals, Biotech and Healthcare Industry. AAA EXIM believes in the principle of Quality by Design.",
      objectivesTitle: "Quality Objectives:",
      objectivesText: "To protect the environment by promoting usage of environment friendly materials and non-conventional energy sources. To optimize the capital and recurring cost of every project by providing cost efficient and technologically advanced solutions.",
      integrationTitle: "PROJECT INTEGRATION :",
      integrationText: "For AAA EXIM, Integration is the single most important activity for any Pharmaceutical project. Pharmaceutical Projects are complex in nature, with features such as :",
      integrationList: [
        "Stringent Guidelines like WHO, GMP, USFDA, PICS, MHRA, TGA and EU GMP guidelines.",
        "Constant focus on the quality of final product.",
        "For a mid-sized Pharmaceutical plant construction, different trade agencies are required.",
        "Pharmaceutical plant are becoming more wired and automated.",
        "At AAA EXIM , they integrate, articulate & unify the entire sub-processes into a cohesive whole Unit. Project Integration has always been their USP. With their experience in handling turnkey Pharmaceutical Projects, they ensure that professional integration of project will have plenty of benefits to their clients like:",
        "Client oriented approach assuring the client a true Single Point Responsibility.",
        "Firm and fixed prices throughout the project execution.",
        "End-to-end management by the designer and the executer.",
        "Superior quality of the works.",
        "Timely handing over of the project to generate quicker Return on Investment (ROI).",
        "Last but not the least, for AAA EXIM , Project Integration is not limited to brick and mortar, it is integration of like-minded companies/individuals for a long term association beneficial to all players.",
        "AAA EXIM offers the Design Engineering, Project Management, Construction Management packages in totality or individually as per the specific requirements of ourvalued Clients."
      ],
      categoriesTitle: "Their Services are broadly divided into following Categories :",
      servicesListTitle: "Design and execution:-",
      servicesList: [
        "Civil & Structural",
        "Clean Rooms",
        "HVAC",
        "Process Equipment’s",
        "Electrical",
        "Process Piping",
        "Utility Piping",
        "Fire system",
        "SS equipments and accessories",
        "Installation",
        "Commissioning",
        "Validation",
        "Testing",
        "Training",
        "Operation & Maintenance"
      ],
      personnelTitle: "KEY PERSONNEL",
      personnel: [
        {
          name: "Santosh Kumar",
          role: "Mechanical engineer and a Chartered Engineer",
          description: "a hard core Projects man having more than 20 years rich varied experience on projects with multinational Pharmaceuticals companies, where he was heading the Project Engineering department engaged in planning , design , detailed engineering , coordinating and overall management for setting up new plants . He also visited various industries in various Gulf and African countries. His rich experience encompasses CONCEPTUALIZATION,DESIGN, DETAILED ENGINEERING , OVERALL PROJECT PLANNING & MANAGEMENT , DESIGN , FOLLOW UP AND EFFECTIVE CONTROL ON VARIOUS ASPECTS OF A PROJECT including estimation, ensuring compliance to statutory bodies , planning, detailed engineering, scheduling, inspection, site management, cost control, erection, commissioning and validation documentation of Bulk drugs, Pharmaceutical and l plants and infrastructural facilities including utilities, research facilities and social infrastructure. He is well versed with the requirements of cGMP, WHO, UK MHRA, FDA for Pharmaceutical and Biotech plants including overall requirements for these plants as per various statutory requirements , HVAC / air filtration / clean rooms / aseptic rooms / purified water / Water for injection / pure steam, etc. Also, he has long experience in specifying, design, procurement, inspection, installation and commissioning of equipment for chemical and pharmaceutical industries."
        }
      ],
      teamTitle: "Our Key Technical Team",
      team: [
        { name: "V .Gupta", role: "Director - HVAC and Clean Room", desc: "A Surge with more than 35 years of working experience in field of Clean Room And HVAC in India and Abroad." },
        { name: "N Chandra shekhar M.Pharma , MBA", role: "Formulation Process Expert", desc: "More than 25 Years of Experience in Pharmaceutical Formulations worked with renowned companies like, DRL, B.E and GSK in India and Abroad." },
        { name: "Sudhakar Babu G", role: "Production of AHU, Clean Air Equipments and Clean Room Modular Partitions", desc: "More than 25 Years of Experience in Fabrication of Clean Air Equipments, AHU and Clean room Panels." },
        { name: "Shiva Shanth Kumar", role: "Sales and Marketing", desc: "More than 20 Years of Experience in Sales and Marketing of HVAC and Clean Room Filed." },
        { name: "Venkatesh F K", role: "Director – Projects", desc: "More than 21 Years of Experience Installation of HVAC and Clean Room Projects. Graduate Mechanical Engineer from Bangalore University." }
      ]
    },

    // ------------------------------------------------------------------------
    // Wall Panels Page Content
    // ------------------------------------------------------------------------
    geze: {
      title: "Wall Panels",
      bannerImage: "images/hero/top-3.png",
      image: "images/Our products/wall-penel.jpg",
      text: "Modular Load Bearing Walls – At the center of our cleanroom design is our pre-fabricated modular, load-bearing, air return partition wall system. Sealed modular wall panels form the wall and provide built-in air return chases. Our modular, load bearing air return wall system is specifically designed and manufactured for cleanrooms. It provides a low wall or raised floor air return concept with load-bearing strength, yet our standard wall panels are light enough to be easily handled by two men. Our cleanroom panels are pre-fabricated at our factory, eliminating both cutting and dust generation during on-site installation. There are no exposed fasteners, screw heads, gaps or caulked joints to mar the appearance and cleanliness of the cleanroom. Quality and cleanliness are built in at the factory. Our cleanroom walls are constructed of welded galvanized C-stud with factory finished wall material. Air return chases are aluminum or metal lined and available in various depths, with overall one piece panel lengths to over 25 feet long. Our wall finishes provide smooth, non-shedding, scratch and stain resistant surfaces. Wall panels are erected side by side and locked together with Tek screws and/or heavy duty cam acting, hook latch fasteners, requiring only ½ turn to securely lock the panels together. Walls can be erected with access to only one side and require no special tools. AAA EXIM. manufactures both load-bearing and non load-bearing, partition wall panels for cleanrooms in all sizes and configurations. Load-bearing wall panels utilize “built-in” air return ducts as part of the metal lined interior of the panels. These wall panels utilize adjustable return air grilles, double pane flush windows, built-in electrical outlets and process piping for gases and liquids, as specified. Non load-bearing wall panels are used with external sheet metal ductwork systems and for internal partition walls.<br><br><b>Load-Bearing Air Return Cleanroom Wall Panels</b><br>Most modular cleanrooms built by Clean Air Technology utilize load-bearing air return wall panels. These panels support the load-bearing top deck that closes and seals the top of the cleanroom and serves as a mechanical and process equipment mezzanine. Each wall panel can be used for air return as part of the cleanroom air return system.<br><br><b>Non Load-Bearing Clean Room Wall Panels</b><br>Non load-bearing wall panels and partition wall panels custom manufactured to order. These are a perfect solution for a quick upgrade to your lab or facility."
    },

    // ------------------------------------------------------------------------
    // Ceiling Panels Page Content
    // ------------------------------------------------------------------------
    "ceiling-panels": {
      title: "Ceiling Panels",
      bannerImage: "images/hero/top-3.png",
      images: ["images/Our products/ceilling-panel.jpg", "images/Our products/ceillling-panel1.jpg"],
      text: "Modular Ceiling panels bear on the walls to complete the sealed cleanroom envelope and support the suspended cleanroom ceiling system directly below. The sealed, modular, load bearing top deck is made of prefabricated structural sections spanning the width of the cleanroom. The metal lined top deck seals the cleanroom and forms an airtight negative pressure return air plenum above the cleanroom ceiling. This forms a protective negative pressure envelope to ensure leak free performance. The top deck can support the air handlers, mechanical equipment, ductwork above the structure and cleanroom ceiling below. Our standard cleanroom deck panels are constructed with welded structural C-stud on 24” centers or less and covered with one of the deck skins mentioned below. Our standard deck is designed for a 35 lb. per square foot rating."
    },

    // ------------------------------------------------------------------------
    // Windows Page Content
    // ------------------------------------------------------------------------
    windows: {
      title: "Windows",
      bannerImage: "images/hero/top-3.png",
      image: "images/Our products/window.jpg",
      text: "Our standard cleanroom window is 1000x1000mm tempered safety glass wrapped in anodized aluminum frames and 100mm radius corners. These are pre-manufactured in our modular wall panels before arriving to your facility. An excellent feature is that the double pane window can be utilized for return air chases as well as an aesthetically appealing look. Custom cleanroom window sizes, colors, and materials are available upon request."
    },

    // ------------------------------------------------------------------------
    // Doors Page Content
    // ------------------------------------------------------------------------
    doors: {
      title: "Doors",
      bannerImage: "images/hero/top-3.png",
      image: "images/Our products/door.jpg",
      text: "Our standard doors are constructed of GI Powder coated Sheets and Frame work Hollow metal, painted steel, stainless steel, automatic or manually operated, overhead rollup or sliding doors are all other options available and can all be easily built in to meet any special requirements. Door hardware can be supplied to your specifications."
    },

    // ------------------------------------------------------------------------
    // Flooring Page Content
    // ------------------------------------------------------------------------
    flooring: {
      title: "Flooring",
      bannerImage: "images/hero/top-3.png",
      image: "images/Our products/flooring.jpg",
      text: "Flooring is very specific based on location and the cleanroom use. Much like our cleanrooms each floor is designed to meet your specific needs. Options for cleanroom flooring include a wide range of different types of flooring from tile to heat welded sheet flooring. Some of the more common floors we install in our cleanrooms include Static Dissipative Tile or SDT, which safeguards against the buildup of static electricity and is used by many electronic manufacturers. Homogeneous & inlaid sheet vinyl flooring is used by many of the Pharmaceutical manufactures for its antibacterial properties. Epoxy flooring is sometimes used for a general purpose floor."
    },

    // ------------------------------------------------------------------------
    // Air Handlers Page Content
    // ------------------------------------------------------------------------
    "air-handlers": {
      title: "Air Handlers",
      bannerImage: "images/hero/top-3.png",
      image: "images/Our products/Air-Handlers.jpg",
      text: "AAA EXIM is adept at designing and fabricating the “right “ heating, cooling, and ventilation system for your cleanroom operation in a wide variety of industries. And getting the specification and design right the first time is very important since HVAC is integrated into a building’s framework, making modifications both time consuming and expensive. Additionally, the design, installation, commissioning, and qualification of cleanroom HVAC systems is one of the top considerations in many industries, particularly for pharmaceutical, biotechnology manufacturing facilities . The AHU will play Vital role cleanroom air management system for compliant system to help maintain each cleanroom’s clean environment by allowing the appropriate volume of clean air to each room at a precise temperature and humidity per your requirements. AHU AAA EXIM manufactures special purpose cleanroom air handlers (AHU’s) and air handling systems for other HVAC applications. We’re capable of supplying a wide array of air handlers that range from simple re-circulating supply air fans to air handler units with DX cooling coils, chilled water coils, electric heat or hot water heat coils, face and bipass dampers, and humidifiers. Our air handlers range in size from 1,000 to 35,000 CFM. Each air handling unit incorporates heavy-duty components to provide dependable continuous operation with minimum noise levels and maintenance. Models are available with a variety of options to meet specific application requirements. Each air handler model offers product features that deliver significant benefits to end-users. The HVAC supporting cleanrooms is a key utility that must be specified correctly to maintain project costs and to comply with GMP requirements. AAA EXIM can assist you in your project, as we have for clients worldwide for many years, making your cleanroom HVAC, the best that it can be."
    },

    // ------------------------------------------------------------------------
    // Clean Air Equipment Page Content
    // ------------------------------------------------------------------------
    "air-equipment": {
      title: "Clean Air Equipment",
      bannerImage: "images/hero/top-3.png",
      text: "We have state of art manufacturing facility for Clean Air Equipment ,majorly used in the laboratory and Pharmaceutical formulation facilities to protect workers, products by contamination.<br><br><b>Laminar Air Flow unit( LAF):</b><br>Pharmaceutical manufacturing/laboratory testing operations are carried out with the safe area of LAF as recommended by GMP standards Fume hoods to control the fumes generated within the hood, and removing them as air flows into the hood and then out via the laboratory exhaust system. Containing vapors, dusts, gases, and fumes generated within the hood, and removing them as air flows into the hood and then out via the laboratory exhaust system. Contributing to laboratory ventilation as air flows through the hood.<br><br><b>Dynamic Pass Box( DPB):</b><br>To avoid the cross contamination between the adjacent rooms of Pharmaceutical manufacturing/laboratory testing rooms.<br><br><b>Sterile Garments Cubicle:</b><br>One of the source of clean room contamination is men movement , so men should wear the sterile garments to avoid the contamination inside the clean rooms, Washed and clean garments can be stored inside the Sterile Garment Stores to ensure the garments in sterile conditions.",
      images: [
        "images/Our products/DBP.jpg",
        "images/Our products/DBP2.jpg",
        "images/Our products/DBP4.jpg",
        "images/Our products/DBP5.png"
      ]
    },

    // ------------------------------------------------------------------------
    // Softwall Clean Rooms Page Content
    // ------------------------------------------------------------------------
    "clean-rooms": {
      title: "Softwall Clean Rooms",
      bannerImage: "images/hero/top-3.png",
      image: "images/Our products/mod3.jpg",
      text: "Our modular softwall cleanrooms are designed to provide clean environments from ISO Standard 14644 Class 3 to Class 8. Softwall cleanrooms are positive air pressure, single air pass, portable modular structures that can be custom manufactured to your specifications. Our standard units consist of painted steel framing that can be fastened to the ground, aluminum gasketed ceiling grid with an interior height of 7’ to 10’. Solid clear vinyl curtains enclose the sides with an access door consisting of vinyl strips that overlap. Clean air is provided through the HEPA filter fan units located in the ceiling (quantity based on size & classification). Lighting is provided by the ceiling grid mounted, sealed cleanroom fixtures. Air passes vertically down through the cleanroom and exits through a space at the bottom perimeter of the curtain walls. Softwall cleanrooms may require air conditioning to be ducted from your building’s HVAC system or separate supplementary air conditioning can be provided. Our softwall cleanrooms are easy to upgrade to a higher cleanliness should that become necessary as your process and needs change. The following are features and options you may want to consider:<br><ul><li>Anti-static/low-outgassing curtains</li><li>PVC plastic panels</li><li>Lightweight solid acrylic panels</li><li>Polycarbonate clear-view panels</li><li>StaInless steel frames</li><li>Suspension from building roof above</li></ul><br>All of the components for softwall cleanrooms are prefabricated and completely modular. They can be installed by our factory-trained personnel or shipped and installed by our customer."
    },

    // ------------------------------------------------------------------------
    // Consulting Services Page Content
    // ------------------------------------------------------------------------
    services: {
      title: "Consulting Services",
      bannerImage: "images/hero/top-3.png",
      text: "Consulting Services of Clean rooms We can provide a complete clean room Design services right from Conceptual stage to commissioning of Project with Plot planning structural, mechanical and electrical disciplines. After gathering relevant data of the project, we inspect the proposed site thoroughly and carry out field measurements, and prepare the Preliminary report of the Project with challenges involved in the project , identifying the scope of work to be carried out by Client , Contractor and other parties. Our detailed services are as below.<br><br>1)Studies of requirements , basic engineering & preparation of Project Reports .<br>2)Pharmaceutical / biotech formulation plants – Solids and Liquid forms / Sterile and non sterile products<br>3)R & D Laboratories .<br>4)Analytical Laboratories.<br>5)H V A C systems – industrial and clean rooms<br>6) Utilities & other Infrastructural facilities for industries .<br>7)Upgradation / remodeling / extension of existing buildings / plants.<br>8) Plant & Machinery auditing / Inspection.<br>9)Aseptic & clean rooms.<br>10) Dry Rooms.<br><br>After awarding the Project we provide following services.<br><ul><li>Conceptual Planning</li><li>Preliminary Design + Project Report and Budget Estimates</li><li>Basic Engineering</li><li>Detailed Planning</li><li>Working Drawings</li><li>Specifications</li><li>Schedule of Quantities and Preparation of Tender Documents</li><li>Detailed Cost Estimates</li><li>Comparative Statement for Tenders-Commercial & Technical</li><li>Recommendations for Awards of contracts</li><li>Contract Agreement</li><li>Verification and approval of Shop Drawings</li><li>Project Management</li><li>Periodic Site Supervision</li><li>Testing and Commissioning Participation</li><li>Assistance with As-Installed Drawings</li><li>Validation documents preparation</li></ul><br><b>IN NUT SHELL WE PROVIDE COST EFFECTIVE & TIME BOUND TOTAL ENGINEERING SOLUTIONS FOR PROJECTS MEDICAL, PHARMACUETICAL, MICROBIAL/CELL CULTUR, AND HEALTH SCIENCES FACILITIES; ASEPTIC FILLING, MEDICAL DEVICES,ELECTRONIS, OPTICS, AEROSPACE, AND MANUFACTURING CLEANROOMS–FROM CONCEPTS TO COMMISSIONING.</b>",
      sections: [
        { title: "Up gradation and Expansion projects", text: "We can upgrade the old facilities to new facilities as per current norms and regulations by analyzing existing system , modifying and retrofitting" },
        { title: "Soft wall Clean room rooms", text: "We provides complete design and consulting in construction of Soft wall clean rooms specially for Electronics assembling facilities." },
        { title: "Dry rooms with Temperature & Humidity Controlled facilities", text: "We specialize in the design, consulting of temperature and humidity controlled dry rooms providing cost effective solutions to Client." },
        { title: "Laboratories where product is hazardous to operators", text: "Design of such clean rooms for hazardous processes where use flammable and potentially explosive materials are used in the process, we can give completely safe systems by our experience and risk free solutions." },
        { title: "Laboratories and Manufacturing facilities for Ayurvedic and Homeopathy Medicines", text: "Design of clean rooms for Ayurvedic and Homeopathy Medicines Need special attention and experience. Specially in Homeopathic manufacturing process spirit is involved , HVAC system plays vital role in this facility to safeguard from Hazardous and fire accidents, we can give completely safe systems by our experience and risk free solutions." },
        { title: "BSL-3/ABSL-3 Facilities.", text: "Design of BSL-3/ABSL-3 Facilities is the most challenging task for any Clean room designers, as failure of the HVAC system can lead to disaster for surrounding environment and, Animals and Human Being. Perfect HAVC system can safeguard from Hazardous situation, proper safety precatautions with Personnel Protection Equipments to be suggested during the handing over of such Facilities to counter the risk of pathogen/Biological Toxins for Operators and environment. In this type of facilities each and every activity should be done according to Standard operating Procedure(SOP) , and only well trained operator can manage the operations of such facilities. We can provide complete risk free solutions for new BSL-3/ABSL-3 Projects, ensuring the safety of Human/animals and Environment." },
        { title: "Electrical Works For HVAC and Clean rooms", text: "We have a team of Electrical Engineers with hands of experience in designing Clean rooms. Our Design team will analyze the complete electrical scope of work provides the value added services." },
        { title: "BMS/BAS Works For HVAC and Clean rooms", text: "Our Expert Engineers having vast experience in designing BAS/BMS system can give complete solutions for HAVC and Clean room projects automation and power saving systems, so that cost of manufacturing can be reduced by adopting latest instruments and software available in the market." },
        { title: "Co-ordination between Contractors.", text: "As we design complete project in house, we co-coordinate all the services in house and issue the drawings for construction so that there will be very few issues at site during the installation. As we do pre-engineering for all the services before issuing the drawings to construction, maximum interference between the services is identified during the preparation of drawing stage, and resolved before issuing the final drawings. During the Construction we arrange regular site meetings with all the agencies involved and interact with them for co-coordinating the interference of services. We provide quick alternative solutions to contractor to proceed with their works so that the time line of the project is respected as per the schedule. Finally we co-ordinate with Testing and Commissioning team to make sure that project is running as per the Design." },
        { title: "Feasibility Studies", text: "AAA EXIM shall provide its customers with a complete feasibility study Reports comprising of: Market Study, Technical Study & Financial Study" },
        { title: "Master Planning", text: "AAA EXIM shall provide a Master Plan, also called a comprehensive plan, providing a long-term vision for the built in environment of the Pharmaceuticals Factory and Laboratory." },
        { title: "Concept Engineering", text: "AAA EXIM shall provide methods for determining what features a Pharmaceutical Plant should have, and what metrics can be used to measure the quality or performance of the entire Plant." },
        { title: "Basic Engineering And Detailed Engineering", text: "Detailed Engineering is the essential bridge between the basic engineering and construction phase of a project and AAA EXIM shall implement the same." },
        { title: "Project Management", text: "Project management in their field of operations consists of the application of knowledge, abilities, tools and techniques to enable them to complete the project and run it in the best possible way and ways and AAA EXIM shall carry out the same." },
        { title: "Commissioning/ Validation", text: "AAA EXIM shall carry out the Commissioning/Validation which includes the following: Generation of User requirement sheets, Design Qualification, FAT ( Factory Acceptance Test) etc" },
        { title: "Regulatory Compliance Support", text: "AAA EXIM shall provide Regulatory Compliance Support which includes Advisory Services vizcGMP (current Good Manufacturing Practice) compliance & Technical Assistance viz Site Master files, all relevant Dossier preparations and compilations etc." },
        { title: "Technical Training", text: "AAA EXIM shall carry out Technical Training which includes comprehensive Production training, training in GMP and their Compliance, GMP Auditor Training for Quality Systems, training in GMP requirements for pharmaceutical facilities, WHO-GMP requirements etc.," },
        { title: "Maintenance Contract", text: "AAA EXIM shall take up comprehensive maintenance contract on a yearly basis." },
        { title: "Operational Contract", text: "AAA EXIM shall take up Operational contract on yearly basis. Effectively AAA EXIM will operate the complete plant for commercial purposes for its client for various contracted periods." }
      ]
    },

    // ------------------------------------------------------------------------
    // Gallery Page Content
    // ------------------------------------------------------------------------
    "recent-launch": {
      title: "Gallery",
      bannerImage: "images/hero/top-3.png",
      images: [
        { thumb: "images/Gallery/slider3-1024x573-800x480.png", full: "images/Gallery/slider3-1024x573-800x480.png" },
        { thumb: "images/Gallery/slider4-1024x469-800x480.png", full: "images/Gallery/slider4-1024x469-800x480.png" },
        { thumb: "images/Gallery/slider5-1024x573-800x480.png", full: "images/Gallery/slider5-1024x573-800x480.png" },
        { thumb: "images/Gallery/slider6-1024x574-800x480.png", full: "images/Gallery/slider6-1024x574-800x480.png" },
        { thumb: "images/Gallery/slider7-1024x576-800x480.png", full: "images/Gallery/slider7-1024x576-800x480.png" },
        { thumb: "images/Gallery/slider8-1024x573-800x480.png", full: "images/Gallery/slider8-1024x573-800x480.png" },
        { thumb: "images/Gallery/slider9-1024x575-800x480.png", full: "images/Gallery/slider9-1024x575-800x480.png" },
        { thumb: "images/Gallery/slider10-1024x575-800x480.png", full: "images/Gallery/slider10-1024x575-800x480.png" },
        { thumb: "images/Gallery/slider11-1024x573-800x480.png", full: "images/Gallery/slider11-1024x573-800x480.png" },
        { thumb: "images/Gallery/slider12-1024x576-800x480.png", full: "images/Gallery/slider12-1024x576-800x480.png" },
        { thumb: "images/Gallery/slider18-1024x574-800x480.png", full: "images/Gallery/slider18-1024x574-800x480.png" },
        { thumb: "images/Gallery/slider17-1024x576-800x480.png", full: "images/Gallery/slider17-1024x576-800x480.png" },
        { thumb: "images/Gallery/slider16-1024x574-800x480.png", full: "images/Gallery/slider16-1024x574-800x480.png" },
        { thumb: "images/Gallery/slider15-1024x574-800x480.png", full: "images/Gallery/slider15-1024x574-800x480.png" },
        { thumb: "images/Gallery/slider14-1024x575-800x480.png", full: "images/Gallery/slider14-1024x575-800x480.png" },
        { thumb: "images/Gallery/slider13-1024x577-800x480.png", full: "images/Gallery/slider13-1024x577-800x480.png" },
        { thumb: "images/Gallery/room-800x480.png", full: "images/Gallery/room-800x480.png" },
        { thumb: "images/Gallery/mod3-800x480.jpg", full: "images/Gallery/mod3-800x480.jpg" },
        { thumb: "images/Gallery/air-800x480.png", full: "images/Gallery/air-800x480.png" },
        { thumb: "images/Gallery/DBP4-800x480.jpg", full: "images/Gallery/DBP4-800x480.jpg" },
        { thumb: "images/Gallery/DBP3-800x480.jpg", full: "images/Gallery/DBP3-800x480.jpg" },
        { thumb: "images/Gallery/DBP2-1024x768-800x480.jpg", full: "images/Gallery/DBP2-1024x768-800x480.jpg" },
        { thumb: "images/Gallery/DBP-800x480.jpg", full: "images/Gallery/DBP-800x480.jpg" },
        { thumb: "images/Gallery/Air-Handlers-800x480.jpg", full: "images/Gallery/Air-Handlers-800x480.jpg" },
        { thumb: "images/Gallery/flooring-1024x768-800x480.jpg", full: "images/Gallery/flooring-1024x768-800x480.jpg" },
        { thumb: "images/Gallery/door-800x480.jpg", full: "images/Gallery/door-800x480.jpg" },
        { thumb: "images/Gallery/window-1024x768-800x480.jpg", full: "images/Gallery/window-1024x768-800x480.jpg" },
        { thumb: "images/Gallery/ceillling-panel1-800x480.jpg", full: "images/Gallery/ceillling-panel1-800x480.jpg" },
        { thumb: "images/Gallery/ceilling-panel-800x480.jpg", full: "images/Gallery/ceilling-panel-800x480.jpg" },
        { thumb: "images/Gallery/wall-penel-800x480.jpg", full: "images/Gallery/wall-penel-800x480.jpg" }
      ]
    },

    // ------------------------------------------------------------------------
    // Get In Touch Page Content
    // ------------------------------------------------------------------------
    "get-in-touch": {
      title: "Get In Touch",
      bannerImage: "images/hero/top-3.png",
      contactPerson: "MR. SANTOSH KUMAR",
      mobile: "+91 9010815438",
      officePhone: "+91 9010815438",
      email: "santoshkumar@aaaaeximglobal.com",
      website: "www.aaaaeximglobal.com",
      addresses: [
        { type: "REGISTERED OFFICE", address: "AAA EXIM, 1617, 2nd Floor, Old MIG, BHEL, Lingamally, Hyderabad-502032. India" },
        { type: "Branch Office-1", address: "Plot No.16, Maahadev Colony, Shiva Nagar-North, Bidar-585418, Karnataka" },
        { type: "Branch Office-2", address: "#147-3, 3rd Floor, Laxminivasa, Sanjaynagar, Bangalore-560094, Karnataka" },
        { type: "Branch Office-3", address: "910/0, Opp. Apparel Park, Doddaballapura, Bangalore Rural-561203, Karnataka" },
        { type: "Branch Office-4", address: "10069, ARASAT ALHENADIA, BAGHDAD-10069, IRAQ" },
        { type: "Branch Office-5", address: "AMURAJ PHARMACEUTICALS & GENERAL TRADING- FZCO, DUBAI" }
      ]
    }
  }
};

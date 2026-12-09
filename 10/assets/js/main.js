(function(){
  "use strict";
  var doc=document,root=doc.documentElement;
  var $=function(s,c){return (c||doc).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||doc).querySelectorAll(s))};
  /* Georgian Mkhedruli -> Mtavruli (capital letters) for .caps elements */
  function toMtavruli(str){
    var out="";
    for(var i=0;i<str.length;i++){
      var c=str.charCodeAt(i);
      if((c>=0x10D0&&c<=0x10FA)||(c>=0x10FD&&c<=0x10FF)){out+=String.fromCharCode(c+0xBC0)}else{out+=str[i]}
    }
    return out;
  }
  function capsify(el){
    var walker=doc.createTreeWalker(el,NodeFilter.SHOW_TEXT,null,false),n;
    while((n=walker.nextNode())){n.nodeValue=toMtavruli(n.nodeValue)}
  }
  /* i18n */
  var dict={
    ka:{cat_service:"მომსახურება",cat_project:"პროექტი",cat_gallery:"გალერეა",cat_contact:"კონტაქტი",sp_results:"შედეგები",sp_popular:"პოპულარული ძიება",sp_empty:"ვერაფერი მოიძებნა"},
    en:{
      pj_mng_title:"Mingachevir Transformer Transportation Project",pj_mng_p1:"The project involved transporting two identical oversized and heavy transformers from the BOS SHELF port to Mingachevir.",pj_mng_p2:"A 4.50 m wide trailer was specially assembled for the project, with the hydraulic axles widened (1.5 File).",pj_mng_s1:"Number of transformers: 2 units.",pj_mng_s2:"Weight of each transformer: 241.23 tonnes.",pj_mng_s3:"Dimensions of each transformer: 10.90 × 5.50 × 5.00 m.",pj_mng_s4:"Total weight of the transformers: 482.46 tonnes.",pj_mng_w4:"Computer modelling of passing critical bends (2D/3D simulations);",pj_mng_w5:"Adaptation of road infrastructure;",pj_mng_w7:"Mobilisation and demobilisation of specialised equipment;",pj_mng_w8:"Lashing and securing of cargo;",pj_mng_w9:"Protection, escort and transport of oversized cargo;",pj_socar_title:"SOCAR HAOR Modernization and Reconstruction Project",pj_socar_p1:"The SOCAR HAOR modernization and reconstruction project was one of the most significant in the region's oil industry. Our team was responsible for receiving and handling two vessels and transporting three different refinery units to Baku.",pj_socar_s1:"Unit I: 206 tonnes, 23.7 × 6.0 × 5.9 m.",pj_socar_s2:"Unit II: 186 tonnes, 47 × 6.1 × 6.2 m.",pj_socar_s3:"Unit III: 135 tonnes, 33.3 × 3.8 × 4.1 m.",pj_socar_s4:"Total weight of the units: 527 tonnes.",pj_socar_w2:"Risk assessment and development of preventive measures;",pj_tsk_title:"Tskaltubo 500 Transformer Transportation and Installation Project",pj_tsk_p1:"The project involved the transport and temporary storage of seven transformers and their components, and installation work at the destination.",pj_tsk_s1:"Number of transformers: 7 units.",pj_tsk_s2:"4 transformers, each weighing 136.00 tonnes.",pj_tsk_s3:"3 transformers, each weighing 90.00 tonnes.",pj_tsk_s4:"Total weight of the transformers: 814.00 tonnes.",pj_tsk_w3:"Risk assessment and corrective measures;",pj_tsk_w5:"Planning of rigging and installation work;",pj_tsk_w6:"Preparation of method statements and safety documentation;",pj_tsk_w7:"Receiving the cargo at the port of Poti;",pj_tsk_w8:"Temporary storage of the cargo at the Gianti Logistics terminal in Poti;",pj_tsk_w9:"Protection, escort and transport of the cargo to Tskaltubo;",pj_tsk_w10:"Placing the transformers on their foundations using hydraulic jacks, skidding and load-turning equipment;",pj_w_route:"Transport route survey and planning;",pj_w_risk:"Risk assessment and appropriate measures;",pj_w_equip:"Selection of specialised transport equipment and preparation of engineering drawings;",pj_w_permit:"Preparation of transport permits;",pj_w_safety:"Ensuring safety at every stage of the project.",pj_h_scale:"Project scope:",pj_h_works:"Engineering and logistics work carried out:",pj_from:"Country of origin",pj_to:"Destination country",pj_turkey:"Turkey",pj_georgia:"Georgia",pj_azer:"Azerbaijan",pj_list_title:"Our Projects",pj_more:"Read more",
      pg_wh_area_12:"12,000 m²",pg_wh_area_6:"6,300 m²",
      pg_whf_title:"Non-bonded Warehouse",pg_whb_title:"Bonded Warehouse",pg_wh_p1:"The advantages of Class A warehouses are modern equipment, well-organised storage space, safe storage of goods, fast loading and unloading, and accurate inventory records.",pg_whf_p2:"The Gianti Logistics Class A non-bonded warehouse is located in Tbilisi, near the free industrial zone (GEZ).",pg_whb_p2:"The Gianti Logistics Class A bonded warehouse is located in Tbilisi, near the free industrial zone (GEZ).",pg_wh_area:"Warehouse area",pg_wh_cap:"Capacity",pg_wh_height:"Height",pg_wh_temp:"Temperature",pg_wh_pallets_12:"12,000 euro pallets",pg_wh_pallets_24:"24,000 euro pallets",pg_wh_h:"10.5 m",pg_wh_wms:"A WMS system is used for inventory records and management.",pg_wh_s1:"Receiving and storing goods;",pg_wh_s2:"Sorting goods;",pg_wh_s3:"Weighing goods;",pg_wh_s4:"Packing goods;",pg_wh_s5:"Excise stamping of goods.",pg_location:"Location",
      pg_term_title:"Gianti Logistics Terminal",pg_term_p1:"Gianti Logistics owns its own customs terminal in Poti, designed for handling both standard and oversized cargo.",pg_term_p2:"Our own infrastructure allows us to receive, store and transship cargo between different modes of transport in one place.",pg_term_p3:"In addition to standard cargo, the Poti terminal has experience handling oil and gas pipes. The terminal's technical capabilities include handling pipes of the type produced by Tenaris.",pg_term_p4:"The terminal served the international Turkmenistan–Afghanistan–Pakistan–India (TAPI) gas pipeline project, which involved transporting 111,000 tonnes of cargo and 12,600 steel pipes.",pg_term_h_infra:"Terminal infrastructure",pg_term_infra_p:"The Gianti Logistics customs terminal covers 22,280 m². Its infrastructure includes:",pg_term_i1:"a railway siding;",pg_term_i2:"certified lifting equipment;",pg_term_i3:"a crane extension boom;",pg_term_i4:"specialised cargo and handling equipment;",pg_term_i5:"a power supply system for temperature-controlled containers;",pg_term_i6:"truck parking;",pg_term_i7:"security and video surveillance systems.",pg_term_s1:"Loading and unloading of general, heavy and oversized cargo;",pg_term_s2:"Handling of oil and gas pipes;",pg_term_s3:"Railway siding services;",pg_term_s4:"Transshipment of cargo between rail wagons, trucks and containers;",pg_term_s5:"Lashing and securing of cargo;",pg_term_s6:"Cargo packing;",pg_term_s7:"Storage of general and heavy cargo and containers;",pg_term_s8:"Maintaining temperature conditions.",
      pg_brok_title:"Customs Brokerage Services",pg_brok_p1:"Gianti Logistics provides customs brokerage services for import, export, transit and re-export.",pg_brok_p2:"Our experienced customs team prepares and checks documentation and organises customs procedures. Before the cargo arrives, we check the required documents, identify possible gaps and help the client correct them.",pg_brok_p3:"Our team coordinates communication with customs authorities and all documentation work, which reduces the risk of errors and delays during cargo clearance.",pg_brok_l1:"Organisation of import and export customs clearance;",pg_brok_l2:"Preparation of customs declarations;",pg_brok_l3:"Handling of transit and re-export formalities;",pg_brok_l4:"Preliminary checking and preparation of documentation;",pg_brok_l5:"Help with determining and verifying HS codes of goods;",pg_brok_l6:"Preparation of documentation for required permits and coordination of procedures;",pg_brok_l7:"Consulting on customs matters;",pg_brok_l8:"Communication with customs authorities and representation of the client.",
      pg_cons_p1:"One of the main advantages of Gianti Logistics is its own engineering team.",pg_cons_p2:"When planning project shipments, our engineers study the dimensions and technical characteristics of the cargo. They also assess the transport route and the loading and unloading conditions, and determine what is needed to transport the cargo safely.",pg_cons_p3:"We explain to the client in advance how the cargo will be transported.",pg_cons_h:"To do this:",pg_cons_l1:"we choose a suitable route;",pg_cons_l2:"we choose the right transport equipment;",pg_cons_l3:"we assess the risks expected during the shipment and plan ways to reduce them.",pg_route_p1:"Before transporting oversized and heavy cargo, the Gianti Logistics engineering team studies the entire route, including the access roads to the cargo's final destination.",pg_route_p2:"We check the road width, bends, bridge load capacity and height restrictions. We identify possible obstacles in advance and the ways to remove them.",pg_route_p3:"Where needed, we plan temporary changes to the road and take part in the related works.",pg_route_p4:"We provide the client with an illustrated report on the condition of the route, existing obstacles and the changes required.",pg_test_p1:"We carry out test runs before especially complex shipments, when the dimensions of the cargo or the features of the road make it necessary to check the route in real conditions.",pg_test_p2:"For example, before transporting wind turbine components, we ran a mock-up of the cargo along the route. This let us check on site how the transport convoy would pass sharp bends, narrow roads and other obstacles.",pg_test_p3:"The main advantage of a test run is checking the route in real conditions. Unlike computer modelling, we check the convoy's ability to manoeuvre on the road itself and identify the obstacles that must be removed before the real cargo is moved.",pg_test_p4:"Our engineering team and experienced drivers take part in the test run. From the results we determine what changes are needed to carry out the real shipment safely.",pg_model_p1:"When planning oversized and heavy cargo shipments, the Gianti Logistics engineering team uses computer 2D/3D modelling.",pg_model_p2:"Using specialised software, we create in advance a model of the loaded vehicle's movement, taking into account the dimensions of the cargo and the vehicle.",pg_model_p3:"On the computer we check whether the vehicle will get through sharp bends, narrow roads and height-restricted sections. We also determine where temporary changes to the road are needed.",pg_model_p4:"With computer modelling we check the route digitally, while in a test run we test it on the real road.",
      pg_heavy_p1:"Gianti Logistics has more than 21 years of experience in transporting oversized and heavy cargo.",pg_heavy_p2:"In renewable energy, the company transports wind turbine components using specialised equipment, including Blade Carriers, Tower Adapters and Blade Lifters.",pg_heavy_p3:"Shipments of this complexity include route surveys, modelling of movement along the road and through bends, assessment of obstacles on the road and 2D/3D simulations.",pg_heavy_p4:"The company's completed shipments include heavy cargo of up to 200 tonnes, as well as oversized structures of great length and height.",pg_h_why:"Why clients choose Gianti Logistics:",pg_why1:"Experience and reliability. More than 21 years in business and experience in carrying out complex, large-scale shipments.",pg_why2:"Own resources. The company is not just a reseller of services. It takes part in the shipments directly with its own specialised equipment.",pg_why3:"International partner network. Experience working with partners operating in different countries.",pg_why4:"We were the first in Georgia to introduce oversized and heavy cargo transport with our own specialised equipment, replacing foreign equipment.",pg_hv1:"Engineering and technical surveys;",pg_hv2:"Detailed route study and road surveys;",pg_hv3:"Preparation of loading plans, technical drawings and engineering calculations;",pg_hv4:"2D/3D modelling of movement along the road and through bends;",pg_hv5:"Obtaining the special permits required for oversized and heavy cargo;",pg_hv6:"Organisation of road, rail and multimodal shipments;",pg_hv7:"Transport on our own specialised trailers;",pg_hv8:"Organisation of cargo escort.",pg_jack_p1:"The Gianti Logistics project team has many years of experience in transshipping and moving heavy cargo and placing it on foundations.",pg_jack_p2:"For this work the company uses its own hydraulic jacks and skidding system, which make it possible to move heavy cargo and place it on foundations with millimetre precision.",
      pg_road_intro:"Gianti Logistics uses its own fleet to carry full (FTL) and groupage (LTL) international shipments for both import and export, as well as local deliveries from terminals to the final destination, door to door.",pg_sea_intro:"Gianti Logistics carries out sea freight for both import and export. The company owns its own customs terminal in Poti and plans and coordinates the whole shipment, from the port of loading to the final destination.",pg_rail_intro:"Gianti Logistics carries out international rail freight by wagon and container. Drawing on many years of experience, for every shipment we take into account the features and technical characteristics of each country's rail network, the nature of the cargo and the requirements of the route.",pg_air_intro:"Gianti Logistics carries out international air freight to destinations around the world. Air transport is especially suited to urgent and time-critical deliveries, as it greatly reduces transit time over long distances.",pg_h_dirs:"Shipping destinations:",pg_h_vehicles:"Vehicles:",pg_h_cargo:"Types of cargo:",pg_h_services:"Our services:",pg_h_types:"Types of shipments:",pg_h_dirs2:"Destinations:",pg_china:"China;",pg_europe:"European countries;",pg_ca_full:"Central Asia: Kazakhstan, Uzbekistan, Turkmenistan, Tajikistan, Kyrgyzstan;",pg_cauc:"Caucasus region: Georgia, Azerbaijan, Armenia;",pg_domestic:"Domestic transport across Georgia (by container trucks).",pg_tent:"Curtainsider trucks;",pg_reefer:"Temperature-controlled trucks;",pg_cont:"Container trucks.",pg_c_general:"General and commercial cargo;",pg_c_ind:"Industrial products;",pg_c_build:"Construction materials;",pg_c_equip:"Machinery and equipment;",pg_c_food:"Food and temperature-controlled products;",pg_c_adr:"Dangerous (ADR) goods (some types of cargo are subject to verification).",pg_s1:"Loading, unloading and securing;",pg_s2:"Container stripping and transshipment;",pg_s3:"Gianti Logistics customs terminal services in Poti;",pg_s4:"Cargo storage in Gianti Logistics warehouses in Tbilisi;",pg_s5:"Customs brokerage;",pg_s6:"Door-to-door transport;",pg_s7:"Shipment monitoring.",pg_t_general:"General cargo shipments;",pg_t_temp:"Shipments of temperature-sensitive cargo;",pg_t_bulk:"Bulk cargo shipments;",pg_t_heavy:"Heavy and oversized cargo shipments.",pg_t_cont:"Container shipments;",pg_t_bulk2:"Bulk cargo shipments.",pg_ca:"Central Asia;",pg_az:"Azerbaijan;",pg_am:"Armenia.",
      sm_history:"History",sm_fleet:"Own Fleet",sm_consult:"Consulting",sm_route:"Route Survey",sm_test:"Test Runs",sm_model:"Computer 2D/3D Modeling",nav_brokerage:"Customs Brokerage",all_videos:"All videos",
      cat_service:"Service",cat_project:"Project",cat_gallery:"Gallery",cat_contact:"Contact",sp_results:"Results",sp_popular:"Popular searches",sp_empty:"Nothing found for",
      search:"Search services or projects",nav_home:"Home",nav_about:"About Us",nav_standard:"Standard Shipping",nav_oversized:"Oversized Cargo",nav_engineering:"Engineering Services",nav_terminal:"Terminal & Warehouses",nav_projects:"Our Projects",nav_contact:"Contact",
      sm_profile:"Company Profile",sm_mission:"Mission",sm_hsse:"Safety & HSSE Policy",sm_iso:"ISO 9001:2015 Certificate",sm_gallery:"Gallery",sm_road:"Road Freight",sm_sea:"Sea Freight",sm_rail:"Rail Freight",sm_air:"Air Freight",sm_heavy:"Oversized & Heavy Cargo",sm_jacking:"Hydraulic Jacking & Skidding Services",sm_engineering:"Engineering Services",sm_terminal:"Gianti Logistics Terminal",sm_wh_free:"Non-bonded Warehouse at Tbilisi GEZ",sm_wh_bonded:"Bonded Warehouse at Tbilisi GEZ",
      news:"News",more:"Learn more",
      s_project:"Project Cargo",s_road:"Road Freight",s_sea:"Sea Freight",s_rail:"Rail Freight",s_air:"Air Freight",s_terminal:"Customs Terminal",s_brokerage:"Customs Brokerage",s_warehouses:"Bonded & Non-bonded Warehouses",
      p1:"Mingachevir Project",p2:"SOCAR HAOR Modernization and Reconstruction Project",p3:"Tskaltubo 500",p4:"Khevi - Ubisa Road",p5:"Timber Project",p6:"Vessel Project",
      photo:"Photo Gallery",video:"Video Gallery",next:"Next",
      contact_us:"Contact Us",address:"Gianti Palace, opposite El. Amashukeli St. 17, Tbilisi, 0160",hours:"Mon - Fri · 09:00 - 18:00",standard_mail:"Standard shipping",project_mail:"Project cargo",
      branches:"Branches",branch_uz:"Uzbekistan, Tashkent, Mirabad district, Afrosiyob street 4B",branch_kz:"Republic of Kazakhstan, Almaty, Seifullin Avenue 404/67, office 304",
      partners:"Our Partner International Alliances",rights:"All rights reserved.",created_by:"Created by"
    },
    ru:{
      pj_mng_title:"Проект транспортировки трансформаторов в Мингечевир",pj_mng_p1:"Проект включал транспортировку двух одинаковых негабаритных и тяжеловесных трансформаторов из порта BOS SHELF в Мингечевир.",pj_mng_p2:"Для проекта был специально собран прицеп шириной 4,50 м с расширением гидравлических осей (1.5 File).",pj_mng_s1:"Количество трансформаторов: 2 единицы.",pj_mng_s2:"Вес каждого трансформатора: 241,23 тонны.",pj_mng_s3:"Габариты каждого трансформатора: 10,90 × 5,50 × 5,00 м.",pj_mng_s4:"Общий вес трансформаторов: 482,46 тонны.",pj_mng_w4:"Компьютерное моделирование прохождения критических поворотов (2D/3D-симуляции);",pj_mng_w5:"Адаптация дорожной инфраструктуры;",pj_mng_w7:"Мобилизация и демобилизация специализированной техники;",pj_mng_w8:"Увязка и крепление груза;",pj_mng_w9:"Охрана, сопровождение и транспортировка негабаритного груза;",pj_socar_title:"Проект модернизации и реконструкции SOCAR HAOR",pj_socar_p1:"Проект модернизации и реконструкции SOCAR HAOR стал одним из важнейших в нефтяной отрасли региона. Наша команда отвечала за приём и обработку двух судов и транспортировку трёх различных установок нефтеперерабатывающего завода в Баку.",pj_socar_s1:"Установка I: 206 тонн, 23,7 × 6,0 × 5,9 м.",pj_socar_s2:"Установка II: 186 тонн, 47 × 6,1 × 6,2 м.",pj_socar_s3:"Установка III: 135 тонн, 33,3 × 3,8 × 4,1 м.",pj_socar_s4:"Общий вес установок: 527 тонн.",pj_socar_w2:"Оценка рисков и разработка превентивных мер;",pj_tsk_title:"Проект транспортировки и монтажа трансформаторов Цхалтубо 500",pj_tsk_p1:"Проект включал транспортировку и временное хранение семи трансформаторов и их комплектующих, а также монтажные работы на месте назначения.",pj_tsk_s1:"Количество трансформаторов: 7 единиц.",pj_tsk_s2:"4 трансформатора, вес каждого: 136,00 тонны.",pj_tsk_s3:"3 трансформатора, вес каждого: 90,00 тонны.",pj_tsk_s4:"Общий вес трансформаторов: 814,00 тонны.",pj_tsk_w3:"Оценка рисков и принятие корректирующих мер;",pj_tsk_w5:"Планирование такелажных и монтажных работ;",pj_tsk_w6:"Подготовка методологии выполнения работ и документации по безопасности;",pj_tsk_w7:"Приём груза в порту Поти;",pj_tsk_w8:"Временное хранение груза на терминале Gianti Logistics в Поти;",pj_tsk_w9:"Охрана, сопровождение и транспортировка груза до Цхалтубо;",pj_tsk_w10:"Установка трансформаторов на фундамент с помощью гидравлических домкратов, систем скольжения и поворотных устройств;",pj_w_route:"Исследование и планирование транспортного маршрута;",pj_w_risk:"Оценка рисков и принятие соответствующих мер;",pj_w_equip:"Подбор специализированной транспортной техники и подготовка инженерных чертежей;",pj_w_permit:"Подготовка разрешений на перевозку;",pj_w_safety:"Обеспечение безопасности на всех этапах проекта.",pj_h_scale:"Масштабы проекта:",pj_h_works:"Выполненные инженерные и логистические работы:",pj_from:"Страна отправления",pj_to:"Страна назначения",pj_turkey:"Турция",pj_georgia:"Грузия",pj_azer:"Азербайджан",pj_list_title:"Наши проекты",pj_more:"Подробнее",
      pg_wh_area_12:"12 000 м²",pg_wh_area_6:"6 300 м²",
      pg_whf_title:"Нетаможенный склад",pg_whb_title:"Таможенный склад",pg_wh_p1:"Преимущества складов класса A: современное оборудование, организованное складское пространство, безопасное хранение грузов, быстрая погрузка-разгрузка и точный учёт запасов.",pg_whf_p2:"Нетаможенный склад класса A «Гианти Логистикс» расположен в Тбилиси, рядом со свободной индустриальной зоной (GEZ).",pg_whb_p2:"Таможенный склад класса A «Гианти Логистикс» расположен в Тбилиси, рядом со свободной индустриальной зоной (GEZ).",pg_wh_area:"Площадь склада",pg_wh_cap:"Вместимость",pg_wh_height:"Высота",pg_wh_temp:"Температурный режим",pg_wh_pallets_12:"12 000 европаллет",pg_wh_pallets_24:"24 000 европаллет",pg_wh_h:"10,5 м",pg_wh_wms:"Для учёта и управления запасами используется система WMS.",pg_wh_s1:"Приём и складирование грузов;",pg_wh_s2:"Сортировка грузов;",pg_wh_s3:"Взвешивание грузов;",pg_wh_s4:"Упаковка грузов;",pg_wh_s5:"Акцизная маркировка грузов.",pg_location:"Расположение",
      pg_term_title:"Терминал Gianti Logistics",pg_term_p1:"«Гианти Логистикс» владеет собственным таможенным терминалом в Поти, предназначенным для обработки как стандартных, так и негабаритных грузов.",pg_term_p2:"Собственная инфраструктура позволяет нам на одной территории принимать, складировать и перегружать грузы между различными видами транспорта.",pg_term_p3:"Помимо стандартных грузов, терминал в Поти имеет опыт обработки нефтяных и газовых труб. Технические возможности терминала включают обработку труб такого типа, какие производит Tenaris.",pg_term_p4:"Терминал обслуживал международный проект газопровода Туркменистан–Афганистан–Пакистан–Индия (TAPI), включавший транспортировку 111 000 тонн груза и 12 600 стальных труб.",pg_term_h_infra:"Инфраструктура терминала",pg_term_infra_p:"Площадь таможенного терминала Gianti Logistics - 22 280 м². Его инфраструктура включает:",pg_term_i1:"железнодорожный тупик;",pg_term_i2:"сертифицированную подъёмную технику;",pg_term_i3:"консоль крана (Extension Boom);",pg_term_i4:"специализированную грузовую и перегрузочную технику;",pg_term_i5:"систему электропитания для контейнеров, требующих температурного режима;",pg_term_i6:"стоянку для грузовых автомобилей;",pg_term_i7:"системы охраны и видеонаблюдения.",pg_term_s1:"Погрузка и разгрузка генеральных, тяжёлых и негабаритных грузов;",pg_term_s2:"Обработка нефтяных и газовых труб;",pg_term_s3:"Обслуживание железнодорожного тупика;",pg_term_s4:"Перегрузка грузов между железнодорожными вагонами, грузовыми автомобилями и контейнерами;",pg_term_s5:"Увязка и крепление грузов;",pg_term_s6:"Упаковка грузов;",pg_term_s7:"Складирование генеральных, тяжеловесных грузов и контейнеров;",pg_term_s8:"Поддержание температурного режима.",
      pg_brok_title:"Таможенно-брокерские услуги",pg_brok_p1:"«Гианти Логистикс» оказывает таможенно-брокерские услуги по импорту, экспорту, транзиту и реэкспорту.",pg_brok_p2:"Наша опытная таможенная команда обеспечивает подготовку и проверку документации и организацию таможенных процедур. До прибытия груза мы проверяем необходимые документы, выявляем возможные недочёты и помогаем заказчику их исправить.",pg_brok_p3:"Наша команда координирует общение с таможенными органами и работу с документацией, что снижает риск ошибок и задержек при оформлении груза.",pg_brok_l1:"Организация таможенного оформления импорта и экспорта;",pg_brok_l2:"Подготовка таможенных деклараций;",pg_brok_l3:"Выполнение транзитных и реэкспортных формальностей;",pg_brok_l4:"Предварительная проверка и подготовка документации;",pg_brok_l5:"Помощь в определении и проверке кодов ТН ВЭД (HS) товаров;",pg_brok_l6:"Подготовка документации для необходимых разрешений и координация процедур;",pg_brok_l7:"Консультации по таможенным вопросам;",pg_brok_l8:"Взаимодействие с таможенными органами и представительство заказчика.",
      pg_cons_p1:"Одно из главных преимуществ «Гианти Логистикс» - собственная инженерная команда.",pg_cons_p2:"При планировании проектных перевозок наши инженеры изучают габариты и технические характеристики груза. Они также оценивают транспортный маршрут, условия погрузки и разгрузки и определяют, что необходимо для безопасной транспортировки груза.",pg_cons_p3:"Мы заранее рассказываем заказчику, как будет осуществлена перевозка груза.",pg_cons_h:"Для этого:",pg_cons_l1:"выбираем подходящий маршрут;",pg_cons_l2:"выбираем соответствующую транспортную технику;",pg_cons_l3:"оцениваем риски, ожидаемые при перевозке, и планируем способы их снижения.",pg_route_p1:"Перед перевозкой негабаритных и тяжеловесных грузов инженерная команда «Гианти Логистикс» изучает весь маршрут, включая подъездные пути к конечному пункту назначения груза.",pg_route_p2:"Мы проверяем ширину дороги, повороты, грузоподъёмность мостов и ограничения по высоте. Заранее определяем возможные препятствия и способы их устранения.",pg_route_p3:"При необходимости планируем временные изменения дороги и участвуем в соответствующих работах.",pg_route_p4:"Мы предоставляем заказчику иллюстрированный отчёт о состоянии маршрута, существующих препятствиях и необходимых изменениях.",pg_test_p1:"Мы проводим тестовые проезды перед особо сложными перевозками, когда из-за габаритов груза или особенностей дороги необходимо проверить маршрут в реальных условиях.",pg_test_p2:"Например, перед транспортировкой компонентов ветряной турбины мы провели по маршруту макет груза. Так мы прямо на месте проверили, как транспортный состав пройдёт сложные повороты, узкие дороги и другие препятствия.",pg_test_p3:"Главное преимущество тестового проезда - проверка маршрута в реальных условиях. В отличие от компьютерного моделирования, мы прямо на дороге проверяем манёвренность транспортного состава и выявляем препятствия, которые нужно устранить до перевозки реального груза.",pg_test_p4:"В тестовом проезде участвуют наша инженерная команда и опытные водители. По полученным результатам мы определяем, какие изменения необходимы для безопасного выполнения реальной перевозки.",pg_model_p1:"При планировании перевозок негабаритных и тяжеловесных грузов инженерная команда «Гианти Логистикс» использует компьютерное 2D/3D-моделирование.",pg_model_p2:"С помощью специальных программ мы заранее создаём модель движения гружёного автомобиля с учётом размеров груза и транспортного средства.",pg_model_p3:"На компьютере мы проверяем, пройдёт ли автомобиль сложные повороты, узкие дороги и участки с ограничением по высоте. Также определяем, где необходимы временные изменения дороги.",pg_model_p4:"При компьютерном моделировании мы проверяем маршрут в цифровом виде, а при тестовом проезде - на реальной дороге.",
      pg_heavy_p1:"«Гианти Логистикс» имеет более чем 21-летний опыт перевозки негабаритных и тяжеловесных грузов.",pg_heavy_p2:"В сфере возобновляемой энергетики компания перевозит компоненты ветряных турбин с использованием специализированной техники, в том числе Blade Carrier, Tower Adapter и Blade Lifter.",pg_heavy_p3:"Перевозки такой сложности включают исследование маршрута, моделирование движения по дороге и на поворотах, оценку препятствий на дороге и 2D/3D-симуляции.",pg_heavy_p4:"Среди выполненных компанией перевозок - тяжеловесные грузы до 200 тонн, а также негабаритные конструкции большой длины и высоты.",pg_h_why:"Почему выбирают «Гианти Логистикс»:",pg_why1:"Опыт и надёжность. Более 21 года работы и опыт выполнения сложных, масштабных перевозок.",pg_why2:"Собственные ресурсы. Компания не просто перепродаёт услуги. Она непосредственно участвует в перевозках на собственной специализированной технике.",pg_why3:"Международная партнёрская сеть. Опыт сотрудничества с партнёрами, работающими в разных странах.",pg_why4:"Мы первыми в Грузии внедрили перевозку негабаритных и тяжеловесных грузов собственной специализированной техникой, заменившей иностранную.",pg_hv1:"Проведение инженерно-технических исследований;",pg_hv2:"Детальное изучение маршрута и проведение дорожных исследований;",pg_hv3:"Подготовка схем погрузки, технических чертежей и инженерных расчётов;",pg_hv4:"2D/3D-моделирование движения по дороге и на поворотах;",pg_hv5:"Получение специальных разрешений, необходимых для перевозки негабаритных и тяжеловесных грузов;",pg_hv6:"Организация автомобильных, железнодорожных и мультимодальных перевозок;",pg_hv7:"Перевозка на собственных специализированных прицепах;",pg_hv8:"Организация сопровождения груза.",pg_jack_p1:"Проектная команда «Гианти Логистикс» имеет многолетний опыт перегрузки, перемещения тяжеловесных грузов и их установки на фундамент.",pg_jack_p2:"Для этих работ компания использует собственные гидравлические домкраты и систему скольжения, которые позволяют перемещать тяжёлые грузы и устанавливать их на фундамент с миллиметровой точностью.",
      pg_road_intro:"«Гианти Логистикс» собственным автопарком выполняет международные перевозки полных (FTL) и сборных (LTL) грузов как в направлении импорта, так и экспорта, а также местные перевозки от терминалов до места назначения, от двери до двери.",pg_sea_intro:"«Гианти Логистикс» выполняет морские перевозки в направлении импорта и экспорта. Компания владеет собственным таможенным терминалом в Поти, планирует и координирует весь процесс перевозки от порта погрузки до конечного пункта назначения.",pg_rail_intro:"«Гианти Логистикс» выполняет международные железнодорожные перевозки в вагонах и контейнерах. Опираясь на многолетний опыт, при каждой перевозке мы учитываем особенности и технические характеристики железнодорожной сети разных стран, специфику груза и требования маршрута.",pg_air_intro:"«Гианти Логистикс» выполняет международные авиаперевозки по различным направлениям по всему миру. Воздушный транспорт особенно удобен для срочных и ограниченных по времени поставок, так как значительно сокращает время транспортировки на большие расстояния.",pg_h_dirs:"Направления перевозок:",pg_h_vehicles:"Транспортные средства:",pg_h_cargo:"Виды грузов:",pg_h_services:"Наши услуги:",pg_h_types:"Виды перевозок:",pg_h_dirs2:"Направления:",pg_china:"Китай;",pg_europe:"Страны Европы;",pg_ca_full:"Центральная Азия: Казахстан, Узбекистан, Туркменистан, Таджикистан, Кыргызстан;",pg_cauc:"Кавказский регион: Грузия, Азербайджан, Армения;",pg_domestic:"Внутренние перевозки по всей Грузии (контейнеровозами).",pg_tent:"Тентованные грузовики;",pg_reefer:"Грузовики с температурным режимом;",pg_cont:"Контейнеровозы.",pg_c_general:"Генеральные и коммерческие грузы;",pg_c_ind:"Промышленная продукция;",pg_c_build:"Строительные материалы;",pg_c_equip:"Оборудование и техника;",pg_c_food:"Продукты питания и продукция, требующая температурного режима;",pg_c_adr:"Опасные (ADR) грузы (некоторые виды грузов подлежат проверке).",pg_s1:"Погрузка, разгрузка и крепление;",pg_s2:"Разгрузка и перегрузка контейнеров;",pg_s3:"Услуги таможенного терминала «Гианти Логистикс» в Поти;",pg_s4:"Хранение грузов на складах «Гианти Логистикс» в Тбилиси;",pg_s5:"Таможенно-брокерские услуги;",pg_s6:"Перевозка от двери до двери;",pg_s7:"Мониторинг процесса перевозки.",pg_t_general:"Перевозки генеральных грузов;",pg_t_temp:"Перевозки грузов, требующих температурного режима;",pg_t_bulk:"Перевозки навалочных грузов;",pg_t_heavy:"Перевозки тяжеловесных и негабаритных грузов.",pg_t_cont:"Контейнерные перевозки;",pg_t_bulk2:"Перевозки навалочных грузов.",pg_ca:"Центральная Азия;",pg_az:"Азербайджан;",pg_am:"Армения.",
      sm_history:"История",sm_fleet:"Собственный автопарк",sm_consult:"Консультации",sm_route:"Изучение участка дороги",sm_test:"Тестовые проезды",sm_model:"Компьютерное 2D/3D моделирование",nav_brokerage:"Брокерские услуги",all_videos:"Все видео",
      cat_service:"Услуга",cat_project:"Проект",cat_gallery:"Галерея",cat_contact:"Контакты",sp_results:"Результаты",sp_popular:"Популярные запросы",sp_empty:"Ничего не найдено по запросу",
      search:"Поиск услуг или проектов",nav_home:"Главная",nav_about:"О нас",nav_standard:"Стандартные перевозки",nav_oversized:"Негабаритные перевозки",nav_engineering:"Инженерные услуги",nav_terminal:"Терминал и склады",nav_projects:"Наши проекты",nav_contact:"Контакты",
      sm_profile:"Профиль компании",sm_mission:"Миссия",sm_hsse:"Безопасность и политика HSSE",sm_iso:"Сертификат ISO 9001:2015",sm_gallery:"Галерея",sm_road:"Автомобильные перевозки",sm_sea:"Морские перевозки",sm_rail:"Железнодорожные перевозки",sm_air:"Авиаперевозки",sm_heavy:"Негабаритные и тяжеловесные грузы",sm_jacking:"Услуги гидравлических домкратов и систем скольжения",sm_engineering:"Инженерные услуги",sm_terminal:"Терминал Gianti Logistics",sm_wh_free:"Нетаможенный склад у Тбилисской GEZ",sm_wh_bonded:"Таможенный склад у Тбилисской GEZ",
      news:"Новости",more:"Подробнее",
      s_project:"Проектные перевозки",s_road:"Автомобильные перевозки",s_sea:"Морские перевозки",s_rail:"Железнодорожные перевозки",s_air:"Авиаперевозки",s_terminal:"Таможенный терминал",s_brokerage:"Брокерские услуги",s_warehouses:"Таможенные и нетаможенные склады",
      p1:"Проект Мингечевир",p2:"Проект модернизации и реконструкции SOCAR HAOR",p3:"Цхалтубо 500",p4:"Дорога Хеви - Убиса",p5:"Лесной проект",p6:"Проект судна",
      photo:"Фотогалерея",video:"Видеогалерея",next:"Далее",
      contact_us:"Свяжитесь с нами",address:"Гианти Палас, напротив ул. Эл. Амашукели 17, Тбилиси, 0160",hours:"Пн - Пт · 09:00 - 18:00",standard_mail:"Стандартные перевозки",project_mail:"Проектные перевозки",
      branches:"Филиалы",branch_uz:"Узбекистан, Ташкент, Мирабадский район, улица Афросиаб 4Б",branch_kz:"Республика Казахстан, Алматы, проспект Сейфуллина 404/67, офис 304",
      partners:"Наши партнерские международные альянсы",rights:"Все права защищены.",created_by:"Создано"
    }
  };
  var i18nEls=$$("[data-i18n]"),phEls=$$("[data-i18n-ph]");
  i18nEls.forEach(function(el){dict.ka[el.getAttribute("data-i18n")]=el.textContent});
  phEls.forEach(function(el){dict.ka[el.getAttribute("data-i18n-ph")]=el.getAttribute("placeholder")});
  function getStored(){try{return localStorage.getItem("gl-lang")}catch(e){return null}}
  function setStored(v){try{localStorage.setItem("gl-lang",v)}catch(e){}}
  function applyLang(lang){
    if(!dict[lang])lang="ka";
    var d=dict[lang];
    $$("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n");if(d[k]!=null)el.textContent=d[k]});
    $$("[data-i18n-ph]").forEach(function(el){var k=el.getAttribute("data-i18n-ph");if(d[k]!=null){el.setAttribute("placeholder",d[k]);el.setAttribute("aria-label",d[k])}});
    $$(".caps").forEach(capsify);
    root.setAttribute("lang",lang);
    $$(".lang-code").forEach(function(s){s.textContent=lang.toUpperCase()});
    $$(".lang-menu li").forEach(function(li){li.classList.toggle("current",li.getAttribute("data-lang")===lang)});
    setStored(lang);
  }
  /* Mobile tools: clone search/socials/lang into the nav */
  var nav=$("#mainNav"),burger=$("#burger"),header=$(".site-header");
  var tools=$(".header-tools");
  if(tools&&nav){
    var mt=doc.createElement("li");
    mt.className="mobile-tools";
    var clone=tools.cloneNode(true);
    $$("[id]",clone).forEach(function(el){el.removeAttribute("id")});
    while(clone.firstChild){mt.appendChild(clone.firstChild)}
    $("ul",nav).appendChild(mt);
    var mq=window.matchMedia("(max-width:1240px)");
    var syncTools=function(){mt.style.display=mq.matches?"":"none"};
    syncTools();
    if(mq.addEventListener){mq.addEventListener("change",syncTools)}else{mq.addListener(syncTools)}
  }
  applyLang(getStored()||"ka");
  /* Language dropdowns */
  $$(".lang").forEach(function(box){
    var btn=$(".lang-btn",box);
    btn.addEventListener("click",function(e){e.stopPropagation();var o=box.classList.toggle("open");btn.setAttribute("aria-expanded",o)});
    $$(".lang-menu li",box).forEach(function(li){
      li.addEventListener("click",function(){applyLang(li.getAttribute("data-lang"));box.classList.remove("open");btn.setAttribute("aria-expanded","false")});
      li.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();li.click();btn.focus()}});
    });
  });
  doc.addEventListener("click",function(){$$(".lang.open").forEach(function(b){b.classList.remove("open")})});
  /* Header height + sticky shadow */
  function setHeaderH(){root.style.setProperty("--header-h",$(".header-top").offsetHeight+"px")}
  setHeaderH();
  window.addEventListener("resize",setHeaderH);
  var onScroll=function(){header.classList.toggle("scrolled",window.scrollY>20)};
  window.addEventListener("scroll",onScroll,{passive:true});
  onScroll();
  /* Burger */
  function closeNav(){nav.classList.remove("open");burger.classList.remove("active");burger.setAttribute("aria-expanded","false");doc.body.classList.remove("nav-open")}
  burger.addEventListener("click",function(){
    setHeaderH();
    var o=nav.classList.toggle("open");
    burger.classList.toggle("active",o);
    burger.setAttribute("aria-expanded",o);
    doc.body.classList.toggle("nav-open",o);
  });
  /* Submenus */
  var subs=$$(".has-sub",nav);
  function closeSubs(except){subs.forEach(function(li){if(li!==except){li.classList.remove("open");$(".sub-toggle",li).setAttribute("aria-expanded","false")}})}
  subs.forEach(function(li){
    var t=$(".sub-toggle",li);
    t.addEventListener("click",function(e){
      e.stopPropagation();
      var o=!li.classList.contains("open");
      closeSubs(li);
      li.classList.toggle("open",o);
      t.setAttribute("aria-expanded",o?"true":"false");
      if(!o&&doc.activeElement&&li.contains(doc.activeElement))doc.activeElement.blur();
    });
  });
  doc.addEventListener("click",function(e){if(!e.target.closest(".has-sub"))closeSubs()});
  $$("a",nav).forEach(function(a){a.addEventListener("click",function(){
    if(a.closest(".mobile-tools"))return;
    var top=a.closest(".main-nav>ul>li");
    $$(".main-nav>ul>li>a").forEach(function(x){x.classList.remove("active")});
    if(top)$("a",top).classList.add("active");
    closeSubs();
    a.blur();
    closeNav();
  })});
  window.addEventListener("keydown",function(e){if(e.key==="Escape"){closeNav();closeLb();closeSubs();if(doc.activeElement&&doc.activeElement.closest(".has-sub"))doc.activeElement.blur()}});
  /* Search with live suggestions */
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function curLang(){var l=root.getAttribute("lang");return dict[l]?l:"ka"}
  function tr(k){var l=curLang();return (dict[l]&&dict[l][k]!=null)?dict[l][k]:(dict.ka[k]||"")}
  function buildIndex(){
    var items=[];
    $$("main .service-card").forEach(function(c){var h=$("h3",c);items.push({key:h.getAttribute("data-i18n"),cat:"cat_service",img:$("img",c).getAttribute("src"),target:c})});
    $$("main .project-card").forEach(function(c){var t=$("span",c);items.push({key:t.getAttribute("data-i18n"),cat:"cat_project",img:$("img",c).getAttribute("src"),target:c})});
    $$("main .gallery-box").forEach(function(c){var h=$("h2",c),im=$(".gb-slides img",c);items.push({key:h.getAttribute("data-i18n"),cat:"cat_gallery",img:im?im.getAttribute("src"):"assets/img/gallery/video-thumb.jpg",target:c})});
    $$("main .contact .info li").forEach(function(li){
      var k=$("[data-i18n]",li),a=$("a",li),ic=$("img",li);
      items.push({key:k?k.getAttribute("data-i18n"):null,raw:a?a.textContent:"",extra:a?a.textContent:"",cat:"cat_contact",icon:ic?ic.getAttribute("src"):null,target:li});
    });
    return items;
  }
  var searchIndex=buildIndex();
  function itemTitle(it){
    var t=it.key?tr(it.key):it.raw;
    if(it.key&&it.extra)t+=": "+it.extra;
    return t;
  }
  function itemHay(it){
    return ((it.key?(dict.ka[it.key]||"")+" "+((dict.en[it.key])||"")+" "+((dict.ru[it.key])||""):"")+" "+(it.raw||"")+" "+(it.extra||"")+" "+tr(it.cat)).toLowerCase();
  }
  function highlight(text,q){
    var i=text.toLowerCase().indexOf(q);
    if(!q||i<0)return esc(text);
    return esc(text.slice(0,i))+"<mark>"+esc(text.slice(i,i+q.length))+"</mark>"+esc(text.slice(i+q.length));
  }
  var arrowSvg='<svg class="sp-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
  var popular=["s_project","s_sea","s_air","s_warehouses","p3"];
  function flash(el){
    el.animate&&el.animate([{boxShadow:"0 0 0 0 rgba(108,192,74,.9)"},{boxShadow:"0 0 0 14px rgba(108,192,74,0)"}],{duration:1100,iterations:2});
  }
  function goTo(it){
    closeNav();
    var t=it.target;
    if(t.closest(".projects-track")){
      $("#projects").scrollIntoView({behavior:"smooth",block:"center"});
      var tr2=t.parentNode;setTimeout(function(){tr2.scrollTo({left:t.offsetLeft-tr2.offsetLeft-4,behavior:"smooth"})},350);
    }else{
      t.scrollIntoView({behavior:"smooth",block:"center"});
    }
    setTimeout(function(){flash(t)},450);
  }
  $$(".search").forEach(function(form){
    var input=$("input",form),panel=$(".search-panel",form),clear=$(".search-clear",form),results=[],active=-1;
    function setOpen(o){form.classList.toggle("open",o);input.setAttribute("aria-expanded",o?"true":"false")}
    function setActive(i){
      var els=$$(".sp-item",panel);
      els.forEach(function(e){e.classList.remove("active")});
      active=i;
      if(els[i]){els[i].classList.add("active");els[i].scrollIntoView({block:"nearest"})}
    }
    function render(){
      var q=input.value.trim().toLowerCase();
      form.classList.toggle("has-value",input.value.length>0);
      active=-1;
      if(!q){
        results=popular.map(function(k){return searchIndex.filter(function(it){return it.key===k})[0]}).filter(Boolean);
        panel.innerHTML='<div class="sp-label">'+esc(tr("sp_popular"))+'</div><div class="sp-chips">'+results.map(function(it,i){return '<button type="button" class="sp-chip" data-i="'+i+'">'+esc(itemTitle(it))+'</button>'}).join("")+'</div>';
        results=[];
        return;
      }
      results=searchIndex.filter(function(it){return itemHay(it).indexOf(q)>-1}).slice(0,7);
      if(!results.length){
        panel.innerHTML='<div class="sp-empty"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6M8.5 11h5"/></svg>'+esc(tr("sp_empty"))+(curLang()!=="ka"?' "'+esc(input.value.trim())+'"':' - "'+esc(input.value.trim())+'"')+'</div>';
        return;
      }
      panel.innerHTML='<div class="sp-label">'+esc(tr("sp_results"))+' · '+results.length+'</div>'+results.map(function(it,i){
        var th=it.img?'<img src="'+esc(it.img)+'" alt="" loading="lazy">':'<img class="sp-icon" src="'+esc(it.icon)+'" alt="">';
        return '<div class="sp-item" role="option" data-i="'+i+'"><span class="sp-thumb">'+th+'</span><span class="sp-text"><span class="sp-title">'+highlight(itemTitle(it),q)+'</span><span class="sp-cat">'+esc(tr(it.cat))+'</span></span>'+arrowSvg+'</div>';
      }).join("");
      setActive(0);
    }
    function choose(i){
      var it=results[i];if(!it)return;
      setOpen(false);input.blur();goTo(it);
    }
    input.addEventListener("focus",function(){form.classList.add("focused");render();setOpen(true)});
    input.addEventListener("blur",function(){form.classList.remove("focused")});
    input.addEventListener("input",function(){render();setOpen(true)});
    input.addEventListener("keydown",function(e){
      var n=$$(".sp-item",panel).length;
      if(e.key==="ArrowDown"&&n){e.preventDefault();setActive((active+1)%n)}
      else if(e.key==="ArrowUp"&&n){e.preventDefault();setActive((active-1+n)%n)}
      else if(e.key==="Escape"){setOpen(false);input.blur()}
    });
    panel.addEventListener("mousedown",function(e){e.preventDefault()});
    panel.addEventListener("click",function(e){
      var chip=e.target.closest(".sp-chip");
      if(chip){input.value=chip.textContent;render();setOpen(true);input.focus();return}
      var item=e.target.closest(".sp-item");
      if(item)choose(+item.getAttribute("data-i"));
    });
    panel.addEventListener("mousemove",function(e){var item=e.target.closest(".sp-item");if(item&&+item.getAttribute("data-i")!==active)setActive(+item.getAttribute("data-i"))});
    clear.addEventListener("mousedown",function(e){e.preventDefault()});
    clear.addEventListener("click",function(){input.value="";render();input.focus()});
    form.addEventListener("submit",function(e){
      e.preventDefault();
      if(!input.value.trim()){input.focus();return}
      render();
      if(results.length)choose(active>-1?active:0);else setOpen(true);
    });
    doc.addEventListener("click",function(e){if(!form.contains(e.target))setOpen(false)});
  });
  /* "/" focuses the search */
  doc.addEventListener("keydown",function(e){
    if(e.key!=="/"||e.ctrlKey||e.metaKey||e.altKey)return;
    var tag=(doc.activeElement&&doc.activeElement.tagName)||"";
    if(/INPUT|TEXTAREA|SELECT/.test(tag))return;
    var inp=$("#searchInput");
    if(inp&&inp.offsetParent!==null){e.preventDefault();inp.focus()}
  });
  /* Projects carousel */
  var track=$("#prTrack"),prev=$("#prPrev"),next=$("#prNext");
  if(track){
    var step=function(){var c=$(".project-card",track);return c?c.offsetWidth+16:300};
    var upd=function(){
      var fits=track.scrollWidth<=track.clientWidth+4;
      prev.disabled=fits||track.scrollLeft<=4;
      next.disabled=fits;
    };
    prev.addEventListener("click",function(){track.scrollBy({left:-step(),behavior:"smooth"})});
    next.addEventListener("click",function(){
      if(track.scrollLeft+track.clientWidth>=track.scrollWidth-4){track.scrollTo({left:0,behavior:"smooth"})}else{track.scrollBy({left:step(),behavior:"smooth"})}
    });
    track.addEventListener("scroll",upd,{passive:true});
    window.addEventListener("resize",upd);
    upd();
    var drag=null;
    track.addEventListener("pointerdown",function(e){if(e.pointerType!=="mouse")return;drag={x:e.clientX,s:track.scrollLeft,moved:false};track.style.scrollSnapType="none"});
    window.addEventListener("pointermove",function(e){if(!drag)return;var dx=e.clientX-drag.x;if(Math.abs(dx)>5)drag.moved=true;track.scrollLeft=drag.s-dx});
    window.addEventListener("pointerup",function(){if(!drag)return;var m=drag.moved;drag=null;track.style.scrollSnapType="";if(m){track.addEventListener("click",function stop(ev){ev.preventDefault();track.removeEventListener("click",stop,true)},true)}});
  }
  /* Galleries */
  var lb=$("#lightbox"),lbImg=$("img",lb),lbList=[],lbIdx=0;
  function showLb(){
    var old=$("iframe",lb);if(old)old.remove();
    lbImg.style.display="";
    lbImg.src=lbList[lbIdx].src;lbImg.alt=lbList[lbIdx].alt;
  }
  function openLb(list,idx){
    lbList=list;lbIdx=idx;showLb();
    lb.classList.toggle("single",list.length<2);
    lb.classList.add("open");lb.setAttribute("aria-hidden","false");doc.body.style.overflow="hidden";
  }
  function closeLb(){
    if(!lb.classList.contains("open"))return;
    lb.classList.remove("open");lb.setAttribute("aria-hidden","true");doc.body.style.overflow="";
    var f=$("iframe",lb);if(f)f.remove();
  }
  $(".lb-close",lb).addEventListener("click",closeLb);
  lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
  $(".lb-prev",lb).addEventListener("click",function(){lbIdx=(lbIdx-1+lbList.length)%lbList.length;showLb()});
  $(".lb-next",lb).addEventListener("click",function(){lbIdx=(lbIdx+1)%lbList.length;showLb()});
  window.addEventListener("keydown",function(e){
    if(!lb.classList.contains("open")||lbList.length<2)return;
    if(e.key==="ArrowRight")$(".lb-next",lb).click();
    if(e.key==="ArrowLeft")$(".lb-prev",lb).click();
  });
  $$(".gallery-box").forEach(function(box){
    if(!$(".gb-slides",box))return;
    var slides=$$(".gb-slides img",box),idx=0,timer;
    var go=function(n){slides[idx].classList.remove("active");idx=(n+slides.length)%slides.length;slides[idx].classList.add("active")};
    var auto=function(){clearInterval(timer);if(slides.length>1)timer=setInterval(function(){go(idx+1)},5000)};
    $(".gb-next",box).addEventListener("click",function(e){e.stopPropagation();if(slides.length>1){go(idx+1);auto()}else{openLb(slides,0)}});
    var open=$(".gb-open",box);
    if(open)open.addEventListener("click",function(){openLb(slides,idx)});
    auto();
  });
  var pgPh=$$(".pg-ph");
  if(pgPh.length){var pgImgs=pgPh.map(function(b){return $("img",b)});pgPh.forEach(function(b,i){b.addEventListener("click",function(){openLb(pgImgs,i)})})}
  var vg=$("#videoGallery");
  if(vg){
    var pl=$(".play",vg);if(pl)pl.addEventListener("click",function(){
      var src=vg.getAttribute("data-video");
      var imgs=$$(".gb-slides img",vg);
      if(!src){openLb(imgs,0);return}
      lbList=imgs;lb.classList.add("single","open");lb.setAttribute("aria-hidden","false");doc.body.style.overflow="hidden";
      lbImg.style.display="none";
      var f=doc.createElement("iframe");
      f.src=src+(src.indexOf("?")>-1?"&":"?")+"autoplay=1";
      f.allow="autoplay; encrypted-media; picture-in-picture";
      f.allowFullscreen=true;
      lb.insertBefore(f,$(".lb-next",lb));
    });
  }
  /* Reveal on scroll */
  var rev=$$(".reveal");
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:.12,rootMargin:"0px 0px -40px 0px"});
    rev.forEach(function(el,i){el.style.transitionDelay=(i%4)*80+"ms";io.observe(el)});
  }else{rev.forEach(function(el){el.classList.add("in")})}
  /* Active nav link by section */
  var links=$$(".main-nav>ul>li>a[href^='#']");
  var secs=["top","about","services","projects","contact"].map(function(id){return doc.getElementById(id)}).filter(Boolean);
  window.addEventListener("scroll",function(){
    var y=window.scrollY+160,cur="top";
    secs.forEach(function(s){if(s.offsetTop<=y)cur=s.id});
    if(cur==="about")cur="top";
    links.forEach(function(a){
      var h=a.getAttribute("href").slice(1);
      a.classList.toggle("active",h===cur&&a===links.filter(function(l){return l.getAttribute("href").slice(1)===cur})[0]);
    });
  },{passive:true});
  /* Partners marquee */
  var mq2=$(".partners-marquee"),reduce=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(mq2&&!reduce){
    var row=$(".partners-row",mq2);
    var orig=$$("img",row);
    for(var k=0;k<3;k++){orig.forEach(function(img){var c=img.cloneNode(true);c.alt="";c.setAttribute("aria-hidden","true");row.appendChild(c)})}
    mq2.classList.add("is-running");
  }
  /* Scroll progress */
  var bar=$(".scroll-progress span");
  if(bar){
    var prog=function(){var h=doc.documentElement.scrollHeight-window.innerHeight;bar.style.transform="scaleX("+(h>0?Math.min(1,window.scrollY/h):0)+")"};
    window.addEventListener("scroll",prog,{passive:true});window.addEventListener("resize",prog);prog();
  }
  var yr=$("#year");if(yr)yr.textContent=new Date().getFullYear();
})();

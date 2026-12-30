require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Crop = require('../models/Crop');
const Scheme = require('../models/Scheme');
const AssistanceRequest = require('../models/AssistanceRequest');
const Complaint = require('../models/Complaint');

const cropsData = [
  {
    nameEn: 'Paddy (Rice)',
    nameKn: 'ಭತ್ತ',
    category: 'Cereal',
    season: 'Kharif',
    durationDays: '120–145 days',
    suitableDistricts: ['Mandya', 'Mysuru', 'Raichur', 'Ballari', 'Shivamogga', 'Koppal'],
    soilRequirements: {
      en: 'Clayey loam or alluvial soil with good water-holding capacity and pH 5.5–6.5.',
      kn: 'ಉತ್ತಮ ನೀರು ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವ ಸಾಮರ್ಥ್ಯವಿರುವ ಜೇಡಿಮಣ್ಣು ಅಥವಾ ಮೆಕ್ಕಲು ಮಣ್ಣು, pH 5.5–6.5 ಸೂಕ್ತ.',
    },
    climateRequirements: {
      en: 'Warm and humid climate with temperatures between 20°C and 35°C and good rainfall.',
      kn: '20°C ರಿಂದ 35°C ತಾಪಮಾನ ಹಾಗೂ ಉತ್ತಮ ಮಳೆಯಿರುವ ಬೆಚ್ಚಗಿನ ಮತ್ತು ತೇವಾಂಶಯುಕ್ತ ಹವಾಮಾನ.',
    },
    waterRequirements: {
      en: 'High (1200–1500 mm). Maintain 2–5 cm standing water during active vegetative growth.',
      kn: 'ಹೆಚ್ಚಿನ ನೀರಿನ ಅವಶ್ಯಕತೆ (1200–1500 ಮಿಮೀ). ಬೆಳವಣಿಗೆಯ ಹಂತದಲ್ಲಿ 2–5 ಸೆಂ.ಮೀ ನೀರು ನಿಲ್ಲಿಸಬೇಕು.',
    },
    cultivationInfo: {
      en: 'Raise nursery seedlings for 21–25 days, puddle the main field, transplant 2–3 seedlings per hill at 20×15 cm spacing. Apply balanced NPK in split doses.',
      kn: '21–25 ದಿನಗಳ ಸಸಿಗಳನ್ನು ಬೆಳೆಸಿ, ಕೆಸರು ಗದ್ದೆಯಲ್ಲಿ 20×15 ಸೆಂ.ಮೀ ಅಂತರದಲ್ಲಿ ಪ್ರತಿ ಗುಂಡಿಗೆ 2–3 ಸಸಿಗಳನ್ನು ನಾಟಿ ಮಾಡಿ. ಸಮತೋಲಿತ NPK ಗೊಬ್ಬರವನ್ನು ಹಂತ ಹಂತವಾಗಿ ನೀಡಿ.',
    },
    harvestingInfo: {
      en: 'Harvest when 80–85% of panicles turn golden yellow. Dry grains to 12–14% moisture before storage.',
      kn: 'ಶೇ.80–85 ತೆನೆಗಳು ಬಂಗಾರದ ಹಳದಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿದಾಗ ಕಟಾವು ಮಾಡಿ. ಸಂಗ್ರಹಣೆಗೂ ಮುನ್ನ ಕಾಳುಗಳನ್ನು ಶೇ.12–14 ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ.',
    },
    fertilizerTips: {
      en: 'Apply neem-coated urea in 3 splits along with basal DAP and potash based on soil health card.',
      kn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಆಧಾರದಲ್ಲಿ ಮೂಲ ಗೊಬ್ಬರವಾಗಿ ಡಿಎಪಿ ಮತ್ತು ಪೊಟ್ಯಾಷ್ ಹಾಗೂ 3 ಹಂತಗಳಲ್ಲಿ ಬೇವಿನ ಲೇಪಿತ ಯೂರಿಯಾ ನೀಡಿ.',
    },
  },
  {
    nameEn: 'Ragi (Finger Millet)',
    nameKn: 'ರಾಗಿ',
    category: 'Millet',
    season: 'Kharif',
    durationDays: '100–120 days',
    suitableDistricts: ['Ramanagara', 'Mandya', 'Tumakuru', 'Hassan', 'Kolar', 'Bengaluru Rural'],
    soilRequirements: {
      en: 'Well-drained red loamy, sandy loam, or light black soils with pH 5.0–7.0.',
      kn: 'ಉತ್ತಮ ನೀರು ಬಸಿದು ಹೋಗುವ ಕೆಂಪು ಮಣ್ಣು, ಮರಳು ಮಿಶ್ರಿತ ಗೋಡು ಮಣ್ಣು ಅಥವಾ ಹಗುರ ಕಪ್ಪು ಮಣ್ಣು (pH 5.0–7.0).',
    },
    climateRequirements: {
      en: 'Drought-tolerant crop suited to 25°C–30°C and moderate rainfall (500–900 mm).',
      kn: 'ಬರ ನಿರೋಧಕ ಬೆಳೆ; 25°C–30°C ತಾಪಮಾನ ಮತ್ತು ಮಧ್ಯಮ ಮಳೆ (500–900 ಮಿಮೀ) ಸೂಕ್ತ.',
    },
    waterRequirements: {
      en: 'Low to moderate. Critical stages are tillering, flowering, and grain filling.',
      kn: 'ಕಡಿಮೆ ಅಥವಾ ಮಧ್ಯಮ ನೀರು ಸಾಕು. ಕವಲು ಒಡೆಯುವಿಕೆ, ಹೂಬಿಡುವ ಮತ್ತು ಕಾಳು ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ನೀರು ಮುಖ್ಯ.',
    },
    cultivationInfo: {
      en: 'Sow in lines at 30×10 cm spacing or transplant 20–25 day old seedlings. Perform intercultivation and keep weeds controlled in the first 40 days.',
      kn: '30×10 ಸೆಂ.ಮೀ ಅಂತರದಲ್ಲಿ ಸಾಲು ಬಿತ್ತನೆ ಅಥವಾ 20–25 ದಿನಗಳ ಸಸಿ ನಾಟಿ ಮಾಡಿ. ಮೊದಲ 40 ದಿನಗಳವರೆಗೆ ಕಳೆ ನಿಯಂತ್ರಣ ಮಾಡಿ.',
    },
    harvestingInfo: {
      en: 'Harvest earheads when they turn brown and grains feel hard. Sun-dry, thresh, and winnow cleanly.',
      kn: 'ತೆನೆಗಳು ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಕಾಳುಗಳು ಗಟ್ಟಿಯಾದಾಗ ಕಟಾವು ಮಾಡಿ. ಬಿಸಿಲಿನಲ್ಲಿ ಒಣಗಿಸಿ ಬಡಿದು ತೂರಿ ಸಂಗ್ರಹಿಸಿ.',
    },
    fertilizerTips: {
      en: 'Incorporate FYM (7.5 t/ha) before sowing and apply recommended nitrogen in two split doses.',
      kn: 'ಬಿತ್ತನೆಗೆ ಮುನ್ನ ಹೆಕ್ಟೇರಿಗೆ 7.5 ಟನ್ ಕೊಟ್ಟಿಗೆ ಗೊಬ್ಬರ ಹಾಕಿ, ಸಾರಜನಕವನ್ನು ಎರಡು ಹಂತಗಳಲ್ಲಿ ನೀಡಿ.',
    },
  },
  {
    nameEn: 'Sugarcane',
    nameKn: 'ಕಬ್ಬು',
    category: 'Commercial',
    season: 'Year-round',
    durationDays: '11–14 months',
    suitableDistricts: ['Belagavi', 'Bagalkot', 'Mandya', 'Mysuru', 'Vijayapura', 'Bidar'],
    soilRequirements: {
      en: 'Deep, fertile, well-drained loamy or clay loam soil rich in organic matter (pH 6.5–7.5).',
      kn: 'ಸಾವಯವ ಪದಾರ್ಥ ಸಮೃದ್ಧವಾಗಿರುವ ಆಳವಾದ, ಫಲವತ್ತಾದ ಗೋಡು ಅಥವಾ ಜೇಡಿ ಗೋಡು ಮಣ್ಣು (pH 6.5–7.5).',
    },
    climateRequirements: {
      en: 'Hot and sunny climate with 25°C–35°C during growth and cooler dry weather at ripening.',
      kn: 'ಬೆಳವಣಿಗೆಯ ಸಮಯದಲ್ಲಿ 25°C–35°C ಬಿಸಿಲು ಮತ್ತು ಪಕ್ವವಾಗುವಾಗ ತಂಪಾದ ಒಣ ಹವಾಮಾನ ಉತ್ತಮ.',
    },
    waterRequirements: {
      en: 'High (1500–2500 mm). Drip irrigation improves water efficiency and cane yield significantly.',
      kn: 'ಹೆಚ್ಚು ನೀರು (1500–2500 ಮಿಮೀ). ಹನಿ ನೀರಾವರಿ ಪದ್ಧತಿಯಿಂದ ನೀರಿನ ಉಳಿತಾಯ ಮತ್ತು ಹೆಚ್ಚು ಇಳುವರಿ ಪಡೆಯಬಹುದು.',
    },
    cultivationInfo: {
      en: 'Plant healthy 2–3 budded setts treated with recommended fungicide in ridges and furrows (90–120 cm spacing). Perform earthing-up at 90–120 days.',
      kn: 'ಶಿಲೀಂಧ್ರನಾಶಕದಿಂದ ಉಪಚರಿಸಿದ 2–3 ಕಣ್ಣಿನ ಆರೋಗ್ಯಕರ ತುಂಡುಗಳನ್ನು 90–120 ಸೆಂ.ಮೀ ಸಾಲುಗಳಲ್ಲಿ ನಾಟಿ ಮಾಡಿ. 90–120 ದಿನಗಳಲ್ಲಿ ಮಣ್ಣು ಏರಿಸಿ.',
    },
    harvestingInfo: {
      en: 'Harvest at full maturity (11–14 months) when juice Brix reaches 18–20%. Cut close to ground level.',
      kn: '11–14 ತಿಂಗಳಲ್ಲಿ ರಸದ ಬ್ರಿಕ್ಸ್ ಮಟ್ಟ 18–20% ತಲುಪಿದಾಗ ನೆಲಮಟ್ಟಕ್ಕೆ ಸಮೀಪವಾಗಿ ಕಟಾವು ಮಾಡಿ.',
    },
    fertilizerTips: {
      en: 'Combine organic compost, bio-fertilizers (Azotobacter/PSB), and split nitrogen applications.',
      kn: 'ಸಾವಯವ ಗೊಬ್ಬರ, ಜೈವಿಕ ಗೊಬ್ಬರಗಳು ಹಾಗೂ ಹಂತ ಹಂತವಾಗಿ ಸಾರಜನಕ ಗೊಬ್ಬರವನ್ನು ಬಳಸಿ.',
    },
  },
  {
    nameEn: 'Tur (Red Gram / Pigeon Pea)',
    nameKn: 'ತೊಗರಿ ಬೇಳೆ',
    category: 'Pulse',
    season: 'Kharif',
    durationDays: '150–180 days',
    suitableDistricts: ['Kalaburagi', 'Bidar', 'Yadgir', 'Vijayapura', 'Raichur', 'Koppal'],
    soilRequirements: {
      en: 'Well-drained black cotton soil or medium red loamy soil with pH 6.0–7.5.',
      kn: 'ನೀರು ಬಸಿದು ಹೋಗುವ ಕಪ್ಪು ಹತ್ತಿ ಮಣ್ಣು ಅಥವಾ ಮಧ್ಯಮ ಕೆಂಪು ಗೋಡು ಮಣ್ಣು (pH 6.0–7.5).',
    },
    climateRequirements: {
      en: 'Warm tropical climate with 25°C–35°C and rainfall of 600–800 mm. Avoid waterlogging.',
      kn: '25°C–35°C ತಾಪಮಾನ ಹಾಗೂ 600–800 ಮಿಮೀ ಮಳೆ ಇರುವ ಬೆಚ್ಚಗಿನ ಹವಾಮಾನ. ನೀರು ನಿಲ್ಲದಂತೆ ನೋಡಿಕೊಳ್ಳಿ.',
    },
    waterRequirements: {
      en: 'Low to moderate. One protective irrigation at flowering and pod development boosts yield.',
      kn: 'ಕಡಿಮೆ–ಮಧ್ಯಮ ನೀರು. ಹೂಬಿಡುವ ಮತ್ತು ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ಒಂದು ರಕ್ಷಣಾ ನೀರಾವರಿ ಇಳುವರಿ ಹೆಚ್ಚಿಸುತ್ತದೆ.',
    },
    cultivationInfo: {
      en: 'Treat seeds with Rhizobium culture before sowing at 90×30 cm spacing. Monitor regularly for pod borer (Helicoverpa) during flowering.',
      kn: 'ಬಿತ್ತನೆಗೂ ಮುನ್ನ ಬೀಜಗಳಿಗೆ ರೈಜೋಬಿಯಂ ಲೇಪನ ಮಾಡಿ 90×30 ಸೆಂ.ಮೀ ಅಂತರದಲ್ಲಿ ಬಿತ್ತಿ. ಹೂಬಿಡುವ ಸಮಯದಲ್ಲಿ ಕಾಯಿ ಕೊರೆಯುವ ಹುಳುಗಳ ಬಗ್ಗೆ ನಿಗಾ ಇಡಿ.',
    },
    harvestingInfo: {
      en: 'Harvest when 75–80% of pods turn brown and dry. Thresh gently and store in airtight containers.',
      kn: 'ಶೇ.75–80 ಕಾಯಿಗಳು ಕಂದು ಬಣ್ಣಕ್ಕೆ ತಿರುಗಿ ಒಣಗಿದಾಗ ಕಟಾವು ಮಾಡಿ. ಬಡಿದು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಗಾಳಿಯಾಡದಂತೆ ಸಂಗ್ರಹಿಸಿ.',
    },
    fertilizerTips: {
      en: 'Apply full dose of phosphorus and starter nitrogen as basal dose; pulses fix atmospheric nitrogen.',
      kn: 'ಮೂಲ ಗೊಬ್ಬರವಾಗಿ ರಂಜಕ ಮತ್ತು ಕಡಿಮೆ ಪ್ರಮಾಣದ ಸಾರಜನಕ ನೀಡಿ; ದ್ವಿದಳ ಧಾನ್ಯಗಳು ತಾವೇ ಸಾರಜನಕ ಸ್ಥಿರೀಕರಣ ಮಾಡುತ್ತವೆ.',
    },
  },
  {
    nameEn: 'Maize',
    nameKn: 'ಮೆಕ್ಕೆಜೋಳ',
    category: 'Cereal',
    season: 'Kharif',
    durationDays: '95–115 days',
    suitableDistricts: ['Davanagere', 'Haveri', 'Belagavi', 'Shivamogga', 'Chitradurga', 'Hassan'],
    soilRequirements: {
      en: 'Fertile, well-drained sandy loam to medium black soils rich in humus (pH 5.5–7.5).',
      kn: 'ಫಲವತ್ತಾದ, ನೀರು ಬಸಿದು ಹೋಗುವ ಮರಳು ಗೋಡು ಅಥವಾ ಮಧ್ಯಮ ಕಪ್ಪು ಮಣ್ಣು (pH 5.5–7.5).',
    },
    climateRequirements: {
      en: 'Warm weather with 21°C–30°C and good sunshine throughout the growth period.',
      kn: 'ಬೆಳವಣಿಗೆಯ ಅವಧಿಯಲ್ಲಿ 21°C–30°C ತಾಪಮಾನ ಮತ್ತು ಉತ್ತಮ ಸೂರ್ಯಪ್ರಕಾಶವಿರುವ ಹವಾಮಾನ.',
    },
    waterRequirements: {
      en: 'Moderate (500–800 mm). Critical stages: knee-high, tasseling, silking, and grain filling.',
      kn: 'ಮಧ್ಯಮ ನೀರು (500–800 ಮಿಮೀ). ಮೊಳಕಾಲು ಎತ್ತರ, ತೆನೆ ಬರುವ ಮತ್ತು ಕಾಳು ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ನೀರು ಅಗತ್ಯ.',
    },
    cultivationInfo: {
      en: 'Sow hybrid seeds at 60×20 cm spacing. Monitor early for fall armyworm and apply integrated pest management.',
      kn: 'ಹೈಬ್ರಿಡ್ ಬೀಜಗಳನ್ನು 60×20 ಸೆಂ.ಮೀ ಅಂತರದಲ್ಲಿ ಬಿತ್ತಿ. ಲದ್ದಿ ಹುಳು (Fall Armyworm) ಬಾಧೆಗೆ ಸಮಗ್ರ ಕೀಟ ನಿರ್ವಹಣೆ ಅನುಸರಿಸಿ.',
    },
    harvestingInfo: {
      en: 'Harvest when husks turn dry and kernels show a black layer at the base. Dry cobs before shelling.',
      kn: 'ಸಿಪ್ಪೆ ಒಣಗಿ ಕಾಳಿನ ತಳದಲ್ಲಿ ಕಪ್ಪು ಪದರ ಕಂಡುಬಂದಾಗ ಕಟಾವು ಮಾಡಿ. ಕಾಳು ಬಿಡಿಸುವ ಮುನ್ನ ತೆನೆಗಳನ್ನು ಒಣಗಿಸಿ.',
    },
    fertilizerTips: {
      en: 'Split nitrogen into 3 doses (basal, knee-high, tasseling) and supplement zinc if soil is deficient.',
      kn: 'ಸಾರಜನಕವನ್ನು 3 ಹಂತಗಳಲ್ಲಿ ನೀಡಿ; ಮಣ್ಣಿನಲ್ಲಿ ಸತು ಕೊರತೆಯಿದ್ದರೆ ಜಿಂಕ್ ಸಲ್ಫೇಟ್ ಬಳಸಿ.',
    },
  },
  {
    nameEn: 'Cotton',
    nameKn: 'ಹತ್ತಿ',
    category: 'Commercial',
    season: 'Kharif',
    durationDays: '150–180 days',
    suitableDistricts: ['Dharwad', 'Haveri', 'Raichur', 'Ballari', 'Gadag', 'Kalaburagi'],
    soilRequirements: {
      en: 'Deep black cotton soil with good moisture retention and proper drainage (pH 6.0–8.0).',
      kn: 'ಉತ್ತಮ ತೇವಾಂಶ ಹಿಡಿದಿಟ್ಟುಕೊಳ್ಳುವ ಮತ್ತು ನೀರು ಬಸಿದು ಹೋಗುವ ಆಳವಾದ ಕಪ್ಪು ಮಣ್ಣು (pH 6.0–8.0).',
    },
    climateRequirements: {
      en: 'Warm climate (21°C–32°C) with abundant sunshine during boll opening and harvest.',
      kn: 'ಕಾಯಿ ಒಡೆಯುವ ಮತ್ತು ಕಟಾವಿನ ಸಮಯದಲ್ಲಿ 21°C–32°C ಬೆಚ್ಚಗಿನ ಹವಾಮಾನ ಮತ್ತು ಉತ್ತಮ ಬಿಸಿಲು.',
    },
    waterRequirements: {
      en: 'Moderate (600–1000 mm). Avoid excess watering during late boll maturity.',
      kn: 'ಮಧ್ಯಮ ನೀರು (600–1000 ಮಿಮೀ). ಕಾಯಿ ಪಕ್ವವಾಗುವ ಕೊನೆಯ ಹಂತದಲ್ಲಿ ಹೆಚ್ಚು ನೀರು ಹಾಯಿಸಬೇಡಿ.',
    },
    cultivationInfo: {
      en: 'Sow at 90×60 cm spacing (for hybrids). Install pheromone traps to monitor pink bollworm and follow refuge crop guidelines.',
      kn: 'ಹೈಬ್ರಿಡ್ ಹತ್ತಿಯನ್ನು 90×60 ಸೆಂ.ಮೀ ಅಂತರದಲ್ಲಿ ಬಿತ್ತಿ. ಗುಲಾಬಿ ಕಾಯಿ ಕೊರೆಯುವ ಹುಳು ಪತ್ತೆಗೆ ಫೆರೋಮೋನ್ ಬಲೆಗಳನ್ನು ಅಳವಡಿಸಿ.',
    },
    harvestingInfo: {
      en: 'Pick fully opened dry bolls in the morning after dew evaporates. Keep clean cotton separate from damaged lint.',
      kn: 'ಇಬ್ಬನಿ ಆರಿದ ನಂತರ ಬೆಳಗ್ಗೆ ಪೂರ್ಣವಾಗಿ ಅರಳಿದ ಒಣ ಹತ್ತಿಯನ್ನು ಬಿಡಿಸಿ. ಸ್ವಚ್ಛ ಹತ್ತಿಯನ್ನು ಹಾನಿಗೊಳಗಾದ ಹತ್ತಿಯಿಂದ ಬೇರ್ಪಡಿಸಿ.',
    },
    fertilizerTips: {
      en: 'Apply balanced NPK with magnesium sulphate foliar spray during boll development to prevent reddening.',
      kn: 'ಎಲೆ ಕೆಂಪಾಗುವುದನ್ನು ತಡೆಯಲು ಕಾಯಿ ಕಟ್ಟುವ ಹಂತದಲ್ಲಿ ಮೆಗ್ನೀಸಿಯಂ ಸಲ್ಫೇಟ್ ಸಿಂಪಡಣೆ ಮಾಡಿ.',
    },
  },
  {
    nameEn: 'Tomato',
    nameKn: 'ಟೊಮೆಟೊ',
    category: 'Horticulture',
    season: 'Year-round',
    durationDays: '70–90 days (first pick)',
    suitableDistricts: ['Kolar', 'Chikkaballapur', 'Bengaluru Rural', 'Hassan', 'Belagavi', 'Haveri'],
    soilRequirements: {
      en: 'Well-drained fertile sandy loam or red loam rich in organic matter with pH 6.0–7.0.',
      kn: 'ಸಾವಯವ ಪದಾರ್ಥವುಳ್ಳ ನೀರು ಬಸಿದು ಹೋಗುವ ಫಲವತ್ತಾದ ಮರಳು ಗೋಡು ಅಥವಾ ಕೆಂಪು ಮಣ್ಣು (pH 6.0–7.0).',
    },
    climateRequirements: {
      en: 'Mild climate between 18°C and 30°C. Extreme heat reduces fruit setting.',
      kn: '18°C ರಿಂದ 30°C ನಡುವಿನ ಮಧ್ಯಮ ಹವಾಮಾನ. ಅತಿಯಾದ ಬಿಸಿಲು ಕಾಯಿ ಕಟ್ಟುವಿಕೆಯನ್ನು ಕಡಿಮೆ ಮಾಡುತ್ತದೆ.',
    },
    waterRequirements: {
      en: 'Moderate; drip irrigation with plastic mulching prevents leaf disease and saves water.',
      kn: 'ಮಧ್ಯಮ ನೀರು; ಪ್ಲಾಸ್ಟಿಕ್ ಮಲ್ಚಿಂಗ್‌ನೊಂದಿಗೆ ಹನಿ ನೀರಾವರಿ ರೋಗ ತಡೆಗಟ್ಟಲು ಮತ್ತು ನೀರು ಉಳಿಸಲು ಉತ್ತಮ.',
    },
    cultivationInfo: {
      en: 'Transplant 25–30 day old healthy seedlings on raised beds at 90×45 cm. Stake plants for better aeration and yield.',
      kn: '25–30 ದಿನಗಳ ಆರೋಗ್ಯಕರ ಸಸಿಗಳನ್ನು 90×45 ಸೆಂ.ಮೀ ಅಂತರದಲ್ಲಿ ಎತ್ತರದ ಮಡಿಗಳಲ್ಲಿ ನಾಟಿ ಮಾಡಿ. ಗಿಡಗಳಿಗೆ ಆಧಾರ (ಸ್ಟೇಕಿಂಗ್) ನೀಡಿ.',
    },
    harvestingInfo: {
      en: 'Pick fruits at breaker or pink stage for distant markets and fully ripe red stage for local sales.',
      kn: 'ದೂರದ ಮಾರುಕಟ್ಟೆಗೆ ತಿಳಿ ಗುಲಾಬಿ ಹಂತದಲ್ಲಿ ಹಾಗೂ ಸ್ಥಳೀಯ ಮಾರುಕಟ್ಟೆಗೆ ಸಂಪೂರ್ಣ ಕೆಂಪು ಹಂತದಲ್ಲಿ ಕಟಾವು ಮಾಡಿ.',
    },
    fertilizerTips: {
      en: 'Use water-soluble NPK through fertigation and spray boron/calcium to prevent blossom-end rot.',
      kn: 'ಫರ್ಟಿಗೇಷನ್ ಮೂಲಕ ನೀರಿನಲ್ಲಿ ಕರಗುವ NPK ನೀಡಿ ಮತ್ತು ಹಣ್ಣು ಕೊಳೆಯುವುದನ್ನು ತಡೆಯಲು ಕ್ಯಾಲ್ಸಿಯಂ/ಬೋರಾನ್ ಸಿಂಪಡಿಸಿ.',
    },
  },
  {
    nameEn: 'Coffee (Arabica / Robusta)',
    nameKn: 'ಕಾಫಿ',
    category: 'Commercial',
    season: 'Year-round',
    durationDays: 'Perennial (3–4 yrs to bear)',
    suitableDistricts: ['Chikkamagaluru', 'Kodagu', 'Hassan'],
    soilRequirements: {
      en: 'Deep, friable, humus-rich forest loamy soil with good drainage and pH 6.0–6.5.',
      kn: 'ನೀರು ಬಸಿದು ಹೋಗುವ, ಸಾವಯವ ಪದಾರ್ಥ ಸಮೃದ್ಧವಾಗಿರುವ ಆಳವಾದ ಕಾಡು ಗೋಡು ಮಣ್ಣು (pH 6.0–6.5).',
    },
    climateRequirements: {
      en: 'Cool, shaded hilly regions (15°C–28°C) with 1500–2500 mm rainfall and distinct dry season.',
      kn: 'ತಂಪಾದ ನೆರಳಿನ ಗುಡ್ಡಗಾಡು ಪ್ರದೇಶಗಳು (15°C–28°C) ಮತ್ತು 1500–2500 ಮಿಮೀ ಮಳೆ ಸೂಕ್ತ.',
    },
    waterRequirements: {
      en: 'Rainfed with timely blossom and backing sprinkler irrigation if dry spells occur.',
      kn: 'ಮಳೆ ಆಶ್ರಿತ ಬೆಳೆ; ಒಣ ಹವಾಮಾನವಿದ್ದರೆ ಹೂ ಬಿಡಲು ಸ್ಪ್ರಿಂಕ್ಲರ್ ನೀರಾವರಿ ನೀಡುವುದು ಉತ್ತಮ.',
    },
    cultivationInfo: {
      en: 'Grow under two-tier shade trees (silver oak, dadap). Follow regular pruning, lime application, and white stem borer monitoring.',
      kn: 'ಎರಡು ಹಂತದ ನೆರಳು ಮರಗಳ (ಸಿಲ್ವರ್ ಓಕ್, ದಾದಪ್) ಕೆಳಗೆ ಬೆಳೆಸಿ. ನಿಯಮಿತ ಕತ್ತರಿಸುವಿಕೆ ಮತ್ತು ಬಿಳಿ ಕಾಂಡ ಕೊರೆಯುವ ಹುಳು ನಿಯಂತ್ರಣ ಮಾಡಿ.',
    },
    harvestingInfo: {
      en: 'Hand-pick only uniformly ripe red berries in multiple rounds. Process cleanly and dry parchment to 10.5% moisture.',
      kn: 'ಸಂಪೂರ್ಣವಾಗಿ ಹಣ್ಣಾದ ಕೆಂಪು ಬೀಜಗಳನ್ನು ಮಾತ್ರ ಹಂತ ಹಂತವಾಗಿ ಕೊಯ್ಯಿರಿ. ಸ್ವಚ್ಛಗೊಳಿಸಿ ಶೇ.10.5 ತೇವಾಂಶಕ್ಕೆ ಒಣಗಿಸಿ.',
    },
    fertilizerTips: {
      en: 'Apply agricultural lime based on soil pH along with split organic + NPK applications pre- and post-monsoon.',
      kn: 'ಮಣ್ಣಿನ pH ಆಧಾರದಲ್ಲಿ ಸುಣ್ಣ ಹಾಗೂ ಮುಂಗಾರು ಪೂರ್ವ ಮತ್ತು ನಂತರ ಸಾವಯವ ಮತ್ತು NPK ಗೊಬ್ಬರ ನೀಡಿ.',
    },
  },
];

const schemesData = [
  {
    name: {
      en: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಕಿಸಾನ್ ಸಮ್ಮಾನ್ ನಿಧಿ (PM-KISAN)',
    },
    shortCode: 'PM-KISAN',
    category: 'Income Support',
    level: 'Central Government',
    description: {
      en: 'Direct income support scheme providing financial assistance to eligible landholding farmer families across India to meet agricultural and household needs.',
      kn: 'ದೇಶದ ಅರ್ಹ ಜಮೀನು ಹೊಂದಿರುವ ರೈತ ಕುಟುಂಬಗಳಿಗೆ ಕೃಷಿ ಮತ್ತು ಗೃಹ ಅಗತ್ಯಗಳನ್ನು ಪೂರೈಸಲು ನೇರ ಆದಾಯ ಬೆಂಬಲ ನೀಡುವ ಕೇಂದ್ರ ಸರ್ಕಾರದ ಯೋಜನೆ.',
    },
    eligibility: {
      en: 'All landholding farmer families with cultivable land registered in their names, subject to standard exclusion criteria (e.g., income tax payers, institutional landholders).',
      kn: 'ತಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ಕೃಷಿ ಯೋಗ್ಯ ಜಮೀನು ಹೊಂದಿರುವ ಅರ್ಹ ರೈತ ಕುಟುಂಬಗಳು (ಆದಾಯ ತೆರಿಗೆದಾರರು ಮತ್ತು ಸಾಂಸ್ಥಿಕ ಭೂಮಾಲೀಕರನ್ನು ಹೊರತುಪಡಿಸಿ).',
    },
    benefits: {
      en: '₹6,000 per year transferred directly to Aadhaar-linked bank accounts in three equal installments of ₹2,000 every four months.',
      kn: 'ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ನಾಲ್ಕು ತಿಂಗಳಿಗೊಮ್ಮೆ ₹2,000 ರಂತೆ ವರ್ಷಕ್ಕೆ ಒಟ್ಟು ₹6,000 ನೇರವಾಗಿ ಜಮೆಯಾಗುತ್ತದೆ.',
    },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Land Ownership Records (RTC / Pahani)', 'Bank Passbook linked with Aadhaar', 'Mobile Number for e-KYC'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಭೂ ದಾಖಲೆಗಳು (ಪಹಣಿ / RTC)', 'ಆಧಾರ್ ಲಿಂಕ್ ಆದ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', 'ಇ-ಕೆವೈಸಿಗಾಗಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'],
    },
    officialWebsite: 'https://pmkisan.gov.in/',
    isVerifiedOfficial: true,
    lastVerifiedDate: '2026',
  },
  {
    name: {
      en: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
      kn: 'ಪ್ರಧಾನ ಮಂತ್ರಿ ಫಸಲ್ ಬಿಮಾ ಯೋಜನೆ (PMFBY)',
    },
    shortCode: 'PMFBY',
    category: 'Crop Insurance',
    level: 'Central Government',
    description: {
      en: 'Government-sponsored crop insurance scheme offering financial protection against crop loss caused by natural calamities, pests, diseases, and adverse weather.',
      kn: 'ನೈಸರ್ಗಿಕ ವಿಕೋಪ, ಕೀಟಗಳು, ರೋಗಗಳು ಮತ್ತು ಪ್ರತಿಕೂಲ ಹವಾಮಾನದಿಂದಾಗುವ ಬೆಳೆ ಹಾನಿಗೆ ಹಣಕಾಸು ರಕ್ಷಣೆ ನೀಡುವ ಬೆಳೆ ವಿಮಾ ಯೋಜನೆ.',
    },
    eligibility: {
      en: 'All farmers including sharecroppers and tenant farmers growing notified crops in notified areas during Kharif and Rabi seasons.',
      kn: 'ಮುಂಗಾರು ಮತ್ತು ಹಿಂಗಾರು ಹಂಗಾಮಿನಲ್ಲಿ ಅಧಿಸೂಚಿತ ಪ್ರದೇಶಗಳಲ್ಲಿ ಅಧಿಸೂಚಿತ ಬೆಳೆಗಳನ್ನು ಬೆಳೆಯುವ ಎಲ್ಲಾ ರೈತರು (ಗೇಣಿದಾರ ರೈತರು ಸೇರಿದಂತೆ).',
    },
    benefits: {
      en: 'Low farmer premium (2% for Kharif, 1.5% for Rabi, 5% for commercial/horticultural crops); remaining premium subsidized by Central and State governments.',
      kn: 'ಕಡಿಮೆ ರೈತರ ಪ್ರೀಮಿಯಂ (ಮುಂಗಾರು ಶೇ.2, ಹಿಂಗಾರು ಶೇ.1.5, ವಾಣಿಜ್ಯ/ತೋಟಗಾರಿಕಾ ಬೆಳೆಗಳಿಗೆ ಶೇ.5). ಉಳಿದ ಮೊತ್ತವನ್ನು ಸರ್ಕಾರ ಭರಿಸುತ್ತದೆ.',
    },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Land Record (RTC / Pahani) or Tenancy Proof', 'Sowing Certificate', 'Bank Account Passbook'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಭೂ ದಾಖಲೆ (ಪಹಣಿ / RTC) ಅಥವಾ ಗೇಣಿ ದಾಖಲೆ', 'ಬಿತ್ತನೆ ದೃಢೀಕರಣ ಪತ್ರ', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಪಾಸ್‌ಬುಕ್'],
    },
    officialWebsite: 'https://pmfby.gov.in/',
    isVerifiedOfficial: true,
    lastVerifiedDate: '2026',
  },
  {
    name: {
      en: 'Soil Health Card Scheme',
      kn: 'ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಯೋಜನೆ',
    },
    shortCode: 'SHC',
    category: 'Soil Health',
    level: 'Central Government',
    description: {
      en: 'Provides farmers with detailed soil nutrient status reports and crop-wise fertilizer recommendations to improve soil fertility and reduce input costs.',
      kn: 'ಮಣ್ಣಿನ ಪೋಷಕಾಂಶಗಳ ಸ್ಥಿತಿಯ ವರದಿ ಮತ್ತು ಬೆಳೆವಾರು ಗೊಬ್ಬರ ಶಿಫಾರಸುಗಳನ್ನು ನೀಡಿ ಮಣ್ಣಿನ ಫಲವತ್ತತೆ ಹೆಚ್ಚಿಸಲು ಹಾಗೂ ಖರ್ಚು ಕಡಿಮೆ ಮಾಡಲು ನೆರವಾಗುವ ಯೋಜನೆ.',
    },
    eligibility: {
      en: 'All farmers with agricultural land can request soil testing through their local Agriculture Department or Raitha Samparka Kendra.',
      kn: 'ಕೃಷಿ ಜಮೀನು ಹೊಂದಿರುವ ಎಲ್ಲಾ ರೈತರು ಸ್ಥಳೀಯ ಕೃಷಿ ಇಲಾಖೆ ಅಥವಾ ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರದ ಮೂಲಕ ಮಣ್ಣು ಪರೀಕ್ಷೆ ಮಾಡಿಸಿಕೊಳ್ಳಬಹುದು.',
    },
    benefits: {
      en: 'Report on 12 soil parameters (N, P, K, S, Zn, Fe, Cu, Mn, Bo, pH, EC, OC) with tailored fertilizer dosage recommendations.',
      kn: '12 ಮಣ್ಣಿನ ಮಾನದಂಡಗಳ (N, P, K, S, Zn, Fe, Cu, Mn, Bo, pH, EC, OC) ಪರೀಕ್ಷಾ ವರದಿ ಮತ್ತು ಸೂಕ್ತ ಗೊಬ್ಬರ ಪ್ರಮಾಣದ ಶಿಫಾರಸು.',
    },
    requiredDocuments: {
      en: ['Aadhaar Card', 'Survey Number / RTC Details', 'Soil Sample from Field', 'Active Mobile Number'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್', 'ಸರ್ವೇ ನಂಬರ್ / ಪಹಣಿ ವಿವರ', 'ಜಮೀನಿನ ಮಣ್ಣಿನ ಮಾದರಿ', 'ಚಾಲ್ತಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ'],
    },
    officialWebsite: 'https://soilhealth.dac.gov.in/',
    isVerifiedOfficial: true,
    lastVerifiedDate: '2026',
  },
  {
    name: {
      en: 'Kisan Credit Card (KCC)',
      kn: 'ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (KCC)',
    },
    shortCode: 'KCC',
    category: 'Credit & Loan',
    level: 'Central Government',
    description: {
      en: 'Enables farmers to access timely and affordable short-term agricultural credit for seeds, fertilizers, pesticides, and allied farming activities.',
      kn: 'ಬೀಜಗಳು, ರಸಗೊಬ್ಬರ, ಕೀಟನಾಶಕ ಮತ್ತು ಕೃಷಿ ಸಂಬಂಧಿತ ಚಟುವಟಿಕೆಗಳಿಗೆ ರೈತರಿಗೆ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಕಡಿಮೆ ಬಡ್ಡಿದರದ ಸಾಲ ಒದಗಿಸುವ ಯೋಜನೆ.',
    },
    eligibility: {
      en: 'Individual/joint owner-cultivators, tenant farmers, oral lessees, sharecroppers, and SHGs/JLGs of farmers including dairy & fisheries.',
      kn: 'ಸ್ವಂತ ಜಮೀನು ರೈತರು, ಗೇಣಿದಾರ ರೈತರು, ಪಾಲುದಾರರು ಹಾಗೂ ಹೈನುಗಾರಿಕೆ/ಮೀನುಗಾರಿಕೆ ಸೇರಿದಂತೆ ಕೃಷಿ ಸ್ವಸಹಾಯ ಗುಂಪುಗಳು.',
    },
    benefits: {
      en: 'Flexible revolving credit limit, interest subvention benefits for prompt repayment, and simplified withdrawal through RuPay KCC card.',
      kn: 'ಸರಳ ಸಾಲ ಮಿತಿ, ಸಕಾಲಿಕ ಮರುಪಾವತಿಗೆ ಬಡ್ಡಿ ಸಹಾಯಧನ ಮತ್ತು ರೂಪೇ KCC ಕಾರ್ಡ್ ಮೂಲಕ ಸುಲಭ ಹಣ ಪಡೆಯುವ ಸೌಲಭ್ಯ.',
    },
    requiredDocuments: {
      en: ['Completed Application Form', 'Aadhaar & PAN Card', 'Land Record (RTC / Pahani)', 'Passport-size Photographs'],
      kn: ['ಭರ್ತಿ ಮಾಡಿದ ಅರ್ಜಿ ನಮೂನೆ', 'ಆಧಾರ್ ಮತ್ತು ಪ್ಯಾನ್ ಕಾರ್ಡ್', 'ಭೂ ದಾಖಲೆ (ಪಹಣಿ / RTC)', 'ಪಾಸ್‌ಪೋರ್ಟ್ ಅಳತೆಯ ಭಾವಚಿತ್ರಗಳು'],
    },
    officialWebsite: 'https://www.myscheme.gov.in/schemes/kcc',
    isVerifiedOfficial: true,
    lastVerifiedDate: '2026',
  },
  {
    name: {
      en: 'Karnataka Raita Mitra (State Agriculture Department Portal)',
      kn: 'ಕರ್ನಾಟಕ ರೈತ ಮಿತ್ರ (ರಾಜ್ಯ ಕೃಷಿ ಇಲಾಖೆ ಪೋರ್ಟಲ್)',
    },
    shortCode: 'RAITA MITRA',
    category: 'Seeds & Inputs',
    level: 'Karnataka State',
    description: {
      en: 'Official portal of the Department of Agriculture, Government of Karnataka providing verified updates on state farmer schemes, subsidies, Krishi Bhagya, Raitha Siri, seeds, and Raitha Samparka Kendra services.',
      kn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಕೃಷಿ ಇಲಾಖೆಯ ಅಧಿಕೃತ ಪೋರ್ಟಲ್. ಕೃಷಿ ಭಾಗ್ಯ, ರೈತ ಸಿರಿ, ಬೀಜ ವಿತರಣೆ, ಸಹಾಯಧನ ಮತ್ತು ರೈತ ಸಂಪರ್ಕ ಕೇಂದ್ರ ಸೇವೆಗಳ ಅಧಿಕೃತ ಮಾಹಿತಿ ಇಲ್ಲಿದೆ.',
    },
    eligibility: {
      en: 'Farmers residing and cultivating land in Karnataka (eligibility varies by specific state scheme; FRUITS ID registration is commonly required).',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಕೃಷಿ ಜಮೀನು ಹೊಂದಿರುವ ರೈತರು (ಪ್ರತಿ ಯೋಜನೆಗೆ ಅರ್ಹತೆ ಬದಲಾಗುತ್ತದೆ; ಸಾಮಾನ್ಯವಾಗಿ FRUITS ಐಡಿ ನೋಂದಣಿ ಅಗತ್ಯ).',
    },
    benefits: {
      en: 'Access to official notifications, subsidized seeds/implements, micro-irrigation support, weather advisories, and contact details for district offices.',
      kn: 'ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಗಳು, ಸಹಾಯಧನದ ಬೀಜ/ಯಂತ್ರೋಪಕರಣ, ಹನಿ ನೀರಾವರಿ ಬೆಂಬಲ, ಹವಾಮಾನ ಸಲಹೆ ಮತ್ತು ಜಿಲ್ಲಾ ಕಚೇರಿಗಳ ಮಾಹಿತಿ.',
    },
    requiredDocuments: {
      en: ['FRUITS Farmer ID (FID)', 'Aadhaar Card', 'RTC / Pahani', 'Bank Passbook'],
      kn: ['FRUITS ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ (FID)', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ಪಹಣಿ / RTC', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್'],
    },
    officialWebsite: 'https://raitamitra.karnataka.gov.in/',
    isVerifiedOfficial: true,
    lastVerifiedDate: '2026',
  },
  {
    name: {
      en: 'National Agriculture Market (e-NAM)',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಕೃಷಿ ಮಾರುಕಟ್ಟೆ (e-NAM)',
    },
    shortCode: 'e-NAM',
    category: 'Other',
    level: 'Central Government',
    description: {
      en: 'Pan-India electronic trading portal networking existing APMC mandis to create a unified national market for transparent price discovery of farm produce.',
      kn: 'ರೈತರು ತಮ್ಮ ಕೃಷಿ ಉತ್ಪನ್ನಗಳಿಗೆ ಪಾರದರ್ಶಕ ಬೆಲೆ ಪಡೆಯಲು ದೇಶದ APMC ಮಂಡಿಗಳನ್ನು ಸಂಪರ್ಕಿಸುವ ರಾಷ್ಟ್ರೀಯ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ವ್ಯಾಪಾರ ಪೋರ್ಟಲ್.',
    },
    eligibility: {
      en: 'Farmers selling agricultural produce in e-NAM integrated APMC mandis across Karnataka and India.',
      kn: 'ಕರ್ನಾಟಕ ಮತ್ತು ದೇಶಾದ್ಯಂತ e-NAM ಸಂಪರ್ಕಿತ APMC ಮಾರುಕಟ್ಟೆಗಳಲ್ಲಿ ಕೃಷಿ ಉತ್ಪನ್ನಗಳನ್ನು ಮಾರಾಟ ಮಾಡುವ ರೈತರು.',
    },
    benefits: {
      en: 'Online bidding, transparent weighing and quality assaying, direct bank payment, and access to live mandi prices.',
      kn: 'ಆನ್‌ಲೈನ್ ಹರಾಜು, ಪಾರದರ್ಶಕ ತೂಕ ಮತ್ತು ಗುಣಮಟ್ಟ ಪರೀಕ್ಷೆ, ನೇರ ಬ್ಯಾಂಕ್ ಪಾವತಿ ಹಾಗೂ ಲೈವ್ ಮಂಡಿ ಬೆಲೆಗಳ ಮಾಹಿತಿ.',
    },
    requiredDocuments: {
      en: ['Aadhaar Card or Approved ID Proof', 'Bank Account Details', 'Mobile Number', 'APMC Gate Entry / Produce Details'],
      kn: ['ಆಧಾರ್ ಕಾರ್ಡ್ ಅಥವಾ ಮಾನ್ಯ ಗುರುತಿನ ಚೀಟಿ', 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು', 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', 'APMC ಪ್ರವೇಶ / ಉತ್ಪನ್ನದ ವಿವರ'],
    },
    officialWebsite: 'https://www.enam.gov.in/web/',
    isVerifiedOfficial: true,
    lastVerifiedDate: '2026',
  },
];

async function seedDatabase() {
  await connectDB();

  console.log('Clearing existing collections...');
  await Promise.all([
    AssistanceRequest.deleteMany({}),
    Complaint.deleteMany({}),
    Crop.deleteMany({}),
    Scheme.deleteMany({}),
    User.deleteMany({}),
  ]);

  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@krushisahayak.in';
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'Admin@123';
  const farmerEmail = process.env.SEED_FARMER_EMAIL || 'ramesh@krushisahayak.in';
  const farmerPassword = process.env.SEED_FARMER_PASSWORD || 'Farmer@123';

  console.log('Creating users...');
  const admin = await User.create({
    name: 'Dr. Kavitha Rao (Admin)',
    email: adminEmail,
    password: adminPassword,
    phone: '9845000001',
    role: 'admin',
    village: 'Hebbal',
    taluk: 'Bengaluru North',
    district: 'Bengaluru Urban',
    preferredLanguage: 'en',
  });

  const farmer1 = await User.create({
    name: 'Ramesh Gowda',
    email: farmerEmail,
    password: farmerPassword,
    phone: '9845123456',
    role: 'farmer',
    village: 'Srirangapatna',
    taluk: 'Srirangapatna',
    district: 'Mandya',
    farmSizeAcres: 4.5,
    primaryCrop: 'Paddy',
    preferredLanguage: 'kn',
  });

  const farmer2 = await User.create({
    name: 'Lakshmi Devi',
    email: 'lakshmi@krushisahayak.in',
    password: farmerPassword,
    phone: '9900112233',
    role: 'farmer',
    village: 'Chikkaballapur Rural',
    taluk: 'Chikkaballapur',
    district: 'Chikkaballapur',
    farmSizeAcres: 3,
    primaryCrop: 'Tomato',
    preferredLanguage: 'en',
  });

  console.log('Seeding crops...');
  const crops = await Crop.insertMany(
    cropsData.map((crop) => ({ ...crop, createdBy: admin._id }))
  );

  const paddy = crops.find((c) => c.nameEn.includes('Paddy'));
  const tomato = crops.find((c) => c.nameEn.includes('Tomato'));
  const ragi = crops.find((c) => c.nameEn.includes('Ragi'));

  console.log('Seeding verified government schemes...');
  await Scheme.insertMany(
    schemesData.map((scheme) => ({ ...scheme, createdBy: admin._id }))
  );

  console.log('Seeding sample assistance requests...');
  await AssistanceRequest.insertMany([
    {
      farmer: farmer1._id,
      category: 'Crop Disease & Pest Control',
      crop: paddy._id,
      subject: 'Yellowing of paddy leaves in 2-acre plot',
      description:
        'Over the past week, lower leaves of my Kharif paddy have started turning pale yellow near the tips. What nutrient deficiency or pest should I check?',
      status: 'Resolved',
      priority: 'High',
      adminResponse:
        'Inspect roots and water drainage first. If there are no pests, this looks like nitrogen or zinc deficiency. Apply recommended top-dress urea after draining excess water and consult your nearest Raitha Samparka Kendra for zinc sulphate dosage.',
      respondedBy: admin._id,
      respondedAt: new Date(Date.now() - 86400000 * 2),
    },
    {
      farmer: farmer1._id,
      category: 'Scheme Application Help',
      crop: ragi._id,
      subject: 'Need guidance for Soil Health Card testing',
      description:
        'How should I collect soil samples from my Ragi plot and where should I submit them in Mandya district?',
      status: 'Pending',
      priority: 'Medium',
    },
    {
      farmer: farmer2._id,
      category: 'Irrigation Advice',
      crop: tomato._id,
      subject: 'Drip irrigation schedule during flowering stage',
      description:
        'My tomato plants are flowering right now. How many hours per day should I run drip irrigation on red loamy soil?',
      status: 'In Progress',
      priority: 'Medium',
      adminResponse:
        'We are reviewing your soil type and local weather data. In general, avoid waterlogging during flowering and irrigate in early morning hours.',
      respondedBy: admin._id,
      respondedAt: new Date(Date.now() - 86400000),
    },
  ]);

  console.log('Seeding sample complaints...');
  await Complaint.insertMany([
    {
      farmer: farmer1._id,
      category: 'Irrigation Problems',
      crop: paddy._id,
      title: 'Irregular canal water release in branch channel',
      description:
        'Canal water supply to the tail-end fields near Srirangapatna has been delayed by 6 days during transplanting.',
      location: 'Srirangapatna, Mandya',
      urgency: 'High',
      status: 'Under Review',
      resolutionNotes: 'Forwarded to the local irrigation office note for schedule verification.',
      handledBy: admin._id,
    },
    {
      farmer: farmer1._id,
      category: 'Fertilizer Availability',
      crop: ragi._id,
      title: 'Shortage of DAP stock at cooperative outlet',
      description:
        'Our village cooperative society reported DAP fertilizer is out of stock before Kharif sowing week.',
      location: 'Srirangapatna, Mandya',
      urgency: 'Medium',
      status: 'Submitted',
    },
    {
      farmer: farmer2._id,
      category: 'Seed Quality',
      crop: tomato._id,
      title: 'Low germination rate in newly purchased seed packet',
      description:
        'Less than 40% of tomato seeds germinated from the last batch purchased locally. Retaining the bill and packet.',
      location: 'Chikkaballapur',
      urgency: 'High',
      status: 'Resolved',
      resolutionNotes:
        'Please visit the nearest Raitha Samparka Kendra with the batch number and bill for official seed quality inspection.',
      handledBy: admin._id,
      resolvedAt: new Date(Date.now() - 86400000 * 3),
    },
  ]);

  console.log('\nSeed completed successfully!');
  console.log(`Admin login:  ${adminEmail} / ${adminPassword}`);
  console.log(`Farmer login: ${farmerEmail} / ${farmerPassword}`);
  console.log(`Farmer 2:     lakshmi@krushisahayak.in / ${farmerPassword}`);

  await mongoose.connection.close();
}

seedDatabase().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});

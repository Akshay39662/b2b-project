// server/routes/productRoutes.js
const express = require('express');
const router = express.Router();

const products = [
  // Prices have been converted to INR
  // Cooking Equipment
  { _id: '1', name: 'Vulcan VCRH36 Gas Range', description: '36-inch gas range with 6 burners and a standard oven.', price: 279999, category: 'Cooking' },
  { _id: '2', name: 'Blodgett MARK V-100 Convection Oven', description: 'Full-size, single deck electric convection oven.', price: 479999, category: 'Cooking' },
  { _id: '3', name: 'Pitco SG14-S Gas Fryer', description: '40-50 lb. oil capacity, stainless steel tank.', price: 103999, category: 'Cooking' },
  { _id: '4', name: 'Star-Max 636TF Gas Griddle', description: '36-inch countertop griddle with thermostatic controls.', price: 151999, category: 'Cooking' },
  { _id: '5', name: 'Rational iCombi Pro 6-Full Size Combi Oven', description: 'Intelligent cooking system with multiple modes.', price: 1240000, category: 'Cooking' },
  { _id: '6', name: 'Alto-Shaam 750-TH-II Cook & Hold Oven', description: 'Low-temperature cooking and holding, 100 lb. capacity.', price: 336000, category: 'Cooking' },
  { _id: '7', name: 'Garland X36-6R Gas Range', description: '36" X-Series Restaurant Range with 6 burners.', price: 304000, category: 'Cooking' },
  { _id: '8', name: 'Southbend S36D-3G Gas Range', description: '36" range with 6 burners and convection oven base.', price: 360000, category: 'Cooking' },
  { _id: '9', name: 'Imperial IR-4-G24 Gas Range', description: '4 burners, 24" griddle, and 2 standard ovens.', price: 416000, category: 'Cooking' },
  { _id: '10', name: 'Wolf WRG366 Gas Range', description: '36" gas range with 6 burners and a standard oven.', price: 288000, category: 'Cooking' },
  { _id: '11', name: 'Anets GoldenFry GPC-18 Gas Fryer', description: '70-90 lb. oil capacity, computer controls.', price: 384000, category: 'Cooking' },
  { _id: '12', name: 'Frymaster FPRE114 Electric Fryer', description: 'High-efficiency electric fryer, 40 lb. capacity.', price: 256000, category: 'Cooking' },
  { _id: '13', name: 'Bakers Pride P22S Electric Countertop Pizza Oven', description: 'Double deck pizza oven.', price: 120000, category: 'Cooking' },
  { _id: '14', name: 'Cleveland 24CGA10 Gas Steamer', description: '10-pan capacity, pressureless convection steamer.', price: 960000, category: 'Cooking' },
  { _id: '15', name: 'Hatco GRHD-3P Glo-Ray Heated Display Case', description: '3-pan countertop heated display.', price: 88000, category: 'Cooking' },

  // Refrigeration
  { _id: '16', name: 'True T-49F Reach-In Freezer', description: 'Two-section, 49 cu. ft. reach-in freezer.', price: 391999, category: 'Refrigeration' },
  { _id: '17', name: 'Hoshizaki CRMR60-12M Mega Top Prep Table', description: '60-inch refrigerated sandwich/salad prep table.', price: 287999, category: 'Refrigeration' },
  { _id: '18', name: 'Manitowoc UYF-0190A Undercounter Ice Maker', description: 'Produces up to 198 lbs of ice per day.', price: 199999, category: 'Refrigeration' },
  { _id: '19', name: 'Turbo Air M3R72-3 Reach-In Refrigerator', description: 'Three-section, 72 cu. ft. refrigerator.', price: 440000, category: 'Refrigeration' },
  { _id: '20', name: 'Continental D2RFN Reach-In Refrigerator/Freezer', description: 'Dual temp, one refrigerator section, one freezer section.', price: 496000, category: 'Refrigeration' },
  { _id: '21', name: 'Nor-Lake Kold Locker 8X10 Walk-In Cooler', description: '8\' x 10\' walk-in cooler with floor and refrigeration.', price: 680000, category: 'Refrigeration' },
  { _id: '22', name: 'Scotsman CU50PA-1 Undercounter Ice Maker', description: 'Gourmet cube ice maker, 65 lb. capacity.', price: 152000, category: 'Refrigeration' },
  { _id: '23', name: 'Beverage-Air DW49-B Draft Beer Cooler', description: '49" black beer dispenser, holds 2 kegs.', price: 184000, category: 'Refrigeration' },
  { _id: '24', name: 'Traulsen G12010 Reach-In Freezer', description: 'One-section, 24 cu. ft. freezer.', price: 304000, category: 'Refrigeration' },
  { _id: '25', name: 'Delfield 4448N-12M Mega Top Prep Table', description: '48-inch refrigerated prep table.', price: 248000, category: 'Refrigeration' },
  { _id: '26', name: 'Ice-O-Matic ICEU220FA Undercounter Ice Machine', description: 'Full cube ice maker, 238 lbs/day.', price: 208000, category: 'Refrigeration' },
  { _id: '27', name: 'True TUC-27F Undercounter Freezer', description: '27-inch undercounter freezer.', price: 168000, category: 'Refrigeration' },
  { _id: '28', name: 'Master-Bilt BMG-48 Glass Door Merchandiser', description: '48" two-section glass door refrigerator.', price: 256000, category: 'Refrigeration' },
  { _id: '29', name: 'Victory VUR-72-18 Undercounter Refrigerator', description: '72-inch three-section undercounter refrigerator.', price: 328000, category: 'Refrigeration' },
  { _id: '30', name: 'Polar King 6X8 Walk-In Freezer', description: '6\' x 8\' outdoor walk-in freezer.', price: 760000, category: 'Refrigeration' },

  // Food Preparation
  { _id: '31', name: 'Hobart HL600-1 Legacy Planetary Mixer', description: '60-quart floor mixer with guard and attachments.', price: 1519999, category: 'Preparation' },
  { _id: '32', name: 'Robot Coupe R2N Continuous Feed Food Processor', description: '3-quart combination food processor.', price: 107999, category: 'Preparation' },
  { _id: '33', name: 'Globe SP20 Planetary Mixer', description: '20-quart countertop mixer.', price: 200000, category: 'Preparation' },
  { _id: '34', name: 'Berkel 827A-PLUS Manual Gravity Feed Slicer', description: '12-inch blade meat slicer.', price: 144000, category: 'Preparation' },
  { _id: '35', name: 'Waring WFP14S Batch Bowl Food Processor', description: '3.5-quart food processor with sealed batch bowl.', price: 76000, category: 'Preparation' },
  { _id: '36', name: 'Vollrath 40757 Countertop Induction Range', description: 'Commercial induction cooktop, 1800W.', price: 36000, category: 'Preparation' },
  { _id: '37', name: 'Nemco 55500-1 Easy Chopper Vegetable Dicer', description: '1/4-inch cut manual vegetable dicer.', price: 20000, category: 'Preparation' },
  { _id: '38', name: 'KitchenAid KSMC895OB Commercial Stand Mixer', description: '8-quart NSF certified stand mixer.', price: 56000, category: 'Preparation' },
  { _id: '39', name: 'Univex SRM60+ Floor Mixer', description: '60-quart heavy-duty floor mixer.', price: 1280000, category: 'Preparation' },
  { _id: '40', name: 'Dynamic MX002.1 Senior Immersion Blender', description: '16-inch shaft, variable speed immersion blender.', price: 44000, category: 'Preparation' },
  { _id: '41', name: 'Edlund 270C Electric Can Opener', description: 'Heavy-duty, 2-speed electric can opener.', price: 96000, category: 'Preparation' },
  { _id: '42', name: 'Thunder Group SEJ50000T Rice Cooker', description: '50-cup electric rice cooker/warmer.', price: 14400, category: 'Preparation' },
  { _id: '43', name: 'VacMaster VP215 Chamber Vacuum Sealer', description: 'Commercial chamber vacuum sealer.', price: 72000, category: 'Preparation' },
  { _id: '44', name: 'APW Wyott CWM-2 Vertical Contact Toaster', description: 'High-speed vertical bun toaster.', price: 112000, category: 'Preparation' },
  { _id: '45', name: 'Hamilton Beach HBB250S Rio Bar Blender', description: '44 oz. commercial bar blender.', price: 12000, category: 'Preparation' },

  // Warewashing
  { _id: '46', name: 'Hobart AM15-2 High-Temp Dishwasher', description: 'Door-type, high-temperature commercial dishwasher.', price: 1000000, category: 'Warewashing' },
  { _id: '47', name: 'Jackson DishStar HT-E Undercounter Dishwasher', description: 'High-temp undercounter dishwasher.', price: 336000, category: 'Warewashing' },
  { _id: '48', name: 'CMA Dishmachines L-1X16 Low-Temp Dishwasher', description: 'Single rack, low-temp corner dishwasher.', price: 304000, category: 'Warewashing' },
  { _id: '49', name: 'Champion 44-PRO Conveyor Dishwasher', description: 'High-temp, single tank conveyor dishwasher.', price: 2000000, category: 'Warewashing' },
  { _id: '50', name: 'Fagor AD-120W Hood Type Dishwasher', description: 'High-temp hood-type dishwasher with booster heater.', price: 760000, category: 'Warewashing' },
  { _id: '51', name: 'Advance Tabco FS-3-1818-18L Three Compartment Sink', description: '3-compartment sink with left drainboard.', price: 68000, category: 'Warewashing' },
  { _id: '52', name: 'Eagle Group HSAP-12-F Hand Sink', description: '12" wall-mounted hand sink with faucet.', price: 12000, category: 'Warewashing' },
  { _id: '53', name: 'T&S Brass B-0133-B Pre-Rinse Unit', description: 'Wall-mounted pre-rinse unit with spray valve.', price: 24000, category: 'Warewashing' },
  { _id: '54', name: 'Insinger Commander 18-6 Conveyor Dishwasher', description: 'Double tank conveyor dishwasher.', price: 2800000, category: 'Warewashing' },
  { _id: '55', name: 'Meiko M-iClean UM Undercounter Glasswasher', description: 'High-temp undercounter glasswasher.', price: 440000, category: 'Warewashing' },
  { _id: '56', name: 'Power Soak PS-200 Continuous Motion Pot Washer', description: 'Automated pot and pan washing system.', price: 3600000, category: 'Warewashing' },
  { _id: '57', name: 'John Boos PB-DIS-182414 Drop-In Sink', description: '1-compartment drop-in sink.', price: 20000, category: 'Warewashing' },
  { _id: '58', name: 'Krowne 18-GSC Glass Filler', description: 'Pedestal type water glass filler.', price: 9600, category: 'Warewashing' },
  { _id: '59', name: 'InSinkErator SS-200 Commercial Garbage Disposal', description: '2 HP commercial garbage disposal.', price: 144000, category: 'Warewashing' },
  { _id: '60', name: 'Dormont 1675BPQ48 Gas Connector Hose Kit', description: '3/4" x 48" gas hose for warewashing.', price: 8000, category: 'Warewashing' },

  // Beverage Equipment
  { _id: '61', name: 'Bunn Axiom-DV-3 Coffee Brewer', description: 'Automatic, 3-warmer coffee brewer.', price: 64000, category: 'Beverage' },
  { _id: '62', name: 'Lancer 85-4542-101 8-Valve Soda Fountain', description: 'Countertop soda dispenser with ice bin.', price: 224000, category: 'Beverage' },
  { _id: '63', name: 'Vitamix 5200 Blender', description: 'High-performance commercial blender.', price: 36000, category: 'Beverage' },
  { _id: '64', name: 'Grindmaster-Cecilware E49-4 Espresso Machine', description: '4-group automatic espresso machine.', price: 880000, category: 'Beverage' },
  { _id: '65', name: 'Omega J8006HDS Masticating Juicer', description: 'Commercial cold press juicer.', price: 24000, category: 'Beverage' },
  { _id: '66', name: 'Fetco CBS-2131XTS Coffee Brewer', description: 'Single station 1-gallon coffee brewer.', price: 96000, category: 'Beverage' },
  { _id: '67', name: 'Cornelius Z-Line 150BC Post-Mix Soda Dispenser', description: '10-valve drop-in soda dispenser.', price: 256000, category: 'Beverage' },
  { _id: '68', name: 'Nuova Simonelli Aurelia II Espresso Machine', description: '2-group volumetric espresso machine.', price: 760000, category: 'Beverage' },
  { _id: '69', name: 'Blendtec Stealth 885 Blender', description: 'Commercial blender with sound enclosure.', price: 88000, category: 'Beverage' },
  { _id: '70', name: 'Zumex Essential Pro Commercial Juicer', description: 'Automatic citrus juicer.', price: 200000, category: 'Beverage' },
  { _id: '71', name: 'Curtis D500GT63A000 Coffee Brewer', description: '6-gallon single coffee urn.', price: 224000, category: 'Beverage' },
  { _id: '72', name: 'Perlick FR24-STK Bottle Cooler', description: '24" flat top bottle cooler.', price: 120000, category: 'Beverage' },
  { _id: '73', name: 'Glastender C1FB36-L Cocktail Station', description: '36" combination ice bin/cocktail station.', price: 144000, category: 'Beverage' },
  { _id: '74', name: 'Spaceman 6210 Soft Serve Machine', description: 'Countertop single flavor soft serve machine.', price: 280000, category: 'Beverage' },
  { _id: '75', name: 'Wilbur Curtis WB5NB Water Boiler', description: '5-gallon hot water dispenser.', price: 48000, category: 'Beverage' },

  // Stainless Steel & Storage
  { _id: '76', name: 'John Boos EPT8R5-3060SSK Work Table', description: '60" x 30" stainless steel work table with undershelf.', price: 36000, category: 'Storage' },
  { _id: '77', name: 'Metro C539-CFC-U Heated Holding Cabinet', description: 'Full-height, insulated holding/proofing cabinet.', price: 224000, category: 'Storage' },
  { _id: '78', name: 'Regency 18" x 48" NSF Chrome Wire Shelving Kit', description: '4-shelf heavy-duty wire shelving unit.', price: 9600, category: 'Storage' },
  { _id: '79', name: 'Advance Tabco K-110 Wall Mounted Pot Rack', description: '48" stainless steel wall-mounted pot rack.', price: 14400, category: 'Storage' },
  { _id: '80', name: 'Cres Cor H-137-SUA-11 Hot Cabinet', description: 'Half-height insulated hot holding cabinet.', price: 152000, category: 'Storage' },
  { _id: '81', name: 'GRIDMANN NSF Stainless Steel Commercial Kitchen Prep Table', description: '48" x 24" prep table with backsplash.', price: 17600, category: 'Storage' },
  { _id: '82', name: 'Winco ALHP-1826 Aluminum Sheet Pan', description: 'Full-size aluminum sheet pan.', price: 800, category: 'Storage' },
  { _id: '83', name: 'Cambro Cam-GoBox EPP180 Insulated Food Pan Carrier', description: 'Top-loading insulated food carrier.', price: 6400, category: 'Storage' },
  { _id: '84', name: 'Focus F0486C Dunnage Rack', description: '22" x 48" aluminum dunnage rack.', price: 12000, category: 'Storage' },
  { _id: '85', name: 'InterMetro PR48VX3 Polymer Shelving', description: '48" corrosion-proof polymer shelving unit.', price: 24000, category: 'Storage' },
  { _id: '86', name: 'Lakeside 411 Stainless Steel Utility Cart', description: '3-shelf utility cart, 300 lb. capacity.', price: 16000, category: 'Storage' },
  { _id: '87', name: 'New Age 98162 Pan Rack', description: 'End-load aluminum pan rack, 20 shelves.', price: 20000, category: 'Storage' },
  { _id: '88', name: 'Quantum Storage Systems QUS240 Plastic Storage Bin', description: '18" x 11" x 9" stackable storage bin.', price: 1200, category: 'Storage' },
  { _id: '89', name: 'San Jamar P9718 Stainless Steel Condiment Pump Station', description: '3-pump condiment dispenser.', price: 10400, category: 'Storage' },
  { _id: '90', name: 'TRINITY EcoStorage 5-Tier NSF Wire Shelving Rack', description: '48" x 18" shelving unit.', price: 8000, category: 'Storage' },

  // Smallwares
  { _id: '91', name: 'Vollrath 59500P Mirage Pro Countertop Induction Range', description: 'High-power, portable induction cooktop.', price: 48000, category: 'Smallwares' },
  { _id: '92', name: 'Winco CKS-13 Cutting Board Set', description: 'Set of 6 color-coded cutting boards.', price: 4000, category: 'Smallwares' },
  { _id: '93', name: 'Dexter-Russell Sani-Safe 8" Chef\'s Knife', description: 'NSF certified professional chef\'s knife.', price: 3200, category: 'Smallwares' },
  { _id: '94', name: 'Taylor 9848E Digital Pocket Thermometer', description: 'Waterproof digital thermometer.', price: 2000, category: 'Smallwares' },
  { _id: '95', name: 'Rubbermaid FG9F0800 TBLUE Space-Saving Square Food Storage Container', description: '8-quart square food container.', price: 1440, category: 'Smallwares' },
  { _id: '96', name: 'Carlisle 4011000 Sparta Spectrum Utility Scrub Brush', description: 'Heavy-duty utility scrub brush.', price: 640, category: 'Smallwares' },
  { _id: '97', name: 'Libbey 15238 Gibraltar Duratuff Beverage Glass', description: '12 oz. beverage glass, case of 36.', price: 3600, category: 'Smallwares' },
  { _id: '98', name: 'Update International SPS-20 Stainless Steel Sauce Pot', description: '20-quart stainless steel sauce pot with cover.', price: 5600, category: 'Smallwares' },
  { _id: '99', name: 'American Metalcraft A4012 Pizza Screen', description: '12-inch aluminum pizza screen.', price: 400, category: 'Smallwares' },
  { _id: '100', name: 'Tablecraft 1075BK Squeeze Dispenser', description: '24 oz. wide-mouth squeeze bottle.', price: 240, category: 'Smallwares' },
];

router.get('/', async (req, res) => {
    try {
        res.json(products);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server Error' });
    }
});

module.exports = router;

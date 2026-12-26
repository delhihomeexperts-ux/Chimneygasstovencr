export const SITE={name:"Customer Support Care",phone:"8796284796",phoneDisplay:"+91 87962 84796",domain:"https://chimneyserviceghaziabad.in",disclaimer:"Customer Support Care is an independent third-party appliance repair and maintenance service. It is not affiliated with, authorised by, or an official service centre of any appliance brand mentioned. Brand names are used only to identify appliance compatibility."};
export const brands=["Faber","Elica","Glen","Hindware","Prestige","Sunflame","KAFF","Bosch","Siemens","Hafele"];
export const areas=[{city:"Delhi",name:"Dwarka"},{city:"Delhi",name:"Rohini"},{city:"Delhi",name:"Janakpuri"},{city:"Delhi",name:"Lajpat Nagar"},{city:"Noida",name:"Sector 18"},{city:"Noida",name:"Sector 62"},{city:"Noida",name:"Sector 50"},{city:"Ghaziabad",name:"Indirapuram"},{city:"Ghaziabad",name:"Vaishali"},{city:"Ghaziabad",name:"Raj Nagar Extension"}];
export const services=[
{slug:"chimney-repair",name:"Kitchen Chimney Repair",kind:"chimney",detail:"Inspection of common chimney problems such as reduced suction, unusual noise, motor issues, control faults and lighting problems."},
{slug:"chimney-cleaning",name:"Kitchen Chimney Cleaning",kind:"chimney",detail:"Cleaning assessment for grease build-up on accessible filters and serviceable chimney components."},
{slug:"chimney-service",name:"Kitchen Chimney Service",kind:"chimney",detail:"Routine maintenance checks, filter condition review and basic operating performance inspection."},
{slug:"chimney-installation",name:"Kitchen Chimney Installation",kind:"chimney",detail:"Site assessment for mounting, clearances, electrical point and duct routing, subject to the appliance manual and site conditions."},
{slug:"chimney-motor-repair",name:"Chimney Motor & Suction Repair",kind:"chimney",detail:"Troubleshooting for motor operation, airflow, vibration and suction-related symptoms."},
{slug:"gas-stove-repair",name:"Gas Stove Repair",kind:"gas stove",detail:"Assessment of common gas stove and hob operating issues, with safety checks by an appropriately qualified technician."},
{slug:"gas-stove-cleaning",name:"Gas Stove & Burner Cleaning",kind:"gas stove",detail:"Cleaning assessment for removable burner components and cooking-surface residue, where suitable for the appliance."},
{slug:"hob-repair",name:"Built-in Hob Repair",kind:"hob",detail:"Fault assessment for ignition, burner operation, knobs and other common built-in hob concerns."},
{slug:"burner-ignition-repair",name:"Burner & Ignition Repair",kind:"gas stove",detail:"Troubleshooting for ignition clicks, burner lighting and uneven flame symptoms."},
{slug:"chimney-hob-combo-service",name:"Chimney & Hob Combo Service",kind:"chimney and hob",detail:"Combined appointment request for kitchen chimney and hob inspection, cleaning or repair assessment."}];
const slugify=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const pages=areas.flatMap(area=>brands.flatMap(brand=>services.map(service=>({slug:[service.slug,slugify(brand),slugify(area.name)].join("-"),area,brand,service}))));

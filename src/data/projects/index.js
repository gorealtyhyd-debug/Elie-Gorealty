import { withLocation } from '@/lib/projectLocation';
/* Every project page. Add a project: create its data file in this folder and list it here. */
import p_alekhya_rise from './alekhya-rise';
import p_aparna_one from './aparna-one';
import p_candeur_skyline from './candeur-skyline';
import p_capital_45 from './capital-45';
import p_raghava_cinq from './raghava-cinq';
import p_dsr_skymarq from './dsr-skymarq';
import p_dsr_valar from './dsr-valar';
import p_meenakshi_elan from './meenakshi-elan';
import p_fortune_one from './fortune-one';
import p_fortune_sonthalia_sky_villas from './fortune-sonthalia-sky-villas';
import p_hallmark_vesta from './hallmark-vesta';
import p_marvel_advaya from './marvel-advaya';
import p_myscape_isle_of_sky from './myscape-isle-of-sky';
import p_myscape_loft from './myscape-loft';
import p_myscape_otomo from './myscape-otomo';
import p_my_home_nishada from './my-home-nishada';
import p_deepaditya_one_oak from './deepaditya-one-oak';
import p_prestige_beverly_hills from './prestige-beverly-hills';
import p_prestige_clairemont from './prestige-clairemont';
import p_raghava_sage_villas from './raghava-sage-villas';
import p_sai_raghavendra_br_icon from './sai-raghavendra-br-icon';
import p_sas_crown from './sas-crown';
import p_skyven from './skyven';
import p_giridhari_the_art from './giridhari-the-art';
import p_the_marquise from './the-marquise';
import p_auro_the_pearl from './auro-the-pearl';
import p_the_promenade_villas from './the-promenade-villas';
import p_urbanrise_paradise_on_earth from './urbanrise-paradise-on-earth';
import p_urbanrise_the_lifescape from './urbanrise-the-lifescape';
import p_vamsiram_newmark from './vamsiram-newmark';
import p_vamsiram_jyothi_cosmos from './vamsiram-jyothi-cosmos';
import p_dsr_w from './dsr-w';
import p_western_marina from './western-marina';
import p_myscape_yoo_hyderabad from './myscape-yoo-hyderabad';

export const projects = [
  p_alekhya_rise,
  p_aparna_one,
  p_candeur_skyline,
  p_capital_45,
  p_raghava_cinq,
  p_dsr_skymarq,
  p_dsr_valar,
  p_meenakshi_elan,
  p_fortune_one,
  p_fortune_sonthalia_sky_villas,
  p_hallmark_vesta,
  p_marvel_advaya,
  p_myscape_isle_of_sky,
  p_myscape_loft,
  p_myscape_otomo,
  p_my_home_nishada,
  p_deepaditya_one_oak,
  p_prestige_beverly_hills,
  p_prestige_clairemont,
  p_raghava_sage_villas,
  p_sai_raghavendra_br_icon,
  p_sas_crown,
  p_skyven,
  p_giridhari_the_art,
  p_the_marquise,
  p_auro_the_pearl,
  p_the_promenade_villas,
  p_urbanrise_paradise_on_earth,
  p_urbanrise_the_lifescape,
  p_vamsiram_newmark,
  p_vamsiram_jyothi_cosmos,
  p_dsr_w,
  p_western_marina,
  p_myscape_yoo_hyderabad,
];

/* Every project gets a location section with a live map (see lib/projectLocation). */
const withMaps = projects.map(withLocation);
projects.splice(0, projects.length, ...withMaps);

export const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));

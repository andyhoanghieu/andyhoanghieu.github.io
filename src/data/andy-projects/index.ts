export type { ProjectArticleBlock, ProjectItem } from './types';
import type { ProjectItem } from './types';
import { jprepOnesource } from './jprep-onesource';
import { tadtSmarthome } from './tadt-smarthome';
import { meeyFinance } from './meey-finance';
import { hitachiEcospace } from './hitachi-ecospace';
import { sonthanhLogisticDesigsystem } from './sonthanh-logistic-desigsystem';
import { meeyLand } from './meey-land';
import { eduplaxQuiz } from './eduplax-quiz';
import { meeyMap } from './meey-map';
import { meeyAtlas } from './meey-atlas';
import { sonthanhLogisticVts } from './sonthanh-logistic-vts';
import { sonthanhLogisticKho } from './sonthanh-logistic-kho';
import { lotteMallParking } from './lotte-mall-parking';
import { seland } from './seland';
import { eduplaxWebsite } from './eduplax-website';
import { sonicCarRental } from './sonic-car-rental';
import { meGroupJapan } from './me-group-japan';
import { jprepIms } from './jprep-ims';
import { cadena } from './cadena';

export const PROJECTS: ProjectItem[] = [
  jprepOnesource,
  tadtSmarthome,
  meeyFinance,
  hitachiEcospace,
  sonthanhLogisticDesigsystem,
  meeyLand,
  eduplaxQuiz,
  meeyMap,
  meeyAtlas,
  sonthanhLogisticVts,
  sonthanhLogisticKho,
  lotteMallParking,
  seland,
  eduplaxWebsite,
  sonicCarRental,
  meGroupJapan,
  jprepIms,
  cadena,
];

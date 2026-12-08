import { Listing } from '../../types';
import { WOMEN_LISTINGS } from './womenListings';
import { MEN_LISTINGS } from './menListings';
import { KIDS_LISTINGS } from './kidsListings';
import { HOME_LISTINGS } from './homeListings';
import { BEAUTY_LISTINGS } from './beautyListings';
import { ELECTRONICS_LISTINGS } from './electronicsListings';
import { PETS_LISTINGS } from './petsListings';
import { JOBS_LISTINGS } from './jobsListings';
import { SERVICES_LISTINGS } from './servicesListings';
import { OTHER_LISTINGS } from './otherListings';

export {
  WOMEN_LISTINGS,
  MEN_LISTINGS,
  KIDS_LISTINGS,
  HOME_LISTINGS,
  BEAUTY_LISTINGS,
  ELECTRONICS_LISTINGS,
  PETS_LISTINGS,
  JOBS_LISTINGS,
  SERVICES_LISTINGS,
  OTHER_LISTINGS
};

export const ALL_EXPANDED_LISTINGS: Listing[] = [
  ...WOMEN_LISTINGS,
  ...MEN_LISTINGS,
  ...KIDS_LISTINGS,
  ...HOME_LISTINGS,
  ...BEAUTY_LISTINGS,
  ...ELECTRONICS_LISTINGS,
  ...PETS_LISTINGS,
  ...JOBS_LISTINGS,
  ...SERVICES_LISTINGS,
  ...OTHER_LISTINGS
];

/* Polish (polski): one JSON file per namespace, same keys as messages/en/. The legal namespace
   is left out, so it falls back to English. */
import common from './common.json';
import home from './home.json';
import about from './about.json';
import trips from './trips.json';
import tripDetail from './tripDetail.json';
import maps from './maps.json';
import species from './species.json';
import experts from './experts.json';
import whenToVisit from './whenToVisit.json';
import schools from './schools.json';
import practical from './practical.json';
import faq from './faq.json';
import contact from './contact.json';
import credits from './credits.json';
import notFound from './notFound.json';

const pl = { common, home, about, trips, tripDetail, maps, species, experts, whenToVisit, schools, practical, faq, contact, credits, notFound };

export default pl;

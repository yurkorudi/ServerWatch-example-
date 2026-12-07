import { EXTERNAL_LINKS } from '../routes/paths';

/** The dashboard is a separate app on the product server. */
export function openDashboard() {
  window.location.assign(EXTERNAL_LINKS.dashboard);
}

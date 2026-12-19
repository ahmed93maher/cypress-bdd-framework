import type { BasePage } from "../fixtures/BasePage";
import { HomePage } from "../e2e/home/pages/HomePage";
import { AdminLoginPage } from "../e2e/login/pages/AdminLoginPage";
import { AdminRoomsPage } from "../e2e/rooms/pages/AdminRoomsPage";

/**
 * Every page a feature can name, keyed by the words used in Gherkin.
 * Page objects live with their module (cypress/e2e/<module>/pages); this file
 * is the one place that collects them.
 *
 * Common steps take a page by name ("Given I am on the admin login page") and
 * look it up here, so one step definition serves every page. A new page is
 * usable from Gherkin as soon as it is added to this map.
 */
export const pages = {
  home: new HomePage(),
  "admin login": new AdminLoginPage(),
  "admin rooms": new AdminRoomsPage(),
} satisfies Record<string, BasePage>;

export type PageName = keyof typeof pages;

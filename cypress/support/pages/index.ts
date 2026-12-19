import { AdminLoginPage } from "./AdminLoginPage";
import { AdminRoomsPage } from "./AdminRoomsPage";
import type { BasePage } from "./BasePage";
import { HomePage } from "./HomePage";

/**
 * Every page a feature can name, keyed by the words used in Gherkin.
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

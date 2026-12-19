import {
  Before,
  defineParameterType,
  Given,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";
import type { BasePage } from "../../fixtures/BasePage";
import { Users } from "../../fixtures/Users";
import { pages, type PageName } from "../../support/pages";

/**
 * Steps shared by every feature. Anything page-specific belongs in that
 * feature's own steps file; only steps that work for any page live here.
 */

// Every scenario starts as the admin, whatever the previous one switched to.
Before(() => {
  Users.Instance.reset();
});

// {page} matches any name in the page registry and hands the step the page
// object itself. An unknown name doesn't match, so Cucumber reports the step
// as undefined instead of failing somewhere deeper.
const pageNames = Object.keys(pages)
  // Longest first, so "admin login" wins over a shorter name it contains.
  .sort((a, b) => b.length - a.length)
  .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));

defineParameterType({
  name: "page",
  regexp: new RegExp(pageNames.join("|")),
  transformer: (name: string): BasePage => pages[name as PageName],
});

Given("I am on the {page} page", (page: BasePage) => {
  page.visit();
});

Then("I should be on the {page} page", (page: BasePage) => {
  page.assertOnPage();
});

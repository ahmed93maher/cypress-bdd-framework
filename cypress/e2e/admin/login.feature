@admin @login
Feature: Admin login
  As the hotel owner
  I want to sign in to the admin panel
  So that only I can manage rooms and bookings

  Background:
    Given I am on the admin login page

  @smoke
  Scenario: Owner signs in and out
    When I sign in as the admin
    Then I should be on the admin rooms page
    When I log out
    Then I should be on the home page

  Scenario: Sign-in is refused with a wrong password
    When I sign in with username "admin" and password "not-the-password"
    Then I see the error "Invalid credentials"
    And I should be on the admin login page

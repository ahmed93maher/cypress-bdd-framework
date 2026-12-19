@admin @login
Feature: Admin login
  As the hotel owner
  I want to sign in to the admin panel
  So that only I can manage rooms and bookings

  Background:
    Given user visits the login page

  @smoke
  Scenario: Verify user can sign in
    When user signs in with username "admin"
    Then user is signed in to the admin panel

  @smoke
  Scenario: Verify user can sign out
    Given user signs in with username "admin"
    When user logs out
    Then user sees the hotel home page

  Scenario: Validate sign-in is refused for an unknown user
    When user signs in with username "not-a-user"
    Then user sees the error "Invalid credentials"
    And user still sees the login form

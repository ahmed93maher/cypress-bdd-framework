@admin @rooms
Feature: Room management
  As the hotel owner
  I want to add rooms in the admin panel
  So that guests can book them

  Background:
    Given user visits the login page
    And user signs in with username "admin"

  @smoke
  Scenario: Verify user can create a room
    When user creates a "Double" room named "Garden 201" priced "150"
    Then user sees the latest room listed as "Garden 201", "Double", priced "150"

  Scenario: Validate a room cannot be created without a price
    When user creates a "Single" room named "No Price" priced ""
    Then user sees the error "Failed to create room"

  Scenario: Verify a room added through the API is listed
    Given a "Suite" room named "Garden 301" priced "300" exists
    When user opens the rooms page
    Then user sees the latest room listed as "Garden 301", "Suite", priced "300"

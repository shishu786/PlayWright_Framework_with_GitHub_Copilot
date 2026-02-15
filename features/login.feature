Feature: Login to OTT platform
  As a user
  I want to log in to the configured baseURL
  So that I can access my account

  @smoke @login
  Scenario Outline: Login or Auto-login using saved session
    Given I open the application
    When I login if required with mobile "<mobile>"
    And I click avatar if available
   
       
    Examples:
      | mobile      |
      | 9373967336  |

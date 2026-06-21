Feature: Parabank Registration
  Scenario: Register and login
    Given User opens Parabank
    When User registers a new account
    And User logs in
    Then User prints account balance

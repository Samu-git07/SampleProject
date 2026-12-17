Feature: SuiteCRM Login

  @smoke
  Scenario: Login with valid credentials
    Given I open the SuiteCRM login page
    When I log in with valid credentials
    Then I should be signed in to SuiteCRM

    
   @negative
  Scenario: Login with invalid credentials
    Given I open the SuiteCRM login page
    When I log in with invalid credentials
    Then I should see an invalid login error message

    @Positive 

     Scenario: Login with invalid credentials
    Given I open the SuiteCRM login page
    When I log in with invalid credentials
    Then I should see an invalid login error message
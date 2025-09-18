Feature: User login with incorrect login credentials

# scenario name should have the 'data <key> for index <index>' text
    @InvalidLogin
    Scenario Outline: Login with invalid credentials with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Signup Login button
    Then I should see login text header
    When I login with email and password and I click on Login button
    Then I should see error text like Your email or password is incorrect!

    Examples:
    | key                    |index|                
    | Invalid_Login          | 0   |
    | Invalid_Login          | 1   |
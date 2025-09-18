Feature: Existing user signup

  @ExistingUser
  Scenario Outline: Signup with Existing Email with data <key> for index <index>
  When I Navigate to url 'https://automationexercise.com'
  Then I should see the home page successfully
  When I click on Signup Login button
  Then I should see signUp text header
  When I enter username and email and I click on Signup
  Then I should see error text Email Address already exist!

  Examples:
  | key                    |index|                
  | ExistingUser_Login     | 0   |
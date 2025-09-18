Feature: User login and logout

  @ValidLogin
  Scenario Outline: Login and Logout with data <key> for index <index>
  When I Navigate to url 'https://automationexercise.com'
  Then I should see the home page successfully
  When I click on Signup Login button
  Then I should see login text header
  When I login with email and password and I click on Login button
  Then I should see Logged in as username
  When I click on Logout button
  Then I should see login text header

  Examples:
  | key                    |index|                
  | Valid_Login            | 0   |
Feature: User Registration and deletion

  @UserRegister
  Scenario Outline: User Registration with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Signup Login button
    Then I should see signUp text header
    When I enter username and email and I click on Signup
    Then I should see account info header after signup button click
    When I fill personal details with title,name,password,day,month,year
    And I select newsletter and offers checkboxes
    And I fill address information firstname, lastname, company, addressone, addresstwo, country, state, city, zipcode, mobilenumber
    And I click on Create Account button
    Then I should see account status
    When I click on Continue button after account creation
    Then I should see Logged in as username
    When I click on Delete Account
    Then I should see account status as deleted 
    When I click on Continue button after account deletion
    Then I should see home page

    Examples:
    | key                    |index|                
    | User_Register          | 0   |
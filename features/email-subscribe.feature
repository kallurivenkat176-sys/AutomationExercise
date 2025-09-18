Feature: Email Subscription on Automation Exercise

  @EmailSubscribe
  Scenario Outline: Subscribe to Automation Exercise from Home and Cart pages with data <key> for index <index>
    # Subscribe from Home Page
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I scroll down to the homepage footer
    Then I should see the text SUBSCRIPTION on homepage
    When I enter my email address and click the subscribe button on homepage
    Then I should see the success message on homepage footer like You have been successfully subscribed!

    # Subscribe from Cart Page
    When I click the Cart button
    And I scroll down to the cartpage footer
    Then I should see the text SUBSCRIPTION on cartpage
    When I enter my email address and click the subscribe button on cartpage
    Then I should see the success message on cartpage footer like You have been successfully subscribed!

    Examples:
    | key                    |index|                
    | Email_Subscription     | 0   |
    | Email_Subscription     | 1   |
 
Feature: Scroll funcionality check

    @ScrollWithArrow
    Scenario Outline: Scroll using Arrow button
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I scroll down page to bottom
    Then Verify SUBSCRIPTION is visible
    When I click on arrow at bottom right side to move upward
    Then Verify that page is scrolled up and Full-Fledged practice website for Automation Engineers text is visible on screen


    @ScrollWithoutArrow
    Scenario Outline: Scroll using without Arrow button
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I scroll down page to bottom
    Then Verify SUBSCRIPTION is visible
    When I scroll up page to top
    Then Verify that page is scrolled up and Full-Fledged practice website for Automation Engineers text is visible on screen

    @TestCases
    Scenario Outline: Verify testcase page
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Test Cases button
    Then Verify user is navigated to test cases page successfully

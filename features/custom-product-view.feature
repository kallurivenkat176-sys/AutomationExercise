Feature: View Category Products on Automation Exercise

    @CategoryProducts
    Scenario: View Category Products
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    And Verify that categories are visible on left side bar
    When I Click on Women category
    And I Click on any category link under Women category
    Then Verify that category page is displayed and confirm text has category link
    When On left side bar, click on any sub-category link of Men category
    Then Verify that user is navigated to that category page

    @BrandProducts
    Scenario: View Brand Products
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Products button
    Then Verify that Brands are visible on left side bar
    When I click on any brand name
    Then Verify that user is navigated to brand page and brand products are displayed
    When On left side bar, click on any other brand link
    Then Verify that user is navigated to brand page and brand products are displayed
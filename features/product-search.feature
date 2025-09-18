Feature: Product search on Automation Exercise

    @ProductSearch
    Scenario Outline: Search product using search option with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Products button
    Then I should navigated to ALL PRODUCTS page successfully
    When I enter product name in search input and click search button
    Then Verify SEARCHED PRODUCT is visible
    And Verify all the products related to search are visible
    When I add those products to cart
    And I click Cart button 
    Then Verify that products are visible in cart
    When I Click Signup or Login button and submit login details
    And Again, go to Cart page
    Then Verify that those products are visible in cart after login as well

    Examples:
        | key             | index |
        | Product_Search  |  0    | 
        | Product_Search  |  1    | 
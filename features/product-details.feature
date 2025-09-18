Feature: Product details verification on Automation Exercise

    @ProductDetail
    Scenario Outline: Product detail validation with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Products button
    Then I should navigated to ALL PRODUCTS page successfully
    And The products list is visible
    When I Click on View Product of first product
    Then I should landed to product detail page
    And Verify the product details like product name, category, price, availability, condition, brand are visible

    Examples:
        | key             | index |
        | Product_Detail  |  0    | 
        | Product_Detail  |  1    | 
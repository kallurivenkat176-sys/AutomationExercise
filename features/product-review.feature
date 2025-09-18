Feature: Add review on product

    @ProductReview
    Scenario Outline: Add review for a product with data <key> for index <index>
    When I Navigate to url 'https://automationexercise.com'
    Then I should see the home page successfully
    When I click on Products button
    Then I should navigated to ALL PRODUCTS page successfully
    And The products list is visible
    When I Click on View Product of first product
    Then Verify Write Your Review is visible
    When I enter name, email and review
    And I click Submit button 
    Then Verify success message Thank you for your review

    Examples:
    | key             | index |
    | Product_Review  |  0    | 
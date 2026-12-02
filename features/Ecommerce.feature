Feature: Ecommerce Validation
@Regression
  Scenario: Placin g the Order
    Given a login to Ecommerce application with "sam123@email.com" and "Godisgood1!"
    When Add "ZARA COAT 3" to cart
    Then Verify  "ZARA COAT 3" is displayed in cart
    When Enter valid details and place the order
    Then Verify the order in the OrderHistory


@Validation
  Scenario Outline: Placing the Order
    Given I want to login the Ecommerce2 application with "<email>" and "<password>"
    Then verify error message is displayed

    Examples:
        | email                | password    | 
        | sam123@email.com     | Godisgood1! |
        | rebacca@email.com    | Ilovefather |




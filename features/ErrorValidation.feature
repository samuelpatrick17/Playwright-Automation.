Feature: Ecommerce Validation
@Validation
  Scenario Outline: Placing the Order
    Given I want to login the Ecommerce2 application with "<email>" and "<password>"
    Then verify error message is displayed

    Examples:
        | email                | password    | 
        | sam123@email.com     | Godisgood1! |
        | rebacca@email.com    | Ilovefather |


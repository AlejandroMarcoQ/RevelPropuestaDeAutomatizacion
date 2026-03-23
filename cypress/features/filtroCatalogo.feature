Feature: Filtrar catálogo de coches

  Background:
    Given que estoy en la página de coches
    And Acepto la politica de cookies

  Scenario Outline: Filtrar por marca <opcion>
    When selecciono el filtro "Marca" con la opción "<opcion>"
    Then la URL debe contener "<parametro>"

    Examples:
      | opcion  | parametro        |
      | Audi    | carMaker=audi    |
      | BMW     | carMaker=BMW     |
 
  Scenario Outline: Filtrar por cambio <opcion>
    When selecciono el filtro "Cambio" con la opción "<opcion>"
    Then la URL debe contener "<parametro>"

    Examples:
      | opcion     | parametro              |
      | Manual     | transmission=manual    |
      | Automático | transmission=automatic |

Scenario Outline: Filtrar por marca <marca> y cambio <cambio>
  When selecciono el filtro "Marca" con la opción "<marca>"
  And selecciono el filtro "Cambio" con la opción "<cambio>"
  Then la URL debe contener "<parametroMarca>"
  And la URL debe contener "<parametroCambio>"

  Examples:
    | marca | cambio     | parametroMarca | parametroCambio        |
    | Audi  | Automático | carMaker=audi  | transmission=automatic |
    | BMW   | Manual     | carMaker=BMW   | transmission=manual    |
    | Kia   | Automático | carMaker=kia   | transmission=automatic |


Scenario: Filtrar por marca Audi y cambio Manual y no hay vehiculos con esos filtros
  When selecciono el filtro "Marca" con la opción "Audi"
  And selecciono el filtro "Cambio" con la opción "Manual"
  Then se muestra el mensaje de no hay resultados
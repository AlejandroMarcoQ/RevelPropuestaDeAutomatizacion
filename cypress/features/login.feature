Feature: Login

  Background:
    Given Usuario esta en la Home
    And Acepto la politica de cookies

  Scenario: Usuario valido hace login correctamente
    When Usuario visita pagina de login
    And Usuario hace login correctamente
    Then Usuario pasa correctamente login

  Scenario: Usuario no valido no puede hacer login
    When Usuario visita pagina de login
    And Usuario no valido hace login
    Then Se muestra error en el login
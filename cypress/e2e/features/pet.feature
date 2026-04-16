Feature: "Add new Pet API"

 Scenarios:"Add a new pet to store"
      Given Create pet payload
      When Add the details and send the request
      Then Should get 200 statuscode
      And Response should contain the added pet details
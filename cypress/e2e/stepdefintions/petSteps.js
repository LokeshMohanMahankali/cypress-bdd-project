import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import petApi from "../../support/api/petApi";
import petpayloads from "../../support/utiles/payloads";


let response;
let payload;

Given("Create pet payload", () => {
    payload = petpayloads();
})

When("Add the details and send the request", () => {
    petApi.createpet(payload).then((res) => {
        response = res;
    })
})

Then("Should get 200 statuscode", () => {
    expect(response.status).to.eq(200);
});

Then("Response should contain the added pet details", () => {
    expect(response.body.id).is.exist;
    expect(response.body.name).to.eq("Tommy");
    expect(response.body.status).to.eq("available");
    expect(response.body.photoUrls).to.be.an("array");
    expect(response.body.photoUrls.length).to.be.greaterThan(0);
});

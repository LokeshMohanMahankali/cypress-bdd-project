class petApi {
    createpet(payload) {
        return cy.request({
            method: "POST",
            url: "https://petstore.swagger.io/#/pet/addPet/pet",
            headers: {
                "Content-Type": "application/json"
            },
            body: payload
        })
    }



}


export default petApi;
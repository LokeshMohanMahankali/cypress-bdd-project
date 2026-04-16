export const payloads = () => {
    return {
        "id": Math.floor(Math.random() * 1000),
        "category": {
            "id": 0,
            "name": "bulldog"
        },
        "name": "Tommy",
        "photoUrls": [
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5q60_1h_NJXdRqKG2lNydnMTo5BnOGpskImqdrJlKBPlk3WSVutlHz58RZxehI7CgC8X2rhXv4T4ZcsMCCqPzjWA8AVGxB8pq_T3m4Nqszg&s=10"
        ],
        "tags": [
            {
                "id": 0,
                "name": "doggy"
            }
        ],
        "status": "available"
    }
}
# when we send POST request to server

- # Params
  - Query parameter are used to send additional info to the server through URL.
  - GET http://localhost:3000/users?age=25&city=Kolkata
  - The query parameter is age =25 and city = kolkata
  - we can use this query params in
  - Filtering users
  - Searching products
  - Pagination
  - Sorting data e.g GET /products?page=2&limit=10&sort=price
- # Authorization (AUTH)
  - It is used to send credentials or tokens to the server to establish that a
    request is allowed
  - e.g we have protected API GET /profile
  - server should return the profile only to an authenticated user
- # Headers
  - Headers contain additional information about HTTP request.
  - it is a instruction or metadata send along with your request.
  - e.g. Content-type:application/json (Tells server the format of the request
    body)
  -      Authorization: Bearer ABClsjedfhwhe (sends authorization credentials)
  -      Accept:application.json (tells the server what response format the client accepts)
  -      User-agent: 'Thunder Client (https://www.thunderclient.com)' (the client making a request)
  -      host:'localhost:8000',
  -      connection: close
# Note
- Body contain the actual data and headers contain the metadata about request.


# HTTP Methods

- GET : Used to retrieve data from the server . Browser sends GET request to
  server and the server sends some response as per the request.
- POST : Used to send data to the server.
- PUT : Used to update the existing resource.
- PATCH : Used to partially update the resource.
- Delete : Used to delete a resource.

1. This is the middleware we use when we send any data from browser. if we do
   not use this it will show undefined because the server do not know what type
   of data we are sending. It is not used to get the response on the browser it
   is used in backend side so the user or client when send the data we can read
   it.

# app.use(express.json())

# Contact Manager

A full-stack CRUD app: a contact form in React, a REST API in Java with Spring Boot, and a MySQL database. Built in 2022.

![Contact list with update and delete buttons](docs/screenshot.png)

**Backend:** Java 17, Spring Boot 3, Spring Data JPA, MySQL\
**Frontend:** React 18, React Router, Formik, Yup, Axios, Bootstrap 5

## How it works

Someone fills in the form with their name and a message. The entry is saved through the API and shows up in a list, where it can be edited or deleted.

- **The API** is a Spring REST controller on top of a JPA repository. Hibernate creates the table from the `Users` entity, so there is no SQL to run by hand.
- **The forms** use Formik for state and Yup for validation. An incomplete form never reaches the API.

| Method | Endpoint | Action |
| --- | --- | --- |
| GET | `/users` | List all entries |
| POST | `/save` | Add an entry |
| PUT | `/update/{id}` | Edit an entry |
| DELETE | `/delete/{id}` | Delete an entry |

```
backend/    Spring Boot API
frontend/   React app
```

## Run it

You need Java 17, Node.js and MySQL.

1. Create an empty database:

   ```
   CREATE DATABASE crud;
   ```

2. Start the API on port 8080. It connects as `root` with no password; change that in `backend/src/main/resources/application.properties` if your setup is different.

   ```
   cd backend
   sh mvnw spring-boot:run
   ```

3. In a second terminal, start the frontend on http://localhost:3000:

   ```
   cd frontend
   npm install
   npm start
   ```

Frontend tests run with `npm test`.

## Limitations

There is no login: anyone who can open the app can edit or delete entries. It is meant to run locally.

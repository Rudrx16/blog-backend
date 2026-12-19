# Blog REST API

A RESTful API for managing blog posts. This API allows users to retrieve blog posts and access blog information in JSON format.

## Base URL

```text
https://blog-backend-ayla.onrender.com
```

## API Endpoints

### 1. Get All Blogs

Retrieves all blog posts stored in the database.

- **Method:** `GET`
- **Endpoint:** `/api/blog`
- **Full URL:** https://blog-backend-ayla.onrender.com/api/blog
- **Content-Type:** `application/json`

#### Example Request

```http
GET /api/blog
```

#### Example Response

```json
{
  "errors": false,
  "data": [
    {
      "_id": "6b252bf9819f96f341574bd4",
      "title": "First Blog",
      "content": "learning kombat",
      "slug": "my-first-blog",
      "createdAt": "2026-12-18T12:50:01.010Z",
      "updatedAt": "2026-12-18T12:50:01.010Z",
      "__v": 0
    }
  ]
}
```

## Response Structure

| Field | Description |
|---|---|
| errors | Indicates whether an error occurred |
| data | Contains the list of blog posts |
| _id | Unique blog identifier |
| title | Title of the blog |
| content | Blog content |
| slug | URL-friendly blog identifier |
| user | Author information, when populated |
| createdAt | Blog creation timestamp |
| updatedAt | Last modification timestamp |

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **MongoDB** – NoSQL database.
- **Mongoose** – MongoDB object modeling.
- **JSON** – Data exchange format.

## How to Test the API

1. Open Postman or a web browser.
2. Enter the API URL:

   `https://blog-backend-ayla.onrender.com/api/blog`

3. Select the `GET` method in Postman.
4. Click **Send**.
5. View the JSON response containing the blog records.

## Error Handling

The API uses an `errors` field to indicate whether an error occurred.

Example:

```json
{
  "errors": true,
  "message": "Something went wrong"
}
```

*This is an illustrative error response, not a verified response from the live API.*

## Important Security Note

User passwords must never be returned in API responses. Store passwords as secure hashes and exclude the password field when returning user information.

## Author

**Rudra**

## License

This project is intended for educational and development purposes.


# User Management REST API

A RESTful backend API for managing user information. This API retrieves registered user records, including user names, email addresses, and account timestamps, in JSON format.

## Base URL

```text
https://blog-backend-ayla.onrender.com
```

## API Endpoints

### 1. Get All Users

Retrieves all registered users stored in the database.

- **Method:** `GET`
- **Endpoint:** `/api/user`
- **Full URL:** https://blog-backend-ayla.onrender.com/api/user
- **Content-Type:** `application/json`

#### Example Request

```http
GET /api/user
```

#### Example Response

```json
{
  "error": false,
  "data": [
    {
      "_id": "6b198dde746cd8fb4db8d16b",
      "name": "aish",
      "email": "aish@example.com",
      "createdAt": "2026-12-09T17:20:30.962Z",
      "updatedAt": "2026-12-09T17:20:30.962Z",
      "__v": 0
    },
    {
      "_id": "6b1d3563e634de4a2e92f896",
      "name": "Rudra",
      "email": "rudra@example.com",
      "createdAt": "2026-12-12T11:52:03.163Z",
      "updatedAt": "2026-12-12T11:52:03.163Z",
      "__v": 0
    }
  ]
}
```

*Note: Email addresses in this documentation are illustrative. The actual API response contains four user records. Password fields have intentionally been excluded for security.*

## Response Structure

| Field | Description |
|---|---|
| error | Indicates whether an error occurred |
| data | Contains the list of registered users |
| _id | Unique user identifier |
| name | Name of the registered user |
| email | User's email address |
| createdAt | Account creation timestamp |
| updatedAt | Last account modification timestamp |
| __v | Mongoose version key |

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web application framework.
- **MongoDB** – NoSQL database for storing user information.
- **Mongoose** – MongoDB object data modeling library.
- **REST API** – Communication between frontend and backend.
- **JSON** – Data exchange format.

## How to Test the API

1. Open Postman or a web browser.
2. Enter the API URL:

   `https://blog-backend-ayla.onrender.com/api/user`

3. Select the `GET` method in Postman.
4. Click the **Send** button.
5. View the JSON response containing registered user information.

## Error Handling

The API uses an `error` field to indicate whether an error occurred.

Example:

```json
{
  "error": true,
  "message": "Something went wrong"
}
```

*This is an illustrative error response.*

## Project Features

- Retrieve all registered users.
- Store user names and email addresses.
- Maintain unique user identification.
- Track account creation and modification timestamps.
- Retrieve user information in JSON format.

## Future Enhancements

- Register new users.
- Update existing user information.
- Delete user accounts.
- Implement secure user authentication.
- Add login and logout functionality.
- Implement password encryption and hashing.
- Add role-based access control.
- Implement email verification.
- Add user profile management.

## Security Considerations

- Never expose passwords through API responses.
- Store passwords using secure hashing algorithms such as bcrypt.
- Validate user input before storing it.
- Protect user information using authentication and authorization.
- Exclude password fields from database query results using Mongoose `.select("-password")`.

## API Status

- **Status:** Sample response provided.
- **Response Format:** JSON
- **Operation Documented:** GET All Users

## Author

**Rudra**

## License

This project is intended for educational and development purposes.

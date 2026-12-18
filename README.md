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

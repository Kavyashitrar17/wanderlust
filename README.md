# Wanderlust

Wanderlust is a full-stack web application inspired by Airbnb that allows users to explore, create, and manage property listings. It provides a simple and interactive platform for users to share and discover travel destinations.

## Features

* User authentication (signup, login, logout)
* Create, edit, and delete listings
* Image upload and storage
* Responsive user interface
* RESTful routing
* Flash messages and error handling

## Tech Stack

Frontend:

* EJS
* CSS / Bootstrap

Backend:

* Node.js
* Express.js

Database:

* MongoDB (MongoDB Atlas)

Other Tools:

* Cloudinary
* Multer
* Passport.js
* dotenv

## Project Structure

```
Wanderlust/
│── controllers/
│── models/
│── routes/
│── views/
│── public/
│── utils/
│── app.js
│── schema.js
│── package.json
```

## Installation

1. Clone the repository

```
git clone https://github.com/your-username/wanderlust.git
cd wanderlust
```

2. Install dependencies

```
npm install
```

3. Create a `.env` file and add:

```
MONGO_URI=your_mongodb_connection_string
CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_api_key
CLOUD_API_SECRET=your_api_secret
```

4. Run the application

```
node app.js
```

5. Open in browser:

```
http://localhost:8080
```

## Future Improvements

* Add booking functionality
* Add payment integration
* Add maps and location services
* Add reviews and ratings

## Author

Kavyashi Trar


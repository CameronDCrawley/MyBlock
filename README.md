## My Block — Volunteer Matching Platform

A community-driven application designed to bridge the gap between local non-profit organizations and volunteers in Queens. The platform features two dedicated portals: one for Organizations to create and manage volunteer events at real community locations, and another for Volunteers to discover and get matched with nearby opportunities based on their ZIP code, skills, and interests.

Live Application: https://myblock-la1v.onrender.com

## Features
**Calendar Design:** The calendar layout on the Discover feed and both portals is adapted from the "Tailwind Calendar" date range picker template found on FreeFrontend (https://freefrontend.com/tailwind-calendars/), originally shared on CodePen (https://codepen.io/anon/pen/vYepWwq). I kept its Tailwind styling (month header with arrows, weekday row, day grid, and highlighted dates) and rebuilt it with EJS so it shows real events from MyBlock's database, with clickable event chips, month navigation, and sign-up, cancel, and edit actions.
## Discover Feed & Map

**Interactive Map:** See every community place and upcoming event in Queens on a Google Map, with color-coded markers and a legend for each type of place (food, library, shelter, youth, community, culture, garden).

**ZIP Code Search:** Filter upcoming events by ZIP code, and the map zooms to the places in that area.



**Show on Map:** Jump from any event card straight to its location on the map.

**Real Community Locations:** Places are imported from NYC Open Data, so every event is tied to a real address.

## Organization Portal

**Event Management:** Create, edit, and delete volunteer events with a date, start and end time, location, number of volunteers needed, required skills, and an optional photo.

**Event Photos:** Upload an image for each event (stored on Cloudinary), with a default image when none is added.

**Volunteer Roster:** See how many volunteers have signed up for each event and who they are.

**Secure Ownership:** Organizations can only edit or delete their own events.

## Volunteer Portal

**Personalized Recommendations:** Get event suggestions that match your ZIP code, skills, interests, and job title, with tags showing why each event was recommended.

**One-Click Sign Up:** Sign up for events or cancel with one click. Events can't be overbooked, and you can't sign up twice.

**My Shifts:** See all of your upcoming shifts in one place.

**Volunteer Profile:** Add your name, job title, ZIP code, skills, interests, and a short description.

## Accounts & Guest Mode

**One Login, Two Roles:** A single login page with a Volunteer / Organization switch.

**Secure Passwords:** Passwords are hashed with bcrypt before they're stored.

**Guest Mode:** Try the app as a guest volunteer or guest organization. Guests can see everything, but can't make changes.

## Tech Stack

Frontend: EJS (Embedded JavaScript Templates), Tailwind CSS, JavaScript (ES6+), Google Maps JavaScript API

Backend: Node.js, Express.js, Passport.js (local authentication), Multer

Database: MongoDB with Mongoose

Image Storage: Cloudinary

Data: NYC Open Data

Architecture: MVC (Models, Views, Controllers, Routes, Middleware)

Hosting: Render (https://myblock-la1v.onrender.com)

## Project Structure

`app/models/` — Database schemas (User, Event, Places)

`views/` — EJS pages, with shared `partials/` for the head and nav

`controllers/` — The logic for each route (auth, home, portal, events, api)

`routes/` — Which URL runs which controller

`middleware/` — Login and role checks, guest blocking, and image uploads

`config/` — Passport setup and environment variables

`public/` — Images, map script, and styles

## Getting Started

Prerequisites

Ensure you have the following installed on your local machine:

Node.js (v20.0 or higher)

npm (Node Package Manager)

A MongoDB database (for example, MongoDB Atlas)

A Google Maps API key and a Cloudinary account

Installation & Local Setup

Clone the repository:

`git clone https://github.com/CameronDCrawley/MyBlock.git`

`cd MyBlock`

## Install dependencies:

`npm install`

Set up Environment Variables:
Create a .env file inside the config folder (config/.env) and add your configuration variables:

`MONGODB_URI=your_mongodb_connection_string`

`GOOGLE_MAPS_KEY=your_google_maps_api_key`

`CLOUD_NAME=your_cloudinary_cloud_name`

`API_KEY=your_cloudinary_api_key`

`API_SECRET=your_cloudinary_api_secret`

## Start the Application:

`npm start`

The app should now be running at http://localhost:8080.


<img width="1799" height="1285" alt="image" src="https://github.com/user-attachments/assets/66a5c4d5-4bba-4229-ae13-07904169605a" />

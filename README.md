ELCO -- Beauty E-Commerce & Virtual Try-On Website

🌸 Project Overview

ELCO is a modern, responsive beauty and cosmetics e-commerce website
designed to provide an engaging and interactive online shopping
experience.

The project combines a beauty-focused storefront with an interactive
Virtual Try-On experience, allowing users to preview different
beauty shades using their device camera or an uploaded image.

The project was developed as a front-end web development / internship
project using HTML, CSS, JavaScript, and browser-based MediaPipe
computer-vision features.

🚀 Live Demo

Render Deployment:
https://elco-beauty-website.onrender.com/


✨ Main Features

🛍️ Beauty E-Commerce Interface

Modern beauty-themed homepage

Responsive navigation and page layout

Product discovery and product cards

Product collections such as:

Best Sellers

Premium Collection

New Arrivals

Trending

Beauty categories including:

Face

Eyes

Lips

Hair

Nails

Skin

Fragrance

Tools & Brushes

Product images, descriptions, prices, ratings, and
promotional/discount elements

Interactive buttons and navigation links

Smooth navigation between sections and pages

💄 Virtual Try-On

The website includes an interactive Virtual Try-On system designed to
make beauty-product exploration more engaging.

The general flow is:

User selects Virtual Try-On from the website.

The user reaches the Virtual Try-On selection page.

The user selects a category such as Nails or Lips.

The selected category opens its dedicated Virtual Try-On page.

The user can use a live camera or upload a photo.

The system detects relevant hand or facial landmarks.

Users can select different shades and preview them interactively.

An intensity slider allows the appearance of the selected shade to
be adjusted.

The implementation also supports Face/Foundation Try-On in the
underlying Virtual Try-On engine.

💅 Nail Try-On

The nail experience uses hand landmark detection to identify hand/finger
positions and preview nail shades.

Example nail shades include:

Classic Red

Nude Blush

Chrome Silver

Deep Wine

Coral

Espresso

💋 Lip Try-On

The lip experience uses facial landmark detection to identify the lip
region and preview lipstick shades.

Example lip shades include:

Ruby Red

Nude Rose

Berry

Coral Pink

Mauve

Classic Red

🎨 Face / Foundation Try-On

The Virtual Try-On engine also supports foundation-tone previews with
example tones such as:

Fair

Light

Medium

Tan

Deep

Rich

📷 Camera & Photo Support

Users can:

Use a live device camera

Upload an image from their device

Mirror/flip the camera view

Select different shades

Adjust shade intensity

Receive status messages when detection is unsuccessful

The camera feature requires a secure context such as HTTPS or
localhost.

🔒 Client-Side Image Processing

The Virtual Try-On interface is designed so that uploaded photos are
processed in the browser/device rather than being uploaded to a separate
application server.

The interface recommends good lighting and a direct-facing image for
better landmark detection.

🧠 Computer Vision

The Virtual Try-On feature uses MediaPipe Tasks Vision in the
browser.

Depending on the selected experience, the application uses:

HandLandmarker for nail/hand detection

FaceLandmarker for face/lip/foundation detection

Separate VIDEO and IMAGE running modes for live camera and uploaded
photos

The application loads the MediaPipe vision package and model assets

Technology Purpose

HTML5                               Page structure and content

CSS3                                Styling, layouts, responsive
design, cards, buttons and visual
effects

JavaScript                          Interactions, navigation, dynamic
UI and Virtual Try-On logic

MediaPipe Tasks Vision              Browser-based face and hand
landmark detection

HTML Canvas                         Rendering the camera/photo preview
and virtual shade overlays

Browser MediaDevices API            Accessing the device camera

📁 Important Project Files

The project contains multiple HTML pages and supporting design/assets.

Important Virtual Try-On pages include:

virtualask.html
virtual-try-on-nails.html
virtual-try-on-lips.html

The main website entry point is:

index.html

A typical project structure can look like:

ELCO/
│
├── index.html
├── virtualask.html
├── virtual-try-on-nails.html
├── virtual-try-on-lips.html
│
├── css/
│   └── ...
│
├── js/
│   └── ...
│
├── images/
│   └── ...
│
└── README.md

The exact supporting folders/files may vary depending on the final
version of the project.

🔄 Virtual Try-On Workflow

                    ELCO Website
                         │
                         ▼
                Virtual Try-On
                         │
              ┌──────────┴──────────┐
              ▼                     ▼
            Nails                  Lips
              │                     │
              ▼                     ▼
        Hand Detection         Face Detection
              │                     │
              └──────────┬──────────┘
                         ▼
                  Select a Shade
                         │
                         ▼
                  Adjust Intensity
                         │
                         ▼
                 Preview the Result

📸 Using Virtual Try-On

Live Camera

Open the Virtual Try-On page.

Allow camera permission when prompted.

Face the camera directly for lip/face try-on.

Show your hand with fingers visible for nail try-on.

Select a shade.

Adjust the intensity slider.

Upload Photo

Select Upload Photo.

Choose an image from your device.

The application analyzes the image in the browser.

Select a shade to preview.

Adjust the intensity if required.

⚙️ Camera Requirements

The browser camera API requires a secure environment.

The application supports camera access when running through:

https://

http://localhost

A page opened directly using file:// cannot normally access the
camera.

If camera access is unavailable, the project provides an Upload
Photo alternative.

For best results:

Use good lighting.

Face the camera directly for facial try-on.

Keep lips clearly visible.

For nail try-on, keep the hand visible with fingers spread.

Allow camera permissions in the browser.

📱 Responsive Design

The website is designed using responsive HTML/CSS techniques so that the
interface can adapt to different screen sizes, including:

Desktop

Laptop

Tablet

Mobile devices

🎯 Project Objectives

The major objectives of the ELCO project are:

Build a modern beauty e-commerce interface.

Provide an attractive and user-friendly shopping experience.

Demonstrate responsive front-end development.

Implement interactive JavaScript-based website functionality.

Integrate browser-based computer vision.

Create an interactive Virtual Try-On experience.

Demonstrate practical use of HTML, CSS, and JavaScript in a
real-world style project.

Deploy the completed website online using Render.

💡 Key Learning Outcomes

This project demonstrates practical experience with:

Semantic HTML structure

CSS layouts and responsive design

UI/UX implementation

JavaScript DOM manipulation

Event handling

Dynamic content rendering

Camera access through browser APIs

HTML Canvas rendering

MediaPipe integration

Face landmark detection

Hand landmark detection

Client-side image processing

Multi-page website navigation

Static website deployment using Render

🌐 Deployment

The project is deployed as a web application using Render.

Because the project is primarily a front-end/static website, deployment
can be performed by connecting the project repository to Render and
configuring it to serve the website's main index.html entry point.

After deployment, Render provides a public HTTPS URL that can be used to
access the ELCO website.

Deployment Checklist

Before deploying:

Ensure index.html exists in the published project directory.

Ensure all HTML links use the correct file names.

Ensure CSS and JavaScript paths are correct.

Ensure image/asset paths are correct.

Push the latest project files to the connected repository.

Deploy the site through Render.

Open the generated HTTPS URL and test all navigation and Virtual
Try-On features.

🧪 Testing

The following areas should be tested after deployment:

Homepage loading

Navigation links

Product sections

Product cards

Virtual Try-On selection

Nail Try-On

Lip Try-On

Camera permissions

Upload Photo functionality

Shade selection

Intensity slider

Mirror button

Responsive layout

External MediaPipe model loading

HTTPS camera access on the deployed Render URL

⚠️ Known Limitations

Virtual Try-On accuracy depends on lighting, camera quality, image
quality, and landmark detection.

Camera functionality requires browser permission and a secure
context.

A poorly lit or incorrectly positioned image may not produce
reliable detection.

The project is primarily a front-end demonstration and does not
represent a complete production e-commerce backend.

Product purchasing, authentication, payments, inventory management,
and database-backed orders are not part of the demonstrated
front-end implementation unless separately added.

MediaPipe model and WASM resources require internet access when
loaded from their CDN/model URLs.

🔮 Future Enhancements

Possible future improvements include:

User authentication and accounts

Shopping cart and wishlist

Backend/database integration

Real product inventory

Online payment integration

Order management

Product reviews and ratings backed by a database

More makeup categories for Virtual Try-On

More realistic shade blending

Improved face/hand tracking

Personalized shade recommendations

AI-powered skin-tone and shade matching

Product recommendation system

Admin dashboard

Progressive Web App (PWA) support

👨‍💻 Project Type

Project: ELCO -- Beauty E-Commerce & Virtual Try-On Website
Domain: Web Development / E-Commerce / Beauty Technology
Type: Front-End Web Development Project
Deployment: Render
Primary Technologies: HTML5, CSS3, JavaScript, MediaPipe

📌 Conclusion

ELCO demonstrates how a traditional beauty e-commerce website can be
enhanced with interactive browser-based technology.

The project combines a visually focused online beauty storefront with a
Virtual Try-On experience that allows users to explore nail, lip, and
foundation shades through live camera or uploaded images.

By combining HTML5, CSS3, JavaScript, Canvas, browser camera APIs, and
MediaPipe, the project demonstrates practical front-end development
skills along with an introduction to computer-vision-based web
experiences.
through CDN-hosted resources.

<img width="1837" height="875" alt="Screenshot 2026-09-12 070434" src="https://github.com/user-attachments/assets/6e43f3e9-cb5d-4bb5-af4d-1f4d504f6a95" />


<img width="1837" height="875" alt="Screenshot 2026-09-12 070434" src="https://github.com/user-attachments/assets/4624e014-a632-4695-9eed-b4c02f737581" />

<img width="1892" height="822" alt="Screenshot 2026-09-12 070825" src="https://github.com/user-attachments/assets/5ce917da-c655-4c77-89c1-b95bcd39044e" />
